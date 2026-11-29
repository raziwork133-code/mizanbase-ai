/* sw.js: offline shell. Network-first (always fresh when online), cache fallback when offline.
   Cache name follows VERSION from appConfig.js, so every release starts a clean cache. */
importScripts('/js/appConfig.js');
const CACHE = 'mizanbase-' + self.MB_CONFIG.VERSION;
const SHELL = ['/', '/index.html', '/css/styles.css', '/js/appConfig.js', '/js/app.js', '/js/data.js', '/js/i18n.js', '/js/search.js', '/manifest.webmanifest', '/icon.svg'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  // API calls and the version file always go straight to the network
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname === '/version.json') return;
  e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('/index.html'))));
});
