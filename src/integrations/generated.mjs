// Writes what the Worker bundles, from the same snapshot the pages read, before Vite starts.
import fs from 'node:fs';
import path from 'node:path';
import { transformSync } from 'esbuild';
import { indexSnapshot, loadSnapshot, snapshotFile } from '../lib/snapshot.mjs';
import { articleSlug, AUDIO, authorSlug, CATEGORIES } from '../lib/words.mjs';
import movedWords from '../data/moved-words.json' with { type: 'json' };

/** Where each word page that is gone sends its visitors: straight to a page that exists, also when its first successor has gone too. */
export function resolveMoved(moved, live) {
  return Object.fromEntries(
    Object.keys(moved).flatMap((id) => {
      const passed = new Set();
      let to = moved[id];
      while (to && !live.has(to) && !passed.has(to)) {
        passed.add(to);
        to = moved[to];
      }
      return live.has(to) && !live.has(Number(id)) ? [[id, to]] : [];
    }),
  );
}

/**
 * @param {import('../lib/rows').Snapshot} snapshot
 * @returns {import('../lib/rows').WorkerData}
 */
export function workerData(snapshot) {
  const site = indexSnapshot(snapshot);
  const withTexts = site.authorsWithTexts();
  const withTextIds = new Set(withTexts.map((author) => author.id));
  return {
    // Most used first: the order the dictionary's search breaks a tie by.
    words: site.qualifying.toSorted((a, b) => site.usage(b) - site.usage(a) || a.id - b.id).map((root) => [root.id, root.letters, root.meaning]),
    movedWords: resolveMoved(movedWords.moved, new Set(site.qualifying.map((root) => root.id))),
    articles: Object.fromEntries(site.published.map((article) => [article.id, articleSlug(article)])),
    authors: Object.fromEntries(withTexts.map((author) => [author.id, authorSlug(author)])),
    emptyAuthors: site.authors.filter((author) => !withTextIds.has(author.id)).map((author) => author.id),
    categories: Object.fromEntries(site.categoriesWithTexts().filter((category) => CATEGORIES[category.name]).map((category) => [category.id, category.name])),
  };
}

export const generated = () => ({
  name: 'openarabic-generated',
  hooks: {
    // Production only: the preview's site-wide noindex header goes. Nothing else in _headers changes.
    'astro:build:done': () => {
      if (process.env.OPENARABIC_PRODUCTION !== '1') return;
      const file = path.join(process.cwd(), 'dist/client/_headers');
      fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/^\/\*\s*\n[ \t]+X-Robots-Tag: noindex[ \t]*\n/m, ''));
    },
    'astro:route:setup': ({ route }) => {
      route.prerender = true;
    },
    'astro:config:setup': () => {
      const out = path.join(process.cwd(), 'src/generated/worker-data.json');
      fs.mkdirSync(path.dirname(out), { recursive: true });
      const file = snapshotFile();
      // A throwaway dev copy has no snapshot: it only ever renders `/`, and every redirect answers 404.
      const data = file ? workerData(loadSnapshot(file)) : { words: [], movedWords: {}, articles: {}, authors: {}, emptyAuthors: [], categories: {} };
      fs.writeFileSync(out, JSON.stringify(data));
      fs.writeFileSync(path.join(path.dirname(out), 'letters.json'), JSON.stringify(file ? indexSnapshot(loadSnapshot(file)).letters() : []));
      // The reader's one script: plain, external and deferred, minified here. Its page imports it by URL, so its name carries
      // its hash: a browser keeps it for good, and never runs an old one on a new page.
      const reader = fs.readFileSync(path.join(process.cwd(), 'src/scripts/reader.src.js'), 'utf8');
      fs.writeFileSync(path.join(process.cwd(), 'src/generated/reader.js'), transformSync(reader, { minify: true, target: 'esnext', define: { __AUDIO__: JSON.stringify(AUDIO) } }).code);
    },
  },
});
