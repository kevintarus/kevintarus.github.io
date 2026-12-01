// Retires the service worker from the old (Chirpy v4) version of this site.
//
// The old worker was registered at /sw.js and served every page cache-first,
// so returning visitors would keep seeing the old site forever. Browsers check
// /sw.js for updates, find this file, and run it: it deletes the old caches,
// unregisters itself and reloads open tabs so they pick up the current site
// (which registers its own worker at /sw.min.js).
//
// Safe to delete this file once old visitors have had time to come back
// (a few months after the upgrade).

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith('chirpy-')).map((key) => caches.delete(key))
      );
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((client) => client.navigate(client.url));
    })()
  );
});
