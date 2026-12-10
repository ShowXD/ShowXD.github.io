// Replaces the Workbox service worker that vite-plugin-pwa registered at /sw.js.
// Browsers that still have it installed fetch this file on their next update
// check; it removes the Workbox caches, unregisters itself and reloads open
// pages so returning visitors stop receiving the old precached site.
// Only `workbox-` caches are deleted: other GitHub Pages projects share this origin.
// shortcut: keep until at least 2027-06 so returning visitors are cleaned up, then delete.

globalThis.addEventListener('install', () => {
  globalThis.skipWaiting()
})

globalThis.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys()
    await Promise.all(
      cacheNames
        .filter(name => name.startsWith('workbox-'))
        .map(name => caches.delete(name)),
    )
    await globalThis.registration.unregister()
    const windows = await globalThis.clients.matchAll({ type: 'window' })
    windows.forEach(client => client.navigate(client.url))
  })())
})
