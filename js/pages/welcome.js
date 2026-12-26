import { S, save } from '../store.js';
import { t, setLang, getLang, LANGS } from '../i18n.js';
import { mosque } from '../art.js';
import { $ } from '../dom.js';
import { app } from '../ui.js';
import { go } from '../page.js';
import { reschedule } from '../notify.js';

export function welcome() {
  let lang = getLang(),
    sex = S.sex;
  const draw = () => {
    app.className = 'welcome';
    app.innerHTML = `${mosque('dawn')}<main><h1>${t('welcome')}</h1><p class="muted">${t('welcomeSub')}</p>
    <div class="chips" role="group" aria-label="${t('language')}">${Object.entries(LANGS)
      .map(([k, v]) => `<button data-l="${k}" lang="${k}" aria-pressed="${k === lang}">${v}</button>`)
      .join('')}</div>
    <h2>${t('choose')}</h2><div class="pick">${[
      [
        'men',
        'man',
        '<path d="M60 58c-24 0-34 8-36 22h72c-2-14-12-22-36-22z" fill="var(--muted)"/><path d="M53 50h14v14H53z" fill="#C99B73"/><ellipse cx="60" cy="37" rx="14" ry="17" fill="#C99B73"/><path d="M45 32c0-22 30-22 30 0z" fill="#E4D3AE"/>',
      ],
      [
        'women',
        'woman',
        '<path d="M60 12c-17 0-23 13-23 28 0 13-12 20-14 40h74c-2-20-14-27-14-40 0-15-6-28-23-28z" fill="var(--muted)"/><ellipse cx="60" cy="38" rx="12" ry="15" fill="#C99B73"/>',
      ],
    ]
      .map(
        ([k, l, p]) =>
          `<button data-s="${k}" aria-pressed="${k === sex}"><svg width="72" height="66" viewBox="22 8 76 72" aria-hidden="true">${p}</svg>${t(l)}</button>`,
      )
      .join('')}</div>
    <button class="cta" id="go"${sex ? '' : ' disabled'}>${t('start')}</button></main>`;
    app.querySelectorAll('[data-l]').forEach(
      b =>
        (b.onclick = () => {
          setLang((lang = b.dataset.l));
          draw();
        }),
    );
    app.querySelectorAll('[data-s]').forEach(
      b =>
        (b.onclick = () => {
          sex = b.dataset.s;
          draw();
        }),
    );
    $('#go').onclick = () => {
      save({ lang, sex });
      reschedule(true);
      go('#today');
    };
  };
  draw();
}
