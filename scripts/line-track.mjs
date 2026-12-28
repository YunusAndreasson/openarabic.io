#!/usr/bin/env node
// Writes src/data/line-track.json, what the home page's player draws: the loudness of the line's recording as bars, and
// when each word is spoken. Run after replacing src/assets/story/line-7106-ar.mp3, with ffmpeg installed.
// The word times can't be computed here. They came once, on 2026-12-22, from a forced alignment of this recording against
// its words (torchaudio MMS_FA, confidence 0.51 to 0.71 per word). A new recording needs new ones.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import line from '../src/data/story-line.json' with { type: 'json' };

const SOURCE = 'src/assets/story/line-7106-ar.mp3';
const ALIGNED = '999588db5423';
const STARTS = [0.06, 0.702, 1.324, 2.167, 2.488, 3.13, 4.174, 4.856, 5.338];
const BARS = 72;
const RATE = 8000;

const file = fs.readFileSync(SOURCE);
const sha256 = createHash('sha256').update(file).digest('hex');
if (!sha256.startsWith(ALIGNED)) throw new Error(`${SOURCE} is not the recording the word times were measured on (${sha256}).`);
if (STARTS.length !== line.words.length) throw new Error('line-track: one start per word.');

const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', SOURCE, '-ar', String(RATE), '-ac', '1', '-f', 's16le', '-'], { maxBuffer: 1 << 26 });
const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1);
const size = samples.length / BARS;
const loudness = Array.from({ length: BARS }, (_, bar) => {
  const part = samples.subarray(Math.floor(bar * size), Math.floor((bar + 1) * size));
  return Math.sqrt(part.reduce((sum, value) => sum + value * value, 0) / part.length);
});
const top = Math.max(...loudness);
// The square root lifts the quiet consonants, so the drawing reads as speech and not as nine spikes.
const bars = loudness.map((value) => Number(Math.sqrt(value / top).toFixed(2)));

fs.writeFileSync('src/data/line-track.json', `${JSON.stringify({ sha256, seconds: samples.length / RATE, starts: STARTS, bars })}\n`);
console.log(`${BARS} bars, ${samples.length / RATE} s`);
