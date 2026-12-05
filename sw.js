const CACHE_NAME = 'aloha-2026-v40';
const IMG_CACHE = 'aloha-img-v1';
const MAX_IMG_ENTRIES = 120;

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './schedule-data.js?v=36',
  './explore-data.js?v=36',
  './dining-tips-data.js?v=36',
  './shopping-data.js?v=36',
  './guidebook-data.js?v=36',
  './phrases-data.js?v=36'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME && k !== IMG_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      await Promise.all(keys.slice(0, keys.length - maxItems).map((k) => cache.delete(k)));
    }
  } catch (e) {}
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // External images: Cache-First with background fill so viewed photos stay visible offline
  if (url.origin !== self.location.origin) {
    if (event.request.destination === 'image') {
      event.respondWith(
        caches.open(IMG_CACHE).then(async (cache) => {
          const cached = await cache.match(event.request);
          if (cached) return cached;
          try {
            const res = await fetch(event.request);
            if (res && (res.status === 200 || res.type === 'opaque')) {
              cache.put(event.request, res.clone());
              trimCache(IMG_CACHE, MAX_IMG_ENTRIES);
            }
            return res;
          } catch (e) {
            return new Response('', { status: 404, statusText: 'Offline' });
          }
        })
      );
    }
    return;
  }

  // Same-origin app shell & data: Stale-While-Revalidate (instant even on Lie-Fi / offline)
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkPromise = fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          cache.put(event.request, res.clone());
        }
        return res;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }

      const netRes = await networkPromise;
      if (netRes) return netRes;

      if (event.request.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    })
  );
});
