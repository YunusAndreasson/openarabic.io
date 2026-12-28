# Polish pass, 2026-12-19

The owner asked for the site to meet the quality bar of mercury.com, with realistic photographs from Codex on `gpt-6.3-astra`, so it reads as a polished product. Scope, chosen by the owner: the home page and the shared chrome (header, footer, `/download-app`, the top of an article page), and one new set of pictures for the 12 excerpts the home page shows. Reader text, word and dictionary pages keep their layout.

## What separated the two

Compared at 1440×900 and 390×844. Mercury's bar is structure and restraint, not its colours.

| openarabic.io on 2026-12-13 | Now |
|---|---|
| Three left edges: 112px, 160px and 64px | One container, 72rem between gutters, from the bar to the footer |
| Display type at weight 300 up to 104px, five times a page | One headline at 450; section headings at `clamp(1.75rem, 3.1vw, 2.5rem)` |
| Captures as fragments fading out at both ends | Whole captures in a device frame, or cut cleanly by a tile's edge in a blank band |
| Photographs full-bleed, dissolving into the page, stretched past their files | Rounded tiles on a 12-column grid, never wider than the file |
| Thumbnails from mixed sources, two with another tool's watermark, crescents and lantern alleys | 12 stored images chosen as one set: land, water and sky, nobody in the frame |
| No header after the first screen; a footer of two loose rows | A sticky bar with the one action; a footer in four labelled columns |
| A native audio bar floating on a photograph | A player tile; the native control stays when there is no script |
| Sections parted only by empty space | A hairline and a heading open each; one raised band behind the passage |

The palette, Amiri and Inter, sentence case, the real captures, the ledger copy and the tappable line are unchanged. No claim was added: the new strings are labels, listed in `docs/draft-copy.txt`.

## Decisions

- **Nothing is pinned to the scroll.** The stages, their zooms and the dissolving photographs are gone, with `Stage`, `Still` and `StillPair`. The page is static HTML that reads whole with no script; the script reveals tiles and runs the player, 0.8 KB gzip against a 60 KB budget.
- **The device frame is CSS.** An edge and a radius around a real capture. No phone is generated for a screen tile.
- **A cut is measured.** `show` on a `ScreenTile` is chosen from the capture's blank rows, so no tile cuts a line of text. Read's two tiles share one cut on a short laptop window, so they are one height.
- **The 12 excerpts keep the app's images.** A generated set was built and withdrawn the same day: the owner found it flat beside what the articles already carry. The wall now shows 12 stored images chosen as one set, land, water and sky with nobody in the frame, and no article's image is replaced. Most stored images carry a small generator mark in the bottom-right corner; the wall's 3:2 crop is taken from the top edge, so it is outside the thumbnail, and it remains on the article's own page.
- **The phone photographs were reshot for the grip.** The owner saw hands that did not hold a phone as a person does. The first prompts kept the thumb off the glass, which produced a pinch; the second round asks for the phone in the palm with the thumb on the glass, and the capture is cut where the thumb lies so it stays in front.
- **Content pages keep their column.** Their top line takes the home bar's mark, height and action and gains a hairline, but still scrolls away. `/download-app` takes the 72rem container because it is read on a laptop. An article's audio and its disclosure share one card.
- **The social card** is rebuilt from the wide first-screen photograph.
- **After a `page-director` review:** in the band the ask stands alone and the app's line and badges moved under the passage, so the reveal isn't given away; the Arabic line grew; the photograph in Remember takes 8 columns and the speak screen 4; the first screen stops 56px short so the band shows; the bar's ground went from 84% to 97% because Playwright's Firefox drew no blur; the screen on the hero's glass was softened; the date palm frame was swapped. Not taken: moving "Where to start" above the scholars (the home sequence is the owner's), and giving the player the wide column in Listen.

## Left as they were

- `public/train-*`, `morning-*`, `walk-*`, `bookmark-*` and the older sets beside them are no longer used by any page. They are still served, in case a cached page or a shared link points at one. Removing them is a separate choice.
- The tap section's quoted wording in `DESIGN.md` describes an earlier control ("Hide the English and read it"); the page has said "Hide translation" since 2026-12-13. Not changed here.

## Checked

`pnpm ship --production --dry-run` passes: home CSS 7.2 KB and JS 0.8 KB gzip, reader CSS 6.1 KB and JS 1.1 KB, every public string traced. Browser results are in the session's final report; Zen was not installed on the machine this was built on, so Gecko was checked with Playwright's Firefox only.
