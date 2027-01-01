// PharmaCare POS Service Worker - Cache Disabled (Always Fresh)
const CACHE_NAME = 'pharmacare-pos-v5-nocache';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', () => {
  // Pass every request directly to the network without caching
  return;
});
