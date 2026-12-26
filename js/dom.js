import { icon } from './art.js';
import { t } from './i18n.js';
export const $ = (s, r = document) => r.querySelector(s);
export const esc = s =>
  String(s ?? '').replace(
    /[&<>"']/g,
    x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  );
export const bar = (h, sub, back) =>
  `<header class="bar"><a class="round" href="${back}" aria-label="${t('back')}">${icon('back', 22)}</a><div><h1>${h}</h1>${sub ? `<small>${sub}</small>` : ''}</div></header>`;
