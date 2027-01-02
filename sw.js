const VER = 'budget-cache-v10';
const FILES = [
  '/Budget-Tracker/',
  '/Budget-Tracker/index.html',
  '/Budget-Tracker/manifest.json',
  '/Budget-Tracker/icon.png'
];

self.addEventListener('install', (ev) => {
  self.skipWaiting();
  ev.waitUntil(caches.open(VER).then((c) => c.addAll(FILES)));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys().then((list) =>
      Promise.all(list.filter((item) => item !== VER).map((item) => caches.delete(item)))
    )
  );
});

self.addEventListener('fetch', (ev) => {
  if (ev.request.url.includes('er-api.com')) {
    ev.respondWith(fetch(ev.request));
    return;
  }
  ev.respondWith(
    caches.match(ev.request).then((cached) => cached || fetch(ev.request))
  );
});
