# Word pages that are gone send visitors to the basic word

2026-12-25. The dictionary correction of that day made 7,019 words in the texts open their basic entry: "his hand" now opens "hand". A word page exists only for an entry with words in the texts, so 4,450 pages went and 197 came: 13,627 became 9,374. Search engines still held the old addresses. The owner asked for redirects the same day.

## Decision

- **Status:** 308, one hop, to the page of the entry that took over. The same answer as a stale slug, in the same branch of `src/worker.ts`, so there is no new on-demand route.
- **Which page:** the entry that most of the old entry's words open now. In 13 cases two entries tied, and a person chose by the old page's meaning.
- **Where it lives:** `src/data/moved-words.json`, by entry id. The build leaves out a line whose target has no page, and follows a line whose target has moved on.
- **No target:** still a real 404. None of the 4,450 lacks one.

## Next time

After a correction that leaves entries without words, and before its publish: `node scripts/moved-words.mjs <published hash> <new hash>`. It adds the pages that go, keeps the lines already there, and prints ties to settle by hand. The hashes are in `.ship/published` and in the held run's report.

`scripts/ship/parity.mjs` asks for every one of these addresses, on the build and again after the upload.
