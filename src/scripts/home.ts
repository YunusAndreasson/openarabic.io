// The page reads whole without this file. It draws the threads between a word's parts and their English, and gives the
// recordings their own controls. Everything else that moves is CSS: src/styles/home.css.

// A thread from each part of a word to its English. Where the parts stand depends on the font and the window, so they are
// measured, and again when either changes. The first of the Arabic is on the right and of the English on the left, so
// threads cross: that is the point.
const joined = [...document.querySelectorAll<HTMLElement>('.joined')].map((word) => {
  const [arabic, english] = ['.joined-arabic', '.joined-english'].map((side) => word.querySelector<HTMLElement>(side)!);
  const spans = [...english.querySelectorAll('span')];
  const threads = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  threads.classList.add('threads');
  threads.ariaHidden = 'true';
  // Parts pair by their colour, which is how the app pairs them. Those with none are the stem, and pair with each other.
  // A shorter uncoloured part, a preposition English leaves out, has no English and so no thread.
  let from = 0;
  const parts = [...arabic.querySelectorAll('span')];
  const bare = parts.filter((part) => !part.style.getPropertyValue('--part')).sort((a, b) => b.textContent.length - a.textContent.length);
  const pairs = parts.map((part, step) => {
    const start = from;
    from += part.textContent.length;
    const color = part.style.getPropertyValue('--part');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('pathLength', '1');
    path.style.cssText = `--step:${step};${color && `--part:${color}`}`;
    return { start, end: from, path, to: bare.indexOf(part) > 0 ? undefined : spans.find((span) => span.style.getPropertyValue('--part') === color) };
  });
  threads.append(...pairs.flatMap(({ path, to }) => (to ? [path] : [])));
  word.append(threads);
  // In a wide window the word isn't shown again: its threads leave the line itself.
  const inLine = document.querySelector<HTMLElement>(`.w:has(#${word.id.replace('p', 'w')})`)!;
  return { word, arabic, inLine, english, pairs };
});

// iOS below 26.2 breaks a word's joins at a coloured part, so there a word keeps one colour. The reader does the same.
if (!CSS.supports('field-sizing: content')) {
  for (const word of document.querySelectorAll<HTMLElement>('.joined-arabic')) word.textContent = word.textContent;
  for (const word of document.querySelectorAll('.w')) word.replaceChildren(word.querySelector('input')!, word.textContent);
}

/** Where the letters from `start` to `end` stand, whether or not the word is still in parts. */
function letters(word: HTMLElement, start: number, end: number) {
  const range = document.createRange();
  const texts = document.createTreeWalker(word, NodeFilter.SHOW_TEXT);
  for (let at = 0, node = texts.nextNode(); node; at += node.textContent!.length, node = texts.nextNode()) {
    const length = node.textContent!.length;
    if (start >= at && start < at + length) range.setStart(node, start - at);
    if (end > at && end <= at + length) range.setEnd(node, end - at);
  }
  return range.getBoundingClientRect();
}
function thread() {
  for (const { word, arabic, inLine, english, pairs } of joined) {
    const source = arabic.checkVisibility() ? arabic : inLine;
    const box = word.getBoundingClientRect();
    // Under the lowest mark, and over the tallest letter.
    const top = source.getBoundingClientRect().bottom - box.top + (source === inLine ? 6 : -2);
    const bottom = english.getBoundingClientRect().top - box.top - 4;
    for (const { start, end, path, to } of pairs) {
      if (!to) continue;
      const [a, b] = [letters(source, start, end), to.getBoundingClientRect()].map((r) => r.left + r.width / 2 - box.left);
      const middle = (top + bottom) / 2;
      path.setAttribute('d', `M${a} ${top}C${a} ${middle} ${b} ${middle} ${b} ${bottom}`);
    }
  }
}
new ResizeObserver(thread).observe(document.querySelector('.passage')!);
// Not `fonts.ready`: asking for it lays the page out there and then, before its first paint.
document.fonts.addEventListener('loadingdone', thread);

// A button names its recording in the markup, `commandfor` and `command="--toggle"`. Where a browser can't do that, the
// native controls stay.
if ('commandForElement' in HTMLButtonElement.prototype) {
  const recordings = document.querySelectorAll<HTMLAudioElement>('.joined audio, .player audio');
  for (const audio of recordings) {
    const button = document.querySelector<HTMLButtonElement>(`[commandfor="${audio.id}"]`)!;
    const play = button.ariaLabel;
    audio.controls = false;
    audio.hidden = true;
    button.hidden = false;
    audio.addEventListener('command', () => (audio.paused ? audio.play() : audio.pause()));
    audio.addEventListener('pause', () => (button.ariaLabel = play));
    audio.addEventListener('play', () => {
      button.ariaLabel = 'Pause';
      // One voice at a time.
      for (const other of recordings) if (other !== audio) other.pause();
    });
  }

  const player = document.querySelector<HTMLElement>('.player')!;
  const audio = player.querySelector('audio')!;
  const range = player.querySelector('input')!;
  const time = player.querySelector<HTMLElement>('.time')!;
  const length = Number(range.max);
  // The recording is as heavy as the first photograph, so it waits until the player is a screen away.
  const near = new IntersectionObserver((seen) => {
    if (!seen.some((entry) => entry.isIntersecting)) return;
    audio.preload = 'metadata';
    near.disconnect();
  }, { rootMargin: '100%' });
  near.observe(player);
  const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  // `--t` is the second being heard. One animation runs it beside the sound, so the bars and the words need no frame loop.
  const hand = player.animate({ '--t': ['0', String(length)] }, { duration: length * 1000, fill: 'both' });
  hand.pause();
  const draw = () => {
    const at = audio.currentTime * 1000;
    if (audio.paused || audio.seeking || Math.abs(Number(hand.currentTime) - at) > 60) hand.currentTime = at;
    if (audio.paused) hand.pause();
    else hand.play();
    range.value = String(audio.currentTime);
    range.ariaValueText = `${clock(audio.currentTime)} / ${clock(length)}`;
    time.textContent = clock(audio.currentTime || length);
    player.toggleAttribute('data-started', audio.currentTime > 0 || !audio.paused);
  };
  player.querySelector<HTMLElement>('.scrub')!.hidden = false;
  time.hidden = false;
  range.addEventListener('input', () => {
    audio.currentTime = Number(range.value);
    draw();
  });
  // The browser's own arrow step is a hundredth of a second here: too small to hear. Half a second is about a word.
  range.addEventListener('keydown', (event) => {
    const by = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[event.key];
    if (!by) return;
    event.preventDefault();
    audio.currentTime = Math.min(length, Math.max(0, audio.currentTime + by));
    draw();
  });
  for (const event of ['timeupdate', 'playing', 'pause', 'seeked']) audio.addEventListener(event, draw);
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    draw();
  });
  draw();
}

// Another word: the last one stops speaking.
document.querySelector('.text')!.addEventListener('change', () => {
  for (const audio of document.querySelectorAll<HTMLAudioElement>('.joined audio')) audio.pause();
});
