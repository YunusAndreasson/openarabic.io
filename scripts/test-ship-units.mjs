#!/usr/bin/env node
// Every guard in `pnpm ship`, called directly on small fake builds: seconds, no site build and no network.
// scripts/test-ship-e2e.mjs proves the same guards are wired into a real run.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import sharp from 'sharp';
import { ASSETS, BUILT_CONFIG, LIVE_WORKER, OUTPUT, ROOT, sha256, ShipFailure, SOURCE_CONFIG, walk } from './ship/lib.mjs';
import { checkBuiltConfig, checkIndexable, checkNoindex, checkSourceConfig } from './ship/guard.mjs';
import { checkBudgets } from './ship/budgets.mjs';
import { checkClaims } from './ship/claims.mjs';
import { previewTarget, readPublished, rollbackCommandText, uploadCommand } from './ship/deploy.mjs';
import { look, smoke } from './ship/smoke.mjs';
import { canonical, fetchSnapshot, hashOf, readAnonKey, TABLES } from './ship/fetch.mjs';
import { prepareImages } from './ship/images.mjs';
import { compareSnapshots, MAX_TOUCHED_SENTENCES, writeReport } from './ship/compare.mjs';
import { validateSnapshot } from './ship/validate.mjs';
import { doctor, fixture } from './ship-test/fixture.mjs';
import { bucketOf, filed, wordSlug } from '../src/lib/words.mjs';
import { aroundWord, groupEntries, lettersMatch } from '../src/lib/snapshot.mjs';
import { dictionary } from '../src/lib/search.mjs';
import { resolveMoved } from '../src/integrations/generated.mjs';

let passed = 0;
const failures = [];
const check = (name, ok, detail = '') => {
  if (ok) passed += 1;
  else failures.push(`${name}${detail ? `: ${detail}` : ''}`);
};
const refuses = async (name, fn, pattern) => {
  try {
    await fn();
    check(name, false, 'nothing stopped it');
  } catch (error) {
    if (!(error instanceof ShipFailure)) check(name, false, error.stack);
    else check(name, pattern.test(error.message), error.message.slice(0, 200));
  }
};
const allows = async (name, fn) => {
  try {
    await fn();
    check(name, true);
  } catch (error) {
    check(name, false, error.message.slice(0, 300));
  }
};

// A fake project: just what the guards read.
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'openarabic-units-'));
let serial = 0;
const put = (root, file, text) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), text);
};
const HEAD = '<title>OpenArabic: Read the Classics</title>';
const page = (body = '', head = '') => `<!doctype html><html lang="en"><head>${HEAD}${head}</head><body>${body}</body></html>`;
function project(files = {}) {
  const root = path.join(TEMP, String((serial += 1)));
  for (const name of ['PRODUCT.md', 'DESIGN.md', 'docs/draft-copy.txt']) put(root, name, fs.readFileSync(path.join(ROOT, name), 'utf8'));
  put(root, `${ASSETS}/index.html`, page());
  for (const [file, text] of Object.entries(files)) put(root, file, text);
  return root;
}

// ---- The Worker's name, domain and routes
const BASE = { name: 'openarabic-site', workersDev: true };
const LIVE = ['openarabic.io'];
const sourceText = (text) => project({ [SOURCE_CONFIG]: text });
const source = (worker) => sourceText(`// openarabic.io is named in this comment, on purpose.\nexport default ${JSON.stringify({ worker })};\n`);
await allows('The real config passes, with --production', () => checkSourceConfig(ROOT, true));
await allows('The clean config passes, its comment naming the live domain', () => checkSourceConfig(source(BASE)));
await refuses('The live Worker name', () => checkSourceConfig(source({ ...BASE, name: LIVE_WORKER })), /names the Worker "openarabic-web"/);
await refuses('Any other name', () => checkSourceConfig(source({ ...BASE, name: 'other' })), /names the Worker "other"/);
await refuses('No name', () => checkSourceConfig(source({ workersDev: true })), /names the Worker "undefined"/);
await refuses('cloudflare.config.ts missing', () => checkSourceConfig(project()), /cloudflare\.config\.ts is missing/);
await refuses('A config that does not load', () => checkSourceConfig(sourceText('export default { worker: ')), /doesn't load/);
await refuses('A config with no Worker in it', () => checkSourceConfig(sourceText('export default {};')), /one plain object/);
await refuses('A function, which could carry another name per mode', () => checkSourceConfig(sourceText(`export default () => (${JSON.stringify({ worker: BASE })});`)), /never a function/);
await refuses('A function for the Worker alone', () => checkSourceConfig(sourceText(`export default { worker: () => (${JSON.stringify(BASE)}) };`)), /never a function/);
await refuses('A promise', () => checkSourceConfig(sourceText(`export default Promise.resolve(${JSON.stringify({ worker: BASE })});`)), /never a function or a promise/);
const changed = source(BASE);
await checkSourceConfig(changed);
put(changed, SOURCE_CONFIG, `export default ${JSON.stringify({ worker: { ...BASE, name: 'other' } })};`);
await refuses('A config changed after the first look', () => checkSourceConfig(changed), /names the Worker "other"/);
await refuses('workersDev off on a preview', () => checkSourceConfig(source({ ...BASE, workersDev: false })), /workersDev false/);
await refuses('workersDev off with no live domain, under --production', () => checkSourceConfig(source({ ...BASE, workersDev: false }), true), /workersDev false/);
await refuses('workersDev left out, with the live domain', () => checkSourceConfig(source({ name: BASE.name, domains: LIVE }), true), /workersDev undefined/);
await allows('workersDev off with the live domain, under --production', () => checkSourceConfig(source({ ...BASE, workersDev: false, domains: LIVE }), true));
await refuses('A service binding to the live Worker', () => checkSourceConfig(source({ ...BASE, env: { OLD: { type: 'worker', workerName: LIVE_WORKER } } })), /refers to the live Worker/);
await refuses('The live domain as a value', () => checkSourceConfig(source({ ...BASE, env: { SITE: { type: 'plain-text', value: 'https://openarabic.io' } } })), /mentions openarabic\.io/);
await refuses('The live domain as a value, with --production', () => checkSourceConfig(source({ ...BASE, domains: LIVE, env: { SITE: 'https://openarabic.io' } }), true), /mentions openarabic\.io at env\.SITE/);
await refuses('A route, on a preview', () => checkSourceConfig(source({ ...BASE, triggers: [{ type: 'fetch', pattern: 'example.com/*' }] })), /holds a route/);
await refuses('A route beside the live domain, with --production', () => checkSourceConfig(source({ ...BASE, domains: LIVE, triggers: [{ type: 'fetch', pattern: 'example.com/*' }] }), true), /holds a route/);
await allows('A schedule', () => checkSourceConfig(source({ ...BASE, triggers: [{ type: 'scheduled', schedule: '0 3 * * *' }] })));
await refuses('The live domain, without --production', () => checkSourceConfig(source({ ...BASE, domains: LIVE })), /holds a domain/);
await allows('The live domain, with --production', () => checkSourceConfig(source({ ...BASE, domains: LIVE }), true));
await refuses('Any other domain, even with --production', () => checkSourceConfig(source({ ...BASE, domains: ['example.com'] }), true), /holds a domain/);
await refuses('The live domain beside another, with --production', () => checkSourceConfig(source({ ...BASE, domains: [...LIVE, 'example.com'] }), true), /holds a domain/);
await refuses('The live domain with settings of its own, with --production', () => checkSourceConfig(source({ ...BASE, domains: [{ hostname: 'openarabic.io', production: true, previews: true }] }), true), /holds a domain/);
await refuses('The old Worker name, with --production', () => checkSourceConfig(source({ ...BASE, name: LIVE_WORKER, domains: LIVE }), true), /names the Worker "openarabic-web"/);

const CONTEXT = { isPreview: false, mode: 'production' };
const built = (worker, files = {}, buildContext = CONTEXT) => project({ [`${OUTPUT}/config.json`]: JSON.stringify({ buildContext }), [BUILT_CONFIG]: JSON.stringify(worker), ...files });
await allows('A clean built config passes', () => checkBuiltConfig(built(BASE)));
await refuses('A wrong name only in the built config', () => checkBuiltConfig(built({ ...BASE, name: LIVE_WORKER })), /Built config .*worker\.config\.json names the Worker "openarabic-web"/);
await refuses('A route only in the built config', () => checkBuiltConfig(built({ ...BASE, triggers: [{ type: 'fetch', pattern: 'x.example/*' }] })), /Built config .* holds a route/);
await refuses('A domain only in the built config', () => checkBuiltConfig(built({ ...BASE, domains: ['x.example'] })), /Built config .* holds a domain/);
await refuses('The live domain only in the built config', () => checkBuiltConfig(built({ ...BASE, env: { S: 'openarabic.io' } })), /mentions openarabic\.io/);
await refuses('A second Worker in the build', () => checkBuiltConfig(built(BASE, { [`${OUTPUT}/workers/other/worker.config.json`]: JSON.stringify(BASE) })), /also holds other/);
await refuses('Something to deploy beside the Worker', () => checkBuiltConfig(built(BASE, { [`${OUTPUT}/containers/x/container.config.json`]: '{}' })), /also holds containers/);
await refuses('A second build output version', () => checkBuiltConfig(built(BASE, { '.cloudflare/output/v2/config.json': '{}' })), /also holds v2/);
await refuses('A build made for a preview', () => checkBuiltConfig(built(BASE, {}, { isPreview: true, mode: 'production' })), /not a production build/);
await refuses('A build made in another mode', () => checkBuiltConfig(built(BASE, {}, { isPreview: false, mode: 'staging' })), /not a production build/);
await refuses('A built config that is not JSON', () => checkBuiltConfig(built(BASE, { [BUILT_CONFIG]: '{ "name": ' })), /isn't a JSON object/);
await refuses('No built config at all', () => checkBuiltConfig(project()), /is missing\. The build must produce one/);
await refuses('Upload refuses another name at the last step', () => uploadCommand({ file: 'x', name: LIVE_WORKER }), /Only "openarabic-site" may ship/);
// Anything more could build again, name a Worker or push past cf's own refusals: --force, --worker, --mode.
check('The upload command sends the checked files and holds no other option', uploadCommand({ file: BUILT_CONFIG, name: 'openarabic-site' }).join(' ') === 'deploy --prebuilt');

// ---- Noindex, both ways
const META = '<meta name="robots" content="noindex, nofollow" />';
const HEADERS = '/*\n  X-Robots-Tag: noindex\n';
const pages = (root) => [path.join(root, ASSETS, 'index.html')];
const preview = (headers, head) => project({ [`${ASSETS}/_headers`]: headers, [`${ASSETS}/index.html`]: page('', head) });
const previewOk = preview(HEADERS, META);
await allows('A preview with the header and the meta passes', () => checkNoindex(pages(previewOk), previewOk));
const noHeader = preview('# none\n', META);
await refuses('A preview with no header', () => checkNoindex(pages(noHeader), noHeader), /no "X-Robots-Tag: noindex"/);
const noMeta = preview(HEADERS, '');
await refuses('A preview with no meta', () => checkNoindex(pages(noMeta), noMeta), /no noindex meta/);
const liveOk = preview('/word/*\n  Cache-Control: public\n', '');
await allows('Production with neither passes', () => checkIndexable(pages(liveOk), liveOk));
const liveHeader = preview(HEADERS, '');
await refuses('Production with the header left on', () => checkIndexable(pages(liveHeader), liveHeader), /would take the site out of Google/);
const liveMeta = preview('', META);
await refuses('Production with the meta left on one page', () => checkIndexable(pages(liveMeta), liveMeta), /has a noindex meta on a production build/);

// ---- Budgets
const big = (bytes) => Array.from({ length: bytes }, (_, index) => ((index * 2654435761) % 4294967296).toString(36)).join('').slice(0, bytes);
const budget = (files) => checkBudgets(project(files));
await allows('A plain page passes', () => budget({ [`${ASSETS}/privacy.html`]: page() }));
await refuses('A 2 KB script on a word page', () => budget({ [`${ASSETS}/word/x-1.html`]: page(`<script>window.x='${big(4000)}'</script>`) }), /over its 0\.25 KB budget/);
await refuses('An external script on a 0 JS page', () => budget({ [`${ASSETS}/word/x-1.html`]: page('<script src="/a.js"></script>'), [`${ASSETS}/a.js`]: '1' }), /allows only the inline D7 check/);
await refuses('A third-party script', () => budget({ [`${ASSETS}/read/x-1.html`]: page('<script src="https://example.com/a.js"></script>') }), /third-party resource/);
await refuses('A third-party image', () => budget({ [`${ASSETS}/privacy.html`]: page('<img src="https://example.com/a.png">') }), /third-party resource/);
await refuses('Audio from another host', () => budget({ [`${ASSETS}/privacy.html`]: page('<audio preload="none" src="https://example.com/a.mp3"></audio>') }), /third-party resource/);
await refuses("Audio from the app's bucket that loads at once", () => budget({ [`${ASSETS}/privacy.html`]: page('<audio preload="metadata" src="https://kkmnzbeugdoajtzfjkxg.supabase.co/storage/v1/object/public/audio/a.mp3"></audio>') }), /third-party resource/);
await allows("Audio from the app's bucket, loading only on a press", () => budget({ [`${ASSETS}/privacy.html`]: page('<audio preload="none" src="https://kkmnzbeugdoajtzfjkxg.supabase.co/storage/v1/object/public/audio/a.mp3"></audio>') }));
await refuses('A script over the 1 KB reader budget', () => budget({ [`${ASSETS}/read/x-1.html`]: page('<script src="/r.js"></script>'), [`${ASSETS}/r.js`]: big(4000) }), /over the 1\.5 KB cap|over its 1\.25 KB budget/);
await refuses('A home page over 60 KB of JS', () => budget({ [`${ASSETS}/index.html`]: page(`<script>window.x='${big(120000)}'</script>`) }), /\/ \(home\) ships [\d.]+ KB of JS gzip, over its 60\.00 KB/);
await refuses('CSS over 12 KB on another page', () => budget({ [`${ASSETS}/privacy.html`]: page(`<style>${big(30000)}</style>`) }), /over the 12\.00 KB budget/);
await refuses('Fonts over the first-view budget', () => budget({ [`${ASSETS}/privacy.html`]: page('<style>@font-face{src:url(/f.woff2)}</style>'), [`${ASSETS}/f.woff2`]: Buffer.alloc(120000) }), /over the 110\.00 KB first-view budget/);
await allows('A reader page\'s styles count as CSS, not as its text', () => budget({ [`${ASSETS}/read/styled-1.html`]: page(`${big(9000)}<style>${big(12000)}</style>`) }));
await refuses('A glossary over 25 KB', () => budget({ [`${ASSETS}/gl/1.json`]: big(40000) }), /glossary brotli/);
await refuses('A reader page over 12 KB of text and markup', () => budget({ [`${ASSETS}/read/x-1.html`]: page(big(20000)) }), /over the 12\.00 KB reader budget/);
await refuses('A 26 MiB asset', () => budget({ [`${ASSETS}/big.bin`]: Buffer.alloc(26 * 1024 * 1024) }), /over the 25 MiB limit/);

// ---- Claims
const claims = (body, head = '', extra = {}) => checkClaims(project({ [`${ASSETS}/index.html`]: page(body, head), ...extra }));
await allows('Ledger sentences pass', () => claims('<p>Free. No ads. No subscription.</p><p lang="ar" dir="rtl">وَإِذَا</p>'));
await allows('Stored text needs no tracing', () => claims('<p data-stored>Any stored sentence.</p>'));
await refuses('A sentence that traces to nothing', () => claims('<p>Our app changes lives.</p>'), /traces to nothing[\s\S]*"Our app changes lives\."/);
await refuses('A ledger sentence with an added tail', () => claims('<p>Free. No ads. No subscription. Today only.</p>'), /traces to nothing[\s\S]*"Today only\."/);
await refuses('English inside an Arabic run', () => claims('<div lang="ar"><p lang="en">Our app changes lives.</p></div>'), /traces to nothing/);
await refuses('A draft word does not clear part of a longer word', () => claims('<p>Contactless</p>'), /traces to nothing[\s\S]*"Contactless"/);
await refuses('An untraced aria-label', () => claims('<main aria-label="Made up label"></main>'), /traces to nothing[\s\S]*"Made up label"/);
await refuses('"native audio"', () => claims('<p>Hear native audio.</p>'), /Banned phrases[\s\S]*"native audio"/);
await refuses('"native audio" in an alt', () => claims('<img src="data:," alt="native audio">'), /Banned phrases/);
await refuses('"Native Audio" split across a tag', () => claims('<p>Native <b>Audio</b></p>'), /Banned phrases/);
await refuses('A banned phrase in the description', () => claims('', '<meta name="description" content="With native audio">'), /Banned phrases/);
await refuses('A banned phrase in stored text', () => claims('<p data-stored>Hear native audio.</p>'), /Banned phrases/);
await refuses('A banned phrase in a stored description', () => claims('', '<meta name="description" data-stored content="With native audio">'), /Banned phrases/);
await refuses('A banned phrase listed as draft stays banned', () => claims('<p>Hear native audio.</p>', '', { 'docs/draft-copy.txt': 'Hear native audio.\n' }), /Banned phrases/);
await refuses('"i+1" in copy', () => claims('<p>Input at i+1.</p>'), /Banned phrases[\s\S]*"i\+1"/);
await refuses('A banned phrase in a text file', () => claims('', '', { [`${ASSETS}/note.txt`]: 'free forever\n' }), /"free forever"/);
await refuses('"side by side" in our own copy', () => claims('<p>side by side</p>'), /Banned phrases[\s\S]*"side by side"/);
await allows('"side by side" in a stored grammar note', () => claims('<p data-stored>Two nouns side by side.</p>'));
await allows('"side by side" on the book page', () => checkClaims(project({ [`${ASSETS}/books/al-fawaid.html`]: page('<p>The Arabic and English sit side by side, and the English keeps to the Arabic word order, so you can follow the original phrase by phrase. The PDF is free to share.</p>') })));
await allows('A template around stored text', () => claims('<p>Texts by Someone | OpenArabic</p>'));
await refuses('A template must match the whole string', () => claims('<p>Texts by Someone | OpenArabic, the best app</p>'), /traces to nothing/);

// ---- Deploy records and targets
const PREVIEW = 'https://openarabic-site.acc.workers.dev';
check('One preview URL is the target', previewTarget([PREVIEW]) === PREVIEW);
check('A preview refuses any other target', previewTarget([PREVIEW, 'openarabic.io (custom domain)']) === null);
check("Production checks the live domain, by cf's label", previewTarget([PREVIEW, 'openarabic.io (custom domain)'], true) === 'https://openarabic.io');
check('Production with workers.dev off still has somewhere to check', previewTarget(['openarabic.io (custom domain)'], true) === 'https://openarabic.io');
check('Production before the domain is attached checks workers.dev', previewTarget([PREVIEW], true) === PREVIEW);
check('Production refuses another domain', previewTarget([PREVIEW, 'example.com (custom domain)'], true) === null);
check('Two workers.dev URLs are refused', previewTarget([PREVIEW, 'https://openarabic-site.other.workers.dev']) === null);
check('Another Worker on workers.dev is refused', previewTarget(['https://openarabic-web.acc.workers.dev'], true) === null);
await allows('The committed .ship/published names openarabic-site and real version ids', () => readPublished());
const undo = rollbackCommandText({ workerVersion: '11111111-2222-4333-8444-555555555555' }, 'pnpm ship:rollback to abc');
check('A rollback names openarabic-site and one version at 100%, and nothing else', undo === `cf workers deployments create --worker openarabic-site --body '{"strategy":"percentage","versions":[{"version_id":"11111111-2222-4333-8444-555555555555","percentage":100}],"annotations":{"workers/message":"pnpm ship:rollback to abc"}}'`, undo);

// ---- Smoke
const answer = (status, headers, body = '') => async () => new Response(body, { status, headers });
const noindexBody = '<meta name="robots" content="noindex"><p>x</p>';
check('Smoke: a good preview', (await look('https://x', { fetchImpl: answer(200, { 'x-robots-tag': 'noindex' }, noindexBody) })).length === 0);
check('Smoke: a preview with no header', (await look('https://x', { fetchImpl: answer(200, {}, noindexBody) })).some((p) => /no "X-Robots-Tag/.test(p)));
check('Smoke: a preview with no meta', (await look('https://x', { fetchImpl: answer(200, { 'x-robots-tag': 'noindex' }, '<p></p>') })).some((p) => /no noindex meta/.test(p)));
check('Smoke: a cookie', (await look('https://x', { fetchImpl: answer(200, { 'x-robots-tag': 'noindex', 'set-cookie': 'a=b' }, noindexBody) })).some((p) => /sets a cookie/.test(p)));
check('Smoke: a good production', (await look('https://x', { production: true, fetchImpl: answer(200, {}, '<p></p>') })).length === 0);
check('Smoke: production still with the header', (await look('https://x', { production: true, fetchImpl: answer(200, { 'x-robots-tag': 'noindex' }, '<p></p>') })).some((p) => /still says/.test(p)));
check('Smoke: production still with the meta', (await look('https://x', { production: true, fetchImpl: answer(200, {}, noindexBody) })).some((p) => /still has a noindex meta/.test(p)));
check('Smoke: another build', (await look('https://x', { expectedSha: 'a'.repeat(64), fetchImpl: answer(200, { 'x-robots-tag': 'noindex' }, noindexBody) })).some((p) => /expected build/.test(p)));
check('Smoke: gives up after its attempts', (await smoke('https://x', { attempts: 2, waitMs: 1, fetchImpl: answer(500, {}) })).ok === false);

// ---- Compare and validate
const inColumns = (db) => Object.fromEntries(Object.keys(TABLES).map((table) => [table, db[table].map((row) => Object.fromEntries(TABLES[table].map((column) => [column, row[column]])))]));
const snap = (db) => ({ format: 1, tables: inColumns(db), restricted: ['word_types'], rating: { store: 'us', average: 5 } });
const base = snap(fixture());
const edited = (change) => {
  const db = fixture();
  change(db);
  return snap(db);
};
const compared = (change) => compareSnapshots(base, edited(change));
check('Unchanged data', compareSnapshots(base, snap(fixture())).status === 'unchanged');
check('No baseline is held', compareSnapshots(null, base).status === 'held');
for (const [name, change, pattern] of [
  ['Changed sentences over the limit', doctor.changedSentences(MAX_TOUCHED_SENTENCES + 1), /touches \d+ existing sentences/],
  ['A changed attribution', doctor.attributionOnArticle, /Attribution changed/],
  ['A changed work name', (db) => { db.articles[0].book = 'Another Work'; }, /Attribution changed/],
  ['A changed author name', doctor.attributionOnAuthor, /Attribution changed/],
  ['One letter in the story line', doctor.oneLetterIn7106, /Protected content changed/],
  ['A word row of the story line', (db) => { db.sentence_words.find((w) => w.sentence_id === 7106).english = 'other'; }, /Protected content changed/],
  ['Unpublishing', (db) => { db.articles[1].published = false; }, /`published` changed/],
  ['A changed media URL', (db) => { db.roots[3].audio_url = 'other.mp3'; }, /A media URL changed/],
  ['A row count falling over 1%', (db) => { db.roots.splice(2, 4); }, /fell from 300 to 296/],
  ['A new word type id', (db) => { db.sentence_words[0].word_type_id = 77; }, /new since the baseline/],
]) {
  const result = compared(change);
  check(`Held: ${name}`, result.status === 'held' && result.reasons.some((reason) => pattern.test(reason)), result.reasons.join(' | '));
}
check('Changed sentences at the limit publish', compared(doctor.changedSentences(MAX_TOUCHED_SENTENCES)).status === 'publish');
check('A new article publishes, as growth', compared(doctor.newArticle).status === 'publish' && compared(doctor.newArticle).growth.articles === 1);
check("The spike's edit publishes", compared(doctor.spikeEdit).status === 'publish');
const noBook = fixture();
const withoutBook = snap(noBook);
for (const row of withoutBook.tables.articles) delete row.book;
const newColumn = compareSnapshots(withoutBook, base);
check('A column the baseline never had holds nothing, and is named', newColumn.status === 'publish' && newColumn.changes.length === 0 && newColumn.newColumns.includes('articles.book'));
const reportRoot = project();
const reportFile = writeReport(compared(doctor.spikeEdit), { hash: 'h', baselineHash: 'b' }, reportRoot);
check('The report lists field changes', /\| roots \| 14553 \| meaning \|/.test(fs.readFileSync(path.join(reportRoot, reportFile), 'utf8')));
check('Validate: clean', validateSnapshot(base).problems.length === 0);
check('Validate: a broken foreign key', validateSnapshot(edited(doctor.brokenForeignKey)).problems.length > 0);
const missing = snap(fixture());
delete missing.tables.roots;
check('Validate: a missing table', /Table roots is missing/.test(validateSnapshot(missing).problems.join(' ')));
check('Validate: a word form emptied since the baseline', /word_form was emptied/.test(validateSnapshot(edited((db) => { db.sentence_words[0].word_form = ''; }), base).problems.join(' ')));

// ---- Fetch, against a fake Supabase
process.env.OPENARABIC_ANON_KEY = `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(JSON.stringify({ role: 'anon', ref: 'kkmnzbeugdoajtzfjkxg' })).toString('base64url')}.NOTREAL`;
const small = () => {
  const db = fixture();
  return { ...db, roots: db.roots.slice(0, 3), article_sentences: db.article_sentences.slice(0, 3), sentence_words: db.sentence_words.slice(0, 3), articles: db.articles.slice(0, 3) };
};
function fakeSupabase(mode = {}) {
  const db = small();
  const methods = new Set();
  const counts = {};
  const impl = async (input, init = {}) => {
    const url = new URL(input);
    methods.add(init.method ?? 'GET');
    if (url.hostname === 'itunes.apple.com') return new Response(JSON.stringify({ results: [{ averageUserRating: 4.96 }] }));
    const table = url.pathname.split('/').pop();
    const rows = db[table] ?? [];
    if (mode.gone === table) return new Response('{}', { status: 404 });
    if (mode.refused === table) return new Response('{}', { status: 401 });
    if (init.method === 'HEAD') {
      counts[table] = (counts[table] ?? 0) + 1;
      return new Response(null, { headers: { 'content-range': `*/${rows.length + (mode.moving === table ? counts[table] : 0)}` } });
    }
    const after = Number(url.searchParams.get('id').slice(3));
    const columns = url.searchParams.get('select').split(',');
    let page = rows.filter((row) => row.id > after);
    if (mode.truncated === table) page = page.slice(0, -1);
    if (mode.emptied === table) page = [];
    if (mode.repeated === table) page = [...page, ...page];
    return new Response(JSON.stringify(page.map((row) => Object.fromEntries(columns.filter((c) => c !== mode.dropped).map((column) => [column, row[column]])))));
  };
  return { impl, methods };
}
const fetchRoot = project();
const fetchNow = (mode) => fetchSnapshot({ fetchImpl: fakeSupabase(mode).impl, root: fetchRoot, gapMs: 0 });
const first = await fetchNow();
const second = await fetchNow();
check('Two fetches of unchanged data give the same hash', first.hash === second.hash);
check('The snapshot is named by the hash of its bytes', hashOf(canonical(first.snapshot)) === first.hash);
check('The key is in no saved file', !fs.readFileSync(first.file, 'utf8').includes('NOTREAL'));
const reader = fakeSupabase();
await fetchSnapshot({ fetchImpl: reader.impl, root: fetchRoot, gapMs: 0 });
check('Only GET and HEAD are ever sent', [...reader.methods].every((method) => method === 'GET' || method === 'HEAD'));
for (const [name, mode, pattern] of [
  ['A truncated page', { truncated: 'roots' }, /truncated page/],
  ['A repeated page', { repeated: 'roots' }, /repeated or out-of-order/],
  ['A dropped column', { dropped: 'book' }, /not the expected set/],
  ['A count moving during the read', { moving: 'roots' }, /during the fetch, twice/],
  ['A deleted table', { gone: 'roots' }, /deleted table/],
  ['A refused key', { refused: 'roots' }, /PERMISSION FINDING/],
  ['A table emptied', { emptied: 'roots' }, /a truncated page|returned 0 rows/],
]) {
  const failed = await fetchNow(mode).then(() => null, (error) => error);
  check(`Fetch fails: ${name}`, failed instanceof ShipFailure && pattern.test(failed.message), failed?.message?.slice(0, 160));
}
process.env.OPENARABIC_ANON_KEY = `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(JSON.stringify({ role: 'service_role', ref: 'kkmnzbeugdoajtzfjkxg' })).toString('base64url')}.NOTREAL`;
await refuses('A service key is refused, without saying what it was', () => readAnonKey(), /its role is "service_role"/);

// ---- Rules URLs and the reader depend on
check('A word slug keeps its shape', wordSlug({ id: 14553, meaning: 'Anas' }) === 'anas-14553');
check('A slug falls back when the meaning has no ASCII', wordSlug({ id: 7, meaning: 'كتاب' }) === 'word-7');
check('"to bring" files under B', bucketOf('to bring') === 'b');
check('Matching letters with different marks match', lettersMatch('كتاب', [{ word_form: 'كِتَابٌ' }]));
check('Different letters do not match', !lettersMatch('كتاب', [{ word_form: 'كنز' }]));
check('Empty word rows do not match', !lettersMatch('كتاب', [{ word_form: '' }]));
const marked = aroundWord('قرأتُ الكِتَابَ، ثم نمتُ', 'الْكِتَابَ');
check('A word is marked in its sentence, its comma outside, and the sentence is as stored', marked?.[1] === 'الكِتَابَ' && marked.join('') === 'قرأتُ الكِتَابَ، ثم نمتُ', JSON.stringify(marked));
check('A word that stands twice is not marked', aroundWord('كتاب بعد كتاب', 'كتاب') === null);
check('A word that is not there is not marked', aroundWord('قرأت شيئا', 'كتاب') === null);
check('"The" alone is filed as itself', filed('the') === 'the' && filed('The book') === 'book');
const long = Array.from({ length: 80 }, (_, id) => ({ id, meaning: id < 50 ? 'to back' : 'a bell' }));
check('A long letter is parted by first two letters', groupEntries(long).map((group) => `${group.key}${group.entries.length}`).join() === 'ba50,be30');
check('A short letter is one part', groupEntries(long.slice(0, 5)).length === 1);

// ---- The dictionary's search
const find = dictionary([[1, 'الْكِتَابُ', 'the book'], [2, 'دَفْتَر', 'notebook'], [3, 'كُتُب', 'books'], [4, 'صَلَاة', 'prayer'], [5, 'إِبْرَاهِيم', 'Abraham'], [6, 'كِتَاب', 'book'], [7, 'عَلَى', 'upon']]);
const ids = (query, limit = 40) => find(query, limit).hits.map((hit) => hit.id).join();
check('Search: the word itself, then words that begin with it, then the rest', ids('book') === '1,6,3,2', ids('book'));
check('Search: "to", "a" and "the" are not part of the word', ids('the book') === '1,6,3,2');
check('Search: Arabic without its marks, with or without the article', ids('كتاب') === '1,6' && ids('الكتاب') === '1,6', ids('كتاب'));
check('Search: alef, yāʾ and tāʾ marbūṭa as people type them', ids('ابراهيم') === '5' && ids('صلاه') === '4' && ids('علي') === '7');
check('Search: only marks or spaces find nothing', ids('َ') === '' && ids(' ') === '');
check('Search: a cut list knows how many there were', find('book', 2).hits.length === 2 && find('book', 2).total === 4);

// ---- Word pages that are gone
const movedTo = (moved) => JSON.stringify(resolveMoved(moved, new Set([1, 2])));
check('A page that is gone goes to the word that took over', movedTo({ 9: 1 }) === '{"9":1}');
check('It goes straight to the last one when its successor has gone too', movedTo({ 8: 9, 9: 2 }) === '{"8":2,"9":2}', movedTo({ 8: 9, 9: 2 }));
check('It goes nowhere when no page is left, or in a circle', movedTo({ 8: 9, 6: 7, 7: 6 }) === '{}');
check('A page that is back is not sent away', movedTo({ 1: 2 }) === '{}');

// ---- The Worker's answers that URL parity can't see: what it counts, what it passes to the stores, and the audio's bytes
const workerFile = path.join(TEMP, 'worker.mjs');
await build({
  entryPoints: [path.join(ROOT, 'src/worker.ts')], outfile: workerFile, bundle: true, format: 'esm', minifySyntax: true, logLevel: 'error',
  define: { __OA_PRODUCTION__: 'true', 'import.meta.env.DEV': 'false' },
  plugins: [{
    name: 'no-data',
    setup(builder) {
      builder.onResolve({ filter: /worker-data\.json$/ }, () => ({ path: 'worker-data', namespace: 'no-data' }));
      builder.onLoad({ filter: /.*/, namespace: 'no-data' }, () => ({ loader: 'json', contents: '{"words":[],"movedWords":{},"articles":{},"authors":{},"emptyAuthors":[],"categories":{}}' }));
    },
  }],
});
const { default: worker } = await import(pathToFileURL(workerFile).href);
const TRACK = Uint8Array.from({ length: 200 }, (_, index) => index);
async function asked(route, headers = {}, method = 'GET') {
  const counted = [];
  const env = { COUNTS: { writeDataPoint: (point) => counted.push(point.blobs.join(' ')) }, ASSETS: { fetch: async (request) => new Response(request.method === 'HEAD' ? null : TRACK) } };
  const response = await worker.fetch(new Request(`https://openarabic.io${route}`, { method, headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64)', ...headers } }), env, {});
  return { response, counted: counted.join() };
}
const same = (name, got, wanted) => check(name, JSON.stringify(got) === JSON.stringify(wanted), `got ${JSON.stringify(got)}, wanted ${JSON.stringify(wanted)}`);

const AD = 'utm_source=google&utm_medium=cpc&utm_campaign=gs-open-arabic-se-01';
const COUNTED = [
  ['/download-app?to=ios&from=word', 'tap ios word'],
  [`/download-app?to=android&from=read&${AD}`, 'tap android read google gs-open-arabic-se-01'],
  ['/download-app?to=ios&from=someone@example.com&utm_source=google&utm_medium=cpc&utm_campaign=other', 'tap ios none'],
  ['/download-app?utm_source=instagram&utm_campaign=bio', 'redirect ios none instagram bio', 'iPhone'],
  ['/download-app?utm_source=a%20b', 'redirect android none none none', 'Android'],
  ['/v?p=word', 'view word'],
  ['/v?p=/word/anas-14553', 'view other'],
  ['/v?p=word', '', 'Googlebot/2.1'],
  [`/download-app?to=ios&${AD}`, '', 'facebookexternalhit/1.1 iPhone'],
];
same('The Worker counts a tap, a phone sent on and a view, by known names only, and never a crawler', await Promise.all(COUNTED.map(async ([route, , agent]) => (await asked(route, agent && { 'user-agent': agent })).counted)), COUNTED.map(([, wanted]) => wanted));

const storeOf = async (route) => new URL((await asked(route)).response.headers.get('location')).searchParams;
const unsafe = `utm_source=%22x&utm_campaign=${'c'.repeat(40)}&utm_term=${'t'.repeat(101)}&fbclid=1`;
same('A store link carries only safe campaign tags, and Apple gets at most 30 characters', [(await storeOf(`/download-app?to=android&${unsafe}`)).get('referrer'), (await storeOf(`/download-app?to=ios&${unsafe}`)).get('ct')], [`utm_campaign=${'c'.repeat(40)}`, 'c'.repeat(30)]);

const RANGES = [['bytes=0-1', 206, 'bytes 0-1/200', '0,1'], ['bytes=198-', 206, 'bytes 198-199/200', '198,199'], ['bytes=-2', 206, 'bytes 198-199/200', '198,199'], ['bytes=199-500', 206, 'bytes 199-199/200', '199'], ['bytes=200-', 416, 'bytes */200', '']];
same('Audio answers a byte range with exactly those bytes, and refuses one past the end', await Promise.all(RANGES.map(async ([range]) => {
  const { response } = await asked('/_astro/track.mp3', { range });
  return [range, response.status, response.headers.get('content-range'), new Uint8Array(await response.arrayBuffer()).join()];
})), RANGES);
same('A HEAD for audio ignores the range', (await asked('/_astro/track.mp3', { range: 'bytes=0-1' }, 'HEAD')).response.status, 200);

// ---- Article pictures
const pictures = path.join(TEMP, 'pictures');
const stored = 'https://example.com/story.webp';
fs.mkdirSync(path.join(pictures, '.ship/images'), { recursive: true });
fs.mkdirSync(path.join(pictures, 'public/img'), { recursive: true });
fs.writeFileSync(path.join(pictures, '.ship/images', sha256(stored).slice(0, 16)), await sharp({ create: { width: 400, height: 300, channels: 3, background: '#888' } }).png().toBuffer());
for (const left of ['00ddb37ad7886441-320.webp', '00ddb37ad7886441-og.jpg', 'note.txt']) fs.writeFileSync(path.join(pictures, 'public/img', left), '');
const made = await prepareImages({ tables: { articles: [{ published: true, image_url: stored }] } }, pictures);
same('Pictures no published article uses leave the build, and nothing else does', [made.removed, made.fetched, fs.readdirSync(path.join(pictures, 'public/img')).sort()], [2, 0, [`${sha256(stored).slice(0, 16)}-320.webp`, `${sha256(stored).slice(0, 16)}-og.jpg`, 'manifest.json', 'note.txt'].sort()]);

// ---- Rules for the source itself
const { dependencies, devDependencies } = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const loose = Object.entries({ ...dependencies, ...devDependencies }).filter(([, version]) => !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version));
check('Every dependency is pinned to an exact version', loose.length === 0, loose.map(([name, version]) => `${name} ${version}`).join(', '));
const islands = walk(path.join(ROOT, 'src')).filter((file) => /\.(astro|ts|mjs)$/.test(file) && /\sclient:[a-z]+|ClientRouter|astro:transitions/.test(fs.readFileSync(file, 'utf8')));
check('No island and no client router: a page gets plain HTML and at most a small plain script', islands.length === 0, islands.map((file) => path.relative(ROOT, file)).join(', '));

fs.rmSync(TEMP, { recursive: true, force: true });
for (const failure of failures) console.log(`FAIL ${failure}`);
console.log(`${passed}/${passed + failures.length} unit checks passed.`);
process.exit(failures.length > 0 ? 1 : 0);
