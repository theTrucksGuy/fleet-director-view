/* Daman Fleet director view: lets the app open from the home screen even with a weak connection.
   Always tries the network first, so a new version shows up on the next open. Sheet data is not handled here. */
const CACHE = 'fleet-director-v1';
const SHELL = ['./director.html', './tyres.csv', './icon-192.png', './icon-180.png', './manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(u.pathname, copy)); } return r; })
    .catch(() => caches.match(u.pathname).then(r => r || caches.match('./director.html'))));
});
