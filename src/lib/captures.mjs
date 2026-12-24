// Current app screens used on the homepage, in offers and on /download-app.
// node scripts/captures.mjs verifies each original before encoding both sizes.

/** Shared encoder settings for full and small copies. */
export const ENCODE = { webp: { quality: 70, effort: 6 }, avif: { quality: 53 } };

/** The small copy, for offers and /download-app, where a screen is shown at most about 240 px wide. */
export const SMALL_WIDTH = 480;

/** Only cropped screens use this ratio. Whole captures retain their own dimensions. */
export const RATIO = 1080 / 2203;

// The app's monochrome Dark theme, Pixel emulator in Android demo mode. Whole screens, including the status bar.
// See the dated capture notes for the app revision and the articles on each screen.
const pixel = (day, name, sha256) => ({
  source: `docs/specimens/app-captures/${day}/${name}.png`,
  sha256,
  size: [1080, 2400],
  crop: { top: 0, bottom: 0 },
  regions: {},
});

export const CAPTURES = {
  reader: pixel('2026-12-24-monochrome', 'reader', '40070ed645e6e6b9c14cd95223be2be7683dac5485f1f940e3e9fa40c1799200'),
  word: pixel('2026-12-24-monochrome', 'word', '6fd21a87e43ed12252308e3c604153356b87c5622e866acbade5daaa9198ba46'),
  line: pixel('2026-12-24-monochrome', 'line', '24aa5f2dc9304820b6eae8894ac2acb6ec63c2b6b1d35dfed6919e36be7795f5'),
  card: pixel('2026-12-24-monochrome', 'card', 'f9a5fb48f0a00e26600fa462f93ecfba1eecc689e63ee0ff4560fcd1d6afbb41'),
  explore: pixel('2026-12-24-monochrome', 'explore', '8a602348c777ac508bcf652ed50a15c9981952858d553284bed1249d5c0e3bf8'),
  player: pixel('2026-12-24-monochrome', 'player', 'd580bf013b51a45aeb4886433e56993cde08d4326af738cbbcd4f781acbb1f52'),
  practice: pixel('2026-12-24-monochrome', 'practice', 'a77ce3589527c4374616d08a35781523451c34ae2d9648ee4b34187c203e6919'),
  speak: pixel('2026-12-24-monochrome', 'speak', 'b1ac371baffb62b4ebbf2420faaa813757beabfae282633be07473dad78c8e64'),
};

/** A capture's size after its crop. */
export const croppedSize = (capture) => [capture.size[0], capture.size[1] - capture.crop.top - capture.crop.bottom];
