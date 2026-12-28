// Run by every `pnpm ship` after its build, or by hand on one. Exercise the shipped HTML and Worker without contacting a store or recording visits.
import assert from 'node:assert/strict';
import { localWorker } from './ship/parity.mjs';

const serve = await localWorker();
const base = 'https://openarabic.io/download-app';
const tags = 'utm_source=facebook&utm_medium=social&utm_campaign=facebook-bio';
const tagged = base + '?' + tags + '&fbclid=discard&utm_source=duplicate&utm_term=%22unsafe';
const response = await serve(tagged);
assert.equal(response.status, 200);
assert.match(response.headers.get('cache-control') ?? '', /no-store/);
const body = await response.text();
for (const [platform, agent] of [['android', 'Android'], ['ios', 'iPhone']]) {
  const href = body.match(new RegExp(`href="(/download-app[?]to=${platform}[^"]*)"`))?.[1];
  assert.ok(href);
  const badge = new URL(href.replaceAll('&amp;', '&'), base);
  assert.equal(badge.search.slice(1), `to=${platform}&from=download&${tags}`);
  const manual = await serve(badge.href);
  const phone = await serve(tagged, { headers: { 'User-Agent': agent } });
  assert.equal(manual.status, 302);
  assert.equal(phone.status, 307);
  assert.equal(manual.headers.get('location'), phone.headers.get('location'));
  const store = new URL(manual.headers.get('location'));
  if (platform === 'android') assert.equal(store.searchParams.get('referrer'), tags);
  else assert.equal(store.searchParams.get('ct'), 'facebook-bio');
}
const clean = await serve(base + '?fbclid=discard');
assert.doesNotMatch(await clean.text(), /facebook-bio|fbclid=discard/);
const preview = await serve(tagged, { headers: { 'User-Agent': 'facebookexternalhit/1.1 Android' } });
assert.equal(preview.status, 200);
assert.match(await preview.text(), /property="og:image"/);
console.log('Manual badges and phone redirects agree. Untagged visits and Facebook previews checked.');
