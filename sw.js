// Service worker for The System
// Caches the app shell so it works fully offline after the first load.

const CACHE = 'the-system-v1';

// Required for the app to work offline. These MUST succeed.
const CORE = [
  './',
  './index.html',
  './manifest.json'
];

// Optional — failures here don't break install.
const OPTIONAL = [
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      // Cache required files first
      for (const url of CORE) {
        try { await cache.add(url); } catch (e) { /* ignore */ }
      }
      // Cache optional files — failures don't matter
      for (const url of OPTIONAL) {
        try { await cache.add(url); } catch (e) { /* ignore */ }
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Only handle GET
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      // Network fallback — also cache successful responses
      return fetch(event.request)
        .then((response) => {
          // Don't cache non-success or non-basic responses
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const clone = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => {
          // Offline and not cached — fall back to the main page for navigation
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});
