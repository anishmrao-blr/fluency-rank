// Offline support: precache every app file, serve cache-first, refresh the cache in the background.
// Bump VERSION on every release. Every new file must be listed in PRECACHE (test/pwa.test.js checks this).
const VERSION = 'v25';
const PRECACHE = ["./","index.html","manifest.webmanifest","css/app.css","fonts/fonts.css","fonts/barlow-condensed-600.woff2","fonts/barlow-condensed-700.woff2","fonts/plus-jakarta-sans-300.woff2","fonts/plus-jakarta-sans-400.woff2","fonts/plus-jakarta-sans-500.woff2","fonts/plus-jakarta-sans-600.woff2","fonts/plus-jakarta-sans-700.woff2","js/main.js","js/util.js","js/content.js","js/personal.js","js/state.js","js/rules.js","js/audio.js","js/ui.js","js/breath.js","js/recorder.js","js/drills.js","js/views.js","assets/art-home-daily.webp","assets/art-calm-sigh.webp","assets/art-speak-warm.webp","assets/art-focus-box.webp","assets/art-wind-down.webp","assets/art-speak-studio.webp","assets/audio/manifest.json","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
const CACHE = 'fluency-' + VERSION;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('fluency-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isCodeOrDoc = req.mode === 'navigate' || /\.(html|css|js|webmanifest)(\?.*)?$/i.test(new URL(req.url).pathname) || new URL(req.url).pathname.endsWith('/');
  if (isCodeOrDoc) {
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
    );
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => Response.error())));
});
