import { S, save } from '../store.js';
import { t, c, n } from '../i18n.js';
import { place, dayIn } from '../prayer.js';
import { icon, badge } from '../art.js';
import { esc, $, bar } from '../dom.js';
import { mine, stageOf, stageLessons, stageDone, isDone, href } from '../content.js';
import { app, meter } from '../ui.js';
import { go, leave, onLeave } from '../page.js';
import { lessonPages } from '../lesson.js';
import { stopSound } from '../audio.js';
import { read, hush, canRead, onVoices } from '../speak.js';

// The button appears only when the device has a voice for every language on the page.
function reader(parts) {
  const show = () => {
    if ($('#rd') || !canRead(parts)) return;
    const face = on => `${icon(on ? 'stop' : 'sound', 20)}<span>${t(on ? 'stopP' : 'readIt')}</span>`;
    $('main').insertAdjacentHTML(
      'afterbegin',
      `<button class="pill read" id="rd" aria-pressed="false">${face(false)}</button>`,
    );
    const b = $('#rd');
    let on = false;
    const set = v => {
      on = v;
      b.setAttribute('aria-pressed', v);
      b.innerHTML = face(v);
    };
    b.onclick = () => {
      if (on) {
        hush();
        set(false);
        return;
      }
      stopSound();
      set(true);
      read(parts, ok => {
        set(false);
        if (!ok && !canRead(parts)) b.remove();
      });
    };
    app.querySelectorAll('[data-play],#sp').forEach(x =>
      x.addEventListener('click', () => {
        if (on) {
          hush();
          set(false);
        }
      }),
    );
  };
  show();
  onVoices(show);
}
export function lesson(l) {
  const M = mine(),
    after = M[M.indexOf(l) + 1],
    g = stageOf(l),
    pages = lessonPages(l);
  let i = S.last?.id === l.id && !isDone(l) && S.last.p < pages.length ? S.last.p : 0;
  const home = l.id.startsWith('6.') ? '#prayer' : l.id.startsWith('9.') ? '#adhkar' : '#learn';
  const draw = () => {
    leave();
    onLeave(hush);
    const end = i === pages.length,
      p = pages[i];
    if (!end && !isDone(l)) save({ last: { id: l.id, p: i, of: pages.length } });
    app.className = 'lesson';
    app.innerHTML = `${bar(esc(c(l.title)), end ? '' : p.sub || '', home)}<div class="prog" aria-hidden="true">${pages.map((_, k) => `<i${k <= i ? ' class="on"' : ''}></i>`).join('')}</div>
    <main class="page">${end ? `<div class="fin">${badge('✓', 1)}<h2>${t(stageDone(g) ? 'stageFin' : 'finished')}</h2><p>${c(g.title)}: ${n(stageLessons(g).filter(isDone).length)} ${t('of')} ${n(stageLessons(g).length)}</p>${meter(stageLessons(g).filter(isDone).length, stageLessons(g).length)}<p class="muted">${t('finishedSub')}</p></div>` : p.html}</main>
    <footer class="foot">${i ? `<button class="cta soft" id="pv">${end ? t('again') : t('prev')}</button>` : ''}<button class="cta" id="nx">${end ? (after ? t('nextLesson') : t('toLessons')) : i === pages.length - 1 ? t('done') : t('next')}</button></footer>`;
    scrollTo(0, 0);
    const off = !end && p.mount?.(app);
    if (off) onLeave(off);
    onVoices(null);
    if (!end && p.read?.length) reader(p.read);
    $('#nx').onclick = () => {
      if (end) return go(after ? href(after) : home);
      i++;
      studied();
      if (i === pages.length && !isDone(l)) save({ done: [...S.done, l.id], last: { id: l.id, p: 0 } });
      draw();
    };
    if (i)
      $('#pv').onclick = () => {
        i = end ? 0 : i - 1;
        draw();
      };
  };
  draw();
}
// Counts the days on which something was studied, each day once. A missed day takes nothing away.
const studied = () => {
  const d = dayIn(place(S).tz),
    at = d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate();
  if (S.days.at !== at) save({ days: { n: S.days.n + 1, at } });
};
