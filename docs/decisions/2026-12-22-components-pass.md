# Components pass, 2026-12-22

The owner asked for every component on the home page to feel polished, modern and on a par with top sites, in the most modern CSS and JS, for current browsers only.

## What changed

| Component | Now |
|---|---|
| Site bar | Clear over the first photograph, then blurred glass. A pill follows the section being read, moved by scroll timelines and an anchor, with no script |
| First screen | The photograph runs on behind the phone to the window's edge, as its own reflection out of focus, instead of ending in a dark band |
| Word card | Head, tick, round controls and grammar colours shared by the word and its meaning. A sheet that can be pulled down on a phone, an anchored card on a laptop |
| Translation toggle | The English dissolves and the passage never moves |
| Player | A scrubber drawn from the recording's loudness, words that light as they are spoken, Play turning into Pause, half-second arrow keys |
| Phones | A metal edge, side keys and a softer shadow, also on `/download-app` |
| Library | Whole cards are links, the lead excerpt has its stored summary, easier texts say how many lines they hold, and a cover grows into its article where the browser supports it |
| Motion | CSS scroll timelines in place of an IntersectionObserver |

`src/styles/story.css` is gone: what was still used moved to `home.css`, `passage.css` and `player.css`. The page ships 1.2 KB of JS and 10.8 KB of CSS, gzip.

## Decisions

- **No fallbacks for old browsers.** Vite's targets are `esnext`. Reduced motion and no script stay supported, and iOS below 26.2 still gets one colour per word.
- **esbuild minifies the CSS.** Lightning CSS 1.33 folds `animation-timeline` into `animation`, which neither Chromium nor Firefox reads. Every scroll effect worked in dev and was gone from the build. `scripts/check-home.mjs` now fails if no timeline runs.
- **The word card is placed with `anchor()` insets.** Firefox 159 puts a `position-area: span-all` or `anchor-center` box a window's width to the left when its parent reads right to left.
- **Word times come from forced alignment** of the site's own recording, once, on this machine. The script refuses any other recording.
- **Only `/read/*` and `/author/*` are prefetched.** `/download-app` counts taps in the Worker, so a prefetch would count a tap nobody made.

## Not proven

Zen was not installed, so Playwright's Firefox stood in for it. No iPhone or WebKit was available. The status bar in the app captures shows "3G" and a Wi-Fi warning; new captures would fix that.
