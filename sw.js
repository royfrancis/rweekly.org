// Retired service worker.
// The site no longer registers a service worker. Browsers that installed the old one keep running it,
// so this version removes its caches and unregisters itself on the next update check.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
  );
});
