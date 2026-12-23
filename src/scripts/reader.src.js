// docs/decisions/2026-10-31-spike-accessibility.md, variant C. A sentence is one tab stop; Enter opens it, Tab moves through its words, Escape steps back.
// src/integrations/generated.mjs minifies this into src/generated/reader.js, with __AUDIO__ set to the audio bucket. 1 KB gzip is the limit.
{
  const d = document, $ = (id) => d.getElementById(id), r = $('reader'), s = $('sheet'), se = $('se'), sa = $('sa'), sc = $('sc'), voice = new Audio();
  // Nothing moves from the app's bucket until a press.
  voice.preload = 'none';
  const each = (p, f, what = '.w') => p.querySelectorAll(what).forEach(f);
  // The glosses once asked for, the word whose card is open, the sentence whose words are stops.
  let glosses, word, sentence;
  // iOS below 26.2 breaks a word's joins at a coloured part, so there a word keeps one colour.
  if (!CSS.supports('field-sizing:content')) each(r, (w) => w.replaceChildren(w.textContent));

  const load = () => glosses ??= fetch(r.dataset.gl).then((answer) => answer.json());
  const rest = (p) => {
    if (!p) return;
    p.tabIndex = 0;
    p.role = 'button';
    p.ariaLabel = p.textContent;
    each(p, (w) => { w.role = null; w.removeAttribute('tabindex'); });
  };
  const enter = (p) => {
    if (sentence == p) return;
    rest(sentence);
    sentence = p;
    p.role = p.ariaLabel = null;
    p.tabIndex = -1;
    each(p, (w) => { w.role = 'button'; w.tabIndex = 0; });
  };
  const into = (p) => { load(); enter(p); p.querySelector('.w').focus(); };
  const open = (w) => {
    enter(w.parentNode);
    word = w;
    w.dataset.on = '';
    $('sw').innerHTML = w.innerHTML;
    se.textContent = $('sn').textContent = '';
    $('sl').href = w.dataset.h;
    // Where the card can't follow its word, reader.css gives the word a margin that lifts it clear of the card.
    w.scrollIntoView({ block: 'nearest' });
    sa.hidden = true;
    s.showPopover();
    load().then((all) => {
      const [meaning, note, sound] = all[w.dataset.i];
      se.textContent = meaning;
      $('sn').textContent = note;
      sa.hidden = !sound;
      voice.src = __AUDIO__ + sound;
      s.focus();
    }).catch(() => { location = w.dataset.h; });
  };

  each(r, (p) => {
    rest(p);
    // A link can't be dragged over to select it, so with a script a word is not one.
    each(p, (w) => { w.dataset.h = w.href; w.removeAttribute('href'); });
  }, '.t');
  $('hint').hidden = false;
  // "Hide translation" blurs the English, which a screen reader would go on reading. The browser may restore the box checked.
  const veil = () => each(r, (p) => { p.ariaHidden = $('lift').checked; }, '.en');
  $('lift').onchange = veil;
  veil();
  r.onpointerover = load;
  r.onclick = ({ target: t }) => {
    if (getSelection() + '') return;
    const w = t.closest('.w');
    if (w) open(w);
    else if (t.role) into(t);
  };
  r.onkeydown = (e) => {
    const t = e.target;
    if (e.key == ' ' || e.key == 'Enter') {
      if (t.matches('.t')) into(t);
      else if (t.matches('.w')) open(t);
      else return;
    } else if (e.key == 'Escape' && t.matches('.w')) {
      rest(sentence);
      sentence = 0;
      t.parentNode.focus();
    } else return;
    e.preventDefault();
  };
  r.addEventListener('focusout', ({ relatedTarget: t }) => {
    if (t && !word && !sentence?.contains(t) && !s.contains(t)) sentence = rest(sentence);
  });
  s.onbeforetoggle = (e) => {
    if (e.newState == 'open') return;
    voice.pause();
    delete word.dataset.on;
  };
  s.ontoggle = (e) => {
    if (e.newState == 'open') return;
    word.focus({ preventScroll: true });
    word = 0;
  };
  s.onkeydown = (e) => {
    if (e.key == 'Tab' && e.target == (e.shiftKey ? s : sc)) {
      e.preventDefault();
      s.hidePopover();
    }
  };
  sa.onclick = () => {
    d.querySelector('audio')?.pause();
    voice.currentTime = 0;
    voice.play();
  };
}
