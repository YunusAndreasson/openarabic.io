#!/usr/bin/env node
// Run after a correction that leaves entries without words, before the publish that drops their pages:
// `node scripts/moved-words.mjs <published snapshot hash> <new snapshot hash>`. Each page that goes gets the entry most
// of its words open now, in src/data/moved-words.json. Lines already there are kept, so a settled tie stays settled.
import fs from 'node:fs';
import { indexSnapshot, loadSnapshot } from '../src/lib/snapshot.mjs';

const FILE = 'src/data/moved-words.json';
const [before, after] = process.argv.slice(2).map((hash) => indexSnapshot(loadSnapshot(`.ship/snapshots/${hash}.json`)));
const live = new Map(after.qualifying.map((root) => [root.id, root]));
const opens = new Map(after.words.map((word) => [word.id, word.root_id]));
const words = Map.groupBy(before.words, (word) => word.root_id);
const saved = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const show = (root) => `${root.id} ${root.letters} "${root.meaning}"`;
let added = 0;

for (const root of before.qualifying) {
  if (live.has(root.id) || saved.moved[root.id]) continue;
  const targets = Map.groupBy(words.get(root.id).map((word) => opens.get(word.id)).filter((id) => live.has(id)), (id) => id);
  const [first, second] = [...targets].toSorted((a, b) => b[1].length - a[1].length || a[0] - b[0]);
  if (!first) {
    console.log(`NOWHERE ${show(root)}`);
    continue;
  }
  if (second?.[1].length === first[1].length) console.log(`TIE ${show(root)}: ${[...targets.keys()].map((id) => show(live.get(id))).join(' or ')}`);
  saved.moved[root.id] = first[0];
  added += 1;
}
fs.writeFileSync(FILE, `${JSON.stringify(saved, null, 1)}\n`);
console.log(`${added} added, ${Object.keys(saved.moved).length} in ${FILE}.`);
