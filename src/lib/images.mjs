// Build-time only. The manifest `pnpm ship` writes after copying and resizing the article images (D9). No image means no <img>.
import fs from 'node:fs';
import path from 'node:path';
import { imageSource } from './words.mjs';

let manifest;
function read() {
  if (!manifest) {
    const file = path.join(process.cwd(), 'public/img/manifest.json');
    manifest = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  }
  return manifest;
}

export function imageOf(url) {
  const entry = read()[imageSource(url)];
  if (!entry) return null;
  const { base, width, height, widths } = entry;
  const src = (wanted) => `/img/${base}-${widths.find((w) => w >= wanted) ?? widths.at(-1)}.webp`;
  const upTo = (most) => widths.filter((w, index) => index === 0 || w <= most).map((w) => `/img/${base}-${w}.webp ${w}w`).join(', ');
  // A card is 290px wide at most, and a list has 80 of them: it names only the widths it can use.
  return { width, height, src, srcset: upTo(Infinity), cardSrcset: upTo(640), og: `/img/${base}-og.jpg` };
}
