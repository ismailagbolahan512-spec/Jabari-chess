/* Offline support: cache the app files on first visit, then serve them from the cache. Bump VERSION to push an update. */
var VERSION = 'jabari-v10';
var FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './stockfish-19-lite-single.js', './stockfish-19-lite-single.wasm'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (/stockfish-19-single/.test(url.pathname)) return; /* the 100 MB engine is never stored; it downloads when the Hardest level is picked */
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('./index.html'); }); }));
});
