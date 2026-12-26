import { t } from '../i18n.js';
import { byId, lessonsOf } from '../content.js';
import { shell, lessonRow } from '../ui.js';

export function adhkar() {
  const L = [...lessonsOf(9), byId['6.9']];
  shell(
    'adhkar',
    `<header class="top"><h1>${t('adhkar')}</h1></header><main><div class="list">${L.map(lessonRow).join('')}</div></main>`,
  );
}
