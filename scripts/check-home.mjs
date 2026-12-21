#!/usr/bin/env node
// Run against a served build with node scripts/check-home.mjs <origin> [zen|chromium].
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium } from 'playwright-core';
import line from '../src/data/story-line.json' with { type: 'json' };
import { CHROMIUM } from './ship/lib.mjs';
import { zenSession } from './zen-driver.mjs';

const origin = process.argv[2] ?? 'http://127.0.0.1:4400';
const sizes = [[390, 664], [375, 553], [1280, 640]];

async function start(name) {
  if (name === 'zen') {
    const z = await zenSession({ prefs: { 'general.smoothScroll': false } });
    await z.send('browsingContext.activate', { context: z.context });
    return {
      ...z,
      resize: (viewport) => z.send('browsingContext.setViewport', { context: z.context, viewport }),
      advance: (x, y, distance) => z.send('input.performActions', {
        context: z.context,
        actions: [{ type: 'wheel', id: 'wheel', actions: [{ type: 'scroll', x, y, deltaX: 0, deltaY: distance }] }],
      }),
      press: (x, y) => z.send('input.performActions', {
        context: z.context,
        actions: [{ type: 'pointer', id: 'mouse', parameters: { pointerType: 'mouse' }, actions: [
          { type: 'pointerMove', x, y }, { type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 },
        ] }],
      }),
    };
  }
  assert.equal(name, 'chromium');
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  const page = await browser.newPage({ hasTouch: true });
  const cdp = await page.context().newCDPSession(page);
  return {
    advance: async (x, y, distance) => {
      if (page.viewportSize().width >= 900) return page.mouse.wheel(0, distance);
      const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
      await touch('touchStart', [{ x, y }]);
      for (let i = 1; i <= 6; i++) await touch('touchMove', [{ x, y: y - distance * i / 6 }]);
      await sleep(100); // Lift after pausing so momentum doesn't skip the next example.
      await touch('touchEnd', []);
    },
    goto: (url) => page.goto(url),
    resize: (size) => page.setViewportSize(size),
    ev: (code) => page.evaluate(code),
    press: (x, y) => page.touchscreen.tap(x, y),
    quit: () => browser.close(),
  };
}

async function check(driver, width, height) {
  const { ev, press } = driver;
  await driver.resize({ width, height });
  await driver.goto(origin + '/');
  await ev('document.fonts.ready.then(() => true)');
  const tap = async (selector) => {
    const [x, y] = await ev(`(() => {
      const r = document.querySelector('${selector}').getBoundingClientRect();
      return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    })()`);
    assert(x >= 0 && x < width && y >= 0 && y < height, selector + ' out of view');
    await press(x, y);
  };
  const waitFor = async (expression) => {
    for (let i = 0; i < 100; i++) {
      if (await ev(expression)) return;
      await sleep(40);
    }
    assert.fail(expression);
  };
  await ev('document.querySelector(".hero-try a").scrollIntoView({block:"nearest"})');
  await tap('.hero-try a');
  // The passage lands under the sticky bar, not behind it.
  await waitFor('location.hash === "#payoff" && Math.abs(document.querySelector("#payoff").getBoundingClientRect().top - document.querySelector(".bar").getBoundingClientRect().bottom) < 1.5');
  assert(await ev('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), 'horizontal overflow');
  assert.equal(await ev('[...document.querySelectorAll(".w")].map(w => w.textContent).join(" ")'), line.arabic);
  assert.equal(await ev('[...document.querySelectorAll(".payoff-english")].map(p => p.textContent).join(" ")'), line.english);
  assert(await ev(`[...document.querySelectorAll('.clause')].every(pair => {
    const en = pair.querySelector('p').getBoundingClientRect();
    const words = [...pair.querySelectorAll('.w')].map(w => w.getBoundingClientRect());
    return en.top >= document.querySelector('.bar').getBoundingClientRect().bottom && words.every(r => r.width >= 44 && r.height >= 44 && r.top >= en.bottom && r.top - en.bottom <= 6);
  })`), 'each translation directly above a single row of tappable words');
  assert(await ev('document.querySelector("#lift").getBoundingClientRect().bottom <= innerHeight'), 'toggle visible');
  const positions = '[...document.querySelectorAll(".w, #lift")].map(w => w.getBoundingClientRect().toJSON())';
  const before = await ev(positions);
  for (const hidden of [true, false]) {
    await tap('#lift');
    await waitFor(`[...document.querySelectorAll('.payoff-english')].every(p => getComputedStyle(p).visibility === '${hidden ? 'hidden' : 'visible'}')`);
    assert.deepEqual(await ev(positions), before, 'translation toggle moved the passage');
    if (!hidden) continue;
    for (const [i, word] of line.words.entries()) {
      const selector = `[popovertarget="w${i}"].w`;
      await tap(selector);
      await waitFor(`document.querySelector('#w${i}').matches(':popover-open')`);
      assert.equal(await ev(`document.querySelector('#w${i} .card-gloss').textContent`), word.english);
      await tap(`#w${i} .close`);
      await waitFor(`!document.querySelector(':popover-open') && document.activeElement.matches('${selector}')`);
    }
  }
  // An app screen is shown whole: its picture keeps the file's own shape, and nothing is drawn over it.
  const demos = `[...document.querySelectorAll('.feature .device')]`;
  await ev(`Promise.all([...document.querySelectorAll('.device img')].map(img => { img.loading = 'eager'; return img.decode().catch(() => {}); })).then(() => true)`);
  assert(await ev(`[...document.querySelectorAll('.device img')].every(img => {
    const r = img.getBoundingClientRect();
    return img.naturalWidth > 0 && getComputedStyle(img).objectFit !== 'cover' && Math.abs(r.width / r.height - img.naturalWidth / img.naturalHeight) < 0.01;
  })`), 'every app screen is whole, at its own shape');
  assert.equal(await ev(`document.querySelectorAll('.device > :not(picture)').length`), 0, 'nothing drawn on an app screen');
  // A landscape runs from edge to edge of the window and fades into the page: never a picture in a box.
  assert(await ev(`[...document.querySelectorAll('.backdrop')].length === 3 && [...document.querySelectorAll('.backdrop')].every(b => {
    const r = b.getBoundingClientRect(), style = getComputedStyle(b);
    return r.left <= 0.5 && r.right >= document.documentElement.clientWidth - 0.5 && (style.maskImage || style.webkitMaskImage || 'none') !== 'none';
  })`), 'every landscape is full-bleed and masked');

  // Follow the page with real input. A stationary screenshot misses what disappears between stops
  // or never comes back after a quick swipe.
  const seen = new Set();
  for (let i = 0; i < 60; i++) {
    const { top, done, visible } = await ev(`({
      top: scrollY,
      done: document.querySelector('#close').getBoundingClientRect().top < innerHeight,
      visible: ${demos}.flatMap((device, index) => {
        const rect = device.getBoundingClientRect();
        const notes = device.closest('.feature').querySelector('.notes');
        return rect.top < innerHeight && rect.bottom > 0 && rect.left < innerWidth && rect.right > 0 &&
          device.checkVisibility({opacityProperty: true, visibilityProperty: true}) &&
          notes.checkVisibility({opacityProperty: true, visibilityProperty: true}) ? [index] : [];
      }),
    })`);
    visible.forEach(index => seen.add(index));
    if (done) break;
    await driver.advance(Math.round(width / 2), Math.round(height * 0.8), Math.round(height * 0.55));
    await waitFor(`scrollY > ${top}`);
    await sleep(120);
  }
  assert.equal(seen.size, 5, 'all five app screens visible while scrolling');
  // Each section names its own screens, so none is shown twice.
  assert(await ev(`(() => { const s = [...document.querySelectorAll('.device img')].map(i => i.getAttribute('src')); return new Set(s).size === s.length; })()`), 'no app screen is shown twice');
  assert(await ev('document.querySelector("#close").getBoundingClientRect().top < innerHeight'), 'reached the close');
}

for (const name of process.argv[3] ? [process.argv[3]] : ['zen', 'chromium']) {
  const driver = await start(name);
  try {
    for (const [width, height] of sizes) {
      await check(driver, width, height);
      console.log(`PASS ${name} ${width}×${height} passage, toggle, word cards and app demos`);
    }
  } finally {
    await driver.quit();
  }
}
