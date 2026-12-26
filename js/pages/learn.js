import { t, c, n } from '../i18n.js';
import { icon } from '../art.js';
import { INDEX, STAGES, lessonsOf, stageLessons, isDone } from '../content.js';
import { app, shell, meter, lessonRow } from '../ui.js';

export function learn(open) {
  shell(
    'learn',
    `<header class="top"><h1>${t('yourLessons')}</h1><p>${t('learnSub')}</p></header><main class="secs">${STAGES.map(
      (g, i) => {
        const L = stageLessons(g),
          d = L.filter(isDone).length;
        return `<details name="s" id="sec-${i + 1}"><summary><span class="ico">${icon(g.ic, 26)}</span><span class="grow"><b>${c(g.title)}</b><small>${n(d)} ${t('of')} ${n(L.length)} ${t('lessons')}</small>${meter(d, L.length)}</span>${icon('fwd', 18)}</summary>${g.s.map(s => `${g.s.length > 1 ? `<h3>${c(INDEX[s - 1].title)}</h3>` : ''}<div class="list">${lessonsOf(s).map(lessonRow).join('')}</div>`).join('')}</details>`;
      },
    ).join('')}</main>`,
  );
  try {
    if (open) sessionStorage.sec = 'sec-' + open;
    const o = document.getElementById(sessionStorage.sec);
    if (o) {
      o.open = true;
      o.scrollIntoView({ block: 'start' });
    }
  } catch {}
  app.querySelectorAll('details').forEach(
    d =>
      (d.ontoggle = () => {
        try {
          if (d.open) sessionStorage.sec = d.id;
          else if (sessionStorage.sec === d.id) delete sessionStorage.sec;
        } catch {}
      }),
  );
}
