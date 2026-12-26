// The short activities at the end of a lesson. tools/build.py lists the same names in ACTIVITIES.
import { t, c, n } from './i18n.js';
import { badge } from './art.js';
import { esc, $ } from './dom.js';
import { D } from './content.js';
import { snd, bindPlay } from './listen.js';

const name = x => esc(c(x.title || x.text));
const finished = () => `<div class="fin">${badge('✓', 1)}<h2>${t('matchDone')}</h2></div>`;
const FEEDBACK = '<p class="hint" id="fb" role="status"></p>';
const options = (list, cls = 'opts', more = '') =>
  `<div class="${cls}"${more}>${list.map(([i, label]) => `<button data-i="${i}">${label}</button>`).join('')}</div>`;
// The same order every time, but not the order of the content.
const mix = (list, by) =>
  list
    .map((x, i) => [((i + 1) * 7 + by * 5) % 11, x])
    .sort((a, b) => a[0] - b[0])
    .map(x => x[1]);
// Calls right(button) for the button whose number is answer(), and says "try again" for the others.
const answers = (box, answer, right) =>
  box.querySelectorAll('[data-i]').forEach(b => {
    b.onclick = () => {
      const ok = +b.dataset.i === answer();
      b.classList.add(ok ? 'ok' : 'no');
      $('#fb', box).textContent = t(ok ? 'right' : 'tryAgain');
      if (ok) right(b);
    };
  });
// Questions one after another. question(k) gives {html, answer}.
const quiz = (count, question) => ({
  html: '<div class="quiz"></div>',
  mount: r => {
    const box = $('.quiz', r);
    let k = 0;
    const draw = () => {
      if (k === count) {
        box.innerHTML = finished();
        return;
      }
      const q = question(k);
      box.innerHTML = q.html + FEEDBACK;
      answers(
        box,
        () => q.answer,
        () => {
          box.querySelectorAll('button').forEach(b => (b.disabled = true));
          k++;
          setTimeout(() => box.isConnected && draw(), 900);
        },
      );
    };
    draw();
  },
});

function build_pillars(d) {
  return {
    html: `<h2 class="big" id="bh">${t('pillarsHint')}</h2><div class="build">${d.pillars.map((p, i) => `<button data-i="${i}"><svg viewBox="0 0 52 170" aria-hidden="true"><path d="M0 170V52C0 34 14 28 26 10c12 18 26 24 26 42v118z"/></svg><span>${esc(c(p.label))}</span></button>`).join('')}</div><div class="base"></div>`,
    mount: r => {
      let k = 0;
      r.querySelectorAll('.build button').forEach(b => {
        b.onclick = () => {
          if (b.classList.contains('on')) {
            if (k === d.pillars.length) location.hash = '#lesson-' + d.pillars[b.dataset.i].link.replace('.', '-');
            return;
          }
          b.classList.add('on');
          if (++k === d.pillars.length) {
            $('#bh', r).textContent = t('pillarsDone');
            $('.base', r).classList.add('on');
          }
        };
      });
    },
  };
}

function match(d) {
  const P = d.pairs,
    label = i => c(P[i].b);
  return quiz(P.length, k => {
    // Up to three answers. Two pairs may share an answer, such as four rak'ahs, so each answer is offered once.
    const o = [k];
    for (let i = 1; i < P.length && o.length < 3; i++) {
      const x = (k + i) % P.length;
      if (!o.some(y => label(y) === label(x))) o.push(x);
    }
    return {
      answer: k,
      html: `<p class="muted">${t('matchHint')} · ${n(k + 1)} ${t('of')} ${n(P.length)}</p><h2 class="q">${esc(c(P[k].a))}</h2>${options(mix(o, k).map(i => [i, esc(label(i))]))}`,
    };
  });
}

function next_position(d, l, items) {
  if (items.length < 4) return null;
  return quiz(items.length - 1, k => {
    const wrong = (k + 3) % items.length,
      same = wrong === k + 1 || name(items[wrong]) === name(items[k + 1]);
    return {
      answer: k + 1,
      html: `<h2 class="big">${t('whatNext')}</h2><p class="lead">${name(items[k])}</p>${options(mix(same ? [k + 1] : [k + 1, wrong], k).map(i => [i, name(items[i])]))}`,
    };
  });
}

function order_steps(d, l, items) {
  if (items.length < 3) return null;
  return {
    html: `<h2 class="big">${t('orderHint')}</h2>${options(
      items
        .map((x, i) => [((i * 5 + 2) % items.length) * 10 + (i % 2), i])
        .sort((a, b) => a[0] - b[0])
        .map(([, i]) => [i, name(items[i])]),
    )}${FEEDBACK}`,
    mount: r => {
      let k = 0;
      answers(
        r,
        () => k,
        b => {
          k++;
          r.querySelectorAll('.opts .no').forEach(x => x.classList.remove('no'));
          b.disabled = true;
          b.textContent = `${n(k)}. ${b.textContent}`;
          if (k === items.length) $('#fb', r).textContent = t('matchDone');
        },
      );
    },
  };
}

function listen_pick(d, l) {
  const all = D.sections
      .find(s => s.section === 7)
      .lessons.flatMap(x => x.items)
      .filter(i => i.audio),
    k = all.findIndex(x => x.id.startsWith(l.id + '.'));
  if (k < 0 || all.length < 3) return null;
  const o = mix([k, (k + 5) % all.length, (k + 11) % all.length], k);
  return {
    html: `<h2 class="big">${t('listenPick')}</h2>${snd(all[k].audio.file)}${options(
      o.map(i => [i, `<span lang="ar">${esc(all[i].letter)}</span>`]),
      'forms',
    )}${FEEDBACK}`,
    mount: r => {
      answers(
        r,
        () => k,
        () => {},
      );
      return bindPlay(r);
    },
  };
}

function daily_action(d) {
  return {
    html: `<h2 class="big">${t('actionToday')}</h2>${d.actions.length > 1 ? `<p class="muted">${t('actionHint')}</p>` : ''}<div class="opts">${d.actions.map(a => `<button aria-pressed="false">${esc(c(a))}</button>`).join('')}</div>`,
    mount: r => {
      const B = [...r.querySelectorAll('.opts button')];
      B.forEach(b => {
        b.onclick = () => {
          const on = !b.classList.contains('ok');
          B.forEach(x => {
            x.classList.toggle('ok', on && x === b);
            x.setAttribute('aria-pressed', on && x === b);
          });
        };
      });
    },
  };
}

export const ACTIVITIES = { build_pillars, match, daily_action, order_steps, next_position, listen_pick };
