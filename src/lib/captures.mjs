// Current app screens used on the homepage, in offers and on /download-app.
// node scripts/captures.mjs verifies each original before encoding both sizes.

/** Shared encoder settings for full and small copies. */
export const ENCODE = { webp: { quality: 70, effort: 6 }, avif: { quality: 53 } };

/** The small copy, for offers and /download-app, where a screen is shown at most about 240 px wide. */
export const SMALL_WIDTH = 480;

/** Only cropped screens use this ratio. Whole captures retain their own dimensions. */
export const RATIO = 1080 / 2203;

// Night theme, Pixel emulator in Android demo mode. Whole screens, including the status bar.
// See the dated capture notes for the app revision and the articles on each screen.
const pixel = (name, sha256) => ({
  source: `docs/specimens/app-captures/2026-12-22/${name}.png`,
  sha256,
  size: [1080, 2400],
  crop: { top: 0, bottom: 0 },
  regions: {},
});

export const CAPTURES = {
  reader: pixel('reader', '32f125c0773b43e338f2fbc6e71ec5031d94704e48354add771e4b7849bb91ba'),
  word: pixel('word', 'dd0df25a800b51cc4a8ad0108c0cca1bf52e26be790518405100bea07936e619'),
  line: pixel('line', '1d731af2cee5fdc49f86a24c4cfcc50465c2631618d43f5b4e6a3bf36192fceb'),
  card: pixel('card', '3f3b377b591bfec766ada48a27810c9ee3d9b37c7b9656d2a3090a660cf917e8'),
  explore: pixel('explore', '1f98a4bf6f4fb6cbb555051f75d558f9d984e567b793ddd9071d98f529b274de'),
  player: pixel('player', '9927802cf513dd2b910b55f081f8d4fe571392308f64323a25840dc4a1cab516'),
  practice: pixel('practice', '66f8c4d61de36467166008787d6ef9e4708f336ffb7e65ae74b99dec1727ac27'),
  speak: pixel('speak', 'a50207ea61cbd35ef27cfcc6b8e6927f3393bcfdbbd6b79da1aaf2240aab321f'),
};

/** A capture's size after its crop. */
export const croppedSize = (capture) => [capture.size[0], capture.size[1] - capture.crop.top - capture.crop.bottom];
