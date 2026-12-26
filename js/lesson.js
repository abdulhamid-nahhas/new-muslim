// Turns one lesson into pages, by its template, and runs its activities.
import { t, c, n, getLang, shown } from './i18n.js';
import { icon, badge, pattern, lessonArt } from './art.js';
import { esc, $ } from './dom.js';
import { S, save } from './store.js';
import { refOf } from './app.js';
const arUi = () => getLang() === 'ar',
  latin = () => !['ar', 'ur'].includes(getLang());
const calmMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// A published translation is a string, or {text, footnotes}; the footnotes stay with it.
const mean = (o, force) => {
  const l = getLang(),
    v = o?.[l] || (l === 'ar' && !force ? '' : o?.en);
  if (!v) return '';
  if (typeof v === 'string') return esc(v);
  return (
    esc(v.text) +
    (v.footnotes ? `<details class="fn"><summary>${t('notes')}</summary><p>${esc(v.footnotes)}</p></details>` : '')
  );
};
let GL = [];
export const setGlossary = g => (GL = g);
// The first use of a glossary term in a text opens its one-line meaning.
const gl = o => {
  let s = esc(c(o));
  const g = GL.map(x => [esc(c(x.term)), x])
    .filter(
      ([w]) =>
        w.length > 3 &&
        new RegExp('(^|[\\s(«])' + w.replace(/[^\p{L}\p{N}\s]/gu, '.') + '(?=$|[\\s.,،:;)»])', 'iu').test(s),
    )
    .sort((a, b) => b[0].length - a[0].length)[0];
  if (!g) return s;
  const i = s.toLowerCase().indexOf(g[0].toLowerCase());
  return i < 0
    ? s
    : s.slice(0, i) +
        `<button class="gl" data-gl="${GL.indexOf(g[1])}">${s.slice(i, i + g[0].length)}</button>` +
        s.slice(i + g[0].length);
};
export const showTerm = i => {
  const d = document.createElement('dialog');
  d.className = 'sheet';
  d.innerHTML = `<h2>${esc(c(GL[i].term))}</h2><p>${esc(c(GL[i].definition))}</p><button class="cta soft" style="margin-top:16px">${t('close')}</button>`;
  document.body.append(d);
  d.onclick = e => {
    if (e.target === d || e.target.closest('.cta')) d.close();
  };
  d.onclose = () => d.remove();
  d.showModal();
};
const clamp = (s, max, cls) =>
  s.length > max
    ? `<p class="${cls} clamp" lang="ar" dir="rtl">${esc(s)}</p><button class="link" data-more>${t('more')}</button>`
    : `<p class="${cls}" lang="ar" dir="rtl">${esc(s)}</p>`;
function also(e) {
  return (e.also_in || [])
    .map(
      a =>
        `<small>${t(a.relation === 'similar_wording' ? 'similar' : 'alsoIn')} ${esc(c(a.name))} ${n(a.number)}</small>`,
    )
    .join('');
}
// Says so where the translation of a hadith is the site's own and not a published one.
const ownTr = e => (e.own?.includes(getLang()) ? `<small>${t('ownTr')}</small>` : '');
export function ev(e) {
  const src = e.url
    ? `<a class="ref" href="${esc(e.url)}" target="_blank" rel="noopener">${esc(refOf(e))} ${icon('link', 15)}</a>`
    : `<span class="ref">${esc(refOf(e))}</span>`;
  if (e.kind === 'quran')
    return `<article class="ev">${e.ayat
      .map(a => {
        const m = mean(a.meaning),
          full = (a.full_verse_languages || []).includes(getLang());
        return `<p class="qr" lang="ar" dir="rtl">${esc(a.text_ar)}</p>${m ? (full ? `<details><summary>${t('fullMeaning')}</summary><div>${m}</div></details>` : `<div class="mean">${m}</div>`) : ''}`;
      })
      .join('')}${src}${e.is_excerpt ? `<small>${t('excerpt')}</small>` : ''}</article>`;
  if (e.kind === 'hadith') {
    const m = mean(e.meaning),
      x = esc(c(e.explanation));
    if (e.display === 'ref_only') return `<article class="ev">${src}</article>`;
    return `<article class="ev">${clamp(e.text_ar, 330, 'hd')}${m ? (!e.own?.includes(getLang()) && (e.meaning_is_full_text || m.length > 420) ? `<details><summary>${t('hadithMeaning')}</summary><div>${m}</div></details>` : `<div class="mean">${m}</div>`) : x ? `<p class="mean">${x}</p>` : ''}${src}${ownTr(e)}${e.narrator ? `<small>${t('narrator')} ${esc(c(e.narrator))}</small>` : ''}${also(e)}${e.is_excerpt ? `<small>${t('excerptH')}</small>` : ''}</article>`;
  }
  return `<article class="ev">${e.text_ar ? `<p>${esc(c({ ar: e.text_ar, en: e.meaning?.en, ...e.meaning }))}</p>` : ''}${src}</article>`;
}
const evs = l => (l?.length ? `<section class="evs"><h3>${t('evidence')}</h3>${l.map(ev).join('')}</section>` : '');
let player;
export const stopSound = () => player?.pause();
const snd = (f, cls = 'listen') =>
  f ? `<button class="${cls}" data-play="${esc(f)}">${icon('sound', 22)}<span>${t('play')}</span></button>` : '';
// Each button takes turns: normal speed, then slow, then normal again.
const bindPlay = r => {
  r.querySelectorAll('[data-play]').forEach(b => {
    let slow = false;
    const label = b.querySelector('span');
    b.onclick = () => {
      player?.pause();
      const me = (player = new Audio(b.dataset.play)),
        reset = () => {
          if (player === me || !b.isConnected) label.textContent = t('play');
        };
      player.defaultPlaybackRate = player.playbackRate = slow ? 0.55 : 1;
      label.textContent = t(slow ? 'playSlow' : 'play');
      player.onended = player.onpause = reset;
      slow = !slow;
      player.play().catch(reset);
    };
  });
  return () => player?.pause();
};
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
    .filter(x => /^\d+\.\d+$/.test(x) && titles[x] && (!titles[x].who || titles[x].who === S.sex))
    .map(x => `<a class="pill" href="#lesson-${x.replace('.', '-')}">${icon('learn', 20)}${esc(c(titles[x]))}</a>`)
    .join('');
let titles = {};
export const setTitles = o => (titles = o);
const stage = () =>
  `<div class="stage"><svg viewBox="0 0 300 300" aria-hidden="true"></svg><div class="ctl"><button data-pp aria-label="${t('play')}">II</button></div></div>`;
function animate(r, scene, rep = 1) {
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
export function lessonPages(l, forMe) {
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
  else if (T === 'letter') items.length && P.push(letter(l, items));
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
    const x = ACT[a.type]?.(
      a.data || {},
      l,
      items,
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
      let au;
      if (sp) {
        au = new Audio(l.surah_audio.file);
        au.preload = 'none';
        const f = () => ($('span', sp).textContent = t(au.paused ? 'play' : 'stopP'));
        au.onplay = au.onpause = au.onended = f;
        sp.onclick = () => (au.paused ? au.play().catch(() => {}) : au.pause());
        $('#rp', r).onchange = e => (au.loop = e.target.checked);
      }
      const b = $('#hd', r);
      b.onclick = () => {
        const h = $('.ayat', r).classList.toggle('hidden');
        b.textContent = t(h ? 'show' : 'hide');
        b.setAttribute('aria-pressed', h);
      };
      r.querySelectorAll('.ayat article').forEach(a => (a.onclick = () => a.classList.toggle('peek')));
      const off = bindPlay(r);
      return () => {
        au?.pause();
        off();
      };
    },
  };
}
function dhikr(it, sub) {
  const r = it.recite[0],
    max = r.count || 0,
    C = 2 * Math.PI * 78;
  return {
    sub,
    read: tell(it.title, it.text),
    html: `<div class="mid">${it.title ? `<h2>${esc(c(it.title))}</h2>` : ''}${r.ar ? `<p class="${it.quran_ref ? 'qr' : 'hd' + (r.ar.length < 110 ? ' xl' : '')}" lang="ar" dir="rtl">${esc(r.ar)}</p>` : ''}<div class="chips" style="justify-content:center">${links(it)}</div>${latin() && r.translit ? `<p class="tl" dir="ltr">${esc(r.translit)}</p>` : ''}<div class="muted">${mean(r.meaning)}</div>${it.text ? `<p>${gl(it.text)}</p>` : ''}${snd(r.audio?.file)}${max > 1 ? `<button class="counter" aria-label="${t('count')}"><svg viewBox="0 0 236 236" aria-hidden="true"><path d="M36 36h164v164H36zM118 2l116 116-116 116L2 118z" fill="var(--calm)"/><circle cx="118" cy="118" r="78" fill="var(--bg)" stroke="var(--track)" stroke-width="8"/><circle id="arc" cx="118" cy="118" r="78" fill="none" stroke="var(--primary)" stroke-width="8" stroke-linecap="round" transform="rotate(-90 118 118)"/></svg><span><b id="ct"></b>${t('of')} ${n(max)}</span></button><button class="link" id="rs">${t('resetC')}</button>` : ''}</div>${evs(it.evidence)}`,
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
const ACT = {
  build_pillars: d => ({
    html: `<h2 class="big" id="bh">${t('pillarsHint')}</h2><div class="build">${d.pillars.map((p, i) => `<button data-i="${i}"><svg viewBox="0 0 52 170" aria-hidden="true"><path d="M0 170V52C0 34 14 28 26 10c12 18 26 24 26 42v118z"/></svg><span>${esc(c(p.label))}</span></button>`).join('')}</div><div class="base"></div>`,
    mount: r => {
      let k = 0;
      r.querySelectorAll('.build button').forEach(
        b =>
          (b.onclick = () => {
            if (b.classList.contains('on')) {
              if (k === d.pillars.length) location.hash = '#lesson-' + d.pillars[b.dataset.i].link.replace('.', '-');
              return;
            }
            b.classList.add('on');
            if (++k === d.pillars.length) {
              $('#bh', r).textContent = t('pillarsDone');
              $('.base', r).classList.add('on');
            }
          }),
      );
    },
  }),
  match: d => ({
    html: '<div id="mt"></div>',
    mount: r => {
      const P = d.pairs;
      let k = 0;
      const box = $('#mt', r);
      const draw = () => {
        if (k === P.length) {
          box.innerHTML = `<div class="fin">${badge('✓', 1)}<h2>${t('matchDone')}</h2></div>`;
          return;
        }
        const o = [k, (k + 1 + (k % 2)) % P.length, (k + 3) % P.length]
          .filter((x, i, a) => a.indexOf(x) === i)
          .sort((a, b) => ((a * 7 + k * 5) % 6) - ((b * 7 + k * 5) % 6));
        box.innerHTML = `<p class="muted">${t('matchHint')} · ${n(k + 1)} ${t('of')} ${n(P.length)}</p><h2 class="q">${esc(c(P[k].a))}</h2><div class="opts">${o.map(i => `<button data-i="${i}">${esc(c(P[i].b))}</button>`).join('')}</div><p class="hint" id="fb" role="status"></p>`;
        box.querySelectorAll('button').forEach(
          b =>
            (b.onclick = () => {
              if (+b.dataset.i === k) {
                b.classList.add('ok');
                $('#fb', r).textContent = t('right');
                box.querySelectorAll('button').forEach(x => (x.disabled = true));
                setTimeout(() => {
                  k++;
                  if (box.isConnected) draw();
                }, 900);
              } else {
                b.classList.add('no');
                $('#fb', r).textContent = t('tryAgain');
              }
            }),
        );
      };
      draw();
    },
  }),
  daily_action: d => ({
    html: `<h2 class="big">${t('actionToday')}</h2>${d.actions.length > 1 ? `<p class="muted">${t('actionHint')}</p>` : ''}<div class="opts">${d.actions.map(a => `<button aria-pressed="false">${esc(c(a))}</button>`).join('')}</div>`,
    mount: r => {
      const B = r.querySelectorAll('.opts button');
      B.forEach(
        b =>
          (b.onclick = () => {
            const on = !b.classList.contains('ok');
            B.forEach(x => {
              x.classList.remove('ok');
              x.setAttribute('aria-pressed', false);
            });
            if (on) {
              b.classList.add('ok');
              b.setAttribute('aria-pressed', true);
            }
          }),
      );
    },
  }),
  order_steps: (d, l, all, items) =>
    items.length < 3
      ? null
      : {
          html: `<h2 class="big">${t('orderHint')}</h2><div class="opts" id="od">${items
            .map((x, i) => [((i * 5 + 2) % items.length) * 10 + (i % 2), i])
            .sort((a, b) => a[0] - b[0])
            .map(([, i]) => `<button data-i="${i}">${esc(c(items[i].title || items[i].text))}</button>`)
            .join('')}</div><p class="hint" id="fb" role="status"></p>`,
          mount: r => {
            let k = 0;
            r.querySelectorAll('#od button').forEach(
              b =>
                (b.onclick = () => {
                  if (+b.dataset.i === k) {
                    k++;
                    b.classList.add('ok');
                    b.disabled = true;
                    b.textContent = `${n(k)}. ${b.textContent}`;
                    $('#fb', r).textContent = k === items.length ? t('matchDone') : t('right');
                  } else $('#fb', r).textContent = t('tryAgain');
                }),
            );
          },
        },
};
ACT.next_position = (d, l, all, items) =>
  items.length < 4
    ? null
    : {
        html: '<div id="np"></div>',
        mount: r => {
          let k = 0;
          const box = $('#np', r),
            name = i => esc(c(items[i].title || items[i].text));
          const draw = () => {
            if (k >= items.length - 1) {
              box.innerHTML = `<div class="fin">${badge('✓', 1)}<h2>${t('matchDone')}</h2></div>`;
              return;
            }
            const wrong = (k + 3) % items.length,
              o =
                wrong === k + 1 || c(items[wrong].text) === c(items[k + 1].text)
                  ? [k + 1]
                  : k % 2
                    ? [k + 1, wrong]
                    : [wrong, k + 1];
            box.innerHTML = `<h2 class="big">${t('whatNext')}</h2><p class="lead">${name(k)}</p><div class="opts">${o.map(i => `<button data-i="${i}">${name(i)}</button>`).join('')}</div><p class="hint" id="fb" role="status"></p>`;
            box.querySelectorAll('button').forEach(
              b =>
                (b.onclick = () => {
                  if (+b.dataset.i === k + 1) {
                    b.classList.add('ok');
                    k++;
                    setTimeout(() => {
                      if (box.isConnected) draw();
                    }, 700);
                  } else {
                    b.classList.add('no');
                    $('#fb', r).textContent = t('tryAgain');
                  }
                }),
            );
          };
          draw();
        },
      };
let LET = [];
export const setLetters = x => (LET = x.filter(i => i.audio));
ACT.listen_pick = (d, l) => {
  const k = LET.findIndex(x => x.id.startsWith(l.id + '.'));
  if (k < 0 || LET.length < 3) return null;
  const o = [k, (k + 5) % LET.length, (k + 11) % LET.length].sort((a, b) => ((a * 7) % 11) - ((b * 7) % 11));
  return {
    html: `<h2 class="big">${t('listenPick')}</h2>${snd(LET[k].audio.file)}<div class="forms">${o.map(i => `<button data-i="${i}" lang="ar">${esc(LET[i].letter)}</button>`).join('')}</div><p class="hint" id="fb" role="status"></p>`,
    mount: r => {
      r.querySelectorAll('.forms button').forEach(
        b =>
          (b.onclick = () => {
            const ok = +b.dataset.i === k;
            b.classList.add(ok ? 'ok' : 'no');
            $('#fb', r).textContent = t(ok ? 'right' : 'tryAgain');
          }),
      );
      return bindPlay(r);
    },
  };
};
