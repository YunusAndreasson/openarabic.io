// Content starts legible, even on a fast swipe or if the observer never runs.
if (document.documentElement.classList.contains('play')) {
  const arrive = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      arrive.unobserve(entry.target);
    }
  });
  for (const element of document.querySelectorAll('.reveal')) arrive.observe(element);
}

// The line's player. Without this script the browser's own controls stay, and they work.
const player = document.querySelector<HTMLElement>('.player');
const audio = player?.querySelector('audio');
if (player && audio) {
  const button = player.querySelector<HTMLButtonElement>('.play-button')!;
  const time = player.querySelector<HTMLElement>('.time')!;
  const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  const draw = () => {
    const length = audio.duration || 0;
    player.style.setProperty('--played', String(length ? audio.currentTime / length : 0));
    time.textContent = length ? clock(audio.paused && !audio.currentTime ? length : audio.currentTime) : '';
    button.setAttribute('aria-label', audio.paused ? 'Play the line' : 'Pause');
    player.toggleAttribute('data-playing', !audio.paused);
  };
  for (const part of player.querySelectorAll<HTMLElement>('.player-row [hidden]')) part.hidden = false;
  audio.controls = false;
  audio.hidden = true;
  button.addEventListener('click', () => (audio.paused ? audio.play() : audio.pause()));
  for (const name of ['loadedmetadata', 'timeupdate', 'play', 'pause']) audio.addEventListener(name, draw);
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    draw();
  });
  draw();
}
