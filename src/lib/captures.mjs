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
});

export const CAPTURES = {
  reader: pixel('2026-12-27-covers', 'reader', '722113557e869ab96a0c6b8df41fd565d31600f19321c28f5967c2b000f82676'),
  word: pixel('2026-12-27-covers', 'word', '3331b4631c88bac2aed242123e2fdcdbecd7e2c001b0ac55de0e3a40f9580d15'),
  line: pixel('2026-12-27-covers', 'line', '16ba037723b6a9357bc06669532f0bae49f420029b328a3beb969d1acd493654'),
  card: pixel('2026-12-27-covers', 'card', '03e08a5dfb49a1d7ff250f18c58abb7c370ff4e773750bb2810835d1e3fe0e8f'),
  explore: pixel('2026-12-24-polish', 'explore', 'a6b6d8d67bac4ec8da35b2c11470e94d6ccf60e3fb5cc2dee8f80f8b1364d4f3'),
  player: pixel('2026-12-27-covers', 'player', 'b0ffb57fb0bd5f4cc085b633bf67146941818d6dd971b66be14d332a0935da2e'),
  practice: pixel('2026-12-24-polish', 'practice', 'd92137ca54ad4a9e3a80a95568f59d14be466d659d892dc46e00f38d71040117'),
  speak: pixel('2026-12-24-polish', 'speak', 'c4129d394303757ee0ff7a2d315103f8c6b6b95e5c2134c9c98f66613b9b7e36'),
};

/** A capture's size after its crop.
 * @returns {[width: number, height: number]} */
export const croppedSize = (capture) => [capture.size[0], capture.size[1] - capture.crop.top - capture.crop.bottom];
