// The page reads whole without this file. It gives the two players their own controls and lets a word's sheet be dragged
// away. Everything else that moves is CSS: src/styles/home.css.

// iOS below 26.2 breaks a word's joins at a coloured part, so there a word keeps one colour. The reader does the same.
if (!CSS.supports('field-sizing: content')) {
  for (const word of document.querySelectorAll('.w')) word.textContent = word.textContent;
}

// A button names its recording in the markup, `commandfor` and `command="--toggle"`. Where a browser can't do that, the
// native controls stay.
if ('commandForElement' in HTMLButtonElement.prototype) {
  const recordings = document.querySelectorAll<HTMLAudioElement>('.word-card audio, .player audio');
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

// On a phone a word opens in a sheet, as in the app, and a sheet can be pulled down. Tapping outside, Close and Escape are
// the browser's own.
for (const card of document.querySelectorAll<HTMLElement>('.word-card')) {
  card.addEventListener('toggle', () => {
    if (!card.matches(':popover-open')) card.querySelector('audio')!.pause();
  });
  const head = card.querySelector<HTMLElement>('.card-head')!;
  head.addEventListener('pointerdown', (down) => {
    if (down.pointerType !== 'touch' || !matchMedia('(width < 56.25rem)').matches || (down.target as Element).closest('button')) return;
    head.setPointerCapture(down.pointerId);
    const pulled = (event: PointerEvent) => Math.max(0, event.clientY - down.clientY);
    const done = new AbortController();
    head.addEventListener('pointermove', (move) => {
      card.style.transition = 'none';
      card.style.translate = `0 ${pulled(move)}px`;
    }, done);
    const release = (up: PointerEvent) => {
      done.abort();
      card.style.transition = card.style.translate = '';
      const speed = pulled(up) / Math.max(1, up.timeStamp - down.timeStamp);
      if (up.type === 'pointerup' && (pulled(up) > card.offsetHeight / 3 || speed > 0.5)) card.hidePopover();
    };
    head.addEventListener('pointerup', release, done);
    head.addEventListener('pointercancel', release, done);
  });
}

// Keep the public Search campaign on this page's store links only. No cookie,
// storage, click ID, search term or identifier follows the visitor to a store.
const landing = new URLSearchParams(location.search);
const campaign = landing.get('utm_campaign');
if (landing.get('utm_source') === 'google' && landing.get('utm_medium') === 'cpc'
  && campaign && /^gs-open-arabic-[a-z]{2}-[0-9]{2}$/.test(campaign)) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="/download-app"]')) {
    if (link.pathname !== '/download-app') continue;
    const target = new URL(link.href);
    target.searchParams.set('utm_source', 'google');
    target.searchParams.set('utm_medium', 'cpc');
    target.searchParams.set('utm_campaign', campaign);
    link.href = target.href;
  }
}
