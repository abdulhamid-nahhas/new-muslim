// Turns one lesson into pages, by its template.
import { t, c, n, getLang, shown } from './i18n.js';
import { icon, badge, pattern, lessonArt } from './art.js';
import { esc, $ } from './dom.js';
import { S } from './store.js';
import { byId, forMe, href, refOf } from './content.js';
import { arUi, latin, mean, clamp, also, ownTr, ev, evs } from './evidence.js';
import { gl } from './terms.js';
import { snd, bindPlay } from './listen.js';
import { play, stopSound } from './audio.js';
import { ACTIVITIES } from './activities.js';

const calmMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const reciteBox = r =>
  !r.ar
    ? ''
    : `<div class="say"><small>${t('say')}</small><p class="hd" lang="ar" dir="rtl">${esc(r.ar)}</p>${latin() && r.translit ? `<p class="tl" dir="ltr">${esc(r.translit)}</p>` : ''}${arUi() ? '' : `<div class="muted">${mean(r.meaning)}</div>`}${snd(r.audio?.file)}</div>`;
const sceneOf = i =>
  i.animation?.available !== false && typeof RIG !== 'undefined' && RIG.scenes.includes(i.animation?.scene)
    ? i.animation.scene
    : null;
const links = i =>
  (i.links || [])
    .map(x => byId[x])
    .filter(l => l && forMe(l))
    .map(l => `<a class="pill" href="${href(l)}">${icon('learn', 20)}${esc(c(l.title))}</a>`)
    .join('');
const stage = () =>
  `<div class="stage"><svg viewBox="0 0 300 300" aria-hidden="true"></svg><div class="ctl"><button data-pp aria-label="${t('play')}">II</button></div></div>`;
function animate(r, scene) {
  const svg = $('.stage svg', r),
    btn = $('[data-pp]', r),
    ms = 4800;
  if (!svg || typeof RIG === 'undefined') return () => {};
  const draw = f => {
      svg.innerHTML = f.map(x => `<path d="${x.d}" fill="${x.f}"/>`).join('');
    },
    g = S.sex;
  let on = !calmMotion(),
    k = 0,
    last = 0,
    id;
  const still = () => draw(RIG.frame(scene, g, RIG.still ? RIG.still(scene) : 0.5));
  const step = now => {
    if (on) {
      k += last ? (now - last) / ms : 0;
      draw(RIG.frame(scene, g, k % 1));
    }
    last = now;
    id = requestAnimationFrame(step);
  };
  still();
  btn.textContent = on ? 'II' : '▶';
  btn.onclick = () => {
    on = !on;
    btn.textContent = on ? 'II' : '▶';
  };
  id = requestAnimationFrame(step);
  return () => cancelAnimationFrame(id);
}
// What the device's voice may read on a page: explanations only.
const tell = (...a) =>
  a.filter(o => c(o)).map(o => ({ lang: typeof o === 'string' ? getLang() : shown(o), text: c(o) }));
export function lessonPages(l) {
  const items = l.items.filter(forMe),
    E = l.evidence || [],
    P = [],
    T = l.template,
    num = i => `${n(i + 1)} ${t('of')} ${n(items.length)}`;
  const intro = () =>
    P.push({
      read: tell(l.title, l.summary),
      html: `<div class="artbox">${lessonArt(l)}</div><h2 class="big">${esc(c(l.title))}</h2><p class="lead">${esc(c(l.summary))}</p>`,
    });
  // What eases the way for a beginner, such as what to say before al-Fatiha is learned.
  const note = () =>
    l.note &&
    P.push({
      sub: t('goodToKnow'),
      read: tell(l.note.text),
      html: `<div class="tile t1">${pattern('currentColor', 0.05)}${icon('heart', 40)}<p>${gl(l.note.text)}</p></div>${l.note.recite ? reciteBox(l.note.recite) : ''}${evs(l.note.evidence)}`,
    });
  if (T === 'hadith') {
    for (const it of items) {
      const e = it.evidence[0],
        m = !arUi() && (e.meaning?.[getLang()] || e.meaning?.en);
      P.push({
        sub: t('hadith'),
        read: [...(m ? [{ lang: e.meaning[getLang()] ? getLang() : 'en', text: m }] : []), ...tell(e.explanation)],
        html: `<div class="hbig">${pattern('currentColor', 0.05)}${clamp(e.text_ar, 330, 'hd' + (e.text_ar.length < 130 ? ' xl' : ''))}<a class="ref" href="${esc(e.url)}" target="_blank" rel="noopener">${esc(refOf(e))} ${icon('link', 15)}</a></div>${m ? `<p class="mean">${esc(m)}</p>` : ''}<h3>${t('meaning')}</h3><p class="lead">${esc(c(e.explanation))}</p><div class="small"><small>${t('narrator')} ${esc(c(e.narrator))}</small>${ownTr(e)}${also(e)}${e.is_excerpt ? `<small>${t('excerptH')}</small>` : ''}</div>`,
      });
    }
  } else if (T === 'steps') {
    intro();
    note();
    items.forEach((it, i) => {
      const sc = sceneOf(it);
      P.push({
        sub: num(i),
        read: tell(it.title, it.text),
        html: `${sc ? stage() : `<div class="tile t${i % 2}">${pattern('currentColor', 0.05)}${badge(n(i + 1), 1)}</div>`}<p class="lead">${it.title ? `<b>${esc(c(it.title))}</b><br>` : ''}${gl(it.text)}</p>${(it.recite || []).map(reciteBox).join('')}<div class="chips">${links(it)}</div>${evs(it.evidence)}`,
        mount: r => {
          const a = sc ? animate(r, sc) : () => {},
            b = bindPlay(r);
          return () => {
            a();
            b();
          };
        },
      });
    });
  } else if (T === 'surah') P.push(surah(l, items));
  else if (T === 'dhikr') items.forEach((it, i) => P.push(dhikr(it, num(i))));
  else if (T === 'letter') items.length && P.push(letter(l));
  else {
    intro();
    if (T === 'quick_ref' || T === 'care')
      P.push({
        read: [
          ...(l.table?.rows || []).flatMap(r => [
            ...tell(r[0]),
            ...r
              .slice(1)
              .flatMap((x, i) =>
                c(x) && c(x) !== '-' ? [{ lang: shown(x), text: `${c(l.table.columns[i + 1])}: ${c(x)}` }] : [],
              ),
          ]),
          ...items.flatMap(i => tell(i.heading, i.text)),
        ],
        html: `${
          l.table
            ? `${l.table.rows
                .map(
                  r =>
                    `<div class="say"><h2>${esc(c(r[0]))}</h2><dl>${r
                      .slice(1)
                      .map((x, i) => [i + 1, c(x)])
                      .filter(([, v]) => v && v !== '-')
                      .map(
                        ([i, v]) =>
                          `<div><dt>${esc(c(l.table.columns[i]))}</dt><dd>${esc(v.replace(/\d+/g, d => n(+d)))}</dd></div>`,
                      )
                      .join('')}</dl></div>`,
                )
                .join('')}`
            : ''
        }<ul class="facts">${items.map(i => `<li>${icon('check', 22)}<span>${i.heading ? `<b>${esc(c(i.heading))}</b><br>` : ''}${gl(i.text)}</span></li>`).join('')}</ul>${(x => (x.length ? evs(x) : ''))(items.flatMap(i => i.evidence || []).filter((e, i, a) => a.findIndex(y => y.ref === e.ref && y.text_ar === e.text_ar) === i))}`,
      });
    else if (T === 'tool')
      items.forEach(it =>
        P.push({
          read: tell(it.text),
          html: `<p class="lead">${gl(it.text)}</p><a class="cta" href="${l.id === '6.3' ? '#qibla' : '#prayer'}">${t(l.id === '6.3' ? 'qibla' : 'times')}</a>${evs(it.evidence)}`,
        }),
      );
    else
      items.forEach((it, i) =>
        P.push({
          sub: num(i),
          read: tell(it.text),
          html: `<div class="tile t${i % 2}">${pattern('currentColor', 0.05)}${badge(n(i + 1), 1)}<p>${gl(it.text)}</p></div>${(it.recite || []).map(reciteBox).join('')}${evs(it.evidence)}`,
          mount: bindPlay,
        }),
      );
  }
  if (E.length) P.push({ sub: t('evidence'), html: `<h2 class="big">${t('evidences')}</h2>${E.map(ev).join('')}` });
  for (const a of l.activities || []) {
    const x = ACTIVITIES[a.type]?.(
      a.data || {},
      l,
      T === 'steps' && a.data?.items ? a.data.items.map(x => items.find(i => i.id === x)).filter(Boolean) : items,
    );
    if (x) P.push({ sub: t('activity'), ...x });
  }
  return P;
}
function surah(l, items) {
  return {
    html: `${l.show_basmala_before ? `<p class="qr mid" lang="ar" dir="rtl">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</p>` : ''}${l.surah_audio ? `<div class="say between"><button class="listen" id="sp">${icon('sound', 22)}<span>${t('play')}</span></button><label class="chk"><input type="checkbox" id="rp">${t('repeat')}</label></div>` : ''}<button class="link" id="hd" aria-pressed="false">${t('hide')}</button><div class="ayat">${items
      .map(i => {
        const r = i.recite[0];
        return `<article><div class="between"><p class="qr" lang="ar" dir="rtl">${esc(r.ar)}</p>${badge(n(i.ayah))}</div>${latin() && r.translit ? `<p class="tl" dir="ltr">${esc(r.translit)}</p>` : ''}<div class="muted">${mean(r.meaning)}</div>${snd(r.audio?.file)}</article>`;
      })
      .join('')}</div>`,
    mount: r => {
      const sp = $('#sp', r);
      let whole;
      if (sp) {
        const label = $('span', sp),
          repeat = $('#rp', r);
        sp.onclick = () => {
          if (whole) return stopSound();
          whole = play(l.surah_audio.file, {
            loop: repeat.checked,
            done: () => {
              whole = null;
              label.textContent = t('play');
            },
          });
          label.textContent = t('stopP');
        };
        repeat.onchange = () => whole && (whole.loop = repeat.checked);
      }
      const b = $('#hd', r);
      b.onclick = () => {
        const h = $('.ayat', r).classList.toggle('hidden');
        b.textContent = t(h ? 'show' : 'hide');
        b.setAttribute('aria-pressed', h);
      };
      r.querySelectorAll('.ayat article').forEach(a => (a.onclick = () => a.classList.toggle('peek')));
      return bindPlay(r);
    },
  };
}
function dhikr(it, sub) {
  // Most have one text. The testimony of faith has two, said one after the other.
  const R = it.recite,
    max = R.length === 1 ? R[0].count || 0 : 0,
    C = 2 * Math.PI * 78;
  return {
    sub,
    read: tell(it.title, it.text),
    html: `<div class="mid">${it.title ? `<h2>${esc(c(it.title))}</h2>` : ''}${R.map(r => `${r.ar ? `<p class="${it.quran_ref ? 'qr' : 'hd' + (r.ar.length < 110 ? ' xl' : '')}" lang="ar" dir="rtl">${esc(r.ar)}</p>` : ''}${latin() && r.translit ? `<p class="tl" dir="ltr">${esc(r.translit)}</p>` : ''}<div class="muted">${mean(r.meaning)}</div>${snd(r.audio?.file)}`).join('')}<div class="chips" style="justify-content:center">${links(it)}</div>${it.text ? `<p>${gl(it.text)}</p>` : ''}${max > 1 ? `<button class="counter" aria-label="${t('count')}"><svg viewBox="0 0 236 236" aria-hidden="true"><path d="M36 36h164v164H36zM118 2l116 116-116 116L2 118z" fill="var(--calm)"/><circle cx="118" cy="118" r="78" fill="var(--bg)" stroke="var(--track)" stroke-width="8"/><circle id="arc" cx="118" cy="118" r="78" fill="none" stroke="var(--primary)" stroke-width="8" stroke-linecap="round" transform="rotate(-90 118 118)"/></svg><span><b id="ct"></b>${t('of')} ${n(max)}</span></button><button class="link" id="rs">${t('resetC')}</button>` : ''}</div>${evs(it.evidence)}`,
    mount: r => {
      const off = bindPlay(r);
      if (max > 1) {
        let k = 0;
        const d = () => {
          $('#ct', r).textContent = n(k);
          $('#arc', r).setAttribute('stroke-dasharray', `${(C * k) / max} ${C}`);
        };
        d();
        $('.counter', r).onclick = () => {
          if (k < max) {
            k++;
            navigator.vibrate?.(k === max ? [40, 60, 40] : 12);
            d();
          }
        };
        $('#rs', r).onclick = () => {
          k = 0;
          d();
        };
      }
      return off;
    },
  };
}
function letter(l) {
  if (l.variant === 'vowel_marks')
    return {
      read: l.items.flatMap(i => tell(i.name, i.text)),
      html: l.items
        .map(
          i =>
            `<div class="say between"><b class="mark" lang="ar">${esc(i.letter)}</b><div class="grow"><b>${esc(c(i.name))}</b><p class="muted">${esc(c(i.text))}</p></div>${latin() ? `<span class="tl">${esc(i.translit)}</span>` : ''}</div>`,
        )
        .join(''),
    };
  const x = l.forms ? l : l.items[0];
  return {
    sub: x.audio ? t('letterVoice') : '',
    html: `<div class="glyph">${pattern('currentColor', 0.05)}<b lang="ar">${esc(x.forms?.isolated)}</b><canvas id="tr" aria-hidden="true"></canvas></div><div class="between">${snd(x.audio?.file)}${latin() ? `<span class="tl">${esc(x.translit)}</span>` : ''}</div><div class="forms">${[
      'isolated',
      'initial',
      'medial',
      'final',
    ]
      .filter(k => x.forms?.[k])
      .map(k => `<div><small>${t('f_' + k)}</small><b lang="ar">${esc(x.forms[k])}</b></div>`)
      .join(
        '',
      )}</div>${x.example ? `<div class="say"><small>${t('example')}</small><p class="${x.example.surah ? 'qr' : 'hd'}" lang="ar">${esc(x.example.ar)}</p>${latin() ? `<p class="tl" dir="ltr">${esc(x.example.translit || '')}</p>` : ''}<div class="muted">${mean(x.example.meaning)}</div>${snd(x.example.audio?.file)}</div>` : ''}`,
    mount: r => {
      const cv = $('#tr', r),
        b = cv.getBoundingClientRect();
      cv.width = b.width * 2;
      cv.height = b.height * 2;
      const g = cv.getContext('2d');
      g.scale(2, 2);
      g.lineWidth = 14;
      g.lineCap = g.lineJoin = 'round';
      g.strokeStyle = getComputedStyle(cv).getPropertyValue('color');
      let on = 0;
      cv.onpointerdown = e => {
        on = 1;
        cv.setPointerCapture(e.pointerId);
        g.beginPath();
        g.moveTo(e.offsetX, e.offsetY);
      };
      cv.onpointermove = e => {
        if (on) {
          g.lineTo(e.offsetX, e.offsetY);
          g.stroke();
        }
      };
      cv.onpointerup = () => (on = 0);
      cv.ondblclick = () => g.clearRect(0, 0, b.width, b.height);
      return bindPlay(r);
    },
  };
}
