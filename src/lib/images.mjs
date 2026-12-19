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

// The 12 excerpts the home page shows carry this site's own photographs (docs/imagery/polish/brief.md), committed in
// public/excerpts. Every other article keeps the image stored with it.
const overrides = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/image-overrides.json'), 'utf8'));

export function imageOf(url, id) {
  const own = overrides[id];
  if (own) {
    const { width, height, widths } = own;
    const src = (wanted) => `/excerpts/${id}-${widths.find((w) => w >= wanted) ?? widths.at(-1)}.webp`;
    return { width, height, src, srcset: widths.map((w) => `/excerpts/${id}-${w}.webp ${w}w`).join(', '), og: `/excerpts/${id}-og.jpg` };
  }
  const entry = read()[imageSource(url)];
  if (!entry) return null;
  const { base, width, height, widths } = entry;
  const src = (wanted) => `/img/${base}-${widths.find((w) => w >= wanted) ?? widths.at(-1)}.webp`;
  return { width, height, src, srcset: widths.map((w) => `/img/${base}-${w}.webp ${w}w`).join(', '), og: `/img/${base}-og.jpg` };
}
