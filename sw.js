/* =========================================================================
 * FILE: sw.js | VER: v128 (Aloha 2026 Offline-First Service Worker)
 * [목차]
 * 1. 캐시 버전 및 자산 목록 (코어 9종 + 선택 지도 3종 + 아이콘 2종)
 * 2. install / message / activate (FULLPACK_CACHE 영구 보존)
 * 3. fetch 라우팅:
 *    - 외부 Leaflet CDN (jsdelivr/unpkg/cdnjs) : MAP_ASSETS_CACHE + FULLPACK_CACHE
 *    - 외부 지도 타일 (CARTO/OSM/Esri)          : 브라우저 네이티브 패스스루 (Referer 보존)
 *    - 외부 갤러리 이미지                        : FULLPACK_CACHE -> CORS/Opaque 캐시
 *    - 네비게이션 (index.html)                  : Network-First(2.5s) -> CACHE_NAME -> FULLPACK_CACHE
 *    - 동일 출처 JS/JSON 정적 자산              : Stale-While-Revalidate + FULLPACK_CACHE
 * ========================================================================= */

const CACHE_VERSION = 'v128';
const CACHE_NAME = `aloha-2026-${CACHE_VERSION}`;
const MAP_ASSETS_CACHE = `aloha-map-assets-${CACHE_VERSION}`;
const FULLPACK_CACHE = 'aloha-offline-fullpack-v1';
const STATIC_CACHE = 'aloha-static-v1';
const IMG_CORS_CACHE = 'aloha-img-cors-v1';
const IMG_OPAQUE_CACHE = 'aloha-img-opaque-v2';
const MAX_CORS_IMGS = 150;
const MAX_OPAQUE_IMGS = 15;

// CORE_CACHE: 코어 1–6탭 필수 자산 (지도 모듈 장애가 코어 탭을 막지 않도록 분리)
const ASSETS = [
  './',
  './index.html',
  `./manifest.json?v=${CACHE_VERSION}`,
  `./schedule-data.js?v=${CACHE_VERSION}`,
  `./explore-data.js?v=${CACHE_VERSION}`,
  `./dining-tips-data.js?v=${CACHE_VERSION}`,
  `./shopping-data.js?v=${CACHE_VERSION}`,
  `./guidebook-data.js?v=${CACHE_VERSION}`,
  `./phrases-data.js?v=${CACHE_VERSION}`
];

const MAP_OPTIONAL_ASSETS = [
  `./map-routing.js?v=${CACHE_VERSION}`,
  `./map-data.js?v=${CACHE_VERSION}`,
  `./map-core.js?v=${CACHE_VERSION}`
];

const STATIC_ASSETS = ['./icon-192.png', './icon-512.png'];

function matchWithFullpack(req) {
  return caches.match(req)
    .then((r) => r || caches.open(FULLPACK_CACHE).then((c) => c.match(req, { ignoreSearch: true })))
    .then((r) => r || caches.match(req, { ignoreSearch: true }));
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)),
      caches.open(STATIC_CACHE).then((c) => c.addAll(STATIC_ASSETS)),
      caches.open(MAP_ASSETS_CACHE).then((c) =>
        Promise.allSettled(MAP_OPTIONAL_ASSETS.map((u) => c.add(u)))
      )
    ])
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function purgeStaleFullpackCode() {
  try {
    const fp = await caches.open(FULLPACK_CACHE);
    const reqs = await fp.keys();
    await Promise.all(reqs.map((r) => {
      try {
        const u = new URL(r.url);
        // 외부 사진·Leaflet CDN은 100% 보존하고, 동일 출처 구버전 .js/.html/.json만 정리
        if (u.origin === self.location.origin && /\.(js|html|json)$|\/$/.test(u.pathname)) {
          return fp.delete(r);
        }
      } catch (e) {}
      return Promise.resolve();
    }));
  } catch (e) {}
}

self.addEventListener('activate', (event) => {
  // FULLPACK_CACHE의 오프라인 사진·Leaflet CDN은 영구 보존하되 구버전 JS/HTML만 정리
  const keep = new Set([CACHE_NAME, MAP_ASSETS_CACHE, STATIC_CACHE, IMG_CORS_CACHE, IMG_OPAQUE_CACHE, FULLPACK_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => purgeStaleFullpackCode())
      .then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxItems, targetItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      const dropCount = keys.length - (targetItems || maxItems);
      await Promise.all(keys.slice(0, dropCount).map((k) => cache.delete(k)));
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

function isMapTileHost(hostname) {
  return hostname === 'basemaps.cartocdn.com' ||
    hostname.endsWith('.basemaps.cartocdn.com') ||
    hostname.endsWith('.cartocdn.com') ||
    hostname === 'tile.openstreetmap.org' ||
    hostname.endsWith('.tile.openstreetmap.org') ||
    hostname === 'server.arcgisonline.com';
}

function isLeafletCdn(url) {
  const isHost = url.hostname === 'cdn.jsdelivr.net' ||
    url.hostname === 'unpkg.com' ||
    url.hostname === 'cdnjs.cloudflare.com';
  return isHost && url.pathname.includes('/leaflet');
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // External origins
  if (url.origin !== self.location.origin) {
    // 0) Google Analytics 패스스루 (오프라인 시 조용히 무시, 캐시 오염 방지)
    if (/(\.|^)(googletagmanager\.com|google-analytics\.com|analytics\.google\.com)$/i.test(url.hostname)) return;
    // 1) Leaflet 3중 CDN (jsDelivr/unpkg/cdnjs): MAP_ASSETS_CACHE -> FULLPACK_CACHE -> Network
    if (isLeafletCdn(url)) {
      event.respondWith((async () => {
        const cache = await caches.open(MAP_ASSETS_CACHE);
        const cached = await cache.match(event.request);
        if (cached && cached.type === 'cors' && cached.status === 200) return cached;
        if (cached) await cache.delete(event.request);
        // 오프라인 풀팩에 저장된 Leaflet 자산 우선 폴백
        const fpCache = await caches.open(FULLPACK_CACHE);
        const fpHit = await fpCache.match(event.request);
        if (fpHit && fpHit.status === 200) return fpHit;
        try {
          const res = await fetch(new Request(event.request.url, { mode: 'cors', credentials: 'omit' }));
          if (res && res.type === 'cors' && res.status === 200 && !res.redirected) {
            event.waitUntil(cache.put(event.request, res.clone()));
          }
          return res;
        } catch (e) {
          return new Response('', { status: 504, statusText: 'Offline CDN' });
        }
      })());
      return;
    }

    // 2) Map Tiles: CARTO/OSM/Esri 네이티브 패스스루 (Referer 보존으로 워터마크 방지)
    if (isMapTileHost(url.hostname)) {
      return;
    }

    // 3) External gallery images: FULLPACK_CACHE -> CORS/Opaque 캐시 -> Network
    if (event.request.destination === 'image') {
      const isWiki = url.hostname === 'commons.wikimedia.org' || url.hostname === 'upload.wikimedia.org' || url.hostname === 'thumb.wikimedia.org';
      event.respondWith((async () => {
        // 비행기 모드 풀팩에 저장된 고화질 사진 최우선 반환
        const fpCache = await caches.open(FULLPACK_CACHE);
        let cached = await fpCache.match(event.request);
        if (!cached && isWiki) cached = await fpCache.match(event.request, { ignoreSearch: true });
        if (cached) return cached;

        const primaryName = isWiki ? IMG_CORS_CACHE : IMG_OPAQUE_CACHE;
        const primaryCache = await caches.open(primaryName);
        cached = await primaryCache.match(event.request);
        if (!cached && isWiki) {
          cached = await primaryCache.match(event.request, { ignoreSearch: true });
        }
        if (!cached && isWiki) {
          const fallbackCache = await caches.open(IMG_OPAQUE_CACHE);
          cached = await fallbackCache.match(event.request) || await fallbackCache.match(event.request, { ignoreSearch: true });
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

  // Navigation (index.html): Network-First(2.5s) -> CACHE_NAME -> FULLPACK_CACHE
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
      return (await cache.match(event.request))
        || (await cache.match('./index.html'))
        || (await matchWithFullpack('./index.html'))
        || new Response('Offline', { status: 503 });
    })());
    return;
  }

  // Same-origin static/data assets: Exact-Version Cache -> Network -> FULLPACK_CACHE (오프라인 전용 폴백)
  const isStaticIcon = /\/icon-(192|512)\.png$/.test(url.pathname);
  const isMapAsset = /\/map-(data|core|routing)\.js$/.test(url.pathname);
  event.respondWith((async () => {
    const targetCacheName = isStaticIcon ? STATIC_CACHE : (isMapAsset ? MAP_ASSETS_CACHE : CACHE_NAME);
    const cache = await caches.open(targetCacheName);
    // 1) 정확히 일치하는 현재 버전(?v=...) 캐시만 우선 반환 (구버전 FULLPACK_CACHE가 최신 JS를 가로채는 버그 원천 차단)
    const exactCached = await cache.match(event.request);
    const networkPromise = fetch(event.request).then((res) => {
      if (res && res.status === 200) cache.put(event.request, res.clone());
      return res;
    }).catch(() => null);

    if (exactCached) {
      event.waitUntil(networkPromise);
      return exactCached;
    }
    // 2) 현재 버전이 캐시에 없으면 네트워크에서 최신본을 먼저 수신
    const netRes = await networkPromise;
    if (netRes) return netRes;
    // 3) 완전 오프라인(비행기 모드)일 때만 FULLPACK_CACHE / ignoreSearch 폴백 사용
    const offlineFallback = await matchWithFullpack(event.request);
    return offlineFallback || new Response('Offline', { status: 503, statusText: 'Offline' });
  })());
});
/* EOF: sw.js | VER: v128 */
