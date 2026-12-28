# Content pages pass, 2026-12-23

The owner asked for a better web experience in the most modern patterns, in code, UI and UX. The home page had its pass on 2026-12-21 and 22. This is the same for the 13,900 pages behind it: reader, word, dictionary, category, author, book, download and small pages.

## What changed

| Page | Now |
|---|---|
| All | Library and Dictionary in the header. Every link is fetched while a pointer rests on it. Each page loads only the styles it uses |
| Reader | The text's picture opens the page behind the bar. The word card shows the word in its colours and has round controls. "Hide translation", a reading line, themed audio, the other lines dim while a word is open |
| Word | Word and meaning on one line from 40rem, stacked on a phone, both sounds side by side, the word marked in its example, the example's own recording |
| Dictionary | Printed-dictionary order, parts by first two letters with a row of links that stays, 7 or 14 letters across. Search forgives alef, yāʾ and tāʾ marbūṭa, ranks whole words first and the most used first among equals, and says when it shows 40 of more |
| Lists | Four across on a laptop, a level filter, right-sized covers that grow into their page |

## Measured

Chromium, phone 390×664, 4x CPU, slow 4G, medians of 11 loads each, taken in turn: the build of 2026-12-22 against this one.

| Page | First paint, ms | Largest paint, ms | Blocked, ms | Bytes, KB |
|---|---|---|---|---|
| Home | 788 → 508 | 804 → 836 | 104 → 90 | 307 → 306 |
| Reader, 28 lines | 744 → 560 | 1012 → 712 | 0 → 11 | 157 → 138 |
| Reader, long | 812 → 656 | 1396 → 1292 | 0 → 0 | 218 → 173 |
| Word | 676 → 444 | 676 → 444 | 0 → 0 | 133 → 131 |
| Dictionary | 788 → 532 | 788 → 532 | 124 → 169 | 118 → 117 |
| A long dictionary letter, B | 1244 → 464 | 1244 → 464 | 516 → 35 | 128 → 127 |
| Category, 43 texts | 664 → 432 | 1320 → 716 | 0 → 0 | 518 → 340 |
| Author, 80 texts | 680 → 408 | 680 → 408 | 0 → 0 | 343 → 253 |
| Download | 652 → 376 | 652 → 376 | 0 → 0 | 198 → 196 |

The home page's photograph lands about 30 ms later, and its words 280 ms sooner. The lab has no prefetch, which is what a visitor who follows a link feels.

**The page is drawn before its fonts, so the stand-ins have to fit.** With the styles inside the page, the first try moved word pages by up to 0.30 when Amiri came. Scaled stand-ins, one phone layout for the word and a line of its own for author and book brought 60 word pages to 0.03 at most. Of 90 texts, the median is 0.01, the 75th percentile 0.08 and the worst 0.12, on a first visit over a slow connection: an Arabic line that breaks in another place moves what is under it. 0.1 is the usual limit for good.

## Decisions

- **No new script.** The filter is radio buttons and `:has()`, the jump row is links, the reading line and the card's place are CSS, the translation control is a checkbox. The reader's script was rewritten in current syntax and stays under 1 KB.
- **The reader's script has its hash in its name.** It was `/reader.js`, which a browser could keep past a change of the page's markup.
- **Prefetch, never prerender.** A prerendered page would ask for the view pixel and count a view nobody made. `/download-app`, search and PDFs are left out.
- **Styles go inside each page** (`inlineStylesheets: 'always'`). As files they cost a round trip before anything was drawn. A page grows by 4 KB, and a repeat visit loses the cached file. The reader's HTML limit counts text and markup only; its styles have their own.
- **Styles are in one shared file and eight small ones** imported by what uses them. Their order in a page isn't fixed, so no rule may win only by coming later.
- **`content-visibility` on long letters and long lists.** A letter's height is worked out from its word count, so the scroll bar and the row of links are right from the start.
- **Not AVIF.** 27% smaller than WebP here, but over 20 minutes to make the set. A 480px width saves more.
- **Not a play button of our own on static pages.** A native control narrowed to its button showed a menu instead of Play in Chromium.
- **"Hide translation" blurs the English and, with the script, takes it from a screen reader** (`aria-hidden`). Without the script a screen reader still reads it.
- **Where a browser can't place the card by its word** (Safari 18), it docks at the bottom and the script lifts the word clear of it.

## Found in Safari's engine

The home page's first screen was blank there under the photograph: no headline, no store buttons. The build of 2026-12-22, which is live, has it too. WebKit painted the photograph, which moves with the scroll, over the plain text in front of it. `.hero-inner` now has a layer of its own. Seen in WebKitGTK 2.54.5; whether iPhones show it was not checked. `scripts/check-webkit.mjs` reads the drawn pixels, so it fails on the old build and passes on this one.

## Checked

- `check-reader.mjs`, `check-home.mjs` and `check-analytics.mjs` in Zen 1.27.1 on a throwaway profile, unpacked from its release because it isn't installed here, and the first two in Chromium and Playwright's Firefox.
- `check-webkit.mjs` in WebKitGTK 2.54.5.
- TalkBack 15 with Chrome 124 on an Android 15 emulator, by its speech log: a line, its words, a word's card and "Hide translation". Now and then TalkBack steps back a line where the screen first scrolls. The live version does the same.

## Not proven

- No iPhone. WebKitGTK shares Safari's engine, not its audio controls or touch. In it the narrow audio pills on a word page sit a little off centre.
- No real phone and no VoiceOver or Orca. Nobody heard the speech.
- CPU time on the Worker for a search.
