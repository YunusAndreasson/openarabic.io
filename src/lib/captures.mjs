// The app captures behind the home page's stages, the offers and /download-app: where each comes from, how it is
// cropped, and the named regions a stage frames or rings. The one place for these numbers. `node scripts/captures.mjs`
// checks each source against its hash and writes src/assets/story/screens/. No Node imports: the build reads this too.
// Regions are [x, y, width, height] as fractions of the cropped capture, measured by eye on a gridded copy of it.
//
// The set in use since 2026-11-06: the best of the existing captures, iPhone and Android, each cropped below its status
// bar (and above Android's gesture bar) so they share one shape. The emulator recapture couldn't be filmed on this
// machine, and the owner accepted these screens as they are. docs/decisions/2026-11-06-story-pass.md.
// A ring's region is measured from the capture's pixels, never by eye: a few percent off shows as a ring beside its button.

/** Encoder settings. WebP 70 at effort 6 is what the stuck still used; AVIF 53 likewise. */
export const ENCODE = { webp: { quality: 70, effort: 6 }, avif: { quality: 53 } };

/** The small copy, for offers and /download-app, where a screen is shown at most about 240 px wide. */
export const SMALL_WIDTH = 480;

/** The 2026-11 set is cropped below its status bar to this width over height. The 2026-12-20 set is shown whole, status
 *  bar and all, so each capture carries its own shape; a device takes the shape of the capture it holds. */
export const RATIO = 1080 / 2203;

export const CAPTURES = {
  read: {
    source: 'docs/specimens/app-captures/ios/01-read.png',
    sha256: '58cec77b6b7aa63d444526c730ebbdef67b47b8d7194485a1668ee8e77cb6853',
    size: [1206, 2622],
    crop: { top: 162, bottom: 0 },
    regions: {
      pair: [0, 0.59, 1, 0.29],
      // From just above the title to the end of the first Arabic pair: the whole title and the scholar's name in view.
      opening: [0, 0.2, 1, 0.65],
      // Measured from the pixels: كِتَابِ's ink is [0.6484, 0.7118, 0.1633, 0.0447], here with 1.2% around it.
      word: [0.6364, 0.6998, 0.1873, 0.0687],
    },
  },
  tap: {
    source: 'docs/specimens/app-captures/ios/02-tap-word.png',
    sha256: '06914ae6067a929220cf0fad851fbf3f016a9165d82689029e3e2c23da040bbd',
    size: [1206, 2622],
    crop: { top: 162, bottom: 0 },
    sheetTop: 0.094,
    regions: {
      card: [0, 0.11, 1, 0.36],
      // The green pill, measured from its pixels (128,184,142) as [0.0597, 0.3911, 0.8806, 0.0593], with 0.3% more
      // at the sides and 0.2% above and below, so its anti-aliased edge stays inside the ring.
      add: [0.0567, 0.3891, 0.8866, 0.0633],
      root: [0, 0.47, 1, 0.43],
    },
  },
  speak: {
    source: 'docs/specimens/app-captures/09-voice-review-speak-prompt.png',
    sha256: '55d41b08813066611c6f2b99bcf1fb06c1c486e7a9987f710a3131c7ff8d8428',
    size: [1080, 2400],
    crop: { top: 118, bottom: 79 },
    regions: {
      review: [0, 0.35, 1, 0.65],
      // The green pill, measured from its pixels (128,184,142) as [0.5361, 0.9169, 0.4056, 0.0713], with the same room.
      speak: [0.5331, 0.9149, 0.4116, 0.0753],
    },
  },
  // October's test account, with a full memory chart: the 2026-08 store capture's chart was empty. No title of any text is
  // on it. Cropped like `speak`, so the pair in Remember share one shape. The page says the numbers are an example account's.
  practice: {
    source: 'docs/specimens/app-captures/04-memory-horizon-dashboard.png',
    sha256: '11a6a40a15388b06033274e7da847f5821884f5ac772f1d19b69f1b38695f248',
    size: [1080, 2400],
    crop: { top: 118, bottom: 79 },
    regions: {},
  },
  // The 2026-12-20 set: the dev build on the Pixel emulator, signed out, dark theme, status bar in Android's demo mode
  // (9:41, full signal, no notifications). Whole captures: nothing is cropped. Every title on them is outside
  // src/data/flagged-texts.json: articles 549, 335, 356 and 421.
  reader: {
    source: 'docs/specimens/app-captures/2026-12-20/01-reader.png',
    sha256: 'fd0db94b6a60bf0cc08a0fd82c8d954a6ba4cd805012ec8164ef4362490eca7d',
    size: [1080, 2400],
    crop: { top: 0, bottom: 0 },
    regions: {},
  },
  word: {
    source: 'docs/specimens/app-captures/2026-12-20/02-word-card.png',
    sha256: '09a5405dcceb657aafa222e0a0500b50415f59074ff5e9f3f21ba3a35f21e4b9',
    size: [1080, 2400],
    crop: { top: 0, bottom: 0 },
    regions: {},
  },
  player: {
    source: 'docs/specimens/app-captures/2026-12-20/03-player.png',
    sha256: '3c6aec7519beab531dd999271c5699903275e3c7bf951dadee90f5a52e2fd917',
    size: [1080, 2400],
    crop: { top: 0, bottom: 0 },
    regions: {},
  },
  explore: {
    source: 'docs/specimens/app-captures/2026-12-20/04-explore.png',
    sha256: 'eceec8fe8157f798c00b2b46b832f171e49fd575969b06dead50472ca6b5e11c',
    size: [1080, 2400],
    crop: { top: 0, bottom: 0 },
    regions: {},
  },
  // The 2026-12-21 pair: one place in article 549, before and after a tap on وَالْفَرَجُ. Same device and settings.
  line: {
    source: 'docs/specimens/app-captures/2026-12-21/01-line.png',
    sha256: '733c92417c6a7413e6310d81d82d5cecd332d160cfaace6dc79250167473aabe',
    size: [1080, 2400],
    crop: { top: 0, bottom: 0 },
    regions: {},
  },
  card: {
    source: 'docs/specimens/app-captures/2026-12-21/02-card.png',
    sha256: '688f0f2081ad7a6de6126031d89197a742e51e82ba63350345233690f1df25a1',
    size: [1080, 2400],
    crop: { top: 0, bottom: 0 },
    regions: {},
  },
};

/** A capture's size after its crop. */
export const croppedSize = (capture) => [capture.size[0], capture.size[1] - capture.crop.top - capture.crop.bottom];
