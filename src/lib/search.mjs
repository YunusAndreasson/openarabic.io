// The dictionary's search: docs/decisions/2026-11-01-dictionary-search.md. Everything folded here is a copy made to compare,
// and is never shown. No Node imports: the Worker uses this.
import { filed } from './words.mjs';

const MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const ARABIC = /[\u0600-\u06FF]/;

/** Arabic as people type it: no vowel marks, and one form for the letters most often typed as each other. */
export const foldArabic = (text) =>
  text.replace(MARKS, '').replace(/[أإآٱ]/g, 'ا').replace(/[ىی]/g, 'ي').replace(/ة/g, 'ه').replace(/ک/g, 'ك').trim();

const withoutThe = (text) => (text.length > 4 && text.startsWith('ال') ? text.slice(2) : text);
const LETTER = /[\p{L}\p{M}\p{N}]/u;

/** How near `text` is to what was asked: 0 is the thing itself, 4 a part of another word, null nothing. */
function nearness(text, wanted) {
  let best = null;
  if (text === wanted) return 0;
  for (let at = text.indexOf(wanted); at !== -1; at = text.indexOf(wanted, at + 1)) {
    const opens = at === 0 || !LETTER.test(text[at - 1]);
    const closes = at + wanted.length === text.length || !LETTER.test(text[at + wanted.length]);
    const rank = opens && closes ? (at === 0 ? 1 : 2) : opens ? 3 : 4;
    if (best === null || rank < best) best = rank;
  }
  return best;
}

/** `words` is [id, letters, meaning], most used first, so of two equal answers the one a reader meets more often leads. */
export function dictionary(words) {
  let index;
  return (query, limit) => {
    // Built on the first search an isolate answers, not when it starts: most of what this Worker does is redirects.
    index ??= words.map(([id, letters, meaning]) => ({ id, letters, meaning, arabic: withoutThe(foldArabic(letters)), english: filed(meaning) }));
    const isArabic = ARABIC.test(query);
    const wanted = isArabic ? withoutThe(foldArabic(query)) : filed(query);
    if (!wanted) return { hits: [], total: 0 };
    const ranks = [[], [], [], [], []];
    for (const entry of index) {
      const rank = nearness(isArabic ? entry.arabic : entry.english, wanted);
      if (rank !== null) ranks[rank].push(entry);
    }
    const found = ranks.flat();
    return { hits: found.slice(0, limit), total: found.length };
  };
}
