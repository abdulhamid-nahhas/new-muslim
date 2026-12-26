// Words of the glossary inside the explanations.
import { t, c } from './i18n.js';
import { esc } from './dom.js';
import { D } from './content.js';

// The first use of a glossary term in a text opens its one-line meaning.
export const gl = o => {
  let s = esc(c(o));
  const g = D.glossary
    .map(x => [esc(c(x.term)), x])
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
        `<button class="gl" data-gl="${D.glossary.indexOf(g[1])}">${s.slice(i, i + g[0].length)}</button>` +
        s.slice(i + g[0].length);
};
export const showTerm = i => {
  const d = document.createElement('dialog');
  d.className = 'sheet';
  d.innerHTML = `<h2>${esc(c(D.glossary[i].term))}</h2><p>${esc(c(D.glossary[i].definition))}</p><button class="cta soft" style="margin-top:16px">${t('close')}</button>`;
  document.body.append(d);
  d.onclick = e => {
    if (e.target === d || e.target.closest('.cta')) d.close();
  };
  d.onclose = () => d.remove();
  d.showModal();
};
