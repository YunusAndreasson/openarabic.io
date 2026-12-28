// Only what a file can't answer: AGENTS.md `Prerender or on-demand`, docs/site-plan.md `URL parity`.
// A prerendered page never reaches this. Everything else is a redirect, a real 404 or the store route.
import data from './generated/worker-data.json';
import type { WorkerData } from './lib/rows';
import { dictionary } from './lib/search.mjs';
import { APP_STORE, APPLE_PROVIDER_TOKEN, PLAY_STORE } from './lib/site.mjs';
import { AUTHOR_MOVED, escapeAttribute, wordPath } from './lib/words.mjs';

interface Env {
  ASSETS: { fetch: (request: Request | URL | string) => Promise<Response> };
  COUNTS?: { writeDataPoint: (point: { blobs: string[]; indexes?: string[] }) => void };
}

// Only `pnpm ship --production` turns this off.
const PREVIEW = !__OA_PRODUCTION__;
// The home page counts its first screen (home) and the close apart. `try` was its payoff section, until 2026-12-28: pages
// still open or cached send it.
const SURFACES = new Set(['home', 'try', 'close', 'word', 'read', 'book', 'qr', 'download']);
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|lighthouse|bingpreview|whatsapp|telegram/i;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const SAFE = /^[\w.~-]{1,100}$/;
const APPLE_TOKEN = 30;

const words = new Map((data.words as WorkerData['words']).map(([id, letters, meaning]) => [id, { letters, meaning }]));
const { movedWords, articles, authors, categories }: Omit<WorkerData, 'words'> = data;
const emptyAuthors = new Set<number>(data.emptyAuthors);
const movedAuthors = AUTHOR_MOVED as Record<number, number>;

function finish(response: Response): Response {
  if (!PREVIEW) return response;
  const out = new Response(response.body, response);
  out.headers.set('X-Robots-Tag', 'noindex');
  return out;
}
const redirect = (status: number, location: string, headers: Record<string, string> = { 'Cache-Control': 'public, max-age=3600' }) =>
  finish(new Response(null, { status, headers: { Location: location, ...headers } }));
const html = (body: BodyInit | null, init: { status?: number; headers?: Record<string, string> } = {}) =>
  finish(new Response(body, { status: init.status, headers: { 'Content-Type': 'text/html; charset=utf-8', ...init.headers } }));

async function notFound(request: Request, env: Env): Promise<Response> {
  const page = await env.ASSETS.fetch(new URL('/404', request.url));
  return html(request.method === 'HEAD' ? null : page.body, { status: 404 });
}

/** Strict: the trailing digits, or nothing. "not-a-slug" and "12abc" are real 404s. */
function trailingId(slug: string): number | null {
  const match = slug.match(/(?:^|-)(\d{1,9})$/);
  return match ? Number(match[1]) : null;
}

/** Only a known surface is ever passed on or counted. */
const surfaceOf = (from: string | null) => (from && SURFACES.has(from) ? from : null);

/** A link's own tag, as passed on to the stores: it names the link, never the person. */
const tagOf = (params: URLSearchParams, key: string) => {
  const value = params.get(key);
  return value && SAFE.test(value) ? value : 'none';
};

function storeTags(params: URLSearchParams): URLSearchParams {
  const tags = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value && SAFE.test(value)) tags.set(key, value);
  }
  return tags;
}

/** Desktop and unidentified in-app browsers choose a badge. Keep only the same campaign tags as the phone redirect. */
async function downloadPage(url: URL, page: Response): Promise<Response> {
  const tags = storeTags(url.searchParams);
  if (!tags.size || page.status !== 200 || !page.body) return finish(page);
  const suffix = escapeAttribute('&' + tags.toString());
  const body = (await page.text()).replace(/href="(\/download-app\?to=(?:ios|android)&(?:amp;)?from=download)"/g, (_, href) => `href="${href}${suffix}"`);
  const headers = new Headers(page.headers);
  for (const name of ['Content-Length', 'Content-Encoding', 'ETag', 'Last-Modified']) headers.delete(name);
  headers.set('Cache-Control', 'private, no-store');
  return finish(new Response(body, { headers }));
}

/** The plan's Apple and Play tokens: surface only, never a word or slug. Marketer links keep their tags. */
function storeUrl(store: 'ios' | 'android', from: string | null, params: URLSearchParams): string {
  const surface = surfaceOf(from);
  if (store === 'android') {
    const url = new URL(PLAY_STORE);
    const tags = storeTags(params);
    if (surface && !tags.has('utm_source')) {
      tags.set('utm_source', 'web');
      if (!tags.has('utm_campaign')) tags.set('utm_campaign', surface);
    }
    const referrer = tags.toString();
    if (referrer) url.searchParams.set('referrer', referrer);
    return url.toString();
  }
  // Apple ignores `ct` without the provider token, which lib/site.mjs holds. Without one the link stays plain.
  // A constant, not a Worker var: this module never sees `env`, and the token isn't secret.
  const token = APPLE_PROVIDER_TOKEN;
  const url = new URL(APP_STORE);
  if (token) {
    const campaign = params.get('utm_campaign');
    url.searchParams.set('pt', token);
    url.searchParams.set('ct', (campaign && SAFE.test(campaign) ? campaign : `web-${surface ?? 'site'}`).slice(0, APPLE_TOKEN));
    url.searchParams.set('mt', '8');
  }
  return url.toString();
}

// 1×1 transparent GIF. docs/decisions/2026-11-01-counters.md.
const PIXEL = Uint8Array.from(atob('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'), (char) => char.charCodeAt(0));
const PAGE_TYPES = new Set(['home', 'word', 'read', 'dictionary', 'category', 'author', 'book', 'download', 'legal', 'other']);

/** Stores an event and a page type or store and surface, with Analytics Engine's own timestamp. Never an IP, user agent, word, slug or country. */
function count(request: Request, env: Env, blobs: string[]) {
  if (request.method !== 'GET' || BOT.test(request.headers.get('user-agent') ?? '')) return;
  env.COUNTS?.writeDataPoint({ blobs, indexes: [blobs[0]] });
}

function downloadRoute(request: Request, url: URL, env: Env): Response | null {
  const to = url.searchParams.get('to');
  const from = url.searchParams.get('from');
  if (to === 'ios' || to === 'android') {
    const params = url.searchParams;
    const campaign = params.get('utm_campaign') ?? '';
    const search = params.get('utm_source') === 'google' && params.get('utm_medium') === 'cpc'
      && /^gs-open-arabic-[a-z]{2}-[0-9]{2}$/.test(campaign);
    count(request, env, ['tap', to, surfaceOf(from) ?? 'none', ...(search ? ['google', campaign] : [])]);
    return redirect(302, storeUrl(to, from, url.searchParams), { 'Cache-Control': 'no-store' });
  }
  const agent = request.headers.get('user-agent') ?? '';
  if (BOT.test(agent)) return null;
  const store = /iPhone|iPad|iPod/.test(agent) ? 'ios' : /Android/.test(agent) ? 'android' : null;
  if (!store) return null;
  // A phone sent straight on loads no page, so nothing else sees it: count it, with the link's source and campaign.
  count(request, env, ['redirect', store, surfaceOf(from) ?? 'none', tagOf(url.searchParams, 'utm_source'), tagOf(url.searchParams, 'utm_campaign')]);
  return redirect(307, storeUrl(store, from, url.searchParams), { 'Cache-Control': 'no-store', Vary: 'User-Agent' });
}

const MAX_RESULTS = 40;
/** The bundled index, no Supabase read: docs/decisions/2026-11-01-dictionary-search.md. */
const search = dictionary(data.words);

async function searchPage(url: URL, page: Response): Promise<Response> {
  const query = (url.searchParams.get('q') ?? '').trim().slice(0, 60);
  if (!query) return finish(new Response(page.body, page));
  const { hits, total } = search(query, MAX_RESULTS);
  const list = hits.map((hit) => `<li><a href="${wordPath(hit)}"><span class="entry-ar" lang="ar" dir="rtl">${escapeAttribute(hit.letters)}</span> <span>${escapeAttribute(hit.meaning)}</span></a></li>`).join('');
  // A list cut short says so.
  const cut = total > hits.length ? `<p class="quiet">${total.toLocaleString('en')} entries match. These are the closest ${hits.length}.</p>` : '';
  const results = hits.length > 0 ? `${cut}<ul class="entries">${list}</ul>` : '<p>No entries match. Try another word, or browse by letter.</p>';
  const filled = (await page.text()).replace('value=""', `value="${escapeAttribute(query)}"`).replace('<div id="results"></div>', () => `<div id="results">${results}</div>`);
  return html(filled, { headers: { 'Cache-Control': 'public, max-age=300' } });
}

/**
 * Static assets ignore Range and answer 200 with the whole file (measured on the preview, 2026-11-01), and iPhone Safari needs byte ranges to play audio.
 * Only for this site's own short tracks, which fit in memory: 2.6 MB at most.
 */
async function audioFile(request: Request, env: Env): Promise<Response> {
  const asset = await env.ASSETS.fetch(request);
  const range = request.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
  // HTTP defines ranges for GET only: a HEAD has no bytes to cut, and gets the whole file's headers.
  if (asset.status !== 200 || !range || request.method !== 'GET') {
    const whole = new Response(asset.body, asset);
    whole.headers.set('Accept-Ranges', 'bytes');
    return finish(whole);
  }
  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1] === '' ? Math.max(0, size - Number(range[2])) : Number(range[1]);
  const end = range[1] === '' || range[2] === '' ? size - 1 : Math.min(Number(range[2]), size - 1);
  if (start > end || start >= size) return finish(new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } }));
  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return finish(new Response(bytes.slice(start, end + 1), { status: 206, headers }));
}

export default {
  async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // `pnpm dev` only: pages aren't files yet. The production bundle drops this branch and the import with it.
    if (import.meta.env.DEV && !/^\/(word|read|author)\/\d+$/.test(pathname) && pathname !== '/download-app' && pathname !== '/v' && !pathname.endsWith('.mp3')) {
      const { default: astro } = await import('@astrojs/cloudflare/entrypoints/server');
      const page = await astro.fetch(request, env as never, ctx as never);
      return pathname === '/dictionary/search' ? searchPage(url, page) : page;
    }

    if (pathname.startsWith('/_astro/') && pathname.endsWith('.mp3')) return audioFile(request, env);

    if (pathname.length > 1 && pathname.endsWith('/')) return redirect(308, pathname.replace(/\/+$/, '') + url.search);

    if (pathname === '/') {
      const category = url.searchParams.get('category');
      if (category !== null) {
        const name = categories[category];
        url.searchParams.delete('category');
        return redirect(301, (name ? `/category/${name}` : '/') + url.search);
      }
      return finish(await env.ASSETS.fetch(request));
    }

    if (pathname === '/v') {
      const type = url.searchParams.get('p') ?? 'other';
      count(request, env, ['view', PAGE_TYPES.has(type) ? type : 'other']);
      return finish(new Response(PIXEL, { headers: { 'Content-Type': 'image/gif', 'Cache-Control': 'no-store' } }));
    }

    if (pathname === '/download-app') {
      const response = downloadRoute(request, url, env);
      if (response) return response;
      return downloadPage(url, await env.ASSETS.fetch(new URL('/download-app', request.url)));
    }
    if (pathname === '/dictionary/search') return searchPage(url, await env.ASSETS.fetch(new URL('/dictionary/search', request.url)));

    const route = pathname.match(/^\/(word|read|author)\/([^/]+)$/);
    if (route) {
      const id = trailingId(route[2]);
      if (id !== null) {
        if (route[1] === 'word') {
          const now = movedWords[id] ?? id;
          const word = words.get(now);
          if (word) return redirect(308, wordPath({ id: now, meaning: word.meaning }));
        } else if (route[1] === 'read') {
          if (articles[id]) return redirect(308, `/read/${articles[id]}`);
        } else {
          if (authors[id]) return redirect(308, `/author/${authors[id]}`);
          const moved = movedAuthors[id];
          if (moved && authors[moved]) return redirect(301, `/author/${authors[moved]}`);
          if (emptyAuthors.has(id)) return redirect(301, '/');
        }
      }
    }
    return notFound(request, env);
  },
};
