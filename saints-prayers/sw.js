// Offline cache for the prayer book. Bump happens automatically: the version is a hash of the app files.
const CACHE = 'saints-prayers-92ce90de4a';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'fonts/fonts.css',
  'fonts/Amiri-400-arabic.woff2',
  'fonts/Amiri-400-latin.woff2',
  'fonts/Amiri-700-arabic.woff2',
  'fonts/Amiri-700-latin.woff2',
  'fonts/ArefRuqaa-700-arabic.woff2',
  'fonts/ArefRuqaa-700-latin.woff2',
  'fonts/IBMPlexSansArabic-400-arabic.woff2',
  'fonts/IBMPlexSansArabic-400-latin.woff2',
  'fonts/IBMPlexSansArabic-500-arabic.woff2',
  'fonts/IBMPlexSansArabic-500-latin.woff2',
  'fonts/IBMPlexSansArabic-600-arabic.woff2',
  'fonts/IBMPlexSansArabic-600-latin.woff2',
  'fonts/NotoNaskhArabic-400-arabic.woff2',
  'fonts/NotoNaskhArabic-400-latin.woff2',
  'fonts/NotoNaskhArabic-600-arabic.woff2',
  'fonts/NotoNaskhArabic-600-latin.woff2',
  'fonts/ScheherazadeNew-400-arabic.woff2',
  'fonts/ScheherazadeNew-400-latin.woff2',
  'fonts/ScheherazadeNew-600-arabic.woff2',
  'fonts/ScheherazadeNew-600-latin.woff2'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
