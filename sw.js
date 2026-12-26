// The network comes first, so an update shows at once; the saved copy is for when there is no connection.
const CACHE = 'new-muslim-2';
const CORE = [
  './',
  'css/fonts.css',
  'css/tokens.css',
  'css/app.css',
  'css/themes.css',
  ...['ar', 'en', 'ur', 'bn'].map(x => `data/${x}.json`),
  'fonts/amiri-quran-arabic-400-normal.woff2',
  'fonts/vazirmatn-arabic-wght-normal.woff2',
  'fonts/roboto-latin-wght-normal.woff2',
  'lib/adhan.umd.min.js',
  'lib/rig.js',
  ...[
    'activities',
    'app',
    'art',
    'audio',
    'cities',
    'content',
    'dom',
    'evidence',
    'i18n',
    'lesson',
    'listen',
    'notify',
    'page',
    'pages/adhkar',
    'pages/city',
    'pages/learn',
    'pages/lesson',
    'pages/prayer',
    'pages/qibla',
    'pages/settings',
    'pages/today',
    'pages/welcome',
    'prayer',
    'speak',
    'store',
    'terms',
    'ui',
  ].map(x => `js/${x}.js`),
];
self.addEventListener('install', e =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then(c => c.addAll(CORE))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', e =>
  e.waitUntil(
    caches
      .keys()
      .then(k => Promise.all(k.filter(x => x.startsWith('new-muslim') && x !== CACHE).map(x => caches.delete(x))))
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Recordings go straight to the browser: it asks for them in parts, which a cache cannot store.
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/audio/')) return;
  // no-cache asks the server each time, so an update is not hidden for minutes by the browser's own copy.
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        if (r.ok) {
          const k = r.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, k)));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())),
  );
});
