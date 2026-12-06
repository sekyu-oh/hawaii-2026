const CACHE_VERSION = 'v48.1';
const CACHE_NAME = `aloha-2026-${CACHE_VERSION}`;
const STATIC_CACHE = 'aloha-static-v1';
const IMG_CORS_CACHE = 'aloha-img-cors-v1';
const IMG_OPAQUE_CACHE = 'aloha-img-opaque-v1';
const MAX_CORS_IMGS = 150;
const MAX_OPAQUE_IMGS = 25;

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  `./schedule-data.js?v=${CACHE_VERSION}`,
  `./explore-data.js?v=${CACHE_VERSION}`,
  `./dining-tips-data.js?v=${CACHE_VERSION}`,
  `./shopping-data.js?v=${CACHE_VERSION}`,
  `./guidebook-data.js?v=${CACHE_VERSION}`,
  `./phrases-data.js?v=${CACHE_VERSION}`
];

const STATIC_ASSETS = ['./icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)),
      caches.open(STATIC_CACHE).then((c) => c.addAll(STATIC_ASSETS))
    ])
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  const keep = new Set([CACHE_NAME, STATIC_CACHE, IMG_CORS_CACHE, IMG_OPAQUE_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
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

function fetchWithTimeout(req, ms) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const opts = ctrl ? { signal: ctrl.signal } : undefined;
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => {
      if (ctrl) { try { ctrl.abort(); } catch (e) {} }
      reject(new Error('timeout'));
    }, ms);
    fetch(req, opts).then(
      (res) => { clearTimeout(t); resolve(res); },
      (err) => { clearTimeout(t); reject(err); }
    );
  });
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // External images: CORS cache for Wikimedia (0 opaque quota padding), strict 25-item cap for opaque
  if (url.origin !== self.location.origin) {
    if (event.request.destination === 'image') {
      const isWiki = url.hostname === 'commons.wikimedia.org' || url.hostname === 'upload.wikimedia.org';
      event.respondWith((async () => {
        const primaryName = isWiki ? IMG_CORS_CACHE : IMG_OPAQUE_CACHE;
        const primaryCache = await caches.open(primaryName);
        let cached = await primaryCache.match(event.request);
        if (!cached && isWiki) {
          const fallbackCache = await caches.open(IMG_OPAQUE_CACHE);
          cached = await fallbackCache.match(event.request);
        }
        if (cached) return cached;

        try {
          let res;
          if (isWiki) {
            try {
              res = await fetch(event.request.url, { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer' });
            } catch (e) {
              res = await fetch(event.request);
            }
          } else {
            res = await fetch(event.request);
          }
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const actualCacheName = res.type === 'opaque' ? IMG_OPAQUE_CACHE : IMG_CORS_CACHE;
            const actualCap = res.type === 'opaque' ? MAX_OPAQUE_IMGS : MAX_CORS_IMGS;
            const clone = res.clone();
            event.waitUntil(
              caches.open(actualCacheName)
                .then((c) => c.put(event.request, clone))
                .then(() => trimCache(actualCacheName, actualCap))
            );
          }
          return res;
        } catch (e) {
          return new Response('', { status: 404, statusText: 'Offline' });
        }
      })());
    }
    return;
  }

  // Navigation (index.html): Network-First with 2.5s timeout -> Cache Fallback (fresh on reload, instant offline)
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const netRes = await fetchWithTimeout(event.request, 2500);
        if (netRes && netRes.status === 200) {
          event.waitUntil(cache.put(event.request, netRes.clone()));
          return netRes;
        }
      } catch (e) {}
      return (await cache.match(event.request)) || (await cache.match('./index.html')) || new Response('Offline', { status: 503 });
    })());
    return;
  }

  // Same-origin static/data assets: Stale-While-Revalidate (keep icons in STATIC_CACHE only)
  const isStaticIcon = /\/icon-(192|512)\.png$/.test(url.pathname);
  event.respondWith((async () => {
    const targetCacheName = isStaticIcon ? STATIC_CACHE : CACHE_NAME;
    const cached = await caches.match(event.request);
    const cache = await caches.open(targetCacheName);
    const networkPromise = fetch(event.request).then((res) => {
      if (res && res.status === 200) cache.put(event.request, res.clone());
      return res;
    }).catch(() => null);

    if (cached) {
      event.waitUntil(networkPromise);
      return cached;
    }
    const netRes = await networkPromise;
    return netRes || new Response('Offline', { status: 503, statusText: 'Offline' });
  })());
});
