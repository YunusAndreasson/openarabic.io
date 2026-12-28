// Safari's engine, as WebKitGTK on this machine: the nearest thing to an iPhone here, and not one. It has its own media controls and
// no touch. Needs the webkitgtk-6.0 package and Xvfb. Opens its own window on a virtual screen, never the owner's.
// usage: node scripts/check-webkit.mjs <origin> [screenshot folder]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import sharp from 'sharp';

const [ORIGIN, SHOTS] = process.argv.slice(2);
if (!process.env.OA_VIRTUAL_SCREEN) {
  const env = { ...process.env, OA_VIRTUAL_SCREEN: '1', GDK_BACKEND: 'x11' };
  delete env.WAYLAND_DISPLAY;
  const run = spawn('xvfb-run', ['-a', '-s', '-screen 0 1440x1100x24', process.execPath, ...process.argv.slice(1)], { stdio: 'inherit', env });
  process.exit(await new Promise((resolve) => run.on('close', resolve)));
}

const port = 9900 + Math.floor(Math.random() * 90);
const driver = spawn('WebKitWebDriver', [`--port=${port}`], { stdio: 'ignore' });
await sleep(1000);
async function ask(method, route, body) {
  const response = await fetch(`http://127.0.0.1:${port}${route}`, { method, headers: body ? { 'content-type': 'application/json' } : {}, body: body && JSON.stringify(body) });
  const { value } = await response.json();
  if (value?.error) throw new Error(`${value.error}: ${value.message}`);
  return value;
}

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ` ${JSON.stringify(detail)}`}`);
};
let session;
try {
  const started = await ask('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: '/usr/lib/webkitgtk-6.0/MiniBrowser', args: ['--automation'] } } } });
  session = `/session/${started.sessionId}`;
  const ev = (script) => ask('POST', `${session}/execute/sync`, { script, args: [] });
  const act = (actions) => ask('POST', `${session}/actions`, { actions });
  const goto = async (url) => {
    await ask('POST', `${session}/url`, { url: ORIGIN + url });
    await sleep(1200);
  };
  const shot = async (name) => {
    const png = Buffer.from(await ask('GET', `${session}/screenshot`), 'base64');
    if (SHOTS) fs.writeFileSync(path.join(SHOTS, `webkit-${name}.png`), png);
    return png;
  };
  /** What was drawn, not what the styles say: on 2026-12-23 the hero's words had opacity 1 and a picture painted over them. */
  const drawn = async (selector, name) => {
    const [x, y, width, height, view] = await ev(`const b = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [b.x, b.y, b.width, b.height, innerWidth]`);
    const png = await shot(name);
    const scale = (await sharp(png).metadata()).width / view;
    const [left, top, w, h] = [x, y, width, height].map((value) => Math.round(value * scale));
    const { channels } = await sharp(await sharp(png).extract({ left, top, width: w, height: h }).removeAlpha().greyscale().png().toBuffer()).stats();
    return channels[0].max > 180;
  };

  for (const width of [390, 1280]) {
    await ask('POST', `${session}/window/rect`, { x: 0, y: 0, width, height: 1000 });
    for (const [name, url, words] of [['home', '/', '.hero h1'], ['read', '/read/a-companion-at-battle-525', 'h1'], ['word', '/word/astonishing-7913', '.big-word'], ['dictionary', '/dictionary', 'h1'], ['letter', '/dictionary/b', 'h1'], ['category', '/category/aqeedah', 'h1'], ['author', '/author/ibn-al-jawzi-104', 'h1'], ['book', '/books/al-fawaid', 'h1'], ['download', '/download-app', 'h1']]) {
      await goto(url);
      check(`${width} ${name}: its first words are drawn`, await drawn(words, `${name}-${width}`), words);
      const over = await ev('return document.documentElement.scrollWidth - innerWidth');
      check(`${width} ${name}: nothing hangs over the side`, over <= 0, over);
    }

    await goto('/read/a-companion-at-battle-525');
    const word = '.t .w:nth-of-type(3)';
    const [x, y] = await ev(`const e = document.querySelector(${JSON.stringify(word)}); e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return [Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2)]`);
    await act([{ type: 'pointer', id: 'mouse', parameters: { pointerType: 'mouse' }, actions: [{ type: 'pointerMove', duration: 50, x, y }, { type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 }] }]);
    await sleep(900);
    const card = await ev(`const s = document.querySelector('#sheet'), b = s.getBoundingClientRect(), w = document.querySelector(${JSON.stringify(word)}).getBoundingClientRect(); return { open: s.matches(':popover-open'), gloss: document.querySelector('#se').textContent, clear: b.y >= w.bottom || b.bottom <= w.y, inside: b.x >= 0 && b.right <= innerWidth && b.bottom <= innerHeight, stayed: location.pathname.startsWith('/read/') }`);
    check(`${width} reader: a word opens its card, clear of the word and inside the window`, card.open && card.gloss && card.clear && card.inside && card.stayed, card);
    await act([{ type: 'key', id: 'keys', actions: [{ type: 'keyDown', value: '\uE00C' }, { type: 'keyUp', value: '\uE00C' }] }]);
    await sleep(500);
    check(`${width} reader: Escape closes it, back on the word`, await ev(`return !document.querySelector('#sheet').matches(':popover-open') && document.activeElement === document.querySelector(${JSON.stringify(word)})`));
    const moved = await ev(`const line = document.querySelectorAll('.t')[2], before = line.getBoundingClientRect().y; document.querySelector('.reader-tools input').click(); return line.getBoundingClientRect().y - before`);
    check(`${width} reader: Hide translation moves no line`, moved === 0, moved);
    check(`${width} reader: and takes the English from a screen reader too`, await ev("return [...document.querySelectorAll('#reader > .en')].every((line) => line.ariaHidden === 'true')"));
  }
} catch (error) {
  check('the run', false, error.message);
} finally {
  if (session) await ask('DELETE', session).catch(() => {});
  driver.kill();
}
console.log(failed ? `\n${failed} failed.` : '\nAll passed.');
process.exit(failed ? 1 : 0);
