---
version: alpha
name: OpenArabic
description: One dark promo page played by the scroll, and reference pages that prove it.
colors:                                        # neutral by choice; the grammar hues are the app's own
  surface: "oklch(0.142 0.002 60)"             # neutral, so a photograph brings the only colour
  surface-raised: "oklch(0.202 0.002 60)"      # one step up, the app's own card
  outline: "oklch(0.34 0.006 75)"              # edges
  on-surface: "oklch(0.955 0.004 85)"          # paper white
  on-surface-quiet: "oklch(0.755 0.008 80)"    # the same white, stepped back
  primary: "oklch(0.955 0.004 85)"             # an action is the brightest thing: white
  primary-hover: "oklch(0.86 0.006 85)"        # a little dimmer under a pointer
  on-primary: "oklch(0.12 0.003 75)"           # ink on white, and every shadow
  window-light: "oklch(0.82 0.09 68)"          # the open word's pane, always see-through
  primary-deep: "oklch(0.53 0.008 80)"          # non-text only, word underline
  grammar-conjunction: "oklch(0.665 0.082 246)"  # the 13 below paint Arabic parts and their English
  grammar-preposition: "oklch(0.72 0.1 81)"
  grammar-particle: "oklch(0.87 0.1 104)"
  grammar-negation: "oklch(0.655 0.091 112)"
  grammar-plural: "oklch(0.87 0.085 139)"
  grammar-possessive: "oklch(0.702 0.1 145)"
  grammar-verb: "oklch(0.67 0.1 180)"
  grammar-interrogative: "oklch(0.87 0.075 186)"
  grammar-demonstrative: "oklch(0.736 0.1 208)"
  grammar-subject-prefix: "oklch(0.86 0.078 233)"
  grammar-future: "oklch(0.755 0.068 298)"
  grammar-article: "oklch(0.761 0.091 42)"
  grammar-accent: "oklch(0.84 0.065 351)"       # accent (indigo.dark), the classifier's mark colour
  part-conjunction: "oklch(0.65 0.1 242)"       # the home page's line: the app's grammar colours since 2026-12-25
  part-preposition: "oklch(0.72 0.105 86)"
  part-particle: "oklch(0.79 0.1 297)"
  part-subject: "oklch(0.825 0.095 189)"
  part-pronoun: "oklch(0.67 0.105 142)"
  part-negation: "oklch(0.64 0.085 22)"
  part-article: "oklch(0.761 0.091 40)"
typography:
  title: {fontFamily: "Inter", fontSize: 1.3125rem, fontWeight: 500, lineHeight: "1.25"}
  beat: {fontFamily: "Inter", fontSize: 1.5rem, fontWeight: 400, lineHeight: "1.25"}
  beat-laptop: {fontFamily: "Inter", fontSize: 1.75rem, fontWeight: 400, lineHeight: "1.25"}
  body: {fontFamily: "Inter", fontSize: 1.125rem, fontWeight: 400, lineHeight: "1.45"}
  small: {fontFamily: "Inter", fontSize: 1rem, fontWeight: 400, lineHeight: "1.4"}
  gloss: {fontFamily: "Inter", fontSize: 1.3125rem, fontWeight: 500, lineHeight: "1.3"}
  arabic-line: {fontFamily: "Amiri", fontSize: 2.125rem, fontWeight: 400, lineHeight: "2.1"}
  arabic-word: {fontFamily: "Amiri", fontSize: 6rem, fontWeight: 400, lineHeight: "1.75"}
  arabic-pair: {fontFamily: "Amiri", fontSize: 2.125rem, fontWeight: 400, lineHeight: "1.75"}
  arabic-reading: {fontFamily: "Amiri", fontSize: 1.75rem, fontWeight: 400, lineHeight: "2.1"}
  arabic-inline: {fontFamily: "Amiri", fontSize: 1.5rem, fontWeight: 400, lineHeight: "2"}
spacing:
  word: 8px        # parts of one thought
  thought: 16px    # thoughts within a beat
  block: 32px      # groups within a surface
  gutter: 16px
  gutter-laptop: 48px
  column-gap: 56px
  peek: 64px       # laptop first screen leaves this much of the next beat
  measure: 34rem
  measure-arabic: 42rem
  page-max: 88rem    # includes the gutters
  store-gap: 12px
  store-inset: 20px
  store-bar-inset: 11px
  card-phone: 23rem
  card-laptop: 30rem
rounded:
  control: 10px
  card: 16px
  capture: 20px
fluid:
  arabic-line-phone: "clamp(30px, min(10.4vw, 6.2svh), 42px)"
  arabic-line-laptop: "clamp(44px, min(5.5vw, 11svh), 84px)"
  arabic-word: "clamp(76px, 24vw, 128px)"
  beat-gap: "clamp(56px, 11svh, 96px)"
  capture-height: "min(100svh - 12rem, 34rem)"
breakpoints-rem: {laptop: 56.25}
motion:
  touch: {duration: 100ms, timingFunction: "cubic-bezier(0.2, 0, 0, 1)"}
  state: {duration: 300ms, timingFunction: "cubic-bezier(0.2, 0, 0, 1)"}
  lift: {duration: 500ms, timingFunction: "cubic-bezier(0.2, 0, 0, 1)"}
  navigate: {duration: 200ms, timingFunction: "cubic-bezier(0.2, 0, 0, 1)"}
components:
  page: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.body}"}
  quiet-text: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface-quiet}", typography: "{typography.small}"}
  link: {backgroundColor: "{colors.surface}", textColor: "{colors.primary}"}
  store-button: {backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.control}", height: 48px}
  store-button-hover: {backgroundColor: "{colors.primary-hover}", textColor: "{colors.on-primary}", rounded: "{rounded.control}", height: 48px}
  store-bar-button: {backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.control}", height: 44px}
  lift-control: {backgroundColor: "{colors.surface}", textColor: "{colors.primary}", rounded: "{rounded.control}", height: 48px}
  word-card: {backgroundColor: "{colors.surface-raised}", textColor: "{colors.on-surface}", rounded: "{rounded.card}"}
  word-card-note: {backgroundColor: "{colors.surface-raised}", textColor: "{colors.on-surface-quiet}", typography: "{typography.small}"}
  hairline: {backgroundColor: "{colors.outline}", textColor: "{colors.on-surface}"}
  word-underline: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-surface}"}
  line: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.arabic-line}"}
  big-word: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.arabic-word}"}
  pair: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.arabic-pair}"}
  reading-line: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.arabic-reading}"}
  inline-arabic: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.arabic-inline}"}
  beat-line: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.beat}"}
  beat-line-laptop: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.beat-laptop}"}
  product-name: {backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", typography: "{typography.title}"}
  card-gloss: {backgroundColor: "{colors.surface-raised}", textColor: "{colors.on-surface}", typography: "{typography.gloss}"}
  part-conjunction: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-conjunction}"}
  part-preposition: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-preposition}"}
  part-particle: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-particle}"}
  part-negation: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-negation}"}
  part-plural: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-plural}"}
  part-possessive: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-possessive}"}
  part-verb: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-verb}"}
  part-interrogative: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-interrogative}"}
  part-demonstrative: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-demonstrative}"}
  part-subject-prefix: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-subject-prefix}"}
  part-future: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-future}"}
  part-article: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-article}"}
  part-accent: {backgroundColor: "{colors.surface}", textColor: "{colors.grammar-accent}"}
  line-pane: {backgroundColor: "{colors.window-light}", textColor: "{colors.on-primary}"}
  line-conjunction: {backgroundColor: "{colors.surface}", textColor: "{colors.part-conjunction}"}
  line-preposition: {backgroundColor: "{colors.surface}", textColor: "{colors.part-preposition}"}
  line-particle: {backgroundColor: "{colors.surface}", textColor: "{colors.part-particle}"}
  line-subject: {backgroundColor: "{colors.surface}", textColor: "{colors.part-subject}"}
  line-pronoun: {backgroundColor: "{colors.surface}", textColor: "{colors.part-pronoun}"}
  line-negation: {backgroundColor: "{colors.surface}", textColor: "{colors.part-negation}"}
  line-article: {backgroundColor: "{colors.surface}", textColor: "{colors.part-article}"}
---

# OpenArabic design system

Rules for what exists: the home page approved by the owner on 2026-11-01 and the content pages behind it. Dated decisions live in `docs/decisions/`, and what may be said in `PRODUCT.md`. This site only promotes the app: no admin, no accounts, no sign-up, no founder story. A string that is in neither the ledger nor this file goes on `docs/draft-copy.txt` for the owner.

## Overview

- **The bar:** qamar360.com for a promo that shows the app at first sight, and mercury.com for structure and restraint: one container and one left line from the bar to the footer, one large headline, photographs and screens as tiles on a grid, a hairline and a heading opening each section. It must read as a promo for the app at first sight.
- **The reader is in a rush.** Say the important thing big, show a real picture or screen, and cut the rest. One short claim per stop.
- **Home sequence.** Show, don't tell, since 2026-12-28: the first screen is one photograph, the headline, and a line from Ibn Taymiyyah with its first word already taken apart, each coloured part joined by a thread to its English. Any word can be tapped in its place. The one offer stands under it, and nothing is explained before it. Read shows a line and the same line after a tap in the app. The library follows at once: excerpts with their images, easier texts, then the scholars with their works. Remember and Listen come after it, then a closing invitation to get the app. Feature headings describe what a reader can do. The supporting copy uses the claims ledger. The bar keeps the short names. No app screen appears twice.
- **Never against translation.** The moment of reading without the English belongs to the page, never to the app, so "In the app, the English stays above the line." follows it directly.

## Colors

The page is dark at every size: no light theme and no toggle. Set `color-scheme: dark`, and give `html` and `body` the surface. The ground, the raised surface and the grammar hues are copied from the Dark theme in the app’s `constants/colors.ts`, so a screen shown here has no edge and a coloured word looks the same in both. A change there is a change here. The rest is black, white and the greys between, since 2026-12-24: the app’s periwinkle and its violet ground fought every photograph that wasn’t made violet to suit them. On the page, colour belongs to three things only: a photograph, an app screen, and grammar.

| Role | Token | Use |
|---|---|---|
| Ground | `surface` | Every page |
| Raised | `surface-raised` | Word card, the one offer |
| Ink | `on-surface` | Arabic, headings, body, footer browse links |
| Quiet ink | `on-surface-quiet` | Attribution, captions, notes, disclosures, credits, leads, meta rows, breadcrumbs, the English under a reader line, the footer's legal row |
| Action | `primary` | Links in running text, controls, focus ring. The one filled control in a content page's header is "Get the app" |
| Action hover | `primary-hover` | Button hover and press |
| Signifier | `primary-deep` | Word underline. Non-text only |
| Hairline | `outline` | Edges, never the only sign of anything |

- With no hue to say "you can act here", shape says it: a link in running text is underlined, a control is filled white or outlined, a word that can be tapped has its underline, except in the home page's line, where one word is always open and the instruction stands over it, a row has its arrow. Navigation lists (footer, meta rows, breadcrumbs) are quiet ink with an underline on hover.
- White at full strength is spent on headings, Arabic and the one filled action. If everything is bright, nothing is.
- A text's level is a quiet outlined tag, never a hue.
- Grammar hues appear only on Arabic word parts and the English they match. Parts come from the classifier in `vendor/classifier`, never by hand.
- Text contrast at least 4.5:1, a signifier at least 3:1, composited on the real background.

## Typography

**Amiri and Inter.** Amiri for Arabic, Inter because it is the app's face. No third family and no italics. Sentence case everywhere, with no all-caps label or eyebrow.

**Arabic**

- Every Arabic run has `lang="ar" dir="rtl"` and uses the Amiri subset.
- Show it exactly as stored. Never normalise, re-vocalise or add kashida.
- `line-height` is never `normal`: Amiri's ink is taller than its metrics box.
- Zero `letter-spacing`. No justification or `text-wrap`. `font-synthesis: none`.
- Write a real space between words, because compression strips whitespace.
- Arabic beside other content is at least `arabic-inline`: Amiri's hairlines thin out below it.

Published English stays as stored, straight quotes included. Curly quotes are for our copy.

**Scale.** One size per role, and no step smaller than the eye can tell. Content pages:

| Role | Size and weight | Ink |
|---|---|---|
| Page title, h1 | `clamp(2rem, 6.4vw, 2.75rem)`, 500 | Ink |
| Section, h2; the offer's heading | `beat`, 1.5rem, 500 | Ink |
| Body, lead, the English under an Arabic line | `body`, 1.125rem, 400 | Ink; quiet for a lead or a translation |
| Emphasis: price, a word's gloss in an example, h3 | `body`, 500 | Ink |
| Small: meta, notes, disclosures, nav, footer, card titles (500), list chips | `small`, 1rem | Quiet, or ink for nav |
| Caption: card meta, level tag | 0.8125rem | Quiet |

Arabic beside English is always larger than it: `arabic-reading` under a title, `arabic-inline` in a line of English, `arabic-word` for a headword. Amiri has one weight, so Arabic is always 400, even inside a bold line.

Home page:

| Role | Size and weight |
|---|---|
| The one headline, h1 | `clamp(2.625rem, 4.95vw, 4.125rem)` on laptops, 500, tracking -0.044em |
| Feature heading, h2 (Read, Remember, Listen) | `clamp(1.875rem, 3.7vw, 3.125rem)`, 500 |
| Section heading, h2 (the library, the passage, the close) | `clamp(1.75rem, 3.1vw, 2.5rem)`, 500; the close up to 3.5rem |
| Heading inside a section, h3 (the four passages, Scholars), and the lead card | 1.5rem, 500 |
| Lead under a heading; a note's title; a name in a list | 1.125rem; 500 for a title or name, quiet for a lead |
| A note's second line; a card's title (500) | 1rem |
| Meta, sources, disclosures | 0.875rem, quiet |

Two weights, 400 and 500, as in the app since 2026-12-24: with no colour to lean on, size, ink and space carry the order, and a third weight blurs it. No English is larger than the h1, and nothing is set lighter than 400: display type at weight 300 read as a template. The sentence that says who the app is for is never smaller than body text on a phone, except on the shortest screens.

**Files**

- Stacks: `"Amiri Subset", "Amiri Fallback", "Noto Naskh Arabic", serif` and `"Inter Site", "Inter Fallback", system-ui, sans-serif`.
- Amiri 400 and Inter, variable 250 to 600, are subset into `src/fonts/` and preloaded with `font-display: swap`. Ship both OFL texts.
- Pages are drawn before their fonts arrive, so each has a stand-in from the reader's own machine, scaled to its width and line metrics (`src/styles/fonts.css`): `Inter Fallback` and, for titles, `Inter Fallback Title` are Arial, `Amiri Fallback` is Noto Naskh Arabic, Android's own. iPhones have neither Noto nor a measured match, so a line there may still wrap anew once.

## Layout

The home page holds one container, 72rem between gutters, in `src/styles/home.css`: the bar, every section and the footer start on its left line, on 12 columns. Full-width surfaces are the four photographs (first screen, Remember, Listen, close), which run behind their sections from edge to edge of the window. On a laptop each is shown whole at the top of its section, and its own dark floor is the ground the words and phones stand on. On the first screen the circle is the measure: it sits just above the headline at every size, because `--feet` and `--words-at` in `home.css` move the picture and not the words. On a phone the section opens on its photograph and the words follow underneath. The tappable line stands alone on the black page, as large as a title card, with no box round it; what the app adds comes under it, after it has been read. The passage is the page's one centred moment; every other section keeps its words on the left line and its phones on the right, since 2026-12-24, because headings that changed sides read as unplanned. What differs is the ground and the phones: Read has its claim and three notes beside two phones on plain black; Remember has its words on 5 columns and two overlapping phones on the right; Listen is a player tile and one phone under the man in the courtyard. On a narrow screen Read's phones are a row to swipe, the tapped word first and centred, the line showing at the edge. In the library one excerpt is twice the size of the rest. Content pages hold one column of about 46rem, and their header and footer share its edges; `/download-app` is read on a laptop and takes the home page's 72rem. Arabic and English keep their own edges: Arabic right, English left, also inside a list chip. Every Arabic block ends on the column's right edge.

**One look for one thing.** What is alike looks alike on every page. The word being looked at stands on the same warm pane (`--pane-fill`, `--pane-edge` in `base.css`) in the line, the reader and a word page's example. The two lists under the library are one index: the same two columns, hairlines and arrows. A name in Arabic and in English share a baseline, on a word page and on the book's. A photograph's upper and lower edges fade on an eased curve, never a straight ramp, so neither shows as a line, and no heading crosses a lit edge in the picture behind it. At the close the badges, their note and the code form one block that stays on the dark wall; under 75rem the code goes.

**Proximity.** In the reader the gap over the first line is larger than any gap in the header above it, so the header is one group and the text another. A label sits closer to what it names than to anything else: a headword and its meaning are one unit, an English line sits 2px under its Arabic and 36px above the next, a grammar note sits under its word. Article cards run two to a row on a phone, three from 704px, and four on a list page on a laptop. A page to read is 46rem wide and a list to look through 64rem. Every page passes at 390×664, 375×553 and 1280×640, with no sideways scroll.

## Motion

Everything works with no script and with reduced motion, and the static state is a complete page.

- The home page brings sections in as they arrive (a fade and a 36px rise), lets a photograph move a little less than the page in front of it, and answers hover, press and focus on every card and link. All of it is CSS tied to the scroll (`animation-timeline`), so it stands wherever the reader stops; the lower phone of a pair drifts 36px each way as it passes. `scripts/check-home.mjs` proves the timelines reach the built page, because a CSS minifier once folded them away. Nothing is pinned to the scroll since 2026-12-19, so the next four rules apply only if a pinned stage returns. Content pages have no entrance motion.
- Between pages: a 200ms cross-fade, and a text's cover grows from its card into its page. The browser does it, and one that can't just opens the page. In the reader a 2px line along the top of the window shows how far through the text the reader is, drawn by the scroll.
- In a chapter, a screen changes only as the app changes it: a sheet rises, a push slides in from the right, or a cut switches halfway. Two different screens never fade into each other. A zoom fades at its edges, so nothing reads as cut text. Every hold shows one whole real capture.
- A chapter's word is big only on its first stop; after that a sentence-case marker (Read · Remember · Listen) names it.
- Two photographs may share a pinned frame, played by the scroll. Two places cut; only two photographs of one frame, made to line up, may dissolve. Without script they are two stills.
- `prefers-reduced-motion: reduce`: every duration is 0, and the stages stack.
- Sound only on a press.

## Components

**Word on the home page.** A `<label>` round a radio button and one Arabic word, so one word is always open, nothing pops up over the line, and no script is needed. No underline: the open word's tint and the instruction over the line say that the words can be tapped (the owner, 2026-12-28). A word gets a lighter tint under the pointer. The parts wear the app's grammar colours, because the colours are what the app is for.

**Word taken apart.** On a laptop the line is one row across the page and the open word's English hangs straight under it, so nothing is shown twice. On a phone, where the line takes two rows, the open word is shown again, large, under them. The sound stands beside the English. A thread in the part's own colour runs from each Arabic part to its English, drawn in as the word opens. Arabic starts on the right and English on the left, so the threads cross; never reorder the English to straighten them. The script measures where the parts stand and draws the threads. Without it the colours carry the same thing. All the words share one place, so a press moves nothing. No grammar note here: the app has it.

**Reader text.** From `docs/decisions/2026-10-31-spike-accessibility.md`.

- Each sentence that can be tapped is a `<p lang="ar" dir="rtl">` of word links. With script, a sentence is one tab stop: `role="button"`, `tabindex="0"`, `aria-label` holding its own text. Enter, Space or a screen reader's press opens it, and its words become the stops. One sentence is open at a time. A sentence that can't be tapped is plain text with no stop.
- Words move by Tab, never by arrow keys: Orca keeps the arrow keys in browse mode.
- A direct tap or click on a word opens its card. Tell it from a press on the sentence by the event target, never by `detail` or `pointerType`.
- The reader card is one shared `popover`, `role="dialog"`. Escape, Close, Tab off Close and tapping outside all close it and put focus back on the same word with `preventScroll`.
- The card holds the word in its grammar colours, its meaning, the note, its sound and its page. While it is open the other lines dim, by opacity on whole lines, never on a word. On a phone it is a sheet at the bottom of the window, or above its word if it would cover it; from 900px it is 26rem wide under the word, or over it. CSS places it, by `anchor()` insets, and no script scrolls the page for it. On its way out it takes no press, so the next word can be tapped at once.
- Close stays in every card: Android Back doesn't close a popover.
- `Skip past the text` comes before the first word, works with no script, and targets the next section's `h2`.
- One visually hidden English instruction above the text, shown by the script only. Never an `aria-description` per sentence, because the Arabic voice reads it.

**Coloured word.** Adjacent spans inside one `inline-block` word, changing only `color`. No padding, margin, weight or opacity on a segment. A mark-only segment merges into its base letter. iOS below 26.2 gets one colour, by the reader script. This has never been seen on a real iPhone.

**Site bar.** Home page only: the mark and name, links to the page's own sections (Read, Remember, Listen, Library) from 900px, and the one filled action, "Get the app". It stays at the top while the page scrolls, clear over the first screen's photograph, where a short shade under it carries its words over lit books, and then on the page's own black, solid since 2026-12-24: a heading passing under a see-through bar showed between its words. The section being read has a pill behind its link, moved by the scroll alone. Content pages carry the same mark, height and action on a line that scrolls away, with Library and Dictionary between them. A phone has room for Dictionary only, as a search icon that keeps its name for a screen reader; the footer holds the rest.

**Device.** An app screen is a real capture, entire, in a phone drawn in CSS (`src/components/Device.astro`, `src/styles/device.css`): a bezel, a metal edge lit from above, side keys, a radius and a shadow, all four corners, at the capture's own shape. Nothing cuts a capture and nothing is drawn on one: no ring, arrow or label. A capture that includes its status bar gets the camera dot the capture cannot hold. Screens are large enough to read: about 300px wide on a laptop and 60% of the window on a phone. The words that explain a screen sit beside it, never over it.

**Backdrop.** A photograph behind a section (`src/components/Backdrop.astro`): it runs from edge to edge of the window and fades into the page through a mask, so it has no frame and no cut edge. It is scenery with empty alt. No photograph on the home page sits in a box. It comes in three sizes: 1600 wide, 3100 for a dense or large screen, and an upright cut for a phone. Words stand only on a photograph’s dark side, which `--shade` may deepen. One tile of film grain, `public/home/grain.webp`, lies over every photograph at the window’s own sharpness: it holds the set together and keeps dark gradients from banding. Keep it below what can be seen as dots in a pale sky.

**Cover.** An article's own picture opens its page from edge to edge behind the bar and fades out under the title, as in the app. It is 40% of the window's height at most, so the first Arabic line stays on the first screen. The title stands only on the faded part. The bar's words meet 4.5:1 on the brightest stored picture through a gradient that is gone before the picture's middle; measure again if the gradient or the crop changes.

**Card.** The few boxed surfaces (the player, a word card, the offer) share `rounded.capture` or `rounded.card` and a 1px edge. An excerpt's image is shown whole in its own 3:2 shape.

**Index.** Lists of names (the four passages, Scholars) have no box: a hairline over each row, the name, a quiet line under it, as the app sets its topics. A box is for something that acts as one object.

**Offer.** The words and the badges are one group, centred beside the app screen from 40rem; on a phone the badges run under both. Its ground is plain `surface-raised`, with no sheen.

**Store links.** The official badges, unmodified, Apple first, both always, linking to `/download-app?to=<store>&from=<surface>`, where the surface is never a word or slug. The home page counts its two apart: `home` on the first screen, under the line, and `close` at the close. `try` was the old payoff section's, until 2026-12-28.

**The tap section.** The line on the first screen. Its one instruction is "Tap any word to see what it means." Order, top to bottom on one left edge: the headline with its instruction, a clear gap, the translation, the Arabic, the open word's meaning, the store links. Measure the gaps from the ink, not the line boxes: Arabic marks stand high over the letters. At 1440×900 the translation stands about 30px over the highest mark, half its distance to the instruction, so it belongs to the Arabic without touching it. The first word is open on arrival, where the reading starts, and its own English is lit in the translation. The open word stands on a pane lit from below in the warm light of the photograph's stone, set round the ink with its marks, never a flat grey. Its English keeps to the page's edge at either end of the row, with the sound on the inner side. On a phone the English opens under its own row, and each row keeps the room for it, so nothing moves; without anchor positioning the word is shown again, large, under both. The attribution follows the translation in a wide window, and stands over the store links on a phone. The first screen has no machine-translation or AI-voice line (the owner, 2026-12-28). The control that takes the English away is only in the reader since 2026-12-28: "Hide translation", then "Show translation".

**Audio.** A native `<audio controls>`. On the home page the script swaps it for the tile's own play button, time and a scrubber drawn from the recording's loudness; with no script the native control stays. Each word of the line lights as it is spoken, from the times in `src/data/line-track.json`, which `scripts/line-track.mjs` ties to that one recording. One voice plays at a time, and an arrow key moves half a second. On the site's own files use `preload="metadata"`, so the length shows. The Worker answers Range for them, because iPhone Safari needs it and static assets don't give it. On the app's Supabase bucket use `preload="none"`, so nothing moves until a press. On content pages the browser's own control stands in a pill, its ground blended away and its lines kept, so it plays with no script; a single word's has its language as its label and no clock.

**The first photograph's fade.** On a laptop it is set from the foot of the window, where the line always takes the same room, not from the picture's height, so the quiet English keeps 4.5:1 in a low window and on a large screen alike. Measure both when the picture or the type changes.

**Attribution.** Quiet, wherever a line appears. Listen: "Ibn al-Jawzī, Ṣayd al-Khāṭir". First screen: "Ibn Taymiyyah, al-ʿUbūdiyya".

**The first screen's line.** Chosen for its parts: all eight of its words come apart, 13 pairs in six colours, and it is a whole thought. It is `src/data/hero-line.json`; Listen keeps the line whose recording is timed to its words, `story-line.json`.

**Footer.** On every page, after a hairline: the mark with the name, then four labelled columns, Topics, Scholars, Library and Legal. Legal holds Privacy, Terms, Contact, Account deletion, Analytics choice. That last page is the only consent UI anywhere: GA4 is off until someone switches it on there. Then "Amiri and Inter are used under the SIL Open Font License. App Store is a trademark of Apple Inc. Google Play is a trademark of Google LLC."

**Page frame.** `html lang="en"`, `<main>`, then `<footer>`. One `h1`, one canonical and one JSON-LD block in `<head>`.

## Content surfaces

Article, word, dictionary, category, author and book pages open on their content and take the visitor one step towards the app. No hero, popup or sticky header. The one thing that stays on screen is the row of two-letter links on a long dictionary letter. The one offer sits where `docs/site-plan.md`'s page map puts it.

- Reader words are links to their word page in the HTML and with no script.
- The reader shows `word_form` where its letters match the stored sentence, and the stored `arabic` with no tapping where they don't.
- An article's own image is the page's `Cover`, is served from the build, and doubles as its `og:image`. It never pushes the first Arabic line off the first screen.
- Every reader has the home page's translation control. Here it blurs the English and keeps its place, so no line moves, and pointing at or pressing one line shows it. A screen reader skips the English while it is hidden.
- A word page marks the word in its example where its letters match exactly one word there, and nowhere otherwise. The first example has its sentence's sound.
- A dictionary letter runs in the order of a printed dictionary, so "a book", "book" and "the book" stand together. From 60 words it is parted by first two letters.
- A list of more than 8 texts can be kept to one level, with radio buttons and no script.
- The App Store rating appears only on `/download-app`, with no count, and renders nothing if the lookup fails.
- Say "excerpts", not "complete works". Be honest that most texts are harder.
- Disclose once per page, near first use: machine-translated English and AI voices. Not on the home page (the owner, 2026-12-28); the reader and the word pages keep it.
- The PDF page may say "side by side", "411 pages · 18 MB" and free to share. Nowhere else may.

## Imagery

The home page shows four scenes on black-and-white film, shot like newspaper reportage, so the coloured Arabic is the only strong colour beside them. An old teacher talks to a boy and six men on the carpet at the foot of a pier (first screen), a man on a ferry tries a word under his breath (Remember), another listens in a mosque courtyard (Listen), and one of the lesson's listeners has stayed behind to read (close). They replaced the colour set of the same four themes on 2026-12-30, after a visitor said it "looks like it is AI". `docs/imagery/film/brief.md` holds what gave the old set away, what took it away, and the prompts. The older directions are in `docs/imagery/covers/brief.md` and `docs/imagery/hero-genuine/brief.md`: a hand holding an open book looked wrong in every version, so nobody holds one.

- **Where the page talks about the app, the person uses the app, on a phone.** Books are shown only closed, on the carpet by the pier: the lesson's on the first screen, and the same ones beside the man at the close.
- **Understood at once.** The place may be large, but a visitor must not have to wonder what it is or what the person is doing. Spectacle belongs to the first screen alone.
- **It must pass as a photograph somebody took.** One plane of focus, and something near the lens out of focus. Windows burn out, a hand smears, people hide each other, one looks the wrong way. Equal sharpness, an even texture, a tidy group and a gaze into the distance read as generated.
- **Describe each person one by one:** age, trade, origin, own clothes. Asked for "a bearded man", the tool returns the same model in the same coat every time. Eyes are on the phone or on whoever is speaking.
- **One ordinary thing in the background at most.** A list of realistic props comes back complete in every frame.
- **Clean, airy and dignified.** A stained room and a staged embrace were refused as dirty and uninspiring.
- **A hand holds a thing by its weight.** The arm rests on something, the fingers wrap unevenly, the eyes meet the page or the glass. Count the fingers. The screen faces the reader, never us.
- **One light,** natural, from one side. No lamps for effect, no beams of dust.
- **Expose it as a full negative and print it down.** A picture generated dark is muddy. Generate it well lit, with detail in every shadow, and let `scripts/photographs.mjs` take the shade down to the page’s black.
- **One frame, enlarged once.** The image tool gives 1672 pixels across, and the owner’s screen has 3840. No finer scans of pieces: they put a crisp, invented texture on wool, stone and skin. The film grain laid over it in the page, at the window’s own sharpness, holds it.
- **People** are practising Muslims, slim or average in build. Men have a full natural beard and often a plain cap, and arms are covered. Women wear hijab or niqab. Nobody may look like a picture of the Prophet.
- **Refuse on sight:** neon, saturated purple, teal and orange, wet mirrors for floors, lanterns, arches as decoration, robes as costume, glowing or floating books, books with lettering, a figure dead centre with his back to us, perfect symmetry, staged phone poses, imaginary interfaces, and people who smile or hand things over for the camera.

Claude directs each set in `docs/imagery/<set>/brief.md`. Codex generates each composition independently. Claude inspects every candidate including the corners. Judge the final choice in the actual page at both aspect ratios. `node scripts/photographs.mjs` grades, cuts and encodes the set from its originals.

- Every woman visible in homepage photography, covers or captures wears a hijab covering her hair and neck. Check the original image, including background figures. Choose another image or recapture another screen if uncertain.
- No lettering in a generated image, and nothing readable on any page. Fake Arabic means rejection on sight.
- App UI is always a real, unedited capture, never generated or redrawn. On the page, captures are only cropped and scaled, by `node scripts/captures.mjs` from the numbers in `src/lib/captures.mjs`, and no capture is laid into a photograph. Every visible title and sentence in one stays outside `src/data/flagged-texts.json`.
- A capture that shows a cover shows one that belongs with the photographs. The reader and player show the covers of December 2026 since the captures of 2026-12-27.
- Choose a capture for what it shows a visitor in two seconds: a strong opening line with coloured Arabic, a word card with its root, a player running. A screen that is mostly empty is a weak choice.
- A photograph is composed for its slot: a dark, quiet side where words stand, and a dark lower part where it fades into the page. Words on one stay at 4.5:1 or better from 375 to 2560 wide.
- The 9 excerpts the home page shows are stored article images chosen as one set (`src/data/wall.json`): everyday acts among the same large structures as the photographs, each whole at 3:2. The lead is a boy learning to recite from an old man. A text in `src/data/flagged-texts.json` is never shown here, however good its cover. Every article keeps the image stored with it; this site replaces none.
- Add a row to `docs/provenance.md`.

## Review

Run the rows a page type touches before it counts as done. `pnpm ship --production --dry-run` runs budgets, claims, parity and tokens. Browsers: Zen first, because it's the owner's, then Chromium. Green in Chromium alone is not a pass. On a machine without Zen, Playwright's Firefox stands in, and the report says so.

| Check | How judged | Pages |
|---|---|---|
| Native scroll, no sideways scroll | At all three sizes | All |
| No script | All content reads and links work. In the reader, words go to their word page | All |
| Reduced motion | The same content, durations 0 | All |
| Tab stops | Page top to the first control after the text takes at most sentences + 2 Tabs, past the page's own links: `scripts/check-reader.mjs` | Reader |
| Word response | At least 44px, the card shows at once, focus returns: `scripts/check-reader.mjs` | Reader, home |
| GA4 | Nothing to Google until opted in: `scripts/check-analytics.mjs` | All |
| Arabic by eye | Letters join across colours, marks on their letters, no fallback font | Anything with Arabic |
| Real iPhone | Word colour, audio. Unproven: the owner chose to assume it for launch | Reader, home |
