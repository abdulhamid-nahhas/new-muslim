// How verses, hadiths and their translations look, wherever they appear.
import { t, c, n, getLang } from './i18n.js';
import { icon } from './art.js';
import { esc } from './dom.js';
import { refOf } from './content.js';

export const arUi = () => getLang() === 'ar',
  latin = () => !['ar', 'ur'].includes(getLang());
// A published translation is a string, or {text, footnotes}; the footnotes stay with it.
export const mean = (o, force) => {
  const l = getLang(),
    v = o?.[l] || (l === 'ar' && !force ? '' : o?.en);
  if (!v) return '';
  if (typeof v === 'string') return esc(v);
  return (
    esc(v.text) +
    (v.footnotes ? `<details class="fn"><summary>${t('notes')}</summary><p>${esc(v.footnotes)}</p></details>` : '')
  );
};
export const clamp = (s, max, cls) =>
  s.length > max
    ? `<p class="${cls} clamp" lang="ar" dir="rtl">${esc(s)}</p><button class="link" data-more>${t('more')}</button>`
    : `<p class="${cls}" lang="ar" dir="rtl">${esc(s)}</p>`;
export function also(e) {
  return (e.also_in || [])
    .map(
      a =>
        `<small>${t(a.relation === 'similar_wording' ? 'similar' : 'alsoIn')} ${esc(c(a.name))} ${n(a.number)}</small>`,
    )
    .join('');
}
// Says so where the translation of a hadith is the site's own and not a published one.
export const ownTr = e => (e.own?.includes(getLang()) ? `<small>${t('ownTr')}</small>` : '');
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
export const evs = l =>
  l?.length ? `<section class="evs"><h3>${t('evidence')}</h3>${l.map(ev).join('')}</section>` : '';
