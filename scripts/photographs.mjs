#!/usr/bin/env node
// Makes the home page's photographs from their originals, so the set is graded, cut and encoded the same way.
// usage: node scripts/photographs.mjs [--draft] [name ...]   (no name makes them all; a draft is quick and rough)
// Reads docs/imagery/covers/<name>.webp. Writes public/home/<name>.{avif,webp} for a laptop, <name>-large.* for a dense
// screen, <name>-tall.* for a phone, and the one tile of grain laid over them all.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { themeColorHex } from '../src/styles/tokens.generated.ts';

const FROM = 'docs/imagery/covers';
const OUT = 'public/home';
// The page's own ground. Every picture's black is brought to it, so no edge shows where a picture ends.
const GROUND = [1, 3, 5].map((at) => Number.parseInt(themeColorHex.slice(at, at + 2), 16) / 255);
const WIDTH = 1600;
const LARGE = 3100;
const TALL = 1000;

// The originals are exposed as a full negative and printed down here.
// light: exposure. toe: how fast the shade falls to the ground. colour: 1 keeps the original's. glow: light spilling round a highlight, as in film.
// tall: the phone's cut, as [left, top, width, height] in shares of the original.
const PHOTOGRAPHS = {
  lesson: { light: 1.08, toe: 1.08, colour: 0.95, glow: 0.15, tall: [0.5, 0.1, 0.465, 0.66] },
  ring: { light: 1, toe: 1.16, colour: 0.95, glow: 0.2, tall: [0.06, 0.08, 0.54, 0.9] },
  ferry: { light: 1.2, toe: 1.1, colour: 1, glow: 0.15, tall: [0, 0, 0.52, 0.8] },
  quay: { light: 1.05, toe: 1.1, colour: 0.9, glow: 0.15, tall: [0.48, 0.04, 0.52, 0.96] },
  court: { light: 1.05, toe: 1.1, colour: 1, glow: 0.15, tall: [0, 0, 0.5, 0.8] },
};
const ENCODE = { avif: { quality: 62, effort: 4, chromaSubsampling: '4:4:4' }, webp: { quality: 80, effort: 5, smartSubsample: true } };
// A phone shows its cut at about a third of its size, and the first one is what a slow line waits for.
const ENCODE_TALL = { avif: { quality: 54, effort: 4 }, webp: { quality: 72, effort: 5, smartSubsample: true } };

/** Prints one negative: exposure and shade, a little colour out, light spilling round the highlights, the page's ground under the black. */
async function printed(name, { light, toe, colour, glow }) {
  const { data, info } = await sharp(path.join(FROM, `${name}.webp`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const pixels = info.width * info.height;
  const film = new Float32Array(pixels * 3);
  const bright = Buffer.alloc(pixels);
  for (let i = 0; i < pixels; i++) {
    const [r, g, b] = [0, 1, 2].map((c) => (data[i * 3 + c] / 255) * light);
    const grey = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    // The shade falls by its lightness, not by channel, so a dark red spine stays red.
    const fall = grey > 0 ? grey ** (toe - 1) : 0;
    film[i * 3] = (grey + (r - grey) * colour) * fall;
    film[i * 3 + 1] = (grey + (g - grey) * colour) * fall;
    film[i * 3 + 2] = (grey + (b - grey) * colour) * fall;
    bright[i] = Math.round(255 * Math.min(1, Math.max(0, (grey * fall - 0.5) / 0.5)));
  }
  const spill = await sharp(bright, { raw: { width: info.width, height: info.height, channels: 1 } }).blur(info.width / 130).extractChannel(0).raw().toBuffer();
  if (spill.length !== pixels) throw new Error(`photographs: ${name}'s light spill has ${spill.length} values for ${pixels} pixels.`);
  const random = seeded(7);
  const HALO = [0.34, 0.17, 0.07];
  for (let i = 0; i < pixels; i++) {
    const noise = random() - random();
    for (let c = 0; c < 3; c++) {
      const value = Math.min(1, Math.max(0, film[i * 3 + c]));
      const lit = 1 - (1 - value) * (1 - (spill[i] / 255) * HALO[c] * glow);
      // Screened over the ground, so highlights roll off instead of clipping. One step of noise keeps dark gradients from banding.
      data[i * 3 + c] = Math.min(255, Math.max(0, Math.round(255 * (1 - (1 - GROUND[c]) * (1 - lit)) + noise)));
    }
  }
  return { image: sharp(data, { raw: info }), ...info };
}

/** A repeatable random number, so the same originals give the same files. */
function seeded(state) {
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

fs.mkdirSync(OUT, { recursive: true });
const draft = process.argv.includes('--draft');
if (draft) for (const settings of [...Object.values(ENCODE), ...Object.values(ENCODE_TALL)]) settings.effort = 0;
const wanted = process.argv.slice(2).filter((word) => word !== '--draft');
for (const [name, photograph] of Object.entries(PHOTOGRAPHS)) {
  if (wanted.length && !wanted.includes(name)) continue;
  const { image, width, height } = await printed(name, photograph);
  const [left, top, across, down] = photograph.tall;
  const cut = { left: Math.round(left * width), top: Math.round(top * height), width: Math.round(across * width), height: Math.round(down * height) };
  const files = {
    [name]: image.clone().resize({ width: WIDTH }),
    [`${name}-large`]: image.clone().resize({ width: LARGE }),
    [`${name}-tall`]: image.clone().extract(cut).resize({ width: TALL }),
  };
  for (const [file, picture] of Object.entries(files)) {
    for (const format of ['avif', 'webp']) {
      const made = await picture.clone()[format]((file.endsWith('-tall') ? ENCODE_TALL : ENCODE)[format]).toFile(path.join(OUT, `${file}.${format}`));
      console.log(`${file}.${format} ${made.width}×${made.height} ${Math.round(made.size / 1000)} KB`);
    }
  }
}

// Grain: black and white specks of low alpha, softened a little. It tiles, so its edges wrap.
const SIDE = 192;
const random = seeded(11);
const raw = Float32Array.from({ length: SIDE * SIDE }, () => random() + random() + random() - 1.5);
const at = (x, y) => raw[((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE)];
// The mean of each speck's surroundings is taken away: slow changes are what the eye sees repeat from tile to tile.
const around = (x, y) => {
  let sum = 0;
  for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) sum += at(x + dx, y + dy);
  return sum / 49;
};
const tile = Buffer.alloc(SIDE * SIDE * 4);
for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) {
  const value = 0.6 * at(x, y) + 0.1 * (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) - around(x, y);
  const i = (y * SIDE + x) * 4;
  tile.fill(value > 0 ? 255 : 0, i, i + 3);
  tile[i + 3] = Math.min(14, Math.round(Math.abs(value) * (value > 0 ? 8 : 9)));
}
const grain = await sharp(tile, { raw: { width: SIDE, height: SIDE, channels: 4 } }).webp({ lossless: true, effort: 6 }).toFile(path.join(OUT, 'grain.webp'));
console.log(`grain: ${grain.size} B`);
