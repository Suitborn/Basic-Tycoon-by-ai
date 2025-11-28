const CACHE_NAME = 'tycoon-cache-v1';
const ASSETS = [
  './index.html',
  './manifest.json',
  './style.css',   // if you separate CSS
  './icon-192.png',
  './icon-512.png'
];

// Install SW and cache assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

// Serve cached assets when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});
