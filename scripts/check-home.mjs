#!/usr/bin/env node
// Run against a served build with node scripts/check-home.mjs <origin> [zen|chromium|firefox].
// firefox is Playwright's own, for a machine without Zen: same engine, not the same browser.
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium, firefox } from 'playwright-core';
import line from '../src/data/hero-line.json' with { type: 'json' };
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
  assert(['chromium', 'firefox'].includes(name));
  const browser = name === 'firefox' ? await firefox.launch() : await chromium.launch({ executablePath: CHROMIUM });
  const page = await browser.newPage({ hasTouch: true });
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  const shared = {
    errors,
    goto: (url) => page.goto(url),
    resize: (size) => page.setViewportSize(size),
    ev: (code) => page.evaluate(code),
    press: (x, y) => page.touchscreen.tap(x, y),
    quit: () => browser.close(),
  };
  if (name === 'firefox') return { ...shared, advance: async (x, y, distance) => { await page.mouse.move(x, y); await page.mouse.wheel(0, distance); } };
  const cdp = await page.context().newCDPSession(page);
  return {
    ...shared,
    advance: async (x, y, distance) => {
      if (page.viewportSize().width >= 900) return page.mouse.wheel(0, distance);
      const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
      await touch('touchStart', [{ x, y }]);
      for (let i = 1; i <= 6; i++) await touch('touchMove', [{ x, y: y - distance * i / 6 }]);
      await sleep(100); // Lift after pausing so momentum doesn't skip the next example.
      await touch('touchEnd', []);
    },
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
  // Measure at rest. A sheet slides in, and a headless browser can stall halfway, so ask the animations and not the clock.
  // The page's smooth scrolling is switched off: its last half pixel would read as the passage moving.
  await ev('document.documentElement.style.scrollBehavior = "auto"');
  // A scroll effect takes its place a frame after the scroll, so give it that frame first.
  const rest = (selector) => sleep(200).then(() => waitFor(`(() => {
    const running = (el) => el.getAnimations({ subtree: true }).some((a) => a.timeline === document.timeline && a.playState === 'running' && a.effect.getComputedTiming().iterations !== Infinity);
    return !running(document.querySelector('${selector}')) && !running(document.querySelector('.hero-inner'));
  })()`));
  await rest('.hero-inner');
  assert(await ev('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), 'horizontal overflow');
  assert.equal(await ev('[...document.querySelectorAll(".w")].map(w => w.textContent).join(" ")'), line.arabic);
  assert.equal(await ev('[...document.querySelectorAll(".clause-english")].map(p => p.textContent).join(" ")'), line.english);
  assert(await ev(`[...document.querySelectorAll('.clause')].every(pair => {
    const en = pair.querySelector('p').getBoundingClientRect();
    const words = [...pair.querySelectorAll('.w')].map(w => w.getBoundingClientRect());
    return words.every(r => r.width >= 44 && r.height >= 44 && r.top === words[0].top && r.top >= en.bottom - 0.5 && r.top - en.bottom <= 36);
  })`), 'each translation directly above a single row of tappable words');
  // The marks stand high over the letters, so the air is measured from the open word's pane, which is set round them.
  assert(await ev(`(() => {
    const w = document.querySelector('.w:has(:checked)'), pane = getComputedStyle(w, '::before');
    const en = w.closest('.clause').querySelector('p').getBoundingClientRect();
    return w.getBoundingClientRect().top + parseFloat(pane.top) - en.bottom >= 3;
  })()`), 'the open word stands clear of the translation');
  // The point of the page is on the first screen: the whole line, and a word already taken apart.
  assert(await ev('[...document.querySelectorAll(".w")].every(w => w.getBoundingClientRect().bottom <= innerHeight)'), 'the line is on the first screen');
  if (height >= 600) assert(await ev(`document.querySelector(".joined:has(.threads):nth-child(${line.open + 1}) .joined-english").getBoundingClientRect().bottom <= innerHeight`), 'the open word and its English are on the first screen');
  const shown = '[...document.querySelectorAll(".joined")].filter(j => getComputedStyle(j).visibility === "visible").map(j => j.id).join()';
  assert.equal(await ev(shown), `p${line.open}`, 'one word is open on arrival');
  const positions = '[...document.querySelectorAll(".w, .hero-foot")].map(w => w.getBoundingClientRect().toJSON())';
  const before = await ev(positions);
  for (const [i, word] of line.words.entries()) {
    await tap(`.w:has(#w${i})`);
    await waitFor(`${shown} === 'p${i}'`);
    assert.equal(await ev(`document.querySelector('#p${i} .joined-arabic').textContent`), word.arabic);
    assert.equal(await ev(`document.querySelector('#p${i} .joined-english').textContent`), word.english);
    // Every part has its thread, from under its own letters to over the English of the same colour.
    assert(await ev(`(() => {
      const word = document.querySelector('#p${i}'), box = word.getBoundingClientRect();
      const middle = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2 - box.left; };
      const color = (el) => el.style.getPropertyValue('--part');
      const paths = [...word.querySelectorAll('.threads path')], arabic = [...(word.querySelector('.joined-arabic').checkVisibility() ? word.querySelectorAll('.joined-arabic span') : document.querySelectorAll('.w:has(#w${i}) span'))], english = [...word.querySelectorAll('.joined-english span')];
      arabic.splice(0, arabic.length, ...arabic.filter((part, n, all) => color(part) || !all.some((other) => !color(other) && other.textContent.length > part.textContent.length)));
      return paths.length === arabic.length && paths.length >= ${word.english_segments.length} && paths.every((path, n) => {
        const length = path.getTotalLength(), from = path.getPointAtLength(0), to = path.getPointAtLength(length);
        return Math.abs(from.x - middle(arabic[n])) < 1.5 && Math.abs(to.x - middle(english.find(e => color(e) === color(path)))) < 1.5 && to.y > from.y + 12;
      });
    })()`), `the threads of ${word.arabic}`);
    assert.deepEqual(await ev(positions), before, 'a press moved the line');
  }
  // The recording: the button plays it, the words light with it, and the slider moves it.
  await ev('document.querySelector(".player").scrollIntoView({block:"center",behavior:"instant"})');
  await rest('.play');
  await tap('.play');
  await waitFor(`!document.querySelector('#line-audio').paused && Number(getComputedStyle(document.querySelector('.player')).getPropertyValue('--t')) > 0.3`);
  assert.equal(await ev(`document.querySelector('.play').ariaLabel`), 'Pause');
  await tap('.play');
  await waitFor(`document.querySelector('#line-audio').paused`);
  await ev(`(() => { const range = document.querySelector('.scrub input'); range.value = 3; range.dispatchEvent(new Event('input')); })()`);
  await waitFor(`Math.abs(document.querySelector('#line-audio').currentTime - 3) < 0.05 && Math.abs(Number(getComputedStyle(document.querySelector('.player')).getPropertyValue('--t')) - 3) < 0.05`);
  // The scroll effects reach the built page. A minifier once folded their timelines away, and only the build showed it.
  for (const timeline of ['ScrollTimeline', 'ViewTimeline']) {
    assert(await ev(`document.getAnimations().some(a => a.timeline?.constructor.name === '${timeline}')`), `no ${timeline} runs: the build lost the scroll effects`);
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
  assert(await ev(`[...document.querySelectorAll('.backdrop')].length === 4 && [...document.querySelectorAll('.backdrop')].every(b => {
    const r = b.getBoundingClientRect(), style = getComputedStyle(b);
    return r.left <= 0.5 && r.right >= document.documentElement.clientWidth - 0.5 && (style.maskImage || style.webkitMaskImage || 'none') !== 'none';
  })`), 'every landscape is full-bleed and masked');

  // Follow the page with real input. A stationary screenshot misses what disappears between stops
  // or never comes back after a quick swipe.
  await ev('document.querySelector("#read").scrollIntoView({behavior:"instant"})');
  await sleep(300); // A swipe sent in the same frame as that jump is dropped.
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
    // A loaded machine can drop one synthetic event, so a stop is a trap only if a second one moves nothing either.
    let moved = false;
    for (let tries = 0; tries < 2 && !moved; tries++) {
      await driver.advance(Math.round(width / 2), Math.round(height * 0.8), Math.round(height * 0.55));
      for (let wait = 0; wait < 50 && !moved; wait++) {
        await sleep(40);
        moved = await ev(`scrollY > ${top}`);
      }
    }
    assert(moved, `the page stops scrolling at ${top}`);
    await sleep(120);
  }
  assert.equal(seen.size, 5, 'all five app screens visible while scrolling');
  // Each section names its own screens, so none is shown twice.
  assert(await ev(`(() => { const s = [...document.querySelectorAll('.device img')].map(i => i.getAttribute('src')); return new Set(s).size === s.length; })()`), 'no app screen is shown twice');
  assert(await ev('document.querySelector("#close").getBoundingClientRect().top < innerHeight'), 'reached the close');
  assert.deepEqual(driver.errors ?? [], [], 'console errors');
}

for (const name of process.argv[3] ? [process.argv[3]] : ['zen', 'chromium']) {
  const driver = await start(name);
  try {
    for (const [width, height] of sizes) {
      await check(driver, width, height);
      console.log(`PASS ${name} ${width}×${height} line, threads and app demos`);
    }
  } finally {
    await driver.quit();
  }
}
