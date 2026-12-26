// The button that plays a recording inside a lesson.
import { t } from './i18n.js';
import { icon } from './art.js';
import { esc } from './dom.js';
import { play, stopSound } from './audio.js';

export const snd = (f, cls = 'listen') =>
  f ? `<button class="${cls}" data-play="${esc(f)}">${icon('sound', 22)}<span>${t('play')}</span></button>` : '';
// Each button takes turns: normal speed, then slow, then normal again.
export const bindPlay = r => {
  r.querySelectorAll('[data-play]').forEach(b => {
    let slow = false;
    const label = b.querySelector('span');
    b.onclick = () => {
      play(b.dataset.play, { rate: slow ? 0.55 : 1, done: () => (label.textContent = t('play')) });
      label.textContent = t(slow ? 'playSlow' : 'play');
      slow = !slow;
    };
  });
  return stopSound;
};
