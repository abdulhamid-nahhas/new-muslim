// Pieces that several pages are made of.
import { S, save } from './store.js';
import { t, c, n, getLang, LANGS, locale } from './i18n.js';
import { METHODS, PRAYERS, place, dayIn, timesOn, next } from './prayer.js';
import { icon, badge } from './art.js';
import { esc, $ } from './dom.js';
import { href, isDone, stageDone } from './content.js';
import { onLeave, keepPlace } from './page.js';
import { reschedule } from './notify.js';

export const app = $('#app');
export const clock = (d, tz) =>
  new Intl.DateTimeFormat(locale(), { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(d);
export const cityName = () => {
  const p = place(S);
  return p.name ? c(p.name) : t('myLoc');
};
export const jumuah = k => (k === 'dhuhr' && S.sex === 'men' && dayIn(place(S).tz).getDay() === 5 ? 'jumuah' : k);
export const modeSwitch = () =>
  `<button class="mode" role="switch" aria-checked="${S.theme === 'dark'}" aria-label="${t('nightMode')}">${icon('sun', 18)}${icon('moon', 18)}</button>`;
// The looks, and the colours of the soft one. The first of each is the default, which tokens.css holds; the rest are in themes.css.
export const LOOKS = {
  style: ['soft', 'clear', 'drops', 'smoke', 'liquid'],
  accent: ['orange', 'green', 'teal', 'blue', 'purple', 'rose'],
  tone: ['stone', 'sand', 'sage', 'sky', 'blush'],
};
// The accents another look can take, its own first. The one closest to its own is left out.
export const tintsOf = style => ['own', ...LOOKS.accent.filter(a => a !== { clear: 'blue', drops: 'purple' }[style])];
export const tint = style => (tintsOf(style).includes(S.tints?.[style]) ? S.tints[style] : 'own');
// Day is the default; the choices are kept on the device. index.html sets the same attributes before the first paint.
export const theme = () => {
  const dark = S.theme === 'dark',
    h = document.documentElement;
  h.dataset.theme = dark ? 'dark' : 'light';
  for (const [k, all] of Object.entries(LOOKS)) {
    const own = all.indexOf(S[k]) > 0 && (k === 'style' || LOOKS.style.indexOf(S.style) < 1);
    if (own) h.dataset[k] = S[k];
    else delete h.dataset[k];
  }
  if (h.dataset.style && tint(S.style) !== 'own') h.dataset.tint = tint(S.style);
  else delete h.dataset.tint;
  $('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
  document.querySelectorAll('.mode').forEach(b => b.setAttribute('aria-checked', dark));
};
export const lessonRow = l =>
  `<a class="row" href="${href(l)}"><span class="tick${isDone(l) ? ' on' : ''}">${isDone(l) ? icon('check', 20) : ''}</span><span class="grow">${esc(c(l.title))}</span>${icon('fwd', 18)}</a>`;
export const SHORT = { ar: 'ع', en: 'EN', ur: 'اردو', bn: 'বাং' };
// One tap changes the whole page to that language.
export const langSwitch = () =>
  `<div class="langs" role="group" aria-label="${t('language')}">${Object.entries(SHORT)
    .map(
      ([k, v]) =>
        `<button data-lang="${k}" lang="${k}" aria-label="${LANGS[k]}" aria-pressed="${k === getLang()}">${v}</button>`,
    )
    .join('')}</div>`;
export const ring = (v, x) => `<span class="ring" style="--v:${Math.round(v)}"><b>${x}</b></span>`;
export const meter = (d, a) =>
  `<span class="meter" aria-hidden="true"><i style="width:${a ? (d / a) * 100 : 0}%"></i></span>`;
export const percent = x => n(x, { style: 'percent', maximumFractionDigits: 0 });
export const short = (d, tz) =>
  new Intl.DateTimeFormat(locale(), { hour: 'numeric', minute: '2-digit', timeZone: tz })
    .formatToParts(d)
    .filter(x => x.type !== 'dayPeriod')
    .map(x => x.value)
    .join('')
    .trim();
// Where the lens in the bar was, so that it slides from there.
let lens = 0;
export const shell = (tab, html) => {
  app.className = 'tabbed';
  app.innerHTML = `${html}<nav class="tabs" style="--i:${lens}" aria-label="${t('app')}">${[
    ['today', 'today'],
    ['learn', 'learn'],
    ['prayer', 'clock'],
    ['adhkar', 'sun'],
  ]
    .map(([k, i]) => `<a href="#${k}"${k === tab ? ' aria-current="page"' : ''}>${icon(i, 25)}<span>${t(k)}</span></a>`)
    .join('')}<i class="lens" aria-hidden="true"></i></nav>`;
  const bar = app.lastElementChild;
  lens = ['today', 'learn', 'prayer', 'adhkar'].indexOf(tab);
  // Reading a size makes the browser take the old place first.
  if (bar.offsetWidth) bar.style.setProperty('--i', lens);
};
export const stageBadge = (g, i) => (stageDone(g) ? `<span class="won">${badge('✓')}</span>` : badge(n(i + 1)));
export const span = (h, m) => {
  const v = `${h ? n(h) + ' ' + t('hr') + ' ' + n(m) + ' ' + t('mn') : n(m) + ' ' + t('mn')}`,
    l = getLang();
  return ['ur', 'bn'].includes(l) ? `${v} ${t('in_')}` : `${t('in_')} ${v}`;
};
export const methodName = m => c(METHODS[m]);
export const size = () => document.documentElement.style.setProperty('--z', S.size);
// The next prayer, large, and the day's five below it. It keeps itself up to date.
export const prayerCard = five => {
  const p = place(S),
    x = timesOn(S, dayIn(p.tz)),
    nx = next(S);
  return `<section class="pray" aria-label="${t('nextPrayer')}"><div class="between"><small>${t('nextPrayer')}</small><a class="pill" href="#city">${icon('pin', 18)}${esc(cityName())}</a></div>
  <div class="between now"><b>${t(jumuah(nx.key))}</b><b class="tm">${clock(nx.at, p.tz)}</b></div><p class="muted" id="nc"></p>
  ${five ? `<a class="five" href="#prayer">${PRAYERS.map(k => `<span${k === nx.key ? ' class="on"' : ''}><small>${t(jumuah(k))}</small><b>${short(k === nx.key ? nx.at : x[k], p.tz)}</b></span>`).join('')}</a>` : ''}${S.cityOk ? '' : `<a class="hint ask" href="#city">${t('cityAsk')}</a>`}</section>`;
};
// Keeps the time left right, and draws the page again when the next prayer or the day changes.
export function countdown() {
  const now = () => `${next(S).key} ${+dayIn(place(S).tz)}`,
    was = now(),
    tick = () => {
      if (now() !== was) return keepPlace();
      const m = Math.max(0, Math.ceil((next(S).at - Date.now()) / 6e4));
      $('#nc').textContent = span(Math.floor(m / 60), m % 60);
    };
  tick();
  const timer = setInterval(tick, 15e3),
    seen = () => document.hidden || tick();
  document.addEventListener('visibilitychange', seen);
  onLeave(() => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', seen);
  });
}
export const toggle = (k, a, b) =>
  `<label class="tog"><span class="grow"><b>${a}</b><small>${b}</small></span><input type="checkbox" id="t-${k}" data-t="${k}"${S[k] ? ' checked' : ''}><i></i></label>`;
export const bindToggles = () =>
  app.querySelectorAll('[data-t]').forEach(i => {
    i.onchange = () => {
      save({ [i.dataset.t]: i.checked });
      reschedule();
      if (i.dataset.t === 'pause') keepPlace();
    };
  });
