import { S } from '../store.js';
import { t, c, n, getLang, locale } from '../i18n.js';
import { place, dayIn, timesOn } from '../prayer.js';
import { icon, pattern } from '../art.js';
import { esc, $ } from '../dom.js';
import {
  D,
  STAGES,
  byId,
  lessonsOf,
  mine,
  resume,
  isDone,
  stageOf,
  stageDone,
  stageLessons,
  href,
  refOf,
} from '../content.js';
import { app, shell, prayerCard, countdown, langSwitch, modeSwitch, ring, meter, percent, stageBadge } from '../ui.js';
import { ev } from '../evidence.js';

export function today() {
  const p = place(S),
    tz = p.tz,
    now = Date.now(),
    day = dayIn(tz),
    k = Math.floor(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate()) / 864e5),
    x = timesOn(S, day);
  const H = lessonsOf(10).filter(x => x.items[0].evidence[0].text_ar.length < 190),
    h = H.length && H[k % H.length],
    e = h && h.items[0].evidence[0];
  const M = mine(),
    done = M.filter(isDone).length,
    l = resume(),
    at = l && S.last?.id === l.id ? S.last : null;
  const R = lessonsOf(8),
    surah = R[k % R.length],
    dhikr = byId[now < +x.fajr || now > +x.asr ? '9.2' : now < +x.dhuhr ? '9.1' : '9.3'];
  // Only Arabic and Urdu have a natural short name for the Hijri era; elsewhere the month name says enough.
  const ownScript = ['ar', 'ur'].includes(getLang()),
    fmt = o => new Intl.DateTimeFormat(locale(), { ...o, timeZone: tz }),
    hijri = (b, o) =>
      new Intl.DateTimeFormat(
        locale() + (locale().includes('-u-') ? '-ca-islamic-umalqura' : '-u-ca-islamic-umalqura'),
        { ...o, timeZone: tz },
      )
        .formatToParts(now - b * 864e5)
        .filter(
          (x, i, a) =>
            ownScript ||
            (x.type !== 'era' &&
              !(x.type === 'literal' && (!i || a[i + 1]?.type === 'era' || a[i - 1].type === 'era'))),
        );
  const text = a =>
      a
        .map(x => x.value)
        .join('')
        .trim(),
    acts = M.filter(x => x.id !== '10.17').flatMap(x =>
      (x.activities || []).filter(a => a.type === 'daily_action').flatMap(a => a.data.actions),
    );
  // The leaf of b days ago, as when turning back a paper calendar.
  const page = b => {
    const leaf = D.leaves[(k - b) % D.leaves.length];
    return `<div class="date"><span><b>${text(hijri(b, { month: 'long' }).filter(x => x.type === 'month'))}</b><small>${text(hijri(b, { year: 'numeric' }))}</small></span><strong>${text(hijri(b, { day: 'numeric' }).filter(x => x.type === 'day'))}</strong><span><b>${fmt({ weekday: 'long' }).format(now - b * 864e5)}</b><small>${fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(now - b * 864e5)}</small></span></div><h3>${t('leaf_' + leaf.leaf)}</h3>${ev(leaf.evidence)}<p class="idea"><small>${t('idea')}</small>${esc(c(acts[(k - b) % acts.length]))}</p>`;
  };
  shell(
    'today',
    `<header class="home"><div class="tools">${langSwitch()}<span class="grow"></span>${modeSwitch()}<a class="round" href="#prefs" aria-label="${t('settings')}">${icon('gear')}</a></div><h1>${t('greet')}</h1></header>
  <main>${prayerCard(true)}
  ${l ? `<section><h2>${t(at?.p ? 'resume' : done ? 'nextLesson' : 'startHere')}</h2><a class="go" href="${href(l)}">${ring(at?.of ? (at.p / at.of) * 100 : 0, at?.of ? percent(at.p / at.of) : icon(stageOf(l).ic, 26))}<span class="grow"><small>${c(stageOf(l).title)}</small><b>${esc(c(l.title))}</b>${at?.p ? `<small>${t('page')} ${n(at.p + 1)} ${t('of')} ${n(at.of)}</small>` : ''}</span><span class="round main">${icon('fwd', 22)}</span></a></section>` : `<p class="note">${t('allRead')}</p>`}
  <section><h2>${t('journey')}</h2><div class="trip"><div class="stats">${ring((done / M.length) * 100, percent(done / M.length))}<span><b>${n(done)}</b><small>${t('lessonsDone')}</small></span><span><b>${n(S.days.n)}</b><small>${t('learnDays')}</small></span><span><b>${n(STAGES.filter(stageDone).length)}</b><small>${t('stagesDone')}</small></span></div>
  ${STAGES.map((g, i) => {
    const L = stageLessons(g),
      d = L.filter(isDone).length;
    return `<a class="row" href="#learn-${i + 1}">${stageBadge(g, i)}<span class="grow"><b>${c(g.title)}</b>${meter(d, L.length)}</span><small>${n(d)} ${t('of')} ${n(L.length)}</small></a>`;
  }).join('')}</div></section>
  <section><h2>${t('wird')}</h2><div class="list">${[
    [surah, 'learn', 'wirdSurah'],
    [dhikr, 'sun', 'wirdDhikr'],
  ]
    .filter(([x]) => x)
    .map(
      ([x, i, w]) =>
        `<a class="row" href="${href(x)}"><span class="ico">${icon(i, 24)}</span><span class="grow"><small>${t(w)}</small><b>${esc(c(x.title))}</b></span>${icon('fwd', 18)}</a>`,
    )
    .join('')}</div></section>
  ${h ? `<section><h2>${t('hadithToday')}</h2><a class="hcard" href="${href(h)}">${pattern('currentColor', 0.05)}<p class="hd" lang="ar" dir="rtl">${esc(e.text_ar)}</p>${getLang() === 'ar' ? '' : `<p>${esc(c(e.explanation))}</p>`}<span class="ref">${esc(refOf(e))}</span></a></section>` : ''}
  <section><h2>${t('leaf')}</h2><div class="turn"><button class="round" id="older" aria-label="${t('older')}">${icon('back', 22)}</button><b id="when" aria-live="polite"></b><button class="round" id="newer" aria-label="${t('newer')}">${icon('fwd', 22)}</button></div><div class="leaf" id="leaf"></div></section></main>`,
  );
  // One arrow goes back a leaf, the other forward as far as today's. Going back ends where the leaves would repeat.
  let back = 0;
  const turn = by => {
    back += by;
    $('#leaf').innerHTML = page(back);
    $('#when').textContent =
      back < 3 ? t(['today', 'day1', 'day2'][back]) : t(back < 11 ? 'daysAgo' : 'daysAgoMany').replace('#', n(back));
    $('#older').disabled = back === D.leaves.length - 1;
    $('#newer').disabled = !back;
    // A disabled button drops the keyboard focus, so it moves to the arrow still in use.
    if (by && document.activeElement === document.body) $(back ? '#newer' : '#older').focus({ preventScroll: true });
  };
  $('#older').onclick = () => turn(1);
  $('#newer').onclick = () => turn(-1);
  turn(0);
  countdown();
}
