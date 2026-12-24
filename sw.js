// Green Eye Project — offline cache.
// Bump VERSION whenever any app file changes, so phones pick up the new version.
const VERSION = 'gep-v44';
const FILES = [
  './',
  './index.html',
  './splash.jpg',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

// 2026-12-13: on update, delete ONLY Green Eye's own old copies ('gep-…'). RISEN, QIYAM and SilkSmith live on the same address
// (wrabaa.github.io) and share this storage: deleting every other cache wiped their offline files and saved songs.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gep-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Page: network first (get updates when online), fall back to cache when offline.
// Everything else (fonts, icons): cache first.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
