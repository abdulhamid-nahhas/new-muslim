// Starts the site and opens the page named in the address.
import { S, load, save } from './store.js';
import { t, setLang, getLang, LANGS } from './i18n.js';
import { $ } from './dom.js';
import { byId, forMe, isLoaded, loadContent } from './content.js';
import { app, theme, size } from './ui.js';
import { leave, setRouter, refresh, keepPlace } from './page.js';
import { reschedule } from './notify.js';
import { showTerm } from './terms.js';
import { welcome } from './pages/welcome.js';
import { today } from './pages/today.js';
import { learn } from './pages/learn.js';
import { prayer } from './pages/prayer.js';
import { city } from './pages/city.js';
import { qiblaView } from './pages/qibla.js';
import { adhkar } from './pages/adhkar.js';
import { settings } from './pages/settings.js';
import { lesson } from './pages/lesson.js';

const PAGES = { today, learn, prayer, city, qibla: qiblaView, adhkar, prefs: settings, settings };

function open() {
  if (!S.sex || !S.lang) return welcome();
  const h = location.hash.slice(1),
    [, section, number] = h.match(/^lesson-(\d+)-(\d+)$/) || [],
    l = byId[`${section}.${number}`],
    stage = h.match(/^learn-(\d)$/);
  if (l && forMe(l)) lesson(l);
  else if (stage) learn(+stage[1]);
  else (PAGES[h] || today)();
}
function failed() {
  app.className = '';
  app.innerHTML = `<main class="center"><h1>${t('app')}</h1><p class="note" role="alert">${t('loadFail')}</p><button class="cta" id="again">${t('retry')}</button></main>`;
  $('#again').onclick = refresh;
}
let turn = 0;
async function route() {
  const me = ++turn,
    lang = getLang();
  if (S.sex && S.lang && !isLoaded(lang)) {
    let ok = true;
    await loadContent(lang).catch(() => (ok = false));
    // Something else was opened while this was loading.
    if (me !== turn) return;
    if (!ok) {
      leave();
      return failed();
    }
  }
  leave();
  scrollTo(0, 0);
  open();
  name();
}
function name() {
  const h = $('h1', app)?.textContent,
    home = app.className === 'welcome' || !location.hash || location.hash === '#today';
  document.title = h && !home ? `${h} · ${t('app')}` : t('app');
}
setRouter(route);

document.addEventListener('click', e => {
  if (e.target.closest('.mode')) {
    save({ theme: S.theme === 'dark' ? 'light' : 'dark' });
    theme();
    return;
  }
  const q = e.target.closest('[data-lang]');
  if (q) {
    save({ lang: q.dataset.lang });
    setLang(S.lang);
    reschedule();
    keepPlace().then(() => $(`[data-lang=${S.lang}]`)?.focus());
    return;
  }
  const m = e.target.closest('[data-more]');
  if (m) {
    const x = m.previousElementSibling.classList.toggle('clamp');
    m.textContent = t(x ? 'more' : 'less');
    return;
  }
  const b = e.target.closest('[data-gl]');
  if (b) showTerm(+b.dataset.gl);
});
// Another tab changed something: take it over, but leave a lesson being read as it is.
addEventListener('storage', async () => {
  await load();
  size();
  theme();
  if (location.hash.startsWith('#lesson')) return;
  if (S.lang) setLang(S.lang);
  keepPlace();
});
addEventListener('hashchange', async () => {
  await route();
  // Someone who listens to the page hears the name of the new one.
  const h = $('h1', app);
  if (h) {
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
  }
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) reschedule();
});

await load();
// A language that is no longer offered opens in English.
if (S.lang && !LANGS[S.lang]) save({ lang: 'en' });
setLang(S.lang || (navigator.language || 'ar').slice(0, 2));
size();
theme();
await route();
reschedule();
// Asks the browser not to clear the progress when space runs short. Firefox would show a question, so it is left out there.
if (!/firefox/i.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {});
// Lets the site open again without a connection. It downloads every language, so it waits until this page is ready.
setTimeout(() => navigator.serviceWorker?.register('sw.js').catch(() => {}), 4000);
