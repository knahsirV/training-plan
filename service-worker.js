// The app is retired. This worker exists only to undo the old one on devices
// that installed it: the old worker served the shell cache-first, so without a
// replacement an installed copy would keep showing the frozen plan forever.
//
// The browser fetches this file on the next launch, sees it changed, and
// installs it. It then deletes every cache, unregisters itself, and reloads open
// windows so they get index.html (the retirement notice) from the network.
// Keep this file at this path until GitHub Pages is turned off.

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(key => caches.delete(key)));
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach(client => client.navigate(client.url));
  })());
});
