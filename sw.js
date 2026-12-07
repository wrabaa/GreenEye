// Green Eye Project — offline cache.
// Bump VERSION whenever any app file changes, so phones pick up the new version.
const VERSION = 'gep-v31';
const FILES = [
  './',
  './index.html',
  './classic.html',
  './data/plants_ec_ph.json',
  './data/growing_conditions.json',
  './img/hero-home.jpg',
  './img/hero-tower.jpg',
  './img/hero-plants.jpg',
  './img/hero-mix.jpg',
  './img/hero-monitor.jpg',
  './img/hero-learn.jpg',
  './img/plants/rocket.jpg',
  './img/plants/pepper.jpg',
  './img/plants/cucumber.jpg',
  './img/plants/tomato.jpg',
  './img/plants/basil.jpg',
  './img/plants/lettuce.jpg',
  './img/plants/strawberry.jpg',
  './img/plants/green_onion.jpg',
  './img/plants/thyme.jpg',
  './img/plants/kale.jpg',
  './img/plants/chard.jpg',
  './img/plants/spinach.jpg',
  './img/plants/coriander.jpg',
  './img/plants/mint.jpg',
  './img/plants/parsley.jpg',
  './img/hero-nursery.jpg',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './logo.png',
  './splash.jpg',
  './img/tower.jpg',
  './img/flask.jpg',
  './img/bg-home.jpg',
  './img/bg-nutrients.jpg',
  './img/bg-monitor.jpg',
  './img/bg-library.jpg',
  './img/seedling.jpg',
  './img/leafy.jpg',
  './img/herbs.jpg',
  './img/fruiting.jpg',
  './fonts/hanken-grotesk-latin-400-normal.woff2',
  './fonts/hanken-grotesk-latin-500-normal.woff2',
  './fonts/hanken-grotesk-latin-600-normal.woff2',
  './fonts/hanken-grotesk-latin-700-normal.woff2',
  './fonts/hanken-grotesk-latin-800-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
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
          caches.open(VERSION).then(c => c.put('./index.html',
  './classic.html',
  './data/plants_ec_ph.json',
  './data/growing_conditions.json',
  './img/hero-home.jpg',
  './img/hero-tower.jpg',
  './img/hero-plants.jpg',
  './img/hero-mix.jpg',
  './img/hero-monitor.jpg',
  './img/hero-learn.jpg',
  './img/plants/rocket.jpg',
  './img/plants/pepper.jpg',
  './img/plants/cucumber.jpg',
  './img/plants/tomato.jpg',
  './img/plants/basil.jpg',
  './img/plants/lettuce.jpg',
  './img/plants/strawberry.jpg',
  './img/plants/green_onion.jpg',
  './img/plants/thyme.jpg',
  './img/plants/kale.jpg',
  './img/plants/chard.jpg',
  './img/plants/spinach.jpg',
  './img/plants/coriander.jpg',
  './img/plants/mint.jpg',
  './img/plants/parsley.jpg',
  './img/hero-nursery.jpg', copy));
          return res;
        })
        .catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
