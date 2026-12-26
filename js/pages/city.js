import { S, save } from '../store.js';
import { t, c } from '../i18n.js';
import { CITIES } from '../cities.js';
import { icon } from '../art.js';
import { esc, $, bar } from '../dom.js';
import { app } from '../ui.js';
import { go, onLeave } from '../page.js';
import { reschedule } from '../notify.js';

export function city() {
  app.className = '';
  app.innerHTML = `${bar(t('city'), '', '#prayer')}<main><button class="cta soft" id="loc">${icon('pin')}${t('locate')}</button><p class="hint" id="msg" role="status"></p><input id="q" type="search" autocomplete="off" placeholder="${t('searchCity')}" aria-label="${t('searchCity')}"><div class="list" id="cl"></div></main>`;
  const fold = s =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f\u064b-\u0655\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه');
  const draw = () => {
    const q = fold($('#q').value.trim()),
      r = CITIES.filter(x => fold(Object.values(x.name).join(' ')).includes(q));
    $('#cl').innerHTML =
      r
        .map(
          x =>
            `<button class="row" data-c="${x.id}"><span class="tick${S.city === x.id ? ' on' : ''}">${S.city === x.id ? icon('check', 20) : ''}</span><span class="grow">${esc(c(x.name))}</span></button>`,
        )
        .join('') || `<p class="note">${t('noCity')}</p>`;
    app.querySelectorAll('[data-c]').forEach(
      b =>
        (b.onclick = () => {
          save({ city: b.dataset.c, cityOk: true });
          reschedule();
          go('#prayer');
        }),
    );
  };
  $('#q').oninput = draw;
  draw();
  // The position may arrive after the person chose a city or went elsewhere; then it is not wanted any more.
  let here = true;
  onLeave(() => (here = false));
  $('#loc').onclick = () => {
    const bad = () => {
      const m = $('#msg');
      if (m) m.textContent = t('locFail');
    };
    if (!navigator.geolocation) return bad();
    navigator.geolocation.getCurrentPosition(
      p => {
        if (!here) return;
        save({
          city: 'loc',
          cityOk: true,
          loc: {
            lat: p.coords.latitude,
            lon: p.coords.longitude,
            tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
          },
        });
        reschedule();
        go('#prayer');
      },
      bad,
      { timeout: 12e3, maximumAge: 6e5 },
    );
  };
}
