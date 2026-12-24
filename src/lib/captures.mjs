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
  reader: pixel('2026-12-24-polish', 'reader', '962628323782cae42ee62a908861fa7666e0539754440a0d80c92597a478514d'),
  word: pixel('2026-12-24-polish', 'word', 'd8fef6ae297a95659d58c50f693d034d95f8f7ca877701c6195c062e2ab4d1f0'),
  line: pixel('2026-12-24-polish', 'line', '9f753fdd9f717e7fad60dbc79ae9b8669a28de6a4c06e9fe46a436887ba20a02'),
  card: pixel('2026-12-24-polish', 'card', '96d77d83e00ebc213c9c62cb44731fc7eed348cff816648267a89afa969f90da'),
  explore: pixel('2026-12-24-polish', 'explore', 'a6b6d8d67bac4ec8da35b2c11470e94d6ccf60e3fb5cc2dee8f80f8b1364d4f3'),
  player: pixel('2026-12-24-polish', 'player', '2343e08877771d336a1f8921de9c7eb1e877c0bfc86302cafac534d1b32ae98f'),
  practice: pixel('2026-12-24-polish', 'practice', 'd92137ca54ad4a9e3a80a95568f59d14be466d659d892dc46e00f38d71040117'),
  speak: pixel('2026-12-24-polish', 'speak', 'c4129d394303757ee0ff7a2d315103f8c6b6b95e5c2134c9c98f66613b9b7e36'),
};

/** A capture's size after its crop. */
export const croppedSize = (capture) => [capture.size[0], capture.size[1] - capture.crop.top - capture.crop.bottom];
