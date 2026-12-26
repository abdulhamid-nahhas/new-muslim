import { S, save } from '../store.js';
import { t, c, n, locale } from '../i18n.js';
import { place, dayIn, timesOn, next, qibla } from '../prayer.js';
import { icon } from '../art.js';
import { $ } from '../dom.js';
import { INDEX, lessonsOf } from '../content.js';
import { app, shell, prayerCard, countdown, clock, jumuah, lessonRow, methodName, toggle, bindToggles } from '../ui.js';
import { reschedule, available } from '../notify.js';

const ALERT = { sound: 'bell', silent: 'bellq', off: 'belloff' };
export function prayer() {
  const p = place(S),
    x = timesOn(S, dayIn(p.tz)),
    nx = next(S),
    L = lessonsOf(6);
  x[nx.key] = nx.at;
  shell(
    'prayer',
    `<main class="first"><div class="between"><div><h1>${t('times')}</h1><p class="muted">${new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long', timeZone: p.tz }).format(new Date())}</p></div></div>${prayerCard()}
  <div class="times">${['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']
    .map(k => {
      const on = nx.key === k && +nx.at === +x[k],
        a = S.pause ? 'off' : S.alerts[k];
      return k === 'sunrise'
        ? `<div class="time sub">${icon('rise', 22)}<span class="grow">${t(k)}</span><span>${clock(x[k], p.tz)}</span></div>`
        : `<div class="time${on ? ' on' : ''}">${icon(k === 'fajr' || k === 'isha' ? 'moon' : 'sun')}<span class="grow">${t(jumuah(k))}${on ? ` <small>${t('nextPrayer')}</small>` : ''}</span><b>${clock(x[k], p.tz)}</b>${available() ? `<button class="bell" data-k="${k}" aria-label="${t('alert')} ${t(k)}: ${t('a_' + a)}"${S.pause ? ' disabled' : ''}>${icon(ALERT[a], 22)}</button>` : ''}</div>`;
    })
    .join('')}</div>
  ${available() ? `<p class="hint" id="al" role="status">${t('alertNote')}</p>` : ''}
  ${available() && S.sex === 'women' ? toggle('pause', t('pause'), t('pauseSub')) : ''}
  <a class="qrow" href="#qibla"><span class="ico">${icon('compass', 26)}</span><b class="grow">${t('qibla')}</b><span>${n(Math.round(qibla(S)))}°</span>${icon('fwd', 18)}</a>
  ${L.length ? `<h2>${c(INDEX[5].title)}</h2><div class="list">${L.map(lessonRow).join('')}</div>` : ''}
  <p class="hint">${S.method === 'auto' ? methodName(p.method) : methodName(S.method)}. ${t('mosqueNote')}</p></main>`,
  );
  app.querySelectorAll('[data-k]').forEach(
    b =>
      (b.onclick = () => {
        const o = ['sound', 'silent', 'off'],
          k = b.dataset.k,
          v = o[(o.indexOf(S.alerts[k]) + 1) % 3];
        save({ alerts: { ...S.alerts, [k]: v } });
        b.innerHTML = icon(ALERT[v], 22);
        b.setAttribute('aria-label', `${t('alert')} ${t(k)}: ${t('a_' + v)}`);
        $('#al').textContent = `${t(k)}: ${t('a_' + v)}`;
        reschedule(true);
      }),
  );
  bindToggles();
  countdown();
}
