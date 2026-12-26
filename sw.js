// Service worker for The System
// Offline-first, but always tries the network for the app page so updates arrive.
const CACHE = 'the-system-v31';
const CORE = ['./', './index.html', './manifest.json', './icon-maskable.png', './apple-touch-icon.png', './seasons-plus.js', './celebrate.js', './sounds.js', './luxe.js', './finish.js', './music.js', './splash-crest.png', './luxe.css', './fonts/cinzel.woff2', './art/rank-d.png', './art/rank-c.png', './art/rank-b.png', './art/rank-a.png', './art/rank-s.png', './app.js', './app-extra.js', './app-start.js', './styles.css', './design.css', './icons.js', './polish.js', './habits-boost.js'];
const OPTIONAL = ['./icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      for (const url of CORE) { try { await cache.add(new Request(url, { cache: 'reload' })); } catch (e) {} }
      for (const url of OPTIONAL) { try { await cache.add(url); } catch (e) {} }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate' || req.destination === 'document' || /\/(index\.html)?$/.test(new URL(req.url).pathname);
  if (isPage) {
    // Network first for the app page so a new version shows up straight away; cache is the offline fallback.
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); }
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Everything else (icons, theme images): cache first, fill the cache on first use.
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.status === 200 && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => cached))
  );
});
