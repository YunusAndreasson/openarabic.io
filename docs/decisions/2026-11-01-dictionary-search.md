# Dictionary search, 2026-11-01

The plan's gap: `/dictionary/search` exists on the live site, word pages are static, and the budget is 0 JS. `AGENTS.md` asks for a decision record for any new on-demand route.

**Decision:** a plain GET form to the Worker, which searches an index bundled into its own code and fills the prerendered `/dictionary/search` file. No Supabase read, no script, `noindex` as today.

| Question | Answer |
|---|---|
| What it searches | Every word with a page: its stored meaning, and for an Arabic query its letters with marks removed. That bare copy is for comparing only and is never shown |
| Results | Exact meaning first, then starts-with, then contains, 40 at most, as on the old site |
| Bundle | 13,627 entries, 766 KB in `dist/server/entry.mjs`, which is also the redirect table, so it costs nothing extra |
| Freshness | The index is built from the same snapshot as the pages |

**Measured on the preview, 2026-11-01, by `wrangler tail`:** CPU 1 to 7 ms with one 18 ms outlier across 11 requests, so p50 about 2 ms against the plan's limit of 10. A few requests from one place. Live usage is unknown, since GA4 was never read.

**Changed on 2026-12-23** (`docs/decisions/2026-12-23-content-pass.md`): `src/lib/search.mjs` ranks the word itself, then whole words, then beginnings, then parts of words, and the most used first among equals. An Arabic query matches with or without the article, and across the alef forms, yāʾ and tāʾ marbūṭa. The page says so when it shows 40 of more. A search took 1 to 6 ms in Node on this machine, and the first one 31 ms because it builds the index. CPU on the Worker has not been measured since.
