/**
 * ============================================================================
 *  SERVICE WORKER — offline reading (P3-10)
 * ============================================================================
 *
 *  The site is a static GitHub Pages app, so every screen can work offline once
 *  it has been visited. Two rules keep that sane:
 *
 *  1. Navigations are network-first. A new deploy therefore shows up on the next
 *     online visit, and only a genuinely offline browser falls back to the
 *     cached shell.
 *  2. Hashed build assets (name-<hash>.js) are cache-first: a changed file gets
 *     a new name, so a cached copy can never be stale.
 *
 *  Bump CACHE when this file changes — the old cache is dropped on activate.
 */
const CACHE = 'geometry-g8-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const shell = new URL('index.html', self.registration.scope).toString();
        try {
          const response = await fetch(request);
          if (response.ok) await cache.put(shell, response.clone());
          return response;
        } catch {
          return (await cache.match(shell)) ?? (await cache.match(request)) ?? Response.error();
        }
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok && url.pathname.includes('/assets/')) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    })(),
  );
});
