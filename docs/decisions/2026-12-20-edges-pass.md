# Edges pass, 2026-12-20

The owner looked at the site the day after the polish pass and said the images and how they are cut were off, and that the whole page was far below the bar of Spotify's and similar apps' pages. Scope, chosen by the owner: the home page and `/download-app`, layouts free to change, with the section order, the palette, Amiri and Inter, and the approved copy kept.

## What the owner rejected, in order

1. The 2026-12-19 set: app screens chopped by their tiles, a tiny soft phone on the first screen, a damaged picture (a torn patch over a kettle), a closing picture that showed the back of a phone.
2. A first rebuild the same day, with a new set of a bearded man reading by a window, in a kitchen, walking and in an armchair: "the way the man holds the phone always looks awkward", "what is even the purpose of showing a man holding a phone only showing the phone from the side? at least the environment should be connected to studying Arabic". Pictures placed in cards and boxes were rejected with it.
3. A ring drawn around the element a caption names, first in white, then in the app's green: neither read as belonging. The owner did not want a mark in the same colour as the app's own controls.

## What replaced it

| Before | Now |
|---|---|
| Photographs of a man with a phone, as rounded tiles on the grid | No person anywhere. Three landscapes at the edges of the day (dunes at dawn, a lake before sunrise, dunes at night) run behind the first screen, Listen and the close, from edge to edge of the window, and fade into the page through a mask |
| App screens cut by a tile's edge, or laid soft onto a generated phone | Every screen is a real capture, entire, in a phone drawn in CSS, about 300px wide on a laptop and 60% of the window on a phone |
| Captures from 2026-08 and 2026-10 | Reader, word card, player and Explore recaptured from the current app on the emulator, chosen for what they show in two seconds. Practice and voice review are still the older captures: the app was signed out and no account is created against production |
| A ring around the tapped word and the buttons | Nothing is drawn on a capture. The notes beside the phones say what to look at |
| 12 excerpt images cropped from the top edge | 8, each whole at 3:2 |
| `/download-app`: three thumbnails in a box | Three whole phones, each a step lower than the last, beside the words |
| Social card from the old first-screen photograph | The dawn landscape with the mark, the name and the headline |

On a narrow window the two phones of Read and Remember are a row to swipe, with CSS scroll snap and no script; from 600px both fit.

## Rules this sets

They are in `DESIGN.md` under `Device`, `Backdrop` and `Imagery`: no person in a photograph, no photograph in a box, no capture cut, nothing drawn on a capture. `scripts/check-home.mjs` fails if a screen is not at its file's shape, if anything but the picture sits in a device, or if a landscape is not full-bleed and masked.

The polish pass's rule that a photograph is never full-bleed and never fades into the page is withdrawn. What that rule guarded against was a subject cut by chance and a file stretched soft; a landscape composed for its slot, with a dark quiet side and a dark lower part, has neither problem at the sizes checked. The wide files are 1672px, so past that width they are enlarged; they were checked up to 1920.

## Left as it was

- `Screen.astro` and the cropped `read` and `tap` captures still serve the offer on content pages.
- The older photograph sets in `public/` and `public/home/` are still served and no longer shown.
