import { S, save } from '../store.js';
import { t, c, n, setLang, LANGS } from '../i18n.js';
import { METHODS, place } from '../prayer.js';
import { icon } from '../art.js';
import { esc, $, bar } from '../dom.js';
import { D } from '../content.js';
import { app, modeSwitch, methodName, size, toggle, bindToggles } from '../ui.js';
import { keepPlace, onLeave } from '../page.js';
import { play, stopSound } from '../audio.js';
import { reschedule, available } from '../notify.js';

export function settings() {
  const seg = (k, o) =>
    `<div class="chips" role="group">${o.map(([v, l]) => `<button data-set="${k}" data-v="${v}" aria-pressed="${String(S[k]) === String(v)}">${l}</button>`).join('')}</div>`;
  app.className = '';
  app.innerHTML = `${bar(t('settings'), '', '#today')}<main class="set"><h2>${t('language')}</h2>${seg('lang', Object.entries(LANGS))}<h2>${t('look')}</h2><div class="tog"><b class="grow">${t('nightMode')}</b>${modeSwitch()}</div><h2>${t('path')}</h2>${seg(
    'sex',
    [
      ['men', t('man')],
      ['women', t('woman')],
    ],
  )}<h2>${t('textSize')}</h2>${seg('size', [
    [0.9, '<span style="font-size:14px">ا A</span>'],
    [1, '<span style="font-size:17px">ا A</span>'],
    [1.15, '<span style="font-size:21px">ا A</span>'],
  ])}
  ${available() ? `<h2>${t('reminders')}</h2>${seg('pre', [[0, t('none')], ...[5, 10, 15].map(x => [x, `${n(x)} ${t('min')}`])])}<p class="hint">${t('pre')}</p>${toggle('neutral', t('neutral'), t('neutralSub'))}` : ''}
  <h2>${t('muezzin')}</h2><div class="list">${D.adhans
    .filter(a => a.full)
    .map(
      a =>
        `<div class="row"><span class="grow">${esc(c(a.name))}</span><button class="round" data-ad="${a.full}" aria-label="${t('play')} ${esc(c(a.name))}">${icon('sound', 22)}</button>${a.fajr_full ? `<button class="pill" data-ad="${a.fajr_full}">${t('fajr')}</button>` : ''}</div>`,
    )
    .join('')}</div>
  <h2>${t('method')}</h2><select id="method" aria-label="${t('method')}">${[['auto', `${t('city')}: ${methodName(place(S).method)}`], ...Object.keys(METHODS).map(k => [k, methodName(k)])].map(([k, l]) => `<option value="${k}"${S.method === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select><h2>${t('asrM')}</h2>${seg(
    'asr',
    [
      ['standard', t('asr1')],
      ['hanafi', t('asr2')],
    ],
  )}
  <h2>${t('about')}</h2><p class="note">${t('aboutText')}</p><p class="hint">${t('privacy')}</p><details class="credits hint"><summary>${t('credits')}</summary>${D.credits.map(x => `<p dir="auto">${esc(x.join(' · '))}</p>`).join('')}</details></main>`;
  app.querySelectorAll('[data-set]').forEach(b => {
    b.onclick = () => {
      const k = b.dataset.set,
        v = b.dataset.v;
      save({ [k]: k === 'size' || k === 'pre' ? +v : v });
      // The pause belongs to the women's page only; it must not stay on where it cannot be turned off.
      if (k === 'sex' && v === 'men') save({ pause: false });
      if (k === 'lang') setLang(v);
      size();
      reschedule();
      keepPlace();
    };
  });
  let playing;
  app.querySelectorAll('[data-ad]').forEach(b => {
    b.onclick = () => {
      if (playing === b) return stopSound();
      play(b.dataset.ad, { done: () => playing === b && (playing = null) });
      playing = b;
    };
  });
  onLeave(stopSound);
  $('#method').onchange = e => {
    save({ method: e.target.value });
    reschedule();
  };
  bindToggles();
}
