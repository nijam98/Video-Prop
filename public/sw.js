// Service worker: lets the app open from the home screen and keeps the shell cached.
// API calls and videos always go to the network (they need the PIN cookie and fresh data).
const CACHE = 'video-prop-v5';
const SHELL = ['/', '/style.css', '/app.js', '/i18n.js', '/favicon.svg', '/manifest.webmanifest', '/icons/icon-192.png',
  '/status.html', '/status.css', '/status.js', '/status-plan.mjs', '/status.webmanifest', '/icons/status.svg',
  '/vendor/mediabunny.min.mjs'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/videos/')) return;
  // Network first, so updates show up straight away; cache only when offline.
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((r) => r || caches.match('/'))),
  );
});
