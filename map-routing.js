/**
 * Hawaii 2026 PWA — map-routing.js (VER: v81 · 간섭 0% 단일 상태머신 · 구간 균형 경로 엔진 · 완전 오프라인)
 * Zero-Build Vanilla ES6+ / Leaflet 1.9.4 / Offline-First
 *
 * v78 핵심 업그레이드:
 * 1. [상단 메뉴 가림 100% 해결]
 *    - 상단 고정 허브(top: 62px) 완전 폐기 → 지도 탭 전용 하단 슬림 도크(bottom: 66px, 엄지 영역)로 이동
 *    - 지도 컨테이너 및 모든 조상 요소의 실제 가시성(display/visibility/opacity/viewport) 이중 검증 → 탐험·일정·맛집 등 타 탭 노출 0%
 * 2. [비행기 모드 완전 오프라인 일괄 다운로드 센터 (대용량 풀팩 ~25–60MB)]
 *    - 탐험 → 가이드 상단 자동 삽입 + 지도 하단 도크 [✈️ 오프라인] 버튼으로 즉시 접근
 *    - 1탭 일괄 다운로드:
 *      ① 앱 본체 + 전체 데이터 JS + Leaflet CDN (Cache Storage)
 *      ② 오아후 5대 드라이브·도보 코스 + 14일 일정 실제 도로 경로 OSRM (localStorage)
 *      ③ 앱 전체 사진·썸네일 자동 수집 및 프리캐시 (Cache Storage)
 *      ④ 오아후 전체(z10–13) + 와이키키·호놀룰루(z14–15) + 동부·노스쇼어·코올리나(z14) 고화질 지도 타일 ~600장 (IndexedDB)
 *    - 비행기 모드(offline) 감지 시 IndexedDB 저장 타일을 자동 표시하는 오프라인 타일 레이어 탑재 (PC Edge CARTO 우회 규칙 무손상)
 * 3. [기존 v77 기능 100% 유지]
 *    - Leaflet 3중 동기 캡처, 최상위 alohaRoutePane(625), 3단 바텀시트, 고스트 우회 미리보기, 1줄 경유지 스트립, 시간 예산 바, 날짜별 저장·카톡 공유
 */
(function (global) {
  'use strict';

  const VER = 'v81';
  let _syncDockFn = () => {};
  let _dlState = null;
  const CACHE_PREFIX = 'hawaii_road_v81_';
  const FULLPACK_CACHE = 'aloha-offline-fullpack-v1';
  const TILE_DB_NAME = 'AlohaOfflineTilesV78';
  const TILE_STORE = 'tiles';
  const OFFLINE_META_KEY = 'aloha_v78_offline_meta';
  const COURSE_STORAGE_KEY = 'aloha2026_courses_v75';
  const CACHE_MAX = 80;
  const OSRM_BASE = 'https://router.project-osrm.org/route/v1';
  const OSRM_TIMEOUT_MS = 3800;
  const ESRI_TILE_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
  const ROUTE_PANE = 'alohaRoutePane';
  const BADGE_PANE = 'alohaBadgePane';

  const HOME_ANCHOR = Object.freeze({
    id: 'aston_waikiki_sunset',
    name: '숙소',
    fullName: '숙소(Aston Sunset · 6ft↓ 주의)',
    lat: 21.274359,
    lng: -157.820539,
    cat: 'anchor'
  });

  const DRIVE_PRESETS = Object.freeze([
    {
      id: 'east_oahu', title: '동부 해안 6스팟', sub: 'HI-72 · HI-83 · 순수 88분', mode: 'driving',
      stops: [
        { id: 'fc_diamond_head', name: '다이아몬드헤드', lat: 21.263798, lng: -157.804094, cat: 'explore' },
        { id: 'fc_hanauma_bay', name: '하나우마베이', lat: 21.271301, lng: -157.694901, cat: 'explore' },
        { id: 'fc_halona_sandy', name: '할로나·샌디비치', lat: 21.285610, lng: -157.674320, cat: 'explore' },
        { id: 'fc_makapuu_lookout', name: '마카푸우 전망대', lat: 21.310620, lng: -157.649810, cat: 'explore' },
        { id: 'fc_kailua_beach', name: '카일루아 비치', lat: 21.397396, lng: -157.727218, cat: 'explore' },
        { id: 'fc_kualoa_ranch', name: '쿠알로아 랜치', lat: 21.518663, lng: -157.853346, cat: 'explore' }
      ]
    },
    {
      id: 'windward_family', title: '동북부 힐링 (호오말루히아·뵤도인·쿠알로아)', sub: 'HI-63 · HI-83 · 유아 추천', mode: 'driving',
      stops: [
        { id: 'fc_hoomaluhia', name: '호오말루히아 식물원', lat: 21.387168, lng: -157.803824, cat: 'explore' },
        { id: 'fc_byodo_in', name: '뵤도인 사원', lat: 21.430900, lng: -157.831800, cat: 'explore' },
        { id: 'fc_kualoa_ranch', name: '쿠알로아 랜치', lat: 21.518663, lng: -157.853346, cat: 'explore' }
      ]
    },
    {
      id: 'north_shore', title: '노스쇼어 일주 (12월 빅스웰)', sub: 'H-2 · HI-83 · 입수금지/관람', mode: 'driving',
      stops: [
        { id: 'fc_dole_plantation', name: '돌 플랜테이션', lat: 21.526052, lng: -158.037648, cat: 'explore' },
        { id: 'fc_haleiwa_town', name: '할레이바 타운', lat: 21.592800, lng: -158.103400, cat: 'dining' },
        { id: 'fc_waimea_valley', name: '와이메아 밸리', lat: 21.639827, lng: -158.063359, cat: 'explore' },
        { id: 'fc_kahuku_sugar_mill', name: '카후쿠 새우트럭', lat: 21.677350, lng: -157.948704, cat: 'dining' }
      ]
    },
    {
      id: 'west_koolina', title: '서부 (진주만·와이켈레·코올리나)', sub: 'H-1 서행 · 토요일 쾌적', mode: 'driving',
      stops: [
        { id: 'fc_pearl_harbor', name: '진주만 기념관', lat: 21.367599, lng: -157.938858, cat: 'explore' },
        { id: 'fc_waikele', name: '와이켈레 아울렛', lat: 21.402280, lng: -158.006757, cat: 'mart' },
        { id: 'fc_koolina', name: '코올리나 라군', lat: 21.339328, lng: -158.123529, cat: 'explore' }
      ]
    },
    {
      id: 'mom_kids_walk', title: '엄마+아이 동부 도보·유모차', sub: '12/15–18 학회 기간 · 평지 32분', mode: 'walking',
      stops: [
        { id: 'kuhio_beach_wall', name: '쿠히오 방파제(Waikiki Wall)', lat: 21.271388, lng: -157.823012, cat: 'momKids' },
        { id: 'fc_honolulu_zoo', name: '호놀룰루 동물원', lat: 21.271090, lng: -157.821478, cat: 'momKids' },
        { id: 'fc_waikiki_aquarium', name: '와이키키 아쿠아리움', lat: 21.265812, lng: -157.821645, cat: 'momKids' }
      ]
    }
  ]);

  const TRIP_DATE_TAGS = [
    '12/19(토)', '12/20(일)', '12/21(월)', '12/22(화)', '12/23(수)',
    '12/24(목)', '12/25(금)', '12/26(토)', '12/15(화)', '12/16(수)',
    '12/17(목)', '12/18(금)', '12/14(월)', '12/27(일)', '후보'
  ];

  const OAHU_REF_LAT = 21.45;
  const OAHU_REF_LNG = -157.95;
  const M_PER_LAT = 110740;
  const M_PER_LNG = 111320 * Math.cos((OAHU_REF_LAT * Math.PI) / 180);
  const SUNSET_MIN = 17 * 60 + 55;

  const BARRIER_RIDGES = {
    koolau: [
      [21.311, -157.651], [21.345, -157.735], [21.367, -157.793],
      [21.405, -157.845], [21.520, -157.915], [21.655, -158.020]
    ],
    waianae: [
      [21.575, -158.282], [21.508, -158.143], [21.477, -158.117], [21.375, -158.095]
    ]
  };

  /* -----------------------------------------------------------------------
   * 1. 단일 상태 스토어 (MapState)
   * ----------------------------------------------------------------------- */
  const MapState = {
    contextMode: 'plan',
    activeDockMenu: null,     // null | 'drive' | 'plan' | 'field' | 'offline'
    sheetSnap: 'closed',      // 'closed' | 'peek' | 'half' | 'full'
    stops: [],
    travelMode: 'driving',
    tripMode: 'round',
    departMin: 540,
    subTab: 'corridor',
    catFilter: 'explore',
    corridorRadiusM: 2200,
    previewSpot: null,
    showDateTray: false,
    corridorSpots: [],
    nearbySpots: [],
    lastRoute: null,
    offlineMapActive: false,
    sheetEl: null,
    panelEl: null,
    triggerEl: null,
    hiddenSheetNodes: [],
    hiddenTopNodes: []
  };

  try {
    if ((Intl.DateTimeFormat().resolvedOptions().timeZone || '') === 'Pacific/Honolulu') {
      MapState.contextMode = 'field';
    }
  } catch (_) {}

  /* -----------------------------------------------------------------------
   * 2. IndexedDB 오프라인 지도 타일 저장소 + 비행기 풀팩 다운로더
   * ----------------------------------------------------------------------- */
  let _tileDbPromise = null;
  let _offlineTileLayer = null;
  let _downloadAbort = false;
  let _isDownloading = false;

  function openTileDB() {
    if (_tileDbPromise) return _tileDbPromise;
    _tileDbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { resolve(null); return; }
      const req = indexedDB.open(TILE_DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(TILE_STORE)) db.createObjectStore(TILE_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return _tileDbPromise;
  }

  async function saveTileBlob(key, blob) {
    const db = await openTileDB();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(TILE_STORE, 'readwrite');
      tx.objectStore(TILE_STORE).put(blob, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function getTileBlob(key) {
    const db = await openTileDB();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(TILE_STORE, 'readonly');
      const req = tx.objectStore(TILE_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  }

  async function countStoredTiles() {
    const db = await openTileDB();
    if (!db) return 0;
    return new Promise((resolve) => {
      const tx = db.transaction(TILE_STORE, 'readonly');
      const req = tx.objectStore(TILE_STORE).count();
      req.onsuccess = () => resolve(req.result || 0);
      req.onerror = () => resolve(0);
    });
  }

  function lngLatToTile(lng, lat, z) {
    const x = Math.floor(((lng + 180) / 360) * Math.pow(2, z));
    const rad = (lat * Math.PI) / 180;
    const y = Math.floor(((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * Math.pow(2, z));
    return { x, y };
  }

  // 오아후 전체(z10–13) + 와이키키·호놀룰루(z14–15) + 동부·노스쇼어·코올리나(z14) 타일 목록 생성
  function buildOahuFullpackTileList() {
    const regions = [
      // 오아후 섬 전체 광역 (z10–13)
      { minLat: 21.245, maxLat: 21.715, minLng: -158.285, maxLng: -157.645, zooms: [10, 11, 12, 13] },
      // 와이키키 · 호놀룰루 · 다이아몬드헤드 · 공항 상세 (z14–15)
      { minLat: 21.255, maxLat: 21.335, minLng: -157.935, maxLng: -157.795, zooms: [14] },
      { minLat: 21.262, maxLat: 21.298, minLng: -157.855, maxLng: -157.800, zooms: [15] },
      // 진주만 · H-1 아이에아/펄시티 · H-2 밀릴라니 연결부 z14 (v79 커버리지 공백 해소)
      { minLat: 21.335, maxLat: 21.415, minLng: -157.995, maxLng: -157.915, zooms: [14] },
      // 동부 해안 (하나우마베이 · 카일루아 · 호오말루히아 · 뵤도인 · 쿠알로아) z14
      { minLat: 21.265, maxLat: 21.530, minLng: -157.865, maxLng: -157.650, zooms: [14] },
      // 노스쇼어 (돌 · 할레이바 · 와이메아 · 샤크스 코브 · 카후쿠) z14
      { minLat: 21.520, maxLat: 21.705, minLng: -158.125, maxLng: -157.910, zooms: [14] },
      // 서부 (코올리나 · 카폴레이 · 와이켈레) z14
      { minLat: 21.320, maxLat: 21.410, minLng: -158.140, maxLng: -157.995, zooms: [14] }
    ];

    const seen = new Set();
    const tiles = [];
    regions.forEach((rg) => {
      rg.zooms.forEach((z) => {
        const nw = lngLatToTile(rg.minLng, rg.maxLat, z);
        const se = lngLatToTile(rg.maxLng, rg.minLat, z);
        for (let x = nw.x; x <= se.x; x++) {
          for (let y = nw.y; y <= se.y; y++) {
            const key = `${z}/${x}/${y}`;
            if (!seen.has(key)) {
              seen.add(key);
              tiles.push({ z, x, y, key });
            }
          }
        }
      });
    });
    return tiles;
  }

  function toWikiThumbUrl(u, w) {
    if (!u || !u.includes('commons.wikimedia.org/wiki/Special:FilePath/')) return u;
    return u.includes('width=') ? u.replace(/width=\d+/, `width=${w}`) : `${u}${u.includes('?') ? '&' : '?'}width=${w}`;
  }

  // 앱 전역 데이터(TIPS_DATA 포함)에서 사진·썸네일 URL 자동 수집
  function collectAllAppImageUrls() {
    const urls = new Set();
    const visited = new WeakSet();
    const imgRe = /^https:\/\/.+\.(jpg|jpeg|png|webp)(\?.*)?$/i;

    function addImg(u) {
      if (!u || typeof u !== 'string') return;
      if (u.includes('commons.wikimedia.org/wiki/Special:FilePath/')) {
        urls.add(toWikiThumbUrl(u, 240));
        urls.add(toWikiThumbUrl(u, 360));
      } else if (imgRe.test(u) || u.includes('upload.wikimedia.org/')) {
        urls.add(u);
      }
    }

    function scan(obj, depth) {
      if (!obj || depth > 5) return;
      if (typeof obj === 'string') { addImg(obj); return; }
      if (typeof obj !== 'object' || visited.has(obj)) return;
      visited.add(obj);
      if (Array.isArray(obj)) {
        for (let i = 0; i < obj.length; i++) scan(obj[i], depth + 1);
      } else {
        const keys = Object.keys(obj);
        for (let i = 0; i < keys.length; i++) scan(obj[keys[i]], depth + 1);
      }
    }

    const roots = [
      global.HAWAII_MAP_DATA, global.T, global.TIPS_DATA, global.EXPLORE_DATA,
      global.DINING_DATA, global.SHOPPING_DATA, global.GUIDEBOOK_DATA, global.SCHEDULE_DATA
    ];
    roots.forEach((r) => scan(r, 0));
    if (typeof document !== 'undefined') {
      document.querySelectorAll('img[src^="https://"]').forEach((img) => addImg(img.src));
    }
    return Array.from(urls).slice(0, 320);
  }

  async function clearOfflineFullpack() {
    try {
      if (typeof caches !== 'undefined') {
        await caches.delete(FULLPACK_CACHE);
        await caches.delete('aloha-offline-fullpack-v78');
      }
    } catch (_) {}
    try {
      const db = await openTileDB();
      await new Promise((resolve) => {
        const tx = db.transaction(TILE_STORE, 'readwrite');
        tx.objectStore(TILE_STORE).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (_) {}
    try {
      global.localStorage.removeItem(OFFLINE_META_KEY);
      for (let i = global.localStorage.length - 1; i >= 0; i--) {
        const k = global.localStorage.key(i);
        if (k && k.startsWith(CACHE_PREFIX)) global.localStorage.removeItem(k);
      }
    } catch (_) {}
    if (MapState.offlineMapActive) activateOfflineTileLayer(false);
    return true;
  }

  // 비행기 오프라인 풀팩 일괄 다운로드 실행기 (v79: WakeLock · 캡티브포털 방어 · 14일 일정 포함 · no-cors 쿼터 상한)
  async function runOfflineFullpackDownload(onProgress) {
    if (_isDownloading) return { aborted: false };
    _isDownloading = true;
    _downloadAbort = false;
    let wakeLock = null;
    let persisted = false;

    const report = (pct, text, step, metrics) => {
      _dlState = { pct, text, step, metrics: metrics || (_dlState && _dlState.metrics) || {} };
      if (typeof onProgress === 'function') onProgress(pct, text, step, metrics);
      const liveCard = typeof document !== 'undefined' && document.getElementById('aloha-helper-offline-card');
      if (liveCard && liveCard.__applyLiveProgress) liveCard.__applyLiveProgress(pct, text, step, metrics);
    };

    try {
      if (navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
        try { wakeLock = await navigator.wakeLock.request('screen'); } catch (_) {}
      }
      if (navigator.storage && navigator.storage.persist) {
        try { persisted = await navigator.storage.persist(); } catch (_) {}
      }

      const dataVer = global.DATA_VER || VER;
      // 1) 앱 본체 + 전체 데이터 JS + Leaflet CDN (0% → 12%)
      report(4, '1/4 앱 본체 · 14일 일정 · 영어 · Leaflet 엔진 저장 중...', 1);
      const coreUrls = [
        './', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
        `./schedule-data.js?v=${dataVer}`, `./explore-data.js?v=${dataVer}`,
        `./dining-tips-data.js?v=${dataVer}`, `./shopping-data.js?v=${dataVer}`,
        `./guidebook-data.js?v=${dataVer}`, `./phrases-data.js?v=${dataVer}`,
        `./map-data.js?v=${dataVer}`, `./map-routing.js?v=${VER}`, `./map-core.js?v=${dataVer}`,
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js',
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'
      ];
      if (typeof caches !== 'undefined') {
        const cache = await caches.open(FULLPACK_CACHE);
        await Promise.allSettled(coreUrls.map((u) => fetch(u).then((r) => (r.ok ? cache.put(u, r) : null)).catch(() => null)));
      }
      if (_downloadAbort) return { aborted: true };

      // 1.5) Lazy Loading 데이터 스크립트 선로드 (앱 실행 직후 풀팩 실행 시 사진/일정 누락 방지)
      const loadScriptOnce = (src) => new Promise((resolve) => {
        if (typeof document === 'undefined') return resolve();
        if (document.querySelector(`script[src^="${src.split('?')[0]}"]`)) return resolve();
        const s = document.createElement('script');
        s.src = src; s.async = true;
        s.onload = () => resolve(); s.onerror = () => resolve();
        document.head.appendChild(s);
      });
      await Promise.allSettled([
        !global.TIPS_DATA || !global.TIPS_DATA.length ? loadScriptOnce(`./dining-tips-data.js?v=${dataVer}`) : null,
        !global.GUIDEBOOK_DATA ? loadScriptOnce(`./guidebook-data.js?v=${dataVer}`) : null,
        !global.HAWAII_MAP_DATA ? loadScriptOnce(`./map-data.js?v=${dataVer}`) : null,
        loadScriptOnce(`./explore-data.js?v=${dataVer}`),
        loadScriptOnce(`./shopping-data.js?v=${dataVer}`)
      ].filter(Boolean));
      if (_downloadAbort) return { aborted: true };

      // 2) 오아후 5대 코스 + 14일 일정 실제 도로 경로 OSRM 저장 (12% → 25%)
      const rawSched = global.HAWAII_SCHEDULE_ROUTES;
      const schedRoutes = Array.isArray(rawSched)
        ? rawSched
        : (rawSched && typeof rawSched === 'object' ? Object.values(rawSched) : []);
      const totalRouteJobs = DRIVE_PRESETS.length + Math.min(schedRoutes.length, 14);
      report(14, `2/4 오아후 5대 코스·14일 일정 실제 도로 경로 저장 중...`, 2);
      let routesSaved = 0;
      for (let i = 0; i < DRIVE_PRESETS.length; i++) {
        if (_downloadAbort) return { aborted: true };
        const p = DRIVE_PRESETS[i];
        const stops = p.mode === 'driving' ? [HOME_ANCHOR, ...p.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...p.stops];
        const res = await resolveRealRoadRoute(stops, p.mode);
        if (res && res.isRealRoad) routesSaved++;
        report(14 + Math.round(((i + 1) / Math.max(1, totalRouteJobs)) * 11), `2/4 실제 도로 경로 (${routesSaved}/${DRIVE_PRESETS.length}코스) 저장 중...`, 2, { routesSaved });
        await new Promise((r) => setTimeout(r, 200));
      }
      const placesObj = (global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places) || {};
      for (let i = 0; i < Math.min(schedRoutes.length, 14); i++) {
        if (_downloadAbort) return { aborted: true };
        const sr = schedRoutes[i];
        let pts = [];
        if (sr && Array.isArray(sr.stops)) {
          pts = sr.stops.map((id) => placesObj[id]).filter((p) => p && Number.isFinite(p.lat) && Number.isFinite(p.lng));
        } else if (sr && Array.isArray(sr.via)) {
          pts = sr.via.map((id) => placesObj[id]).filter((p) => p && Number.isFinite(p.lat) && Number.isFinite(p.lng));
        } else if (sr && Array.isArray(sr.coords)) {
          pts = sr.coords.filter((c) => Array.isArray(c) && c.length >= 2).map((c, idx) => ({ id: `sr_${i}_${idx}`, name: `일정${idx + 1}`, lat: c[0], lng: c[1] }));
        }
        if (pts.length >= 2) {
          await resolveRealRoadRoute(pts, 'driving');
          report(14 + Math.round(((DRIVE_PRESETS.length + i + 1) / Math.max(1, totalRouteJobs)) * 11), `2/4 14일 일정 경로 (${i + 1}/${Math.min(schedRoutes.length, 14)}) 저장 중...`, 2, { routesSaved });
          await new Promise((r) => setTimeout(r, 180));
        }
      }

      // 3) 앱 내 사진·썸네일 프리캐시 (25% → 45%, opaque 패딩 폭증 방지 상한 20건)
      const imgUrls = collectAllAppImageUrls();
      let imgsSaved = 0;
      let opaqueUsed = 0;
      const MAX_OPAQUE = 20;
      if (imgUrls.length && typeof caches !== 'undefined') {
        const imgCache = await caches.open(FULLPACK_CACHE);
        const CONC = 6;
        for (let i = 0; i < imgUrls.length; i += CONC) {
          if (_downloadAbort) return { aborted: true };
          const batch = imgUrls.slice(i, i + CONC);
          await Promise.allSettled(batch.map(async (u) => {
            try {
              const hit = await imgCache.match(u);
              if (hit) { imgsSaved++; return; }
              const res = await fetch(u, { mode: 'cors' });
              const ct = (res && res.headers && res.headers.get('content-type')) || '';
              if (res && res.ok && (!ct || ct.startsWith('image/'))) {
                await imgCache.put(u, res);
                imgsSaved++;
                return;
              }
            } catch (_) {
              if (opaqueUsed < MAX_OPAQUE) {
                try {
                  const res2 = await fetch(u, { mode: 'no-cors' });
                  if (res2 && res2.type === 'opaque') {
                    opaqueUsed++;
                    await imgCache.put(u, res2);
                    imgsSaved++;
                  }
                } catch (__) {}
              }
            }
          }));
          report(25 + Math.round((Math.min(i + CONC, imgUrls.length) / imgUrls.length) * 20), `3/4 여행 사진 저장 중 (${imgsSaved}/${imgUrls.length}장)...`, 3, { routesSaved, imgsSaved });
        }
      }

      // 4) 오아후 고화질 오프라인 지도 타일 풀팩 (45% → 98%, 캡티브 포털 HTML 오염 방어)
      const tiles = buildOahuFullpackTileList();
      let tilesSaved = 0;
      const TILE_CONC = 8;
      for (let i = 0; i < tiles.length; i += TILE_CONC) {
        if (_downloadAbort) return { aborted: true };
        const batch = tiles.slice(i, i + TILE_CONC);
        await Promise.allSettled(batch.map(async (t) => {
          const existing = await getTileBlob(t.key);
          if (existing && existing.size > 500) { tilesSaved++; return; }
          const url = ESRI_TILE_URL.replace('{z}', t.z).replace('{y}', t.y).replace('{x}', t.x);
          try {
            const res = await fetch(url, { mode: 'cors' });
            const ct = (res && res.headers && res.headers.get('content-type')) || '';
            if (res && res.ok && ct.startsWith('image/')) {
              const blob = await res.blob();
              if (blob && blob.size > 500) {
                await saveTileBlob(t.key, blob);
                tilesSaved++;
              }
            }
          } catch (_) {}
        }));
        report(45 + Math.round((Math.min(i + TILE_CONC, tiles.length) / tiles.length) * 53), `4/4 오아후 고화질 지도 타일 (${tilesSaved}/${tiles.length}장)...`, 4, { routesSaved, imgsSaved, tilesSaved, totalTiles: tiles.length });
      }

      let estMB = '';
      if (navigator.storage && navigator.storage.estimate) {
        try {
          const est = await navigator.storage.estimate();
          if (est && est.usage) estMB = `${(est.usage / (1024 * 1024)).toFixed(1)} MB`;
        } catch (_) {}
      }

      const meta = {
        savedAt: new Date().toLocaleString('ko-KR'),
        routesSaved,
        imgsSaved,
        tilesSaved,
        totalTiles: tiles.length,
        estMB,
        persisted,
        partial: tilesSaved < Math.round(tiles.length * 0.85)
      };
      try { global.localStorage.setItem(OFFLINE_META_KEY, JSON.stringify(meta)); } catch (_) {}
      report(100, meta.partial
        ? `⚠️ 일부 누락 (타일 ${tilesSaved}/${tiles.length}장 · 다시 받아 보완 가능)`
        : `✅ 비행기 준비 완료! (타일 ${tilesSaved}장 · 사진 ${imgsSaved}장 · ${estMB || '저장됨'})`, 4, meta);
      return { aborted: false, meta };
    } finally {
      _isDownloading = false;
      _dlState = null;
      if (wakeLock) { try { await wakeLock.release(); } catch (_) {} }
    }
  }

  function readOfflineMeta() {
    try { return JSON.parse(global.localStorage.getItem(OFFLINE_META_KEY) || 'null'); }
    catch (_) { return null; }
  }

  const MISSING_TILE_SVG = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#eceae2"/></svg>'
  );

  function createOfflineTileLayer(L) {
    const OfflineLayer = L.TileLayer.extend({
      createTile: function (coords, done) {
        const tile = document.createElement('img');
        tile.alt = '';
        const key = `${coords.z}/${coords.x}/${coords.y}`;
        getTileBlob(key).then((blob) => {
          if (blob && blob.size > 500) {
            const objUrl = URL.createObjectURL(blob);
            tile.onload = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
            tile.onerror = () => { URL.revokeObjectURL(objUrl); tile.src = MISSING_TILE_SVG; done(null, tile); };
            tile.src = objUrl;
          } else {
            tile.src = MISSING_TILE_SVG;
            done(null, tile);
          }
        }).catch(() => { tile.src = MISSING_TILE_SVG; done(null, tile); });
        return tile;
      }
    });
    return new OfflineLayer('', { maxZoom: 16, maxNativeZoom: 15, minZoom: 9, zIndex: 250 });
  }

  // 오프라인(비행기 모드 및 기내 Wi-Fi Lie-Fi) 시 IndexedDB 타일을 바로 그려주는 Leaflet 커스텀 타일 레이어
  function activateOfflineTileLayer(enable) {
    if (!_leafletMap || !global.L) return;
    if (!enable) {
      if (_offlineTileLayer && _leafletMap.hasLayer(_offlineTileLayer)) {
        _leafletMap.removeLayer(_offlineTileLayer);
      }
      MapState.offlineMapActive = false;
      return;
    }
    if (!_offlineTileLayer) {
      _offlineTileLayer = createOfflineTileLayer(global.L);
    }
    if (!_leafletMap.hasLayer(_offlineTileLayer)) {
      _offlineTileLayer.addTo(_leafletMap);
    }
    MapState.offlineMapActive = true;
  }

  // 기내 Wi-Fi(캡티브 포털: navigator.onLine === true인데 타일 응답 없음) 자동 감지 폴백
  let _tileErrTimes = [];
  function attachTileErrorAutoFallback(map) {
    if (!map || map.__v79TileFallbackBound) return;
    map.__v79TileFallbackBound = true;
    const hookLayer = (lyr) => {
      if (!lyr || lyr === _offlineTileLayer || typeof lyr.on !== 'function' || lyr.__v79ErrHooked) return;
      lyr.__v79ErrHooked = true;
      lyr.on('tileerror', () => {
        if (MapState.offlineMapActive) return;
        const now = Date.now();
        _tileErrTimes = _tileErrTimes.filter((t) => now - t < 5000);
        _tileErrTimes.push(now);
        if (_tileErrTimes.length >= 4) {
          _tileErrTimes = [];
          countStoredTiles().then((cnt) => {
            if (cnt > 0) {
              activateOfflineTileLayer(true);
              showMiniToast(`✈️ 네트워크 응답 없음 — 오프라인 지도(${cnt}장) 자동 전환`);
            }
          });
        }
      });
    };
    map.eachLayer(hookLayer);
    map.on('layeradd', (e) => hookLayer(e && e.layer));
  }

  if (typeof global.addEventListener === 'function') {
    global.addEventListener('offline', () => {
      countStoredTiles().then((cnt) => {
        if (cnt > 0) {
          activateOfflineTileLayer(true);
          showMiniToast(`✈️ 비행기 모드 감지 — 저장된 오프라인 지도(${cnt}장) 활성화`);
        }
      });
    });
    global.addEventListener('online', () => {
      if (MapState.offlineMapActive) activateOfflineTileLayer(false);
    });
  }

  /* -----------------------------------------------------------------------
   * 3. Leaflet 3중 동기 캡처 + 최상위 전용 Pane(625)
   * ----------------------------------------------------------------------- */
  let _leafletMap = null;
  let _routeRenderer = null;
  let _overlayGroup = null;
  let _ghostGroup = null;
  const HOOKED = '__alohaV81Hooked';

  function ensureRoutePanes(map) {
    if (!map || typeof map.getPane !== 'function') return;
    let rp = map.getPane(ROUTE_PANE);
    if (!rp) rp = map.createPane(ROUTE_PANE);
    rp.style.zIndex = '430';
    rp.style.pointerEvents = 'none';

    let bp = map.getPane(BADGE_PANE);
    if (!bp) bp = map.createPane(BADGE_PANE);
    bp.style.zIndex = '615';
    bp.style.pointerEvents = 'none';

    if (!_routeRenderer && global.L && typeof global.L.svg === 'function') {
      _routeRenderer = global.L.svg({ pane: ROUTE_PANE, padding: 0.5 });
    }
  }

  function captureMap(map) {
    if (!map || typeof map.getPane !== 'function' || _leafletMap === map) return;
    _leafletMap = map;
    global._alohaLeafletMap = map;
    ensureRoutePanes(map);
    attachTileErrorAutoFallback(map);
    map.on('dragstart', () => {
      const panelVisible = MapState.panelEl && MapState.panelEl.style.display !== 'none' && MapState.sheetEl && MapState.sheetEl.classList.contains('hmap-v75-sheet-planner');
      if (panelVisible && (MapState.sheetSnap === 'half' || MapState.sheetSnap === 'full') && global.innerWidth < 900) {
        MapState.sheetSnap = 'peek';
        applySheetSnapVisual();
      }
    });
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      countStoredTiles().then((cnt) => { if (cnt > 0) activateOfflineTileLayer(true); });
    }
    setTimeout(mountMapBottomDock, 250);
  }

  function hookMapClass(MapClass) {
    if (!MapClass || MapClass[HOOKED]) return;
    MapClass[HOOKED] = true;
    if (typeof MapClass.addInitHook === 'function') MapClass.addInitHook(function () { captureMap(this); });
    if (MapClass.prototype && typeof MapClass.prototype.addLayer === 'function') {
      const origAdd = MapClass.prototype.addLayer;
      MapClass.prototype.addLayer = function () { if (!_leafletMap) captureMap(this); return origAdd.apply(this, arguments); };
    }
  }

  function hookLayerClass(LayerClass) {
    if (!LayerClass || !LayerClass.prototype || LayerClass[HOOKED]) return;
    LayerClass[HOOKED] = true;
    if (typeof LayerClass.prototype._layerAdd === 'function') {
      const origLA = LayerClass.prototype._layerAdd;
      LayerClass.prototype._layerAdd = function (e) { if (!_leafletMap && e && e.target) captureMap(e.target); return origLA.apply(this, arguments); };
    }
    if (typeof LayerClass.prototype.onAdd === 'function') {
      const origOnAdd = LayerClass.prototype.onAdd;
      LayerClass.prototype.onAdd = function (map) { if (!_leafletMap && map) captureMap(map); return origOnAdd.apply(this, arguments); };
    }
  }

  function hookPolylineClass(L) {
    if (!L || typeof L.polyline !== 'function' || L.polyline[HOOKED]) return;
    const origPoly = L.polyline;
    const wrapped = function (latlngs, options) {
      const poly = origPoly.call(this, latlngs, options);
      try {
        const opts = options || {};
        if (!opts._v78Own && Array.isArray(latlngs) && latlngs.length >= 2 && latlngs.length <= 25) {
          const stops = latlngs.map((pt) => {
            if (Array.isArray(pt)) return { lat: Number(pt[0]), lng: Number(pt[1]) };
            if (pt && typeof pt.lat === 'number') return { lat: pt.lat, lng: pt.lng };
            return null;
          }).filter((p) => p && !isNaN(p.lat) && !isNaN(p.lng));
          if (stops.length >= 2 && stops[0].lat > 21.1 && stops[0].lat < 21.8) {
            const isWalk = Boolean(opts.dashArray) && stops.length <= 8;
            resolveRealRoadRoute(stops, isWalk ? 'walking' : 'driving').then((res) => {
              if (res && res.isRealRoad && res.coords && res.coords.length > stops.length) poly.setLatLngs(res.coords);
            }).catch(() => {});
          }
        }
      } catch (_) {}
      return poly;
    };
    wrapped[HOOKED] = true;
    L.polyline = wrapped;
  }

  function hookMapFactory(L) {
    if (!L || typeof L.map !== 'function' || L.map[HOOKED]) return;
    const origFactory = L.map;
    const wrapped = function () { const m = origFactory.apply(this, arguments); if (m) captureMap(m); return m; };
    wrapped[HOOKED] = true;
    L.map = wrapped;
  }

  function attachToLeaflet(L) {
    if (!L || typeof L !== 'object' || L[HOOKED]) return;
    L[HOOKED] = true;
    if (typeof L.map === 'function') hookMapFactory(L);
    else {
      let _mf;
      Object.defineProperty(L, 'map', {
        configurable: true, enumerable: true,
        get() { return _mf; },
        set(v) {
          if (typeof v === 'function' && !v[HOOKED]) {
            const w = function () { const m = v.apply(this, arguments); if (m) captureMap(m); return m; };
            w[HOOKED] = true; _mf = w;
          } else { _mf = v; }
        }
      });
    }
    const hookClasses = () => {
      if (L.Map) hookMapClass(L.Map);
      if (L.Layer) hookLayerClass(L.Layer);
      if (L.polyline) /* v80: L.polyline 전역 가로채기 폐기 (OSRM 이중 요청 0건) */
      if (typeof L.map === 'function') hookMapFactory(L);
    };
    hookClasses();
    Promise.resolve().then(hookClasses);
    setTimeout(hookClasses, 0);
  }

  (function installGlobalLTrap() {
    if (global.L) { attachToLeaflet(global.L); return; }
    const desc = Object.getOwnPropertyDescriptor(global, 'L');
    if (desc && !desc.configurable) return;
    let _L;
    Object.defineProperty(global, 'L', {
      configurable: true, enumerable: true,
      get() { return _L; },
      set(v) { _L = v; if (v) attachToLeaflet(v); }
    });
  })();

  /* -----------------------------------------------------------------------
   * 4. 스타일 (상단 가림 ZERO · 지도 하단 슬림 도크 · 가이드 오프라인 다운로드 카드)
   * ----------------------------------------------------------------------- */
  function injectStyles() {
    const old = document.getElementById('hmap-v72-style');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'hmap-v80-style';
    style.textContent = `
      :root {
        --mr-primary: #0f6e6e; --mr-accent: #0f6e6e; --mr-accent-soft: #f0fdfa;
        --mr-alert: #d93025; --mr-surface: #ffffff; --mr-subtle: #f7f6f2;
        --mr-border: rgba(15,23,42,0.12); --mr-text: #0f172a; --mr-muted: #475569; --mr-bw: 1px;
      }
      body.dark-mode, [data-theme="dark"] {
        --mr-primary: #38bdf8; --mr-accent: #2dd4bf; --mr-accent-soft: #134e4a;
        --mr-alert: #f87171; --mr-surface: #1e293b; --mr-subtle: #0f172a;
        --mr-border: #334155; --mr-text: #f1f5f9; --mr-muted: #94a3b8;
      }
      body.sun-mode, [data-theme="sun"] {
        --mr-primary: #00449e; --mr-accent: #064e3b; --mr-accent-soft: #e6fffa;
        --mr-alert: #b91c1c; --mr-surface: #ffffff; --mr-subtle: #f1f5f9;
        --mr-border: #000000; --mr-text: #000000; --mr-muted: #1e293b; --mr-bw: 2px;
      }

      .hmap-v76-top-hidden, .hmap-v75-hidden { display: none !important; }

      /* [핵심 수정] 지도 탭 전용 하단 슬림 도크 — 상단 메뉴/검색바 침범 0px, 엄지 영역 최적화 */
      
      /* v80: 단일 도크(#map-shell 내부 마운트 · Stacking Context 일치 · Sticky CTA 푸터) */
      #map-shell .hmap-bottom-dock { display: none !important; }
      #map-shell.v80-planner-open .hmap-top,
      #map-shell.v80-planner-open #hmap-chips,
      #map-shell.v80-planner-open .hmap-fab-right { display: none !important; }

      #aloha-v80-dock {
        position: absolute; left: 10px; right: 10px; bottom: 12px;
        z-index: 485; max-width: 500px; margin: 0 auto;
        display: none; align-items: center; justify-content: space-between; gap: 6px;
        padding: 5px 7px; border-radius: 999px;
        background: var(--mr-surface); backdrop-filter: blur(14px);
        border: 1px solid rgba(15, 110, 110, 0.16);
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.16);
        font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
      }
      @media (min-width: 1024px) {
        body.pc-mode #aloha-v80-dock { left: 416px; right: auto; bottom: 18px; width: 440px; margin: 0; }
      }
      .v80-dock-seg { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; flex: 1; min-width: 0; }
      .v80-dock-btn {
        min-height: 40px; border: none; background: transparent; color: var(--mr-text);
        padding: 0 6px; border-radius: 999px; font-size: 12.5px; font-weight: 800;
        cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .v80-dock-btn.active { background: #0f6e6e; color: #ffffff; }
      body.dark-mode .v80-dock-btn.active { background: #2dd4bf; color: #0b1615; }
      .v80-ctx-btn {
        flex: 0 0 auto; min-height: 40px; min-width: 74px; border: 1px solid var(--mr-border);
        background: var(--mr-subtle); color: var(--mr-text); padding: 0 11px;
        border-radius: 999px; font-size: 12.5px; font-weight: 800; cursor: pointer; white-space: nowrap;
      }
      .v80-ctx-btn.field { background: #fef5d4; border-color: #f59e0b; color: #7c5812; }
      body.dark-mode .v80-ctx-btn.field { background: rgba(245, 158, 11, 0.2); border-color: #f59e0b; color: #fcd34d; }

      #aloha-v80-drawer {
        position: absolute; left: 10px; right: 10px; bottom: 68px;
        z-index: 495; max-width: 500px; margin: 0 auto;
        border-radius: 18px; background: var(--mr-surface); backdrop-filter: blur(16px);
        border: 1px solid rgba(15, 110, 110, 0.16);
        box-shadow: 0 12px 30px rgba(15, 23, 42, 0.22);
        padding: 12px; display: none; flex-direction: column; gap: 8px;
        max-height: 58%; overflow-y: auto;
      }
      #aloha-v80-drawer.open { display: flex; }
      @media (min-width: 1024px) {
        body.pc-mode #aloha-v80-drawer { left: 416px; right: auto; bottom: 74px; width: 440px; margin: 0; }
      }

      #aloha-v80-standalone-sheet {
        position: absolute; left: 8px; right: 8px; bottom: 8px;
        z-index: 515; max-width: 520px; margin: 0 auto;
        border-radius: 18px; background: var(--mr-surface);
        border: 1px solid var(--mr-border);
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.24);
        display: flex; flex-direction: column; max-height: 52%; overflow: hidden;
      }
      #aloha-v80-standalone-sheet.snap-peek { max-height: 82px !important; }
      #aloha-v80-standalone-sheet.snap-full { max-height: 80% !important; }
      @media (min-width: 1024px) {
        body.pc-mode #aloha-v80-standalone-sheet { left: 14px; right: auto; top: 14px; bottom: 14px; width: 390px; max-height: none; margin: 0; }
      }

      /* v80: 플래너 바텀시트 Sticky CTA 푸터 + 2줄 헤더 + 반경/실내 칩 */
      .hmap-v75-sheet-planner {
        display: flex !important; flex-direction: column !important;
        max-height: 52dvh !important; overflow: hidden !important;
      }
      .hmap-v75-sheet-planner.snap-peek { max-height: 82px !important; }
      .hmap-v75-sheet-planner.snap-full { max-height: 80dvh !important; }
      .mr-v80-scroll-body {
        flex: 1 1 auto; overflow-y: auto; overscroll-behavior: contain;
        padding-bottom: 4px; min-height: 0;
      }
      .mr-footer {
        flex: 0 0 auto !important;
        padding: 8px 0 2px !important;
        border-top: 1px solid var(--mr-border) !important;
        background: var(--mr-surface) !important;
        position: sticky; bottom: 0; z-index: 5;
      }
      .mr-head-sub-meta {
        font-size: 12px; font-weight: 700; color: var(--mr-accent);
        margin-top: 2px; font-variant-numeric: tabular-nums;
      }
      .mr-rad-row { display: flex; align-items: center; gap: 4px; margin: 4px 0; flex-wrap: wrap; }
      .mr-rad-btn {
        border: 1px solid var(--mr-border); background: var(--mr-subtle); color: var(--mr-muted);
        border-radius: 999px; padding: 3px 8px; font-size: 11px; font-weight: 800; cursor: pointer; min-height: 28px;
      }
      .mr-rad-btn.active { background: #0f6e6e; color: #fff; border-color: #0f6e6e; }
      body.dark-mode .mr-rad-btn.active { background: #2dd4bf; color: #0b1615; border-color: #2dd4bf; }
      .mr-zone-tag {
        display: inline-block; padding: 2px 6px; border-radius: 6px; font-size: 10.5px; font-weight: 800;
        background: rgba(15, 110, 110, 0.12); color: #0f6e6e;
      }
      .mr-zone-tag.early { background: rgba(100, 116, 139, 0.14); color: #475569; }
      body.dark-mode .mr-zone-tag { background: rgba(45, 212, 191, 0.16); color: #5eead4; }

      /* v79: 도우미 페이지 네이티브 통합 오프라인 풀팩 카드 (Light / Dark / Sun 완전 대응) */
      .aloha-off-card {
        --ao-surface: #ffffff; --ao-cream: #f7f6f2; --ao-sand: #f0eee9;
        --ao-teal: #0f6e6e; --ao-teal-soft: #e6f4f3; --ao-ink: #1a2421; --ao-muted: #5a6662;
        --ao-border: rgba(15, 110, 110, 0.18);
        --ao-warn-bg: #fef5d4; --ao-warn-fg: #7c5812;
        --ao-danger-bg: #fef2f2; --ao-danger-fg: #b91c1c; --ao-danger-bd: #fecaca;
        margin: 12px 0 14px; padding: 15px; border-radius: 18px;
        background: var(--ao-surface); border: 1px solid var(--ao-border);
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06); color: var(--ao-ink); box-sizing: border-box;
      }
      body.dark-mode .aloha-off-card {
        --ao-surface: #1b2428; --ao-cream: #131b1e; --ao-sand: #233036;
        --ao-teal: #2dd4bf; --ao-teal-soft: rgba(45, 212, 191, 0.14); --ao-ink: #f1f5f4; --ao-muted: #9eb0ab;
        --ao-border: rgba(45, 212, 191, 0.26);
        --ao-warn-bg: rgba(245, 158, 11, 0.18); --ao-warn-fg: #fcd34d;
        --ao-danger-bg: rgba(239, 68, 68, 0.16); --ao-danger-fg: #fca5a5; --ao-danger-bd: rgba(239, 68, 68, 0.35);
      }
      body.sun-mode .aloha-off-card {
        --ao-surface: #ffffff; --ao-cream: #f4f4f0; --ao-sand: #e5e5df;
        --ao-teal: #064e3b; --ao-ink: #000000; --ao-muted: #1f2937; --ao-border: #000000;
        border-width: 2px; box-shadow: none;
      }
      .aloha-off-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
      .aloha-off-eyebrow { display: block; font-size: 10.5px; font-weight: 800; letter-spacing: 0.03em; color: var(--ao-teal); margin-bottom: 2px; }
      .aloha-off-title { margin: 0; font-size: 15px; font-weight: 800; line-height: 1.3; letter-spacing: -0.02em; }
      .aloha-off-badge {
        flex: 0 0 auto; padding: 5px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 800;
        white-space: nowrap; background: var(--ao-warn-bg); color: var(--ao-warn-fg);
      }
      .aloha-off-card[data-state="downloading"] .aloha-off-badge { background: var(--ao-teal-soft); color: var(--ao-teal); }
      .aloha-off-card[data-state="ready"] .aloha-off-badge { background: var(--ao-teal); color: #ffffff; }
      body.dark-mode .aloha-off-card[data-state="ready"] .aloha-off-badge { color: #0b1615; }
      .aloha-off-card[data-state="partial"] .aloha-off-badge { background: var(--ao-danger-bg); color: var(--ao-danger-fg); }
      .aloha-off-sub { margin: 7px 0 11px; font-size: 12.5px; line-height: 1.48; color: var(--ao-muted); word-break: keep-all; }
      .aloha-off-metrics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-bottom: 11px; }
      @media (min-width: 420px) { .aloha-off-metrics { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .aloha-off-metric { padding: 8px 10px; border-radius: 12px; background: var(--ao-cream); border: 1px solid rgba(15, 23, 42, 0.05); }
      .aloha-off-m-lbl { display: block; font-size: 11px; font-weight: 600; color: var(--ao-muted); margin-bottom: 2px; }
      .aloha-off-m-val { display: block; font-size: 13px; font-weight: 800; color: var(--ao-ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .aloha-off-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; margin-bottom: 5px; font-size: 11px; font-weight: 700; color: var(--ao-muted); text-align: center; }
      .aloha-off-steps span.active { color: var(--ao-teal); }
      .aloha-off-steps span.done { color: var(--ao-ink); }
      .aloha-off-bar-track { width: 100%; height: 8px; border-radius: 999px; background: var(--ao-sand); overflow: hidden; }
      .aloha-off-bar-fill { width: 100%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--ao-teal), #159494); transform-origin: left center; transition: transform 0.22s ease; }
      .aloha-off-status-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 6px 0 11px; font-size: 12px; }
      .aloha-off-status-txt { color: var(--ao-muted); font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .aloha-off-pct { font-weight: 800; color: var(--ao-teal); font-variant-numeric: tabular-nums; flex-shrink: 0; }
      .aloha-off-actions { display: flex; gap: 7px; }
      .aloha-off-btn {
        min-height: 44px; padding: 0 13px; border-radius: 13px; font-size: 13px; font-weight: 800;
        cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      }
      .aloha-off-btn.primary { flex: 1 1 auto; border: none; background: var(--ao-teal); color: #ffffff; }
      body.dark-mode .aloha-off-btn.primary { color: #0b1615; }
      .aloha-off-card[data-state="downloading"] .aloha-off-btn.primary { background: var(--ao-danger-bg); color: var(--ao-danger-fg); border: 1px solid var(--ao-danger-bd); }
      .aloha-off-btn.ghost-danger { flex: 0 0 auto; border: 1px solid var(--ao-danger-bd); background: var(--ao-surface); color: var(--ao-danger-fg); font-size: 12px; }
      .aloha-off-btn.ghost-danger.confirming { background: var(--ao-danger-fg); color: #ffffff; border-color: var(--ao-danger-fg); }
      .aloha-off-guide { margin-top: 10px; padding-top: 9px; border-top: 1px solid var(--ao-sand); font-size: 12px; color: var(--ao-muted); }
      .aloha-off-guide summary { cursor: pointer; font-weight: 700; color: var(--ao-ink); min-height: 30px; display: flex; align-items: center; justify-content: space-between; list-style: none; }
      .aloha-off-guide ol { margin: 6px 0 0; padding-left: 18px; line-height: 1.58; }
      .mr-stop-name { max-width: 108px !important; }
      .mr-dep-btn { min-height: 30px; padding: 0 8px; font-size: 11.5px; }
      .mr-pill-btn { min-height: 34px; }
      .mr-nav-btn, .mr-act-btn { min-height: 44px; }
      @media (prefers-reduced-motion: reduce) { .mr-ghost-line, .mr-pin.pulse::after { animation: none !important; } }
    
      #aloha-v78-dock {
        position: fixed; left: 10px; right: 10px; bottom: 68px; z-index: 440;
        display: none; align-items: center; justify-content: space-between; gap: 4px;
        padding: 5px 7px; border-radius: 999px;
        background: var(--mr-surface); border: var(--mr-bw) solid var(--mr-border);
        box-shadow: 0 6px 20px rgba(15,23,42,0.18);
        max-width: 460px; margin: 0 auto; box-sizing: border-box;
      }
      @media (min-width: 900px) {
        #aloha-v78-dock { left: 432px; right: auto; bottom: 20px; width: 450px; margin: 0; }
      }
      .v78-dock-seg { display: flex; gap: 3px; flex: 1; min-width: 0; overflow-x: auto; scrollbar-width: none; }
      .v78-dock-seg::-webkit-scrollbar { display: none; }
      .v78-dock-btn {
        flex: 0 0 auto; height: 32px; padding: 0 9px; border-radius: 999px;
        border: var(--mr-bw) solid transparent; background: transparent; color: var(--mr-text);
        font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap;
      }
      .v78-dock-btn.active { background: var(--mr-accent); color: #fff; }
      .v78-ctx-btn {
        flex: 0 0 auto; height: 32px; padding: 0 9px; border-radius: 999px;
        border: var(--mr-bw) solid var(--mr-border); background: var(--mr-subtle); color: var(--mr-text);
        font-size: 11px; font-weight: 800; cursor: pointer; white-space: nowrap;
      }
      .v78-ctx-btn.field { background: #fef3c7; color: #92400e; border-color: #f59e0b; }

      /* 하단 도크 바로 위로 열리는 콤팩트 드로어 */
      #aloha-v78-drawer {
        position: fixed; left: 10px; right: 10px; bottom: 116px; z-index: 441;
        max-width: 460px; margin: 0 auto; padding: 12px; border-radius: 18px;
        background: var(--mr-surface); border: var(--mr-bw) solid var(--mr-border);
        box-shadow: 0 12px 32px rgba(15,23,42,0.24);
        max-height: 55dvh; overflow-y: auto; box-sizing: border-box;
        display: none; flex-direction: column; gap: 8px; color: var(--mr-text);
      }
      @media (min-width: 900px) {
        #aloha-v78-drawer { left: 432px; right: auto; bottom: 68px; width: 450px; margin: 0; }
      }
      #aloha-v78-drawer.open { display: flex; }

      /* 가이드 탭 상단 ✈️ 비행기 오프라인 풀팩 다운로드 카드 */
      .v78-offline-card {
        margin: 10px 0 14px; padding: 14px; border-radius: 16px;
        background: linear-gradient(135deg, #f0fdfa 0%, #eff6ff 100%);
        border: 1.5px solid #0f766e; color: #0f172a; box-sizing: border-box;
      }
      body.dark-mode .v78-offline-card, [data-theme="dark"] .v78-offline-card {
        background: linear-gradient(135deg, #0f292a 0%, #172554 100%);
        border-color: #2dd4bf; color: #f8fafc;
      }
      .v78-off-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
      .v78-off-title { font-size: 14px; font-weight: 800; }
      .v78-off-desc { font-size: 12px; opacity: 0.85; line-height: 1.45; margin-bottom: 10px; }
      .v78-off-bar-bg { width: 100%; height: 8px; border-radius: 99px; background: rgba(15,23,42,0.12); overflow: hidden; margin: 8px 0 6px; }
      .v78-off-bar-fill { height: 100%; background: linear-gradient(90deg, #0f766e, #0b5fff); transition: width 0.2s ease; }
      .v78-off-btn {
        width: 100%; padding: 11px 12px; border-radius: 12px; border: none;
        background: #0f766e; color: #ffffff; font-size: 13px; font-weight: 800; cursor: pointer;
      }
      .v78-off-btn:disabled { opacity: 0.6; }
      .v78-off-checklist {
        margin-top: 9px; padding-top: 8px; border-top: 1px dashed rgba(15,23,42,0.2);
        font-size: 11.5px; line-height: 1.55; opacity: 0.9;
      }

      .v77-preset-item {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 9px 10px; border-radius: 12px; border: var(--mr-bw) solid var(--mr-border);
        background: var(--mr-subtle); cursor: pointer; text-align: left; color: var(--mr-text);
      }
      .v77-preset-t { font-size: 12.5px; font-weight: 800; }
      .v77-preset-s { font-size: 11px; color: var(--mr-muted); margin-top: 2px; }

      /* v81: 플래너 패널 내부 flex 레이아웃 (Sticky CTA 푸터 항상 노출) */
      #hmap-v72-panel {
        display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; overflow: hidden;
        padding: 6px 12px calc(8px + env(safe-area-inset-bottom, 0px)); box-sizing: border-box;
      }
      .hmap-v75-sheet-planner.snap-peek #hmap-v72-panel { padding: 8px 10px; }
      @media (min-width: 1024px) { body.pc-mode .hmap-v75-sheet-planner { max-height: 78vh !important; } }

      .hmap-v72-trigger {
        width: 100%; max-width: 100%; box-sizing: border-box;
        margin-top: 8px; padding: 11px 12px; border-radius: 12px;
        border: var(--mr-bw) solid var(--mr-accent); background: var(--mr-accent); color: #ffffff;
        font-size: 13px; font-weight: 800; cursor: pointer;
        display: flex; align-items: center; justify-content: center; gap: 6px;
      }
      #hmap-v72-panel, #hmap-v72-panel * { box-sizing: border-box; }
      #hmap-v72-panel {
        width: 100%; max-width: 100%; min-width: 0; overflow-x: clip;
        display: flex; flex-direction: column; gap: 6px;
        font-size: 12px; color: var(--mr-text); touch-action: pan-y; overscroll-behavior-x: none;
      }
      .mr-handle-zone { width: 100%; padding: 2px 0 4px; display: flex; justify-content: center; cursor: pointer; }
      .mr-handle-bar { width: 38px; height: 4px; border-radius: 99px; background: #cbd5e1; }
      .mr-peek-bar { display: flex; align-items: center; justify-content: space-between; gap: 6px; width: 100%; min-width: 0; }
      .mr-peek-info { flex: 1; min-width: 0; display: flex; align-items: center; gap: 7px; cursor: pointer; }
      .mr-peek-chev { width: 26px; height: 26px; border-radius: 999px; background: var(--mr-accent-soft); color: var(--mr-accent); font-size: 11px; font-weight: 800; display: grid; place-items: center; flex-shrink: 0; }
      .mr-peek-title { font-size: 12.5px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-peek-sub { font-size: 10.5px; color: var(--mr-accent); font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-head { display: flex; align-items: center; justify-content: space-between; gap: 5px; width: 100%; min-width: 0; }
      .mr-head-left { min-width: 0; flex: 1; }
      .mr-head-title { font-size: 13.5px; font-weight: 800; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-head-roads { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; margin-top: 2px; font-size: 10px; color: var(--mr-muted); }
      .mr-road-tag { padding: 1px 6px; border-radius: 999px; background: var(--mr-subtle); border: var(--mr-bw) solid var(--mr-border); font-weight: 700; font-size: 10px; }
      .mr-head-btns { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .mr-pill-btn { padding: 5px 8px; border-radius: 999px; border: var(--mr-bw) solid var(--mr-border); background: var(--mr-subtle); color: var(--mr-text); font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; }
      .mr-pill-btn.map-big { background: var(--mr-accent-soft); color: var(--mr-accent); border-color: var(--mr-accent); }
      .mr-strip-wrap { display: flex; align-items: center; gap: 4px; width: 100%; min-width: 0; background: var(--mr-subtle); border: var(--mr-bw) solid var(--mr-border); border-radius: 10px; padding: 4px 5px; }
      .mr-strip-track { display: flex; align-items: center; gap: 3px; flex: 1; min-width: 0; overflow-x: auto; scrollbar-width: none; touch-action: pan-x; }
      .mr-strip-track::-webkit-scrollbar { display: none; }
      .mr-stop-chip { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 3px; height: 25px; padding: 0 7px; border-radius: 999px; background: var(--mr-surface); border: var(--mr-bw) solid var(--mr-border); font-size: 11px; font-weight: 700; color: var(--mr-text); white-space: nowrap; }
      .mr-stop-chip.home { background: #0f172a; color: #fff; border-color: #0f172a; }
      .mr-stop-chip.ghost { border: 1.5px dashed #ea580c; background: #fff7ed; color: #c2410c; }
      .mr-stop-name { max-width: 74px; overflow: hidden; text-overflow: ellipsis; }
      .mr-stop-x { border: none; background: transparent; color: var(--mr-alert); font-size: 12px; font-weight: 800; padding: 0 2px; cursor: pointer; }
      .mr-arrow { font-size: 10px; opacity: 0.55; flex: 0 0 auto; }
      .mr-strip-dock { flex: 0 0 auto; display: flex; align-items: center; gap: 3px; padding-left: 4px; border-left: 1px solid var(--mr-border); }
      .mr-dock-btn { height: 25px; padding: 0 7px; border-radius: 8px; border: var(--mr-bw) solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; }
      .mr-dock-btn.on { background: var(--mr-accent); color: #fff; border-color: var(--mr-accent); }
      .mr-budget { position: relative; overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: 4px; width: 100%; min-width: 0; padding: 5px 8px 8px; border-radius: 10px; border: var(--mr-bw) solid var(--mr-border); font-size: 11px; font-weight: 700; }
      .mr-budget.safe { background: #ecfdf5; color: #065f46; border-color: #6ee7b7; }
      .mr-budget.tight { background: #fffbeb; color: #92400e; border-color: #fcd34d; }
      .mr-budget.over { background: #fef2f2; color: #991b1b; border-color: #fca5a5; }
      .mr-depart-seg { display: inline-flex; gap: 2px; flex-shrink: 0; }
      .mr-dep-btn { padding: 2px 5px; border-radius: 6px; border: 1px solid rgba(15,23,42,0.2); background: rgba(255,255,255,0.88); color: #0f172a; font-size: 10.5px; font-weight: 700; cursor: pointer; }
      .mr-dep-btn.active { background: #0f766e; color: #fff; border-color: #0f766e; }
      .mr-budget-mid { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
      .mr-rest-pill { flex-shrink: 0; padding: 2px 5px; border-radius: 6px; background: #d97706; color: #fff; font-size: 10px; font-weight: 800; }
      .mr-gauge-bg { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(15,23,42,0.1); display: flex; }
      .mr-gauge-drv { height: 100%; background: var(--mr-primary); }
      .mr-gauge-stay { height: 100%; background: var(--mr-accent); }
      .mr-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; width: 100%; }
      .mr-tab { width: 100%; min-width: 0; padding: 6px; border-radius: 9px; border: var(--mr-bw) solid var(--mr-border); background: var(--mr-subtle); color: var(--mr-text); font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-tab.active { background: var(--mr-accent); color: #fff; border-color: var(--mr-accent); }
      .mr-chips { display: flex; gap: 5px; width: 100%; overflow-x: auto; scrollbar-width: none; touch-action: pan-x; }
      .mr-chips::-webkit-scrollbar { display: none; }
      .mr-chip { flex: 0 0 auto; padding: 4px 8px; border-radius: 999px; border: var(--mr-bw) solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); font-size: 11px; font-weight: 600; white-space: nowrap; cursor: pointer; }
      .mr-chip.active { background: #0f172a; color: #fff; border-color: #0f172a; }
      .mr-chip.bundle { background: #fef3c7; color: #92400e; border-color: #f59e0b; font-weight: 700; }
      .mr-cards { display: flex; gap: 7px; width: 100%; overflow-x: auto; padding: 2px 0 4px; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; touch-action: pan-x; }
      .mr-card { width: 174px; min-width: 174px; max-width: 174px; flex: 0 0 auto; scroll-snap-align: start; padding: 8px 9px; border-radius: 11px; border: 1.5px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); display: flex; flex-direction: column; justify-content: space-between; gap: 5px; cursor: pointer; }
      .mr-card.previewing { border-color: #ea580c; background: #fff7ed; }
      body.dark-mode .mr-card.previewing, [data-theme="dark"] .mr-card.previewing { background: #431407; border-color: #fb923c; }
      .mr-card-title { font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-card-badges { display: flex; gap: 3px; flex-wrap: wrap; }
      .mr-tag { padding: 1px 5px; border-radius: 5px; font-size: 9.5px; font-weight: 700; background: var(--mr-accent-soft); color: var(--mr-accent); }
      .mr-card-meta { font-size: 10.5px; color: var(--mr-muted); line-height: 1.3; white-space: normal; word-break: keep-all; }
      .mr-add-btn { width: 100%; padding: 6px; border-radius: 7px; border: var(--mr-bw) solid var(--mr-accent); background: var(--mr-surface); color: var(--mr-accent); font-size: 11px; font-weight: 700; cursor: pointer; }
      .mr-footer { display: flex; align-items: center; gap: 5px; width: 100%; min-width: 0; }
      .mr-nav-btn { flex: 1 1 auto; min-width: 0; height: 42px; display: flex; align-items: center; justify-content: center; padding: 0 10px; border-radius: 11px; background: var(--mr-primary); color: #fff !important; text-decoration: none; font-size: 12.5px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-act-btn { flex: 0 0 auto; height: 42px; padding: 0 11px; border-radius: 11px; border: var(--mr-bw) solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }
      .mr-act-btn.kakao { background: #fee500; color: #191919; border-color: #eab308; }
      @keyframes mrGhostDash { from { stroke-dashoffset: 32; } to { stroke-dashoffset: 0; } }
      .mr-ghost-line { animation: mrGhostDash 1.1s linear infinite; }
      .mr-leg-pill { display: inline-flex; align-items: center; padding: 2px 7px; border-radius: 999px; font-size: 10.5px; font-weight: 800; white-space: nowrap; box-shadow: 0 2px 6px rgba(15,23,42,0.28); transform: translate(-50%, -50%); }
      .mr-leg-pill.out { background: #0b5fff; color: #fff; border: 1.5px solid #fff; }
      .mr-leg-pill.ret { background: #eef2ff; color: #4338ca; border: 1.5px solid #6d5bd0; }
      .mr-leg-pill.ghost { background: #ea580c; color: #fff; border: 1.5px solid #fff; }
      .mr-pin { position: relative; width: 26px; height: 26px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; color: #fff; border: 2px solid #fff; box-shadow: 0 2px 7px rgba(0,0,0,0.34); }
      .mr-pin.pulse::after { content: ''; position: absolute; inset: -6px; border-radius: 999px; border: 3px solid #ea580c; animation: mrPulse 1.1s ease-out infinite; }
      @keyframes mrPulse { 0% { transform: scale(0.8); opacity: 0.9; } 100% { transform: scale(1.7); opacity: 0; } }
      .mr-pop { min-width: 172px; font-family: inherit; }
      .mr-pop-t { font-size: 12.5px; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
      .mr-pop-m { font-size: 11px; color: #475569; margin-bottom: 7px; }
      .mr-pop-b { width: 100%; padding: 7px 8px; border-radius: 8px; border: none; background: #0f766e; color: #fff; font-size: 11.5px; font-weight: 700; cursor: pointer; }
      .mr-toast { position: fixed; left: 50%; bottom: 120px; transform: translateX(-50%); z-index: 99999; padding: 8px 14px; border-radius: 10px; background: rgba(15,23,42,0.94); color: #fff; font-size: 12px; font-weight: 700; white-space: nowrap; box-shadow: 0 6px 20px rgba(0,0,0,0.25); }
    `;
    document.head.appendChild(style);
  }

  function showMiniToast(msg) {
    const prev = document.querySelector('.mr-toast');
    if (prev) prev.remove();
    const el = document.createElement('div');
    el.className = 'mr-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    clearTimeout(showMiniToast._t);
    showMiniToast._t = setTimeout(() => el.remove(), 2500);
  }

  /* -----------------------------------------------------------------------
   * 5. 이벤트 기반 지도 탭 가시성 + 도우미 오프라인 풀팩 이관 + 지도 4버튼 슬림 도크 (v79)
   * ----------------------------------------------------------------------- */
  function isNativeCardVisible() {
    if (typeof document === 'undefined') return false;
    const card = document.getElementById('hmap-card');
    if (!card) return false;
    if (card.style.display === 'none') return false;
    const st = global.getComputedStyle ? global.getComputedStyle(card) : null;
    if (st && (st.display === 'none' || st.visibility === 'hidden')) return false;
    return card.innerHTML.trim().length > 0;
  }

  function isMapTabTrulyActive() {
    if (typeof document === 'undefined') return false;
    if (document.body.classList.contains('modal-open')) return false;
    const sheetBg = document.getElementById('sheet-bg');
    if (sheetBg && sheetBg.classList.contains('open')) return false;
    const lb = document.getElementById('lb-overlay');
    if (lb && lb.classList.contains('open')) return false;

    const shell = document.getElementById('map-shell');
    if (shell) {
      return document.body.classList.contains('map-tab-active') && shell.classList.contains('is-active');
    }
    const mapEl = document.querySelector('.leaflet-container');
    if (!mapEl) return false;
    const rect = mapEl.getBoundingClientRect();
    return rect.width >= 140 && rect.height >= 140;
  }

  function renderOfflineCenterHtml(containerId) {
    const meta = readOfflineMeta();
    const isLive = _isDownloading && _dlState;
    const state = isLive ? 'downloading' : (meta ? (meta.partial ? 'partial' : 'ready') : 'idle');
    const pctNow = isLive ? _dlState.pct : (state === 'ready' ? 100 : 0);
    const badgeTxt = isLive ? `저장 중 · ${pctNow}%` : (state === 'ready' ? '✓ 비행기 준비 완료' : (state === 'partial' ? '일부 미완료' : '출발 전 준비 필요'));
    const totalTilesEst = buildOahuFullpackTileList().length;
    const liveM = (isLive && _dlState.metrics) || {};
    const sizeVal = liveM.estMB || (meta && meta.estMB) || '약 30–55MB';
    const tileVal = typeof liveM.tilesSaved === 'number'
      ? `${liveM.tilesSaved} / ${liveM.totalTiles || totalTilesEst}장`
      : (meta ? `${meta.tilesSaved} / ${meta.totalTiles || totalTilesEst}장` : `0 / ${totalTilesEst}장`);
    const imgVal = typeof liveM.imgsSaved === 'number' ? `${liveM.imgsSaved}장` : (meta ? `${meta.imgsSaved}장` : '자동 수집');
    const routeVal = typeof liveM.routesSaved === 'number'
      ? `${liveM.routesSaved} / ${DRIVE_PRESETS.length}코스`
      : (meta ? `${meta.routesSaved} / ${DRIVE_PRESETS.length}코스` : `0 / ${DRIVE_PRESETS.length}코스`);
    const statusTxt = isLive
      ? _dlState.text
      : (meta ? `마지막 저장: ${meta.savedAt}${meta.persisted === false ? ' · 홈 화면 설치 권장' : ''}` : '인천공항 T2 또는 집 Wi-Fi에서 1회 받아두세요.');
    const btnTxt = isLive
      ? '⏹️ 다운로드 중단'
      : (state === 'ready' ? '🔄 오프라인 풀팩 최신화' : (state === 'partial' ? '📥 이어서 다시 받기' : '📥 오프라인 풀팩 일괄 다운로드'));

    return `
      <section class="aloha-off-card" id="${containerId}" data-state="${state}" aria-live="polite">
        <div class="aloha-off-head">
          <div>
            <span class="aloha-off-eyebrow">OFFLINE FULLPACK · Wi-Fi 권장</span>
            <h3 class="aloha-off-title">✈️ 비행기 모드 완전 오프라인</h3>
          </div>
          <span class="aloha-off-badge" data-off-badge>${badgeTxt}</span>
        </div>
        <p class="aloha-off-sub">
          앱 본체 · 14일 일정 · 영어 515문장 · 전체 사진 · 5대+14일 실제 도로 경로 · 오아후 고화질 지도 타일(${totalTilesEst}장)을 기기에 저장합니다. 기내 Wi-Fi에서도 오프라인 지도로 자동 전환됩니다.
        </p>
        <div class="aloha-off-metrics">
          <div class="aloha-off-metric"><span class="aloha-off-m-lbl">저장 용량</span><strong class="aloha-off-m-val" data-m-size>${sizeVal}</strong></div>
          <div class="aloha-off-metric"><span class="aloha-off-m-lbl">지도 타일</span><strong class="aloha-off-m-val" data-m-tiles>${tileVal}</strong></div>
          <div class="aloha-off-metric"><span class="aloha-off-m-lbl">여행 사진</span><strong class="aloha-off-m-val" data-m-imgs>${imgVal}</strong></div>
          <div class="aloha-off-metric"><span class="aloha-off-m-lbl">도로 경로</span><strong class="aloha-off-m-val" data-m-routes>${routeVal}</strong></div>
        </div>
        <div class="aloha-off-steps">
          <span data-step="1">1. 앱·일정</span>
          <span data-step="2">2. 경로</span>
          <span data-step="3">3. 사진</span>
          <span data-step="4">4. 지도타일</span>
        </div>
        <div class="aloha-off-bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pctNow}">
          <div class="aloha-off-bar-fill" data-off-fill style="transform:scaleX(${pctNow / 100})"></div>
        </div>
        <div class="aloha-off-status-row">
          <span class="aloha-off-status-txt" data-off-status>${statusTxt}</span>
          <span class="aloha-off-pct" data-off-pct>${pctNow}%</span>
        </div>
        <div class="aloha-off-actions">
          <button type="button" class="aloha-off-btn primary" data-off-run>${btnTxt}</button>
          <button type="button" class="aloha-off-btn ghost-danger" data-off-reset ${meta && !isLive ? '' : 'hidden'}>🗑️ 초기화</button>
        </div>
        <details class="aloha-off-guide">
          <summary>기내 사용 1분 준비 & 핵심 주의 체크리스트</summary>
          <ol>
            <li>Chrome 메뉴 → <strong>홈 화면에 추가(앱 설치)</strong> 후 홈 화면 아이콘으로 실행</li>
            <li>Wi-Fi에서 위 일괄 다운로드 100% 완료 후 비행기 모드에서 지도·일정 확인</li>
            <li><strong>출국 KE051</strong>(12/14 22:20 ICN T2) · <strong>귀국 KE052</strong> · Aston 도착 시 주차장 바로 진입 금지(프런트 <strong>게이트카드 $100 보증금</strong> 수령 후 입장)</li>
          </ol>
        </details>
      </section>
    `;
  }

  function bindOfflineCardEvents(rootEl) {
    if (!rootEl || rootEl.dataset.bound === '1') return;
    rootEl.dataset.bound = '1';
    const runBtn = rootEl.querySelector('[data-off-run]');
    const resetBtn = rootEl.querySelector('[data-off-reset]');
    const badgeEl = rootEl.querySelector('[data-off-badge]');
    const statusEl = rootEl.querySelector('[data-off-status]');
    const pctEl = rootEl.querySelector('[data-off-pct]');
    const fillEl = rootEl.querySelector('[data-off-fill]');
    const stepEls = Array.from(rootEl.querySelectorAll('[data-step]'));

    const applyProgress = (pct, msg, step, m) => {
      if (fillEl) fillEl.style.transform = `scaleX(${Math.max(0, Math.min(100, pct)) / 100})`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (statusEl) statusEl.textContent = msg;
      if (badgeEl) badgeEl.textContent = pct >= 100 ? '✓ 비행기 준비 완료' : `저장 중 · ${pct}%`;
      stepEls.forEach((s) => {
        const sn = Number(s.getAttribute('data-step'));
        s.classList.toggle('done', sn < step);
        s.classList.toggle('active', sn === step);
      });
      if (m) {
        const setM = (sel, v) => { const el = rootEl.querySelector(sel); if (el && v) el.textContent = v; };
        if (m.estMB) setM('[data-m-size]', m.estMB);
        if (typeof m.tilesSaved === 'number') setM('[data-m-tiles]', `${m.tilesSaved} / ${m.totalTiles || buildOahuFullpackTileList().length}장`);
        if (typeof m.imgsSaved === 'number') setM('[data-m-imgs]', `${m.imgsSaved}장`);
        if (typeof m.routesSaved === 'number') setM('[data-m-routes]', `${m.routesSaved} / ${DRIVE_PRESETS.length}코스`);
      }
    };
    rootEl.__applyLiveProgress = applyProgress;

    if (runBtn) {
      runBtn.addEventListener('click', async () => {
        if (_isDownloading) {
          _downloadAbort = true;
          runBtn.textContent = '중단 중...';
          return;
        }
        rootEl.setAttribute('data-state', 'downloading');
        if (badgeEl) badgeEl.textContent = '저장 중 · 0%';
        runBtn.textContent = '⏹️ 다운로드 중단';
        if (resetBtn) resetBtn.hidden = true;

        const res = await runOfflineFullpackDownload(applyProgress);
        const target = document.getElementById(rootEl.id) || rootEl;
        const tRun = target.querySelector('[data-off-run]');
        const tReset = target.querySelector('[data-off-reset]');
        const tBadge = target.querySelector('[data-off-badge]');
        const tStatus = target.querySelector('[data-off-status]');

        if (res && res.aborted) {
          target.setAttribute('data-state', 'partial');
          if (tBadge) tBadge.textContent = '다운로드 중단됨';
          if (tStatus) tStatus.textContent = '중단되었습니다. 이어서 다시 받을 수 있습니다.';
          if (tRun) tRun.textContent = '📥 이어서 다시 받기';
          if (tReset) tReset.hidden = false;
        } else {
          const isPartial = res && res.meta && res.meta.partial;
          target.setAttribute('data-state', isPartial ? 'partial' : 'ready');
          if (tBadge) tBadge.textContent = isPartial ? '일부 미완료' : '✓ 비행기 준비 완료';
          if (tRun) tRun.textContent = isPartial ? '📥 이어서 다시 받기' : '🔄 오프라인 풀팩 최신화';
          if (tReset) tReset.hidden = false;
        }
      });
    }

    if (resetBtn) {
      let confirmTimer = null;
      resetBtn.addEventListener('click', async () => {
        if (!resetBtn.classList.contains('confirming')) {
          resetBtn.classList.add('confirming');
          resetBtn.textContent = '정말 삭제?';
          confirmTimer = setTimeout(() => {
            resetBtn.classList.remove('confirming');
            resetBtn.textContent = '🗑️ 초기화';
          }, 4000);
          return;
        }
        if (confirmTimer) clearTimeout(confirmTimer);
        resetBtn.disabled = true;
        resetBtn.textContent = '삭제 중...';
        await clearOfflineFullpack();
        const parent = rootEl.parentElement;
        if (parent) {
          const wrap = document.createElement('div');
          wrap.innerHTML = renderOfflineCenterHtml(rootEl.id);
          const fresh = wrap.firstElementChild;
          parent.replaceChild(fresh, rootEl);
          bindOfflineCardEvents(fresh);
        }
        showMiniToast('🗑️ 오프라인 캐시를 초기화했습니다');
      });
    }
  }

  function injectOfflineCardIntoHelperIfPresent() {
    if (typeof document === 'undefined') return;
    const sheetBody = document.getElementById('sheet-body');
    if (!sheetBody || !sheetBody.querySelector('#helper-clock-box')) return;
    if (sheetBody.querySelector('#aloha-helper-offline-card')) return;

    const refreshRow = sheetBody.querySelector('#btn-app-refresh')?.closest('.helper-util-row');
    const target = refreshRow || sheetBody.querySelector('#helper-wx-wrap') || sheetBody.querySelector('#helper-clock-box');
    if (!target) return;

    injectStyles();
    const wrap = document.createElement('div');
    wrap.innerHTML = renderOfflineCenterHtml('aloha-helper-offline-card');
    const card = wrap.firstElementChild;
    target.insertAdjacentElement('afterend', card);
    bindOfflineCardEvents(card);
  }

  global.HawaiiRoadRouting = Object.freeze({ version: VER, findSmartCandidates, buildOahuFullpackTileList, syncDock: () => _syncDockFn(), openStandalonePlanner, clearAllOverlay, enhanceBottomSheetIfPresent, _state: MapState });
  global.HawaiiOfflinePack = Object.freeze({
    countStoredTiles,
    readOfflineMeta,
    runOfflineFullpackDownload,
    clearOfflineFullpack,
    createOfflineTileLayer,
    mountInto(containerEl) {
      if (!containerEl) return;
      injectStyles();
      containerEl.innerHTML = renderOfflineCenterHtml('aloha-helper-offline-card');
      bindOfflineCardEvents(containerEl.querySelector('#aloha-helper-offline-card'));
    }
  });

  function mountMapBottomDock() {
    if (typeof document === 'undefined' || !document.body) return;
    injectStyles();
    if (document.getElementById('aloha-v80-dock')) return;

    const mountRoot = document.getElementById('map-shell') || document.body;
    const dock = document.createElement('div');
    dock.id = 'aloha-v80-dock';
    const drawer = document.createElement('div');
    drawer.id = 'aloha-v80-drawer';
    mountRoot.appendChild(dock);
    mountRoot.appendChild(drawer);

    function syncDockVisibility() {
      const shell = document.getElementById('map-shell');
      const standaloneOpen = Boolean(document.getElementById('aloha-v80-standalone-sheet'));
      const plannerOpen = MapState.sheetSnap !== 'closed' || standaloneOpen;
      const cardOpen = isNativeCardVisible();
      if (shell) shell.classList.toggle('v80-planner-open', plannerOpen);

      const showDock = isMapTabTrulyActive() && !plannerOpen && !cardOpen;
      dock.style.display = showDock ? 'flex' : 'none';
      if (!showDock) {
        drawer.classList.remove('open');
        MapState.activeDockMenu = null;
      }
      // 도크 배지 숫자 동기화
      const planBtn = dock.querySelector('[data-dm="plan"]');
      if (planBtn) {
        const cnt = loadCourses().length;
        planBtn.textContent = `⭐ 내동선${cnt ? `(${cnt})` : ''}`;
      }
    }
    _syncDockFn = syncDockVisibility;

    function renderDock() {
      const isField = MapState.contextMode === 'field';
      const savedCnt = loadCourses().length;
      dock.innerHTML = `
        <div class="v80-dock-seg">
          <button type="button" class="v80-dock-btn ${!MapState.activeDockMenu ? 'active' : ''}" data-dm="explore">📋 목록</button>
          <button type="button" class="v80-dock-btn ${MapState.activeDockMenu === 'drive' ? 'active' : ''}" data-dm="drive">🚗 5대코스</button>
          <button type="button" class="v80-dock-btn ${MapState.activeDockMenu === 'plan' ? 'active' : ''}" data-dm="plan">⭐ 내동선${savedCnt ? `(${savedCnt})` : ''}</button>
        </div>
        <button type="button" class="v80-ctx-btn ${isField ? 'field' : ''}" id="v80-ctx-toggle">${isField ? '🌺 현지' : '🇰🇷 계획'}</button>
      `;

      dock.querySelectorAll('[data-dm]').forEach((b) => {
        b.addEventListener('click', () => {
          const m = b.getAttribute('data-dm');
          if (m === 'explore') {
            MapState.activeDockMenu = null;
            drawer.classList.remove('open');
            const listBtn = document.getElementById('hmap-list-btn');
            if (listBtn) listBtn.click();
            setTimeout(syncDockVisibility, 40);
            return;
          }
          if (MapState.activeDockMenu === m && drawer.classList.contains('open')) {
            MapState.activeDockMenu = null;
            drawer.classList.remove('open');
          } else {
            MapState.activeDockMenu = m;
            renderDockDrawer(m);
            drawer.classList.add('open');
          }
          renderDock();
        });
      });

      dock.querySelector('#v80-ctx-toggle')?.addEventListener('click', () => {
        if (MapState.contextMode === 'field' && !drawer.classList.contains('open')) {
          // 현지 모드에서 드로어가 닫혀있을 때 1탭으로 3초 긴급 퀵바 재오픈
          MapState.activeDockMenu = 'field';
          renderDockDrawer('field');
          drawer.classList.add('open');
          renderDock();
          return;
        }
        MapState.contextMode = MapState.contextMode === 'plan' ? 'field' : 'plan';
        showMiniToast(MapState.contextMode === 'field' ? '🌺 현지 모드: 현재 GPS 길안내 · 3초 긴급 퀵바' : '🇰🇷 계획 모드: 숙소 기준 동선 조립');
        if (MapState.contextMode === 'field') {
          MapState.activeDockMenu = 'field';
          renderDockDrawer('field');
          drawer.classList.add('open');
        } else {
          MapState.activeDockMenu = null;
          drawer.classList.remove('open');
        }
        renderDock();
      });
    }

    function renderDockDrawer(menu) {
      if (menu === 'drive') {
        drawer.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">🚗 오아후 5대 검증 코스 (1탭 실제도로
            <button type="button" class="mr-pill-btn" id="v80-close-dr">닫기</button>
          </div>
          ${DRIVE_PRESETS.map((p) => `
            <button type="button" class="v77-preset-item" data-preset="${p.id}">
              <div><div class="v77-preset-t">${p.title}</div><div class="v77-preset-s">${p.sub} · ${p.stops.length}곳</div></div>
              <span style="font-weight:800;color:var(--mr-accent);">보기 →</span>
            </button>
          `).join('')}
        `;
        drawer.querySelector('#v80-close-dr')?.addEventListener('click', () => { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); });
        drawer.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
          const p = DRIVE_PRESETS.find((x) => x.id === b.getAttribute('data-preset'));
          if (!p) return;
          MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock();
          openStandalonePlanner(p.stops, p.mode, p.mode === 'driving' ? 'round' : 'oneway');
        }));
        return;
      }

      if (menu === 'plan') {
        const list = loadCourses();
        drawer.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">⭐ 저장된 내 동선 (${list.length}개)</strong>
            <button type="button" class="mr-pill-btn" id="v80-close-dr">닫기</button>
          </div>
          ${list.length ? list.map((c) => `
            <div class="v77-preset-item" style="flex-direction:column;align-items:stretch;">
              <span class="v77-preset-t">${c.dateTag} · ${c.stops.map((s) => s.name).join(' → ')}</span>
              <div class="v77-preset-s">${c.distKm}km · 주행 ${c.driveMin}분 · ${c.roundTrip === false ? '도착' : '복귀'} ${c.returnText} (${c.statusLabel})</div>
              <div style="display:flex;gap:5px;margin-top:6px;">
                <button type="button" class="mr-pill-btn map-big" data-open-c="${c.id}">🗺️ 지도에 표시</button>
                <button type="button" class="mr-pill-btn" style="background:#fee500;color:#191919;" data-kakao-c="${c.id}">💬 카톡 복사</button>
                <button type="button" class="mr-pill-btn" data-del-c="${c.id}">🗑️</button>
              </div>
            </div>
          `).join('') : `<div style="padding:14px;text-align:center;color:var(--mr-muted);font-size:12px;">핀을 눌러 묶음을 조립하고 ⭐ 저장해 보세요!</div>`}
        `;
        drawer.querySelector('#v80-close-dr')?.addEventListener('click', () => { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); });
        drawer.querySelectorAll('[data-open-c]').forEach((b) => b.addEventListener('click', () => {
          const c = loadCourses().find((x) => x.id === b.getAttribute('data-open-c'));
          if (c && c.stops) {
            MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock();
            openStandalonePlanner(c.stops, c.travelMode || 'driving', c.roundTrip === false ? 'oneway' : 'round');
          }
        }));
        drawer.querySelectorAll('[data-kakao-c]').forEach((b) => b.addEventListener('click', () => {
          const c = loadCourses().find((x) => x.id === b.getAttribute('data-kakao-c'));
          if (c) copyToClipboard(buildKakaoCourseText(c)).then(() => showMiniToast('💬 카톡 공유용 코스 복사 완료!'));
        }));
        drawer.querySelectorAll('[data-del-c]').forEach((b) => b.addEventListener('click', () => {
          deleteCourse(b.getAttribute('data-del-c')); renderDockDrawer('plan'); renderDock();
        }));
        return;
      }

      if (menu === 'field') {
        const homeUrl = `https://www.google.com/maps/dir/?api=1&destination=${HOME_ANCHOR.lat},${HOME_ANCHOR.lng}&travelmode=driving`;
        drawer.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">🌺 하와이 현지 3초 긴급 퀵바</strong>
            <div style="display:flex;gap:5px;">
              <button type="button" class="mr-pill-btn" id="v80-to-plan">🇰🇷 계획 전환</button>
              <button type="button" class="mr-pill-btn" id="v80-close-dr">닫기</button>
            </div>
          </div>
          <div style="padding:8px 10px;border-radius:10px;background:#fef3c7;color:#92400e;font-size:11.5px;font-weight:700;">
            ⚠️ Aston Sunset 도착 시 주차장 바로 진입 금지 → 프런트 <b>게이트카드($100)</b> 수령 · 높이 6ft(183cm) · 전면주차
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <a class="v77-preset-item" style="text-decoration:none;justify-content:center;font-weight:800;" href="${homeUrl}" target="_blank" rel="noopener noreferrer">🏨 숙소 바로 복귀 ↗</a>
            <button type="button" class="v77-preset-item" style="justify-content:center;font-weight:800;" id="v80-near-restroom">🚽 가까운 화장실A ↗</button>
          </div>
        `;
        drawer.querySelector('#v80-close-dr')?.addEventListener('click', () => { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); });
        drawer.querySelector('#v80-to-plan')?.addEventListener('click', () => {
          MapState.contextMode = 'plan'; MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock();
          showMiniToast('🇰🇷 계획 모드로 전환했습니다');
        });
        drawer.querySelector('#v80-near-restroom')?.addEventListener('click', () => {
          const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
          if (!placesObj || !_leafletMap) return;
          const ctr = _leafletMap.getCenter();
          const list = Object.keys(placesObj).map((id) => ({ id, ...placesObj[id] }))
            .filter((p) => p && p.restroomGrade === 'A')
            .map((p) => ({ ...p, d: haversineM(ctr.lat, ctr.lng, p.lat, p.lng) }))
            .sort((a, b) => a.d - b.d).slice(0, 3);
          if (list.length) {
            MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock();
            const top = list[0];
            showMiniToast(`🚽 가장 가까운 화장실A: ${top.name} (${(top.d / 1000).toFixed(1)}km)`);
            const navUrl = `https://www.google.com/maps/dir/?api=1&destination=${top.lat},${top.lng}&travelmode=driving`;
            global.open(navUrl, '_blank', 'noopener');
          }
        });
      }
    }

    renderDock();
    syncDockVisibility();

    const schedSync = () => requestAnimationFrame(syncDockVisibility);
    const bodyObs = new MutationObserver(schedSync);
    bodyObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    const hmapCard = document.getElementById('hmap-card');
    if (hmapCard) {
      const cardObs = new MutationObserver(schedSync);
      cardObs.observe(hmapCard, { attributes: true, attributeFilter: ['style', 'class'], childList: true });
    }
    const sheetBg = document.getElementById('sheet-bg');
    if (sheetBg) {
      const sheetObs = new MutationObserver(() => {
        schedSync();
        if (sheetBg.classList.contains('open')) setTimeout(injectOfflineCardIntoHelperIfPresent, 30);
      });
      sheetObs.observe(sheetBg, { attributes: true, attributeFilter: ['class'] });
    }
    const sheetBody = document.getElementById('sheet-body');
    if (sheetBody) {
      const sbObs = new MutationObserver(() => {
        if (sheetBody.querySelector('#helper-clock-box')) injectOfflineCardIntoHelperIfPresent();
      });
      sbObs.observe(sheetBody, { childList: true });
    }
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('.bnav-btn, #btn-pass, #btn-calc, #btn-search, #sheet-close, #hmap-card-close')) {
        setTimeout(() => { syncDockVisibility(); injectOfflineCardIntoHelperIfPresent(); }, 60);
      }
    }, true);
    global.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const st = document.getElementById('aloha-v80-standalone-sheet');
        if (st) { clearAllOverlay(); return; }
        if (drawer.classList.contains('open')) { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); }
      }
    });
    global.addEventListener('resize', schedSync);
  }

  function openStandalonePlanner(stops, travelMode, tripMode) {
    const nativeCard = document.getElementById('hmap-card');
    if (nativeCard && nativeCard.style.display !== 'none') nativeCard.style.display = 'none';
    let host = document.getElementById('aloha-v80-standalone-sheet');
    if (!host) {
      host = document.createElement('div');
      host.id = 'aloha-v80-standalone-sheet';
      (document.getElementById('map-shell') || document.body).appendChild(host);
    }
    host.style.display = 'block';
    let panel = host.querySelector('#hmap-v72-panel');
    if (!panel) { panel = document.createElement('div'); panel.id = 'hmap-v72-panel'; host.appendChild(panel); }
    attachSwipeBlockGuard(host);
    MapState.sheetEl = host; MapState.panelEl = panel; MapState.triggerEl = null;
    MapState.stops = stops.map((s) => ({ ...s }));
    MapState.travelMode = travelMode || 'driving';
    MapState.tripMode = tripMode || 'round';
    MapState.sheetSnap = 'half'; MapState.previewSpot = null; MapState.showDateTray = false;
    toggleTopSearchBars(true);
    host.classList.add('hmap-v75-sheet-planner');
    host.classList.remove('snap-peek', 'snap-full');
    panel.style.display = 'flex';
    renderPlannerDock(panel);
    _syncDockFn();
  }

  /* -----------------------------------------------------------------------
   * 6. 스와이프 차단 + 간선도로 + OSRM + 공간 연산 + 3단 바텀시트 (검증 엔진)
   * ----------------------------------------------------------------------- */
  function attachSwipeBlockGuard(sheetEl) {
    if (!sheetEl || sheetEl.dataset.v78SwipeBlocked === '1') return;
    sheetEl.dataset.v78SwipeBlocked = '1';
    let sx = 0, sy = 0, horiz = false;
    sheetEl.addEventListener('touchstart', (e) => {
      if (!e.touches || !e.touches.length) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; horiz = false;
      if (e.target && e.target.closest && e.target.closest('#hmap-v72-panel')) e.stopPropagation();
    }, { capture: true, passive: true });
    sheetEl.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches.length) return;
      const dx = Math.abs(e.touches[0].clientX - sx), dy = Math.abs(e.touches[0].clientY - sy);
      if (dx > 8 && dx > dy) horiz = true;
      if (horiz || (e.target && e.target.closest && e.target.closest('#hmap-v72-panel'))) e.stopPropagation();
    }, { capture: true, passive: true });
    sheetEl.addEventListener('touchend', (e) => {
      if (horiz || (e.target && e.target.closest && e.target.closest('#hmap-v72-panel'))) e.stopPropagation();
      horiz = false;
    }, { capture: true, passive: true });
  }

  function extractMajorOahuRoads(legs, maxRoads) {
    const limit = maxRoads || 3;
    if (!Array.isArray(legs) || !legs.length) return [];
    const INTERSTATES = { 'H-1': 'H-1', 'H-2': 'H-2', 'H-3': 'H-3', 'H-201': 'H-201 Moanalua' };
    const STATE_HWYS = {
      'HI-61': 'HI-61 Pali', 'HI-63': 'HI-63 Likelike', 'HI-72': 'HI-72 Kalanianaʻole',
      'HI-76': 'HI-76', 'HI-78': 'HI-78', 'HI-83': 'HI-83', 'HI-92': 'HI-92 Nimitz',
      'HI-93': 'HI-93 Farrington', 'HI-99': 'HI-99 Kamehameha'
    };
    const NAME_FB = [
      { re: /\b(lunalilo|queen liliuokalani)\b.*freeway/i, key: 'H-1', tier: 1 },
      { re: /\bveterans memorial\b.*freeway/i, key: 'H-2', tier: 1 },
      { re: /\bjohn a\.? burns\b.*freeway/i, key: 'H-3', tier: 1 },
      { re: /\bmoanalua\b.*freeway/i, key: 'H-201', tier: 1 },
      { re: /\bpali\b.*(highway|hwy)/i, key: 'HI-61', tier: 2 },
      { re: /\blikelike\b.*(highway|hwy)/i, key: 'HI-63', tier: 2 },
      { re: /\bkalanianaole\b.*(highway|hwy)/i, key: 'HI-72', tier: 2 },
      { re: /\bkahekili\b.*(highway|hwy)/i, key: 'HI-83', tier: 2 },
      { re: /\bfarrington\b.*(highway|hwy)/i, key: 'HI-93', tier: 2 },
      { re: /\bkamehameha\b.*(highway|hwy)/i, key: 'HI-99', tier: 2 }
    ];
    const WAIKIKI_EX = /\b(kaneloa|paoakalani|paokalani|ala wai|mccully|kuhio|ohua|liliuokalani|lewers|seaside|kapahulu|lemon|date)\b/i;
    const norm = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ʻ‘’'`]/g, '').trim();

    const roadMap = new Map();
    let totalDist = 0, stepIdx = 0;
    legs.forEach((leg) => {
      (leg && leg.steps ? leg.steps : []).forEach((st) => {
        const dist = Number(st.distance) || 0;
        totalDist += dist; stepIdx += 1;
        if (dist <= 0) return;
        const rawRef = st.ref || '', normName = norm(st.name || '');
        let info = null;
        if (rawRef) {
          for (const tk of rawRef.split(/[;,/]+/)) {
            const c = tk.trim().toUpperCase().replace(/\s+/g, ' ');
            const hm = c.match(/\b(?:I[-\s]*)?H[-\s]*(201|1|2|3)\b/);
            if (hm) { const k = `H-${hm[1]}`; info = { key: k, label: INTERSTATES[k] || k, tier: 1 }; break; }
            const him = c.match(/\b(?:HI|ROUTE|SR)[-\s]*(\d{2,4})\b/);
            if (him && !info) { const k = `HI-${him[1]}`; info = { key: k, label: STATE_HWYS[k] || k, tier: 2 }; }
          }
        }
        if (!info && normName) {
          for (const rule of NAME_FB) {
            if (rule.re.test(normName)) {
              info = { key: rule.key, label: (rule.tier === 1 ? INTERSTATES[rule.key] : STATE_HWYS[rule.key]) || rule.key, tier: rule.tier };
              break;
            }
          }
        }
        if (!info || WAIKIKI_EX.test(normName)) return;
        const e = roadMap.get(info.key) || { ...info, distance: 0, wPos: 0, kahekili: 0, kam: 0 };
        e.distance += dist; e.wPos += stepIdx * dist;
        if (info.key === 'HI-83') {
          if (/kahekili/i.test(normName)) e.kahekili += dist;
          else if (/kamehameha/i.test(normName)) e.kam += dist;
        }
        roadMap.set(info.key, e);
      });
    });
    if (roadMap.has('HI-83')) {
      const h83 = roadMap.get('HI-83');
      if (h83.kahekili > 0 || h83.kam > 0) h83.label = h83.kahekili >= h83.kam ? 'HI-83 Kahekili' : 'HI-83 Kamehameha';
    }
    const W = { 1: 3.0, 2: 2.5 }, minD = Math.min(350, totalDist * 0.04);
    const chosen = Array.from(roadMap.values())
      .filter((x) => x.distance >= minD)
      .map((x) => ({ ...x, score: x.distance * (W[x.tier] || 1), avgPos: x.wPos / x.distance }))
      .sort((a, b) => b.score - a.score).slice(0, limit);
    return chosen.sort((a, b) => a.avgPos - b.avgPos).map((x) => x.label);
  }

  function decodePolyline(str, precision) {
    if (!str || typeof str !== 'string') return [];
    const factor = Math.pow(10, precision || 5);
    let idx = 0, lat = 0, lng = 0; const out = [];
    while (idx < str.length) {
      let b, shift = 0, res = 0;
      do { b = str.charCodeAt(idx++) - 63; res |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lat += (res & 1) ? ~(res >> 1) : (res >> 1);
      shift = 0; res = 0;
      do { b = str.charCodeAt(idx++) - 63; res |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lng += (res & 1) ? ~(res >> 1) : (res >> 1);
      out.push([lat / factor, lng / factor]);
    }
    return out;
  }

  function makeCacheKey(stops, mode) {
    return `${CACHE_PREFIX}${mode}_${stops.map((s) => `${Number(s.lat).toFixed(4)},${Number(s.lng).toFixed(4)}`).join('|')}`;
  }
  function readCache(key) {
    try { const o = JSON.parse(global.localStorage.getItem(key) || 'null'); return o && o.encodedPath ? o : null; }
    catch (_) { return null; }
  }
  function writeCache(key, payload) {
    try {
      const keys = Object.keys(global.localStorage).filter((k) => k.startsWith(CACHE_PREFIX));
      if (keys.length >= CACHE_MAX) { keys.sort(); global.localStorage.removeItem(keys[0]); }
      global.localStorage.setItem(key, JSON.stringify({ ...payload, savedAt: Date.now() }));
    } catch (_) {}
  }

  async function resolveRealRoadRoute(stops, mode, externalSignal) {
    const travelMode = mode === 'walking' ? 'walking' : 'driving';
    if (!Array.isArray(stops) || stops.length < 2) {
      return { coords: [], legs: [], roads: [], totalDistM: 0, totalDurSec: 0, isRealRoad: false };
    }
    const cacheKey = makeCacheKey(stops, travelMode);
    const cached = readCache(cacheKey);
    if (cached) {
      return {
        coords: decodePolyline(cached.encodedPath, 5), encodedPath: cached.encodedPath,
        legs: cached.legs || [], roads: cached.roads || [],
        totalDistM: cached.totalDistM || 0, totalDurSec: cached.totalDurSec || 0, isRealRoad: true
      };
    }

    if (typeof navigator === 'undefined' || navigator.onLine !== false) {
      const profile = travelMode === 'walking' ? 'foot' : 'driving';
      const coordStr = stops.map((s) => `${s.lng},${s.lat}`).join(';');
      const url = `${OSRM_BASE}/${profile}/${coordStr}?overview=simplified&geometries=polyline&steps=true`;
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), OSRM_TIMEOUT_MS) : null;
      if (externalSignal && ctrl) externalSignal.addEventListener('abort', () => ctrl.abort(), { once: true });

      try {
        const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
        if (timer) clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (data && data.code === 'Ok' && data.routes && data.routes[0]) {
            const r = data.routes[0];
            const roads = extractMajorOahuRoads(r.legs, 3);
            const legs = (r.legs || []).map((leg, i) => {
              const legCoords = [];
              (leg.steps || []).forEach((st) => {
                if (st.geometry) decodePolyline(st.geometry, 5).forEach((pt) => legCoords.push(pt));
              });
              return {
                index: i, from: stops[i] ? stops[i].name : `#${i + 1}`, to: stops[i + 1] ? stops[i + 1].name : `#${i + 2}`,
                distanceM: Math.round(leg.distance), driveMin: Math.max(1, Math.round(leg.duration / 60)),
                coords: legCoords.length >= 2 ? legCoords : [[stops[i].lat, stops[i].lng], [stops[i + 1].lat, stops[i + 1].lng]]
              };
            });
            const cachePayload = {
              encodedPath: r.geometry,
              legs: legs.map((l) => ({ index: l.index, from: l.from, to: l.to, distanceM: l.distanceM, driveMin: l.driveMin, coords: l.coords.filter((_, idx) => idx === 0 || idx === l.coords.length - 1 || idx % 3 === 0) })),
              roads, totalDistM: Math.round(r.distance), totalDurSec: Math.round(r.duration)
            };
            writeCache(cacheKey, cachePayload);
            return { coords: decodePolyline(r.geometry, 5), legs, roads, totalDistM: cachePayload.totalDistM, totalDurSec: cachePayload.totalDurSec, isRealRoad: true };
          }
        }
      } catch (_) { if (timer) clearTimeout(timer); }
    }

    let estDistM = 0; const estLegs = [];
    for (let i = 0; i < stops.length - 1; i++) {
      const d = haversineM(stops[i].lat, stops[i].lng, stops[i + 1].lat, stops[i + 1].lng) * 1.3;
      estDistM += d;
      estLegs.push({
        index: i, from: stops[i].name, to: stops[i + 1].name,
        distanceM: Math.round(d), driveMin: Math.max(2, Math.round((d / 1000) * (mode === 'walking' ? 14 : 1.45))),
        coords: [[stops[i].lat, stops[i].lng], [stops[i + 1].lat, stops[i + 1].lng]]
      });
    }
    return { coords: stops.map((s) => [s.lat, s.lng]), legs: estLegs, roads: [], totalDistM: Math.round(estDistM), totalDurSec: Math.round((estDistM / 1000) * (mode === 'walking' ? 840 : 88)), isRealRoad: false };
  }

  function haversineM(lat1, lng1, lat2, lng2) {
    const R = 6371000, dLat = ((lat2 - lat1) * Math.PI) / 180, dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  function ccw(A, B, C) { return (C[1] - A[1]) * (B[0] - A[0]) > (B[1] - A[1]) * (C[0] - A[0]); }
  function segIntersect(A, B, C, D) { return ccw(A, C, D) !== ccw(B, C, D) && ccw(A, B, C) !== ccw(A, B, D); }
  function crossesMountainBarrier(pA, pB) {
    for (const ridge of Object.values(BARRIER_RIDGES)) {
      for (let i = 0; i < ridge.length - 1; i++) if (segIntersect(pA, pB, ridge[i], ridge[i + 1])) return true;
    }
    return false;
  }
  function projectOahu(lat, lng) { return { x: (lng - OAHU_REF_LNG) * M_PER_LNG, y: (lat - OAHU_REF_LAT) * M_PER_LAT }; }
  function buildRouteIndex(routeCoords) {
    const pts = routeCoords.map(([lat, lng]) => projectOahu(lat, lng));
    const cumDist = new Float64Array(pts.length), segLen = new Float64Array(Math.max(0, pts.length - 1));
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < pts.length; i++) {
      const { x, y } = pts[i];
      if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (i > 0) { segLen[i - 1] = Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y); cumDist[i] = cumDist[i - 1] + segLen[i - 1]; }
    }
    return { pts, cumDist, segLen, totalDistM: cumDist[pts.length - 1] || 0, bbox: { minX, maxX, minY, maxY } };
  }
  function matchesCat(pl, catFilter) {
    if (!pl) return false;
    if (catFilter === 'all') return true;
    const c = (pl.cat || '').toLowerCase();
    const tags = Array.isArray(pl.tags) ? pl.tags : [];
    if (catFilter === 'indoor') return c === 'indoor' || tags.includes('indoor') || pl.shade === true || Boolean(pl.indoor);
    if (catFilter === 'explore') return ['explore', 'momkids', 'beach', 'culture', 'view'].includes(c);
    if (catFilter === 'food') return ['dining', 'food', 'mart', 'shopping', 'cafe'].includes(c);
    if (catFilter === 'utility') return ['parking', 'mart', 'anchor'].includes(c) || pl.restroomGrade === 'A';
    return true;
  }

  function scoreSpotV80(cand, catFilter, existingCats, isMidRoute) {
    const m = cand.extraMin;
    // 완화된 우회 페널티 (도심 초근접 독점 방지)
    const detourPen = Math.min(m, 3) * 1.5 + Math.max(0, Math.min(m - 3, 5)) * 2.5 + Math.max(0, m - 8) * 4.5;
    // 현실화된 진입 방향 가중치
    const turnBonus = cand.turnType === 'out_right' ? 6 : (cand.turnType === 'ret_right' ? 2 : -4);
    // 편도 진행률 종형 보너스 (중반 45–75% 최대 +16, 출발 초반 <28% 최대 -12)
    let progBonus = 0;
    if (isMidRoute && typeof cand.progress === 'number') {
      const p = cand.progress;
      progBonus = 16 * Math.exp(-Math.pow(p - 0.58, 2) / (2 * 0.22 * 0.22)) - 12 * Math.max(0, 1 - p / 0.28);
    }
    const c = (cand.place.cat || '').toLowerCase();
    const catBonus = ['explore', 'momkids'].includes(c) ? 8 : (['dining', 'food'].includes(c) ? 6 : 2);
    const rrBonus = cand.place.restroomGrade === 'A' ? (catFilter === 'utility' ? 14 : 5) : 0;
    const compBonus = existingCats.has(c) ? -4 : (cand.place.quickStop ? 6 : 3);
    return Math.round(50 - detourPen + turnBonus + progBonus + catBonus + rrBonus + compBonus);
  }

  function projectToIndex(idx, routeCoords, lat, lng) {
    if (!idx || !idx.pts || idx.pts.length < 2 || !routeCoords || routeCoords.length < 2) return null;
    const { x: px, y: py } = projectOahu(lat, lng);
    let bestSq = Infinity, bestAlong = 0, bestCross = 0, bestPt = routeCoords[0];
    for (let i = 0; i < idx.pts.length - 1; i++) {
      const ax = idx.pts[i].x, ay = idx.pts[i].y, bx = idx.pts[i + 1].x, by = idx.pts[i + 1].y;
      const dx = bx - ax, dy = by - ay, lenSq = dx * dx + dy * dy;
      let t = lenSq > 0 ? ((px - ax) * dx + (py - ay) * dy) / lenSq : 0;
      t = t < 0 ? 0 : (t > 1 ? 1 : t);
      const cx = ax + t * dx, cy = ay + t * dy;
      const dSq = (px - cx) * (px - cx) + (py - cy) * (py - cy);
      // 엄격 부등호(<)로 후반 세그먼트 하이재킹 방지
      if (dSq < bestSq) {
        bestSq = dSq;
        bestAlong = idx.cumDist[i] + (idx.segLen[i] || Math.sqrt(lenSq)) * t;
        bestCross = dx * (py - ay) - dy * (px - ax);
        const cA = routeCoords[i], cB = routeCoords[i + 1];
        bestPt = [cA[0] + (cB[0] - cA[0]) * t, cA[1] + (cB[1] - cA[1]) * t];
      }
    }
    return { minDistM: Math.sqrt(bestSq), alongRouteM: bestAlong, cross: bestCross, closestLatLng: bestPt };
  }

  function findSmartCandidates(routeRes, fullStops, excludeIds, catFilter, isRound) {
    const placesObj = (global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places) || {};
    const legs = (routeRes && Array.isArray(routeRes.legs) && routeRes.legs.length) ? routeRes.legs : null;

    // 왕복 시 가는 길(outbound)과 돌아오는 길(return) 폴리라인 분리!
    let outCoords = (routeRes && routeRes.coords) || [];
    let retCoords = null;
    if (legs) {
      if (isRound && legs.length >= 2) {
        outCoords = [];
        legs.slice(0, -1).forEach((lg) => { if (lg.coords) lg.coords.forEach((c) => outCoords.push(c)); });
        retCoords = legs[legs.length - 1].coords || null;
      } else {
        outCoords = [];
        legs.forEach((lg) => { if (lg.coords) lg.coords.forEach((c) => outCoords.push(c)); });
      }
      if (outCoords.length < 2) outCoords = (routeRes && routeRes.coords) || [];
    }

    const outIdx = buildRouteIndex(outCoords);
    const retIdx = retCoords && retCoords.length >= 2 ? buildRouteIndex(retCoords) : null;
    const oneWayM = outIdx ? outIdx.totalDistM : 0;

    const CORRIDOR_R = MapState.corridorRadiusM || 2200;
    const NEARBY_R = 12000;
    const startCutM = Math.max(2500, Math.min(5500, oneWayM * 0.16));
    const endCutM = Math.min(2000, oneWayM * 0.07);

    const existingCats = new Set(fullStops.map((s) => (s.cat || '').toLowerCase()));
    const tailPlace = fullStops.length >= 2
      ? (isRound && fullStops.length >= 3 ? fullStops[fullStops.length - 2] : fullStops[fullStops.length - 1])
      : fullStops[0];

    const rawCorridor = [];
    const nearby = [];

    Object.keys(placesObj).forEach((id) => {
      if (excludeIds.has(id) || id === HOME_ANCHOR.id) return;
      const pl = placesObj[id];
      if (!pl || !Number.isFinite(pl.lat) || !Number.isFinite(pl.lng)) return;
      if (!matchesCat(pl, catFilter)) return;

      const dHome = haversineM(HOME_ANCHOR.lat, HOME_ANCHOR.lng, pl.lat, pl.lng);

      // 1) 목적지 근처 20분 (산맥 장벽 필터 적용)
      if (tailPlace && dHome > 2500) {
        const dTail = haversineM(tailPlace.lat, tailPlace.lng, pl.lat, pl.lng);
        if (dTail <= NEARBY_R && !crossesMountainBarrier([tailPlace.lat, tailPlace.lng], [pl.lat, pl.lng])) {
          const driveMin = Math.max(2, Math.round((dTail * 1.32) / 680));
          if (driveMin <= 20) {
            const nTags = [];
            if (pl.restroomGrade === 'A') nTags.push('화장실 A');
            if ((pl.tags || []).includes('indoor') || pl.shade === true) nTags.push('실내');
            if (pl.quickStop) nTags.push('잠깐 들르기');
            const cand = {
              id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
              restroomGrade: pl.restroomGrade || '', place: pl, kind: 'nearby',
              driveMin, extraMin: driveMin, distM: Math.round(dTail),
              rightSide: true, side: 'right', turnType: 'out_right', turnLabel: '근처 스팟',
              zone: 'near', progress: 1, tags: nTags, score: 0
            };
            cand.score = scoreSpotV80(cand, catFilter, existingCats, false);
            nearby.push(cand);
          }
        }
      }

      // 2) 가는 길 경유지 (편도 폴리라인 기준 + 코올라우 산맥 차단 + 진행률 균형)
      if (outIdx && oneWayM > 3000 && dHome > startCutM) {
        const outHit = projectToIndex(outIdx, outCoords, pl.lat, pl.lng);
        if (!outHit || outHit.minDistM > CORRIDOR_R) return;
        if (outHit.alongRouteM < startCutM || outHit.alongRouteM > oneWayM - endCutM) return;
        if (tailPlace && haversineM(tailPlace.lat, tailPlace.lng, pl.lat, pl.lng) <= endCutM) return;
        // 산맥 능선을 가로지르는 오매칭 차단
        if (crossesMountainBarrier(outHit.closestLatLng, [pl.lat, pl.lng])) return;

        const outRight = outHit.cross < 0;
        let turnType = outRight ? 'out_right' : 'left';
        let turnLabel = outRight ? '가는길 우회전' : '좌회전 진입';
        if (!outRight && retIdx) {
          const retHit = projectToIndex(retIdx, retCoords, pl.lat, pl.lng);
          if (retHit && retHit.minDistM <= CORRIDOR_R && retHit.cross < 0) {
            turnType = 'ret_right';
            turnLabel = '복귀길 우회전';
          }
        }

        const isEasy = turnType !== 'left';
        const extraDistM = outHit.minDistM * 2 * (isEasy ? 1.25 : 1.45);
        const extraMin = Math.max(2, Math.round(extraDistM / 560 + (isEasy ? 1.5 : 3.0)));
        if (extraMin > 16) return;

        const progress = Math.max(0, Math.min(1, outHit.alongRouteM / oneWayM));
        const zone = progress < 0.30 ? 'early' : (progress < 0.78 ? 'mid' : 'late');
        const cTags = [turnLabel];
        if (zone === 'mid') cTags.push('중반 핵심');
        else if (zone === 'early') cTags.push('출발 초반');
        if (pl.restroomGrade === 'A') cTags.push('화장실 A');
        if ((pl.tags || []).includes('indoor') || pl.shade === true) cTags.push('실내');
        const cand = {
          id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
          restroomGrade: pl.restroomGrade || '', place: pl, kind: 'corridor',
          driveMin: extraMin, extraMin, distM: Math.round(outHit.minDistM),
          alongRouteM: Math.round(outHit.alongRouteM), progress, zone,
          rightSide: isEasy, side: isEasy ? 'right' : 'left', turnType, turnLabel,
          tags: cTags, score: 0
        };
        cand.score = scoreSpotV80(cand, catFilter, existingCats, true);
        rawCorridor.push(cand);
      }
    });

    // 3구간 균형 슬롯 배치: 중반 핵심(1–3 우선, 최대 6) → 도착지 접근(최대 4) → 출발 초반(최대 2)
    const mid = rawCorridor.filter((x) => x.zone === 'mid').sort((a, b) => b.score - a.score);
    const late = rawCorridor.filter((x) => x.zone === 'late').sort((a, b) => b.score - a.score);
    const early = rawCorridor.filter((x) => x.zone === 'early').sort((a, b) => b.score - a.score);

    const balanced = [
      ...mid.slice(0, 3),
      ...late.slice(0, 2),
      ...mid.slice(3, 6),
      ...late.slice(2, 4),
      ...early.slice(0, 2)
    ].slice(0, 12);

    nearby.sort((a, b) => b.score - a.score);
    return { corridor: balanced, nearby: nearby.slice(0, 12) };
  }

  function optimizeStopOrder(stops) {
    if (stops.length <= 2) return stops;
    const rem = [...stops], ordered = []; let cur = HOME_ANCHOR;
    while (rem.length) {
      let bestI = 0, bestD = Infinity;
      for (let i = 0; i < rem.length; i++) {
        const d = haversineM(cur.lat, cur.lng, rem[i].lat, rem[i].lng);
        if (d < bestD) { bestD = d; bestI = i; }
      }
      cur = rem.splice(bestI, 1)[0]; ordered.push(cur);
    }
    return ordered;
  }

  function evaluateTimeBudget(departMin, legs, stopCount, isRoundTrip) {
    const legMins = (legs && legs.length) ? legs.map((l) => l.driveMin || 15) : [30];
    const oneWayDrive = legMins.reduce((a, b) => a + b, 0);
    const totalDrive = oneWayDrive;
    const maxStretchMin = Math.max(...legMins);
    const dwellMin = stopCount * 55, bufferMin = stopCount * 10;
    const retMin = departMin + totalDrive + dwellMin + bufferMin;
    const margin = SUNSET_MIN - retMin, avail = Math.max(60, SUNSET_MIN - departMin);
    const hh = String(Math.floor(retMin / 60) % 24).padStart(2, '0');
    const mm = String(retMin % 60).padStart(2, '0');
    let status = { cls: 'safe', label: '여유 ☀️' };
    if (margin < 0) status = { cls: 'over', label: '초과 🌅' };
    else if (margin < 60) status = { cls: 'tight', label: '빠듯 ⚠️' };
    return {
      returnText: `${hh}:${mm}`, totalDrive, dwellMin, status,
      driveRatio: Math.min(100, Math.round((totalDrive / avail) * 100)),
      stayRatio: Math.min(100, Math.round(((dwellMin + bufferMin) / avail) * 100)),
      maxStretchMin, needsRestroom: maxStretchMin >= 40
    };
  }

  function buildGoogleMapsUrl(userStops, isRoundTrip, travelMode) {
    if (!userStops.length) return '#';
    const fmt = (s) => `${Number(s.lat).toFixed(6)},${Number(s.lng).toFixed(6)}`;
    const origin = fmt(HOME_ANCHOR);
    const dest = isRoundTrip ? origin : fmt(userStops[userStops.length - 1]);
    const wps = (isRoundTrip ? userStops : userStops.slice(0, -1)).slice(0, 9).map(fmt);
    const p = new URLSearchParams({ api: '1', origin, destination: dest, travelmode: travelMode === 'walking' ? 'walking' : 'driving' });
    if (wps.length) p.set('waypoints', wps.join('|'));
    return `https://www.google.com/maps/dir/?${p.toString()}`;
  }

  function buildKakaoCourseText(course) {
    const fmtMin = (m) => m >= 60 ? `${Math.floor(m / 60)}시간 ${m % 60 ? `${m % 60}분` : ''}`.trim() : `${m}분`;
    return [
      `🌴 [Aloha 2026] ${course.dateTag || '후보'} 드라이브 코스`,
      `📍 ${course.stops.map((s) => s.name).join(' → ')}`, '',
      '🗺️ 이동 순서',
      `  출발. 🏠 숙소(Aston Sunset · 6ft↓ 주의)`,
      ...course.stops.map((s, i) => `  ${i + 1}. ${s.name}`),
      ...(course.roundTrip ? ['  복귀. 🏠 숙소(Aston Sunset)'] : []), '',
      `🚗 ${course.roundTrip ? '왕복' : '편도'} 주행: 약 ${fmtMin(course.driveMin)} · ${course.distKm}km`,
      `🌅 ${course.departText} 출발 → 복귀 약 ${course.returnText} (${course.statusLabel})`, '',
      '🧭 구글맵 전체 경로 열기', course.gmapsUrl
    ].join('\n');
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.cssText = 'position:fixed;top:-9999px;opacity:0;';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta); return ok;
  }
  function loadCourses() {
    try { return JSON.parse(global.localStorage.getItem(COURSE_STORAGE_KEY) || '[]') || []; }
    catch (_) { return []; }
  }
  function saveCourse(course) {
    const list = loadCourses();
    list.unshift({ id: 'c_' + Date.now(), ...course });
    try { global.localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(list.slice(0, 15))); } catch (_) {}
    return list;
  }
  function deleteCourse(id) {
    const next = loadCourses().filter((c) => c.id !== id);
    try { global.localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(next)); } catch (_) {}
    return next;
  }

  let _fetchCtrl = null;
  let _ghostCtrl = null;

  function toggleTopSearchBars(hide) {
    const shell = document.getElementById('map-shell');
    if (shell) shell.classList.toggle('v80-planner-open', Boolean(hide));
    MapState.hiddenTopNodes = [];
  }

  function applySheetSnapVisual() {
    if (!MapState.sheetEl) return;
    MapState.sheetEl.classList.toggle('snap-peek', MapState.sheetSnap === 'peek');
    MapState.sheetEl.classList.toggle('snap-full', MapState.sheetSnap === 'full');
    if (MapState.panelEl) renderCurrentPanelView();
  }

  function clearGhostPreview() {
    if (_ghostCtrl) { try { _ghostCtrl.abort(); } catch (_) {} _ghostCtrl = null; }
    if (_ghostGroup) { try { _ghostGroup.clearLayers(); } catch (_) {} }
    MapState.previewSpot = null;
  }

  function clearAllOverlay() {
    clearGhostPreview();
    if (_fetchCtrl) { try { _fetchCtrl.abort(); } catch (_) {} _fetchCtrl = null; }
    if (_overlayGroup) { try { _overlayGroup.clearLayers(); } catch (_) {} }
    MapState.hiddenSheetNodes.forEach((el) => el.classList.remove('hmap-v75-hidden'));
    MapState.hiddenSheetNodes = [];
    if (MapState.sheetEl) {
      MapState.sheetEl.classList.remove('hmap-v75-sheet-planner', 'snap-peek', 'snap-full');
    }
    const stSheet = typeof document !== 'undefined' && document.getElementById('aloha-v80-standalone-sheet');
    if (stSheet) stSheet.remove();
    MapState.sheetSnap = 'closed';
    MapState.showDateTray = false;
    MapState.sheetEl = null;
    MapState.panelEl = null;
    toggleTopSearchBars(false);
    _syncDockFn();
  }

  function drawOverlayOnMap(fullStops, routeRes, highlightSpots) {
    if (!_leafletMap || !global.L) return;
    ensureRoutePanes(_leafletMap);
    const L = global.L;
    if (!_overlayGroup) _overlayGroup = L.layerGroup().addTo(_leafletMap);
    _overlayGroup.clearLayers();

    const isDark = (document.body.classList.contains('dark-mode') || document.documentElement.getAttribute('data-theme') === 'dark');
    const isRound = MapState.tripMode === 'round';
    const legs = (routeRes && routeRes.legs && routeRes.legs.length) ? routeRes.legs : null;
    const allCoords = (routeRes && routeRes.coords) || fullStops.map((s) => [s.lat, s.lng]);
    const lineOpts = { pane: ROUTE_PANE, renderer: _routeRenderer || undefined, interactive: false, lineCap: 'round', lineJoin: 'round', _v78Own: true };

    if (legs && legs.every((l) => l.coords && l.coords.length >= 2)) {
      legs.forEach((leg, i) => {
        const isRet = isRound && i === legs.length - 1;
        L.polyline(leg.coords, { ...lineOpts, color: isDark ? '#0f172a' : '#ffffff', weight: isRet ? 7 : 9, opacity: 0.92 }).addTo(_overlayGroup);
        L.polyline(leg.coords, {
          ...lineOpts, color: isRet ? '#6d5bd0' : (isDark ? '#38bdf8' : '#0b5fff'),
          weight: isRet ? 4 : 5.5, opacity: 0.96, dashArray: isRet ? '7, 8' : null
        }).addTo(_overlayGroup);
        if (i < 2 || isRet) {
          const mid = leg.coords[Math.floor(leg.coords.length / 2)];
          if (mid && leg.driveMin) {
            L.marker(mid, {
              pane: BADGE_PANE, interactive: false,
              icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mr-leg-pill ${isRet ? 'ret' : 'out'}">${isRet ? '↩ ' : ''}${leg.driveMin}분</div>` })
            }).addTo(_overlayGroup);
          }
        }
      });
    } else {
      L.polyline(allCoords, { ...lineOpts, color: isDark ? '#0f172a' : '#ffffff', weight: 9, opacity: 0.92 }).addTo(_overlayGroup);
      L.polyline(allCoords, { ...lineOpts, color: isDark ? '#38bdf8' : '#0b5fff', weight: 5.5, opacity: 0.96, dashArray: (routeRes && routeRes.isRealRoad) ? null : '6, 8' }).addTo(_overlayGroup);
    }

    const uniqueStops = [HOME_ANCHOR, ...MapState.stops];
    uniqueStops.forEach((st, idx) => {
      const isHome = idx === 0;
      const bg = isHome ? '#0f172a' : (idx === uniqueStops.length - 1 ? '#d93025' : '#0f766e');
      L.marker([st.lat, st.lng], {
        icon: L.divIcon({ className: '', iconSize: [26, 26], iconAnchor: [13, 13], html: `<div class="mr-pin" style="background:${bg}">${isHome ? '🏠' : idx}</div>` }),
        zIndexOffset: 700
      }).bindTooltip(st.name, { direction: 'top', offset: [0, -12] }).addTo(_overlayGroup);
    });

    (highlightSpots || []).slice(0, 10).forEach((sp) => {
      const isPrev = MapState.previewSpot && MapState.previewSpot.id === sp.id;
      const color = MapState.subTab === 'corridor' ? '#ea580c' : '#7c3aed';
      const mk = L.marker([sp.lat, sp.lng], {
        icon: L.divIcon({ className: '', iconSize: [22, 22], iconAnchor: [11, 11], html: `<div class="mr-pin ${isPrev ? 'pulse' : ''}" style="background:${color};width:22px;height:22px;font-size:10px;">★</div>` }),
        zIndexOffset: isPrev ? 950 : 400
      }).addTo(_overlayGroup);
      mk.on('click', (ev) => {
        L.DomEvent.stopPropagation(ev);
        const popNode = document.createElement('div');
        popNode.className = 'mr-pop';
        popNode.innerHTML = `
          <div class="mr-pop-t">${sp.name}</div>
          <div class="mr-pop-m">${sp.extraMin ? `우회 +${sp.extraMin}분` : `목적지 차 약 ${sp.driveMin}분`} ${(sp.tags || []).join(' · ')}</div>
          <button type="button" class="mr-pop-b">+ 경유지에 담기</button>
        `;
        popNode.querySelector('.mr-pop-b').addEventListener('click', (ce) => {
          ce.stopPropagation(); _leafletMap.closePopup(); addStopAndRefresh(sp);
        });
        mk.unbindPopup().bindPopup(popNode, { closeButton: false, offset: [0, -10] }).openPopup();
        showGhostDetourPreview(sp);
      });
    });

    try {
      const bnd = L.latLngBounds(allCoords);
      const isPc = document.body.classList.contains('pc-mode') && global.innerWidth >= 1024;
      const mapH = (_leafletMap.getSize && _leafletMap.getSize().y) || global.innerHeight;
      const topPad = isPc ? 52 : 128;
      const rawBottom = isPc ? 52 : (MapState.sheetSnap === 'peek' ? 96 : Math.round(mapH * 0.44));
      const bottomPad = Math.min(rawBottom, Math.max(40, mapH - topPad - 120));
      _leafletMap.fitBounds(bnd, { paddingTopLeft: isPc ? [420, topPad] : [22, topPad], paddingBottomRight: [22, bottomPad], maxZoom: 14 });
    } catch (_) {}
  }

  async function showGhostDetourPreview(spot) {
    if (!_leafletMap || !global.L || !spot) return;
    ensureRoutePanes(_leafletMap);
    const L = global.L;
    if (!_ghostGroup) _ghostGroup = L.layerGroup().addTo(_leafletMap);
    _ghostGroup.clearLayers();
    if (_ghostCtrl) { try { _ghostCtrl.abort(); } catch (_) {} }
    _ghostCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;

    MapState.previewSpot = spot;
    const fullTest = [HOME_ANCHOR, ...optimizeStopOrder([...MapState.stops, spot])];
    const gOpts = { pane: ROUTE_PANE, renderer: _routeRenderer || undefined, interactive: false, _v78Own: true };

    L.polyline(fullTest.map((s) => [s.lat, s.lng]), { ...gOpts, color: '#ea580c', weight: 4.5, dashArray: '8, 8', className: 'mr-ghost-line' }).addTo(_ghostGroup);
    L.marker([spot.lat, spot.lng], {
      pane: BADGE_PANE, interactive: false,
      icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mr-leg-pill ghost" style="margin-top:-26px;">${spot.extraMin ? `+${spot.extraMin}분` : `차 ${spot.driveMin}분`}</div>` })
    }).addTo(_ghostGroup);

    const res = await resolveRealRoadRoute(fullTest, MapState.travelMode, _ghostCtrl ? _ghostCtrl.signal : undefined);
    if (!MapState.previewSpot || MapState.previewSpot.id !== spot.id) return;
    if (res && res.coords && res.coords.length >= 2) {
      _ghostGroup.clearLayers();
      L.polyline(res.coords, { ...gOpts, color: '#ffffff', weight: 7.5, opacity: 0.85 }).addTo(_ghostGroup);
      L.polyline(res.coords, { ...gOpts, color: '#ea580c', weight: 4.5, dashArray: '8, 8', className: 'mr-ghost-line' }).addTo(_ghostGroup);
      L.marker([spot.lat, spot.lng], {
        pane: BADGE_PANE, interactive: false,
        icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mr-leg-pill ghost" style="margin-top:-26px;">${spot.extraMin ? `+${spot.extraMin}분 우회` : `차 ${spot.driveMin}분`}</div>` })
      }).addTo(_ghostGroup);
    }
  }

  function addStopAndRefresh(sp) {
    if (!sp || MapState.stops.some((s) => s.id === sp.id)) return;
    clearGhostPreview();
    MapState.stops.push(sp);
    MapState.stops = optimizeStopOrder(MapState.stops);
    showMiniToast(`+ "${sp.name}" 경유지에 담았습니다`);
    renderPlannerDock(MapState.panelEl);
  }

  function refilterCandidatesOnly(panelEl) {
    if (!MapState.lastRoute) { renderPlannerDock(panelEl); return; }
    const isRound = MapState.tripMode === 'round';
    const fullStops = isRound ? [HOME_ANCHOR, ...MapState.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...MapState.stops];
    const excludeIds = new Set([HOME_ANCHOR.id, ...MapState.stops.map((s) => s.id)]);
    const cands = findSmartCandidates(MapState.lastRoute, fullStops, excludeIds, MapState.catFilter, isRound);
    MapState.corridorSpots = cands.corridor;
    MapState.nearbySpots = cands.nearby;
    drawOverlayOnMap(fullStops, MapState.lastRoute, MapState.subTab === 'corridor' ? cands.corridor : cands.nearby);
    renderCurrentPanelView();
  }

  function renderCurrentPanelView() {
    const panelEl = MapState.panelEl;
    if (!panelEl || !MapState.lastRoute || !MapState.stops.length) return;
    const _prevCards = panelEl.querySelector('.mr-cards');
    const _prevSL = _prevCards ? _prevCards.scrollLeft : 0;
    const isRound = MapState.tripMode === 'round', routeRes = MapState.lastRoute;
    const km = (routeRes.totalDistM / 1000).toFixed(1);
    const durMin = Math.max(1, Math.round(routeRes.totalDurSec / 60));
    const budget = evaluateTimeBudget(MapState.departMin, routeRes.legs, MapState.stops.length, isRound);
    const gmapsUrl = buildGoogleMapsUrl(MapState.stops, isRound, MapState.travelMode);

    if (MapState.sheetSnap === 'peek') {
      panelEl.innerHTML = `
        <div class="mr-peek-bar">
          <div class="mr-peek-info" id="mr-expand-dock">
            <div class="mr-peek-chev">▲</div>
            <div style="min-width:0;">
              <div class="mr-peek-title">${MapState.stops[0].name}${MapState.stops.length > 1 ? ` 외 ${MapState.stops.length - 1}곳` : ''} · ${km}km</div>
              <div class="mr-peek-sub">복귀 ${budget.returnText} (${budget.status.label}) · 핀 탭해 담기</div>
            </div>
          </div>
          <a class="mr-nav-btn" style="flex:0 0 auto;height:36px;padding:0 11px;font-size:12px;" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">길안내(${MapState.stops.length + 1}) ↗</a>
          <button type="button" class="mr-pill-btn" id="mr-close-planner">✕</button>
        </div>
      `;
      panelEl.querySelector('#mr-expand-dock')?.addEventListener('click', () => { MapState.sheetSnap = 'half'; applySheetSnapVisual(); });
      panelEl.querySelector('#mr-close-planner')?.addEventListener('click', () => {
        clearAllOverlay(); panelEl.style.display = 'none';
        if (MapState.triggerEl) MapState.triggerEl.style.display = 'flex';
      });
      return;
    }

    const activeList = MapState.subTab === 'corridor' ? MapState.corridorSpots : MapState.nearbySpots;
    const bundlePicks = [...MapState.nearbySpots, ...MapState.corridorSpots]
      .filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i).slice(0, 2);

    const roadsHtml = (routeRes.roads && routeRes.roads.length)
      ? routeRes.roads.map((r) => `<span class="mr-road-tag">${r}</span>`).join('<span class="mr-arrow">→</span>')
      : `<span class="mr-road-tag">${routeRes.isRealRoad ? '실제도로' : '오프라인 추정'} ${km}km</span>`;

    const stripChipsHtml = [
      `<span class="mr-stop-chip home">🏠 숙소</span>`,
      ...MapState.stops.map((s, i) => `
        <span class="mr-arrow">→</span>
        <span class="mr-stop-chip">
          <span>${i + 1}.</span><span class="mr-stop-name" title="${s.name}">${s.name}</span>
          ${MapState.stops.length > 1 ? `<button type="button" class="mr-stop-x" data-rm-stop="${s.id}">×</button>` : ''}
        </span>
      `),
      ...(MapState.previewSpot ? [`<span class="mr-arrow">→</span><span class="mr-stop-chip ghost">+ ${MapState.previewSpot.name.slice(0, 6)}</span>`] : []),
      ...(isRound ? [`<span class="mr-arrow">→</span><span class="mr-stop-chip" style="opacity:0.65;">↩숙소</span>`] : [])
    ].join('');

    const cardsHtml = activeList.length
      ? activeList.map((sp) => {
          const isPrev = MapState.previewSpot && MapState.previewSpot.id === sp.id;
          const meta = MapState.subTab === 'corridor'
            ? `우회 +${sp.extraMin}분 · ${sp.turnLabel || (sp.rightSide ? '우측 진입' : '반대 차선')}`
            : `차 약 ${sp.driveMin}분 · ${(sp.distM / 1000).toFixed(1)}km`;
          return `
            <div class="mr-card ${isPrev ? 'previewing' : ''}" data-card-id="${sp.id}">
              <div>
                <div class="mr-card-title" title="${sp.name}">${sp.name}</div>
                <div class="mr-card-badges" style="margin-top:3px;">${(sp.tags || []).map((t) => `<span class="mr-tag">${t}</span>`).join('')}</div>
                <div class="mr-card-meta" style="margin-top:3px;">${meta}</div>
              </div>
              <button type="button" class="mr-add-btn" data-add-stop="${sp.id}">+ 경유 담기</button>
            </div>
          `;
        }).join('')
      : `<div style="padding:10px;opacity:0.7;font-size:11px;">조건에 맞는 스팟이 없습니다. [전체] 필터를 눌러보세요.</div>`;

    panelEl.innerHTML = `
      <div class="mr-handle-zone" id="mr-cycle-snap"><div class="mr-handle-bar"></div></div>
      <div class="mr-head">
        <div class="mr-head-left">
          <div class="mr-head-title">${MapState.stops[0].name}${MapState.stops.length > 1 ? ` 외 ${MapState.stops.length - 1}곳` : ''}</div>
          <div class="mr-head-sub-meta">${km}km · 주행 약 ${durMin}분 · ${isRound ? '복귀' : '도착'} ${budget.returnText} (${budget.status.label})</div>
          <div class="mr-head-roads">${roadsHtml}</div>
        </div>
        <div class="mr-head-btns">
          <button type="button" class="mr-pill-btn map-big" id="mr-peek-dock">🗺️ 지도 크게</button>
          <button type="button" class="mr-pill-btn" id="mr-close-planner">✕</button>
        </div>
      </div>
      <div class="mr-v80-scroll-body">
      <div class="mr-strip-wrap">
        <div class="mr-strip-track">${stripChipsHtml}</div>
        <div class="mr-strip-dock">
          ${MapState.stops.length >= 2 ? `<button type="button" class="mr-dock-btn" id="mr-opt-order" title="최적 순서">⇅</button>` : ''}
          <button type="button" class="mr-dock-btn ${isRound ? 'on' : ''}" id="mr-toggle-round">${isRound ? '⇄왕복' : '→편도'}</button>
        </div>
      </div>
      <div class="mr-budget ${budget.status.cls}">
        <div class="mr-depart-seg">
          ${[[480, '08시'], [540, '09시'], [600, '10시']].map(([m, lbl]) => `
            <button type="button" class="mr-dep-btn ${MapState.departMin === m ? 'active' : ''}" data-dep="${m}">${lbl}</button>
          `).join('')}
        </div>
        <div class="mr-budget-mid">${isRound ? '복귀' : '도착'} <strong>${budget.returnText}</strong> · ${budget.status.label}</div>
        ${budget.needsRestroom ? `<span class="mr-rest-pill">연속 ${budget.maxStretchMin}분·휴식권장</span>` : ''}
        <div class="mr-gauge-bg">
          <div class="mr-gauge-drv" style="width:${budget.driveRatio}%"></div>
          <div class="mr-gauge-stay" style="width:${Math.min(100 - budget.driveRatio, budget.stayRatio)}%"></div>
        </div>
      </div>
      <div class="mr-tabs">
        <button type="button" class="mr-tab ${MapState.subTab === 'corridor' ? 'active' : ''}" data-tab="corridor">🛣️ 가는 길 (${MapState.corridorSpots.length})</button>
        <button type="button" class="mr-tab ${MapState.subTab === 'nearby' ? 'active' : ''}" data-tab="nearby">📍 근처 20분 (${MapState.nearbySpots.length})</button>
      </div>
      <div class="mr-chips">
        ${bundlePicks.length >= 1 && MapState.stops.length === 1 ? `<button type="button" class="mr-chip bundle" id="mr-apply-bundle">✨ 추천 묶음 (+${bundlePicks.length}곳)</button>` : ''}
        ${[['explore', '🌴 탐험'], ['food', '🍽️ 맛집·마트'], ['indoor', '🏠 실내'], ['utility', '🚽 화장실·주차'], ['all', '전체']].map(([k, lbl]) => `
          <button type="button" class="mr-chip ${MapState.catFilter === k ? 'active' : ''}" data-cat="${k}">${lbl}</button>
        `).join('')}
      </div>
      ${MapState.subTab === 'corridor' ? `<div class="mr-rad-row"><span style="font-size:11px;font-weight:800;color:var(--mr-muted);">반경</span>${[[300,'300m'],[1000,'1km'],[2000,'2km'],[2200,'자동']].map(([r,l])=>`<button type="button" class="mr-rad-btn ${MapState.corridorRadiusM===r?'active':''}" data-rad="${r}">${l}</button>`).join('')}</div>` : ''}
      <div class="mr-cards">${cardsHtml}</div>
      ${MapState.showDateTray ? `
        <div class="mr-chips" style="padding:2px 0;">
          <span style="font-size:10.5px;font-weight:700;align-self:center;flex:0 0 auto;">저장 날짜:</span>
          ${TRIP_DATE_TAGS.map((t) => `<button type="button" class="mr-chip" data-save-date="${t}">${t}</button>`).join('')}
        </div>
      ` : ''}
      </div>
      <div class="mr-footer">
        <a class="mr-nav-btn" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">Google 길안내 (${MapState.stops.length + 1}곳) ↗</a>
        <button type="button" class="mr-act-btn" id="mr-toggle-save">⭐ 저장</button>
        <button type="button" class="mr-act-btn kakao" id="mr-copy-kakao">💬 카톡</button>
      </div>
    `;

    panelEl.querySelector('#mr-cycle-snap')?.addEventListener('click', () => { MapState.sheetSnap = MapState.sheetSnap === 'full' ? 'half' : 'full'; applySheetSnapVisual(); });
    panelEl.querySelector('#mr-peek-dock')?.addEventListener('click', () => { MapState.sheetSnap = 'peek'; applySheetSnapVisual(); });
    panelEl.querySelector('#mr-close-planner')?.addEventListener('click', () => { clearAllOverlay(); panelEl.style.display = 'none'; if (MapState.triggerEl) MapState.triggerEl.style.display = 'flex'; });
    panelEl.querySelector('#mr-toggle-round')?.addEventListener('click', () => { MapState.tripMode = MapState.tripMode === 'round' ? 'oneway' : 'round'; renderPlannerDock(panelEl); });
    panelEl.querySelector('#mr-opt-order')?.addEventListener('click', () => { MapState.stops = optimizeStopOrder(MapState.stops); showMiniToast('⇅ 숙소 기준 최적 순서 정렬'); renderPlannerDock(panelEl); });
    panelEl.querySelectorAll('[data-dep]').forEach((b) => b.addEventListener('click', () => { MapState.departMin = Number(b.getAttribute('data-dep')); renderCurrentPanelView(); }));
    panelEl.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
      MapState.subTab = b.getAttribute('data-tab'); clearGhostPreview();
      const fullStops = isRound ? [HOME_ANCHOR, ...MapState.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...MapState.stops];
      drawOverlayOnMap(fullStops, MapState.lastRoute, MapState.subTab === 'corridor' ? MapState.corridorSpots : MapState.nearbySpots);
      renderCurrentPanelView();
    }));
    panelEl.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { MapState.catFilter = b.getAttribute('data-cat'); refilterCandidatesOnly(panelEl); }));
    panelEl.querySelectorAll('[data-rad]').forEach((b) => b.addEventListener('click', () => { MapState.corridorRadiusM = Number(b.getAttribute('data-rad')) || 2200; refilterCandidatesOnly(panelEl); }));
    panelEl.querySelector('#mr-apply-bundle')?.addEventListener('click', () => {
      bundlePicks.forEach((p) => { if (!MapState.stops.some((s) => s.id === p.id)) MapState.stops.push(p); });
      MapState.stops = optimizeStopOrder(MapState.stops);
      showMiniToast(`✨ 추천 묶음 ${bundlePicks.length}곳을 담았습니다`);
      renderPlannerDock(panelEl);
    });
    panelEl.querySelectorAll('[data-rm-stop]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (MapState.stops.length <= 1) return;
      MapState.stops = MapState.stops.filter((s) => s.id !== b.getAttribute('data-rm-stop'));
      renderPlannerDock(panelEl);
    }));
    panelEl.querySelectorAll('[data-card-id]').forEach((card) => card.addEventListener('click', (e) => {
      const sp = activeList.find((x) => x.id === card.getAttribute('data-card-id'));
      if (!sp) return;
      if (e.target.closest('[data-add-stop]')) { e.stopPropagation(); addStopAndRefresh(sp); return; }
      if (MapState.previewSpot && MapState.previewSpot.id === sp.id) clearGhostPreview();
      else showGhostDetourPreview(sp);
      renderCurrentPanelView();
    }));
    panelEl.querySelector('#mr-toggle-save')?.addEventListener('click', () => { MapState.showDateTray = !MapState.showDateTray; renderCurrentPanelView(); });
    panelEl.querySelectorAll('[data-save-date]').forEach((b) => b.addEventListener('click', () => {
      const dateTag = b.getAttribute('data-save-date');
      saveCourse({
        dateTag, stops: MapState.stops.map((s) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, cat: s.cat })),
        roundTrip: isRound, driveMin: durMin, distKm: km,
        departText: `${String(Math.floor(MapState.departMin / 60)).padStart(2, '0')}:00`,
        returnText: budget.returnText, statusLabel: budget.status.label, gmapsUrl
      });
      MapState.showDateTray = false;
      showMiniToast(`⭐ ${dateTag} 내 동선에 저장되었습니다`);
      renderCurrentPanelView();
    }));
    panelEl.querySelector('#mr-copy-kakao')?.addEventListener('click', () => {
      const txt = buildKakaoCourseText({
        dateTag: '하와이', stops: MapState.stops, roundTrip: isRound, driveMin: durMin, distKm: km,
        departText: `${String(Math.floor(MapState.departMin / 60)).padStart(2, '0')}:00`,
        returnText: budget.returnText, statusLabel: budget.status.label, gmapsUrl
      });
      copyToClipboard(txt).then(() => showMiniToast('💬 카톡 공유용 코스 복사 완료!'));
    });
    restoreCardsScroll(panelEl, _prevSL);
  }

    function restoreCardsScroll(panelEl, sl) {
    if (!sl || !panelEl) return;
    const c = panelEl.querySelector('.mr-cards');
    if (c) c.scrollLeft = sl;
  }

  async function renderPlannerDock(panelEl) {
    if (!panelEl || !MapState.stops.length) return;
    if (_fetchCtrl) { try { _fetchCtrl.abort(); } catch (_) {} }
    _fetchCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const myCtrl = _fetchCtrl;
    clearGhostPreview();

    const isRound = MapState.tripMode === 'round';
    const fullStops = isRound ? [HOME_ANCHOR, ...MapState.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...MapState.stops];
    panelEl.innerHTML = `<div style="padding:14px;text-align:center;opacity:0.75;font-weight:700;">🛣️ 실제 도로 경로 계산 중...</div>`;

    try {
      const routeRes = await resolveRealRoadRoute(fullStops, MapState.travelMode, myCtrl ? myCtrl.signal : undefined);
      if (myCtrl && myCtrl.signal.aborted) return;
      MapState.lastRoute = routeRes;

      const excludeIds = new Set([HOME_ANCHOR.id, ...MapState.stops.map((s) => s.id)]);
      const found = findSmartCandidates(routeRes, fullStops, excludeIds, MapState.catFilter, isRound);
      MapState.corridorSpots = found.corridor;
      MapState.nearbySpots = found.nearby;

      renderCurrentPanelView();
      drawOverlayOnMap(fullStops, routeRes, MapState.subTab === 'corridor' ? found.corridor : found.nearby);
    } catch (err) {
      if (myCtrl && myCtrl.signal.aborted) return;
      panelEl.innerHTML = `<div style="padding:14px;text-align:center;font-size:12.5px;">⚠️ 경로 계산 중 오류가 발생했습니다. <button type="button" class="mr-pill-btn" id="mr-err-close" style="margin-left:6px;">닫기</button></div>`;
      panelEl.querySelector('#mr-err-close')?.addEventListener('click', () => { clearAllOverlay(); panelEl.style.display = 'none'; if (MapState.triggerEl) MapState.triggerEl.style.display = 'flex'; });
    }
  }

  function matchPlaceByTitle(titleText) {
    const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
    if (!placesObj || !titleText) return null;
    const norm = titleText.replace(/\s+/g, '').toLowerCase();
    for (const id of Object.keys(placesObj)) {
      const pl = placesObj[id];
      if (!pl || !pl.name) continue;
      const pNorm = pl.name.replace(/\s+/g, '').toLowerCase();
      if (norm.includes(pNorm) || pNorm.includes(norm)) return { id, ...pl };
    }
    return null;
  }

  function fixKoreaDistanceText(sheetEl, place) {
    if (!sheetEl || !place) return;
    for (const el of sheetEl.querySelectorAll('div, p, span')) {
      if (el.children.length > 0) continue;
      const m = (el.textContent || '').trim().match(/내\s*위치\s*([\d.,]+)\s*km/);
      if (m && parseFloat(m[1].replace(/,/g, '')) > 150) {
        const dM = haversineM(HOME_ANCHOR.lat, HOME_ANCHOR.lng, place.lat, place.lng) * 1.28;
        el.textContent = `🏠 숙소 기준 약 ${(dM / 1000).toFixed(1)}km · 차량 약 ${Math.max(2, Math.round((dM / 1000) * 1.45))}분`;
        break;
      }
    }
  }

  function enhanceBottomSheetIfPresent() {
    injectOfflineCardIntoHelperIfPresent();

    const shareBtn = Array.from(document.querySelectorAll('button, a')).find((el) => /공유복사/.test(el.textContent || ''));
    if (!shareBtn || !isNativeCardVisible()) {
      const stOpen = Boolean(document.getElementById('aloha-v80-standalone-sheet'));
      if (MapState.sheetSnap !== 'closed' && !stOpen) {
        clearAllOverlay();
      }
      _syncDockFn();
      return;
    }
    const sheetEl = shareBtn.closest('[class*="sheet"], [class*="card"], [id*="sheet"], [id*="card"]') || shareBtn.parentElement.parentElement;
    if (!sheetEl) return;

    injectStyles();
    attachSwipeBlockGuard(sheetEl);

    const heading = sheetEl.querySelector('h2, h3, h4, [class*="title"], strong');
    const place = matchPlaceByTitle(heading ? (heading.textContent || '').trim() : '');
    if (!place) return;

    fixKoreaDistanceText(sheetEl, place);
    if (sheetEl.querySelector('#hmap-v72-trigger')) return;

    // v81: 새 핀 카드가 열렸을 때 이전 플래너의 .snap-peek / .hmap-v75-sheet-planner / .v80-planner-open 잔류 완전 제거!
    if (sheetEl.classList.contains('hmap-v75-sheet-planner') || sheetEl.classList.contains('snap-peek') || sheetEl.classList.contains('snap-full') || MapState.sheetSnap !== 'closed') {
      clearAllOverlay();
      sheetEl.classList.remove('hmap-v75-sheet-planner', 'snap-peek', 'snap-full');
    }

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'hmap-v72-trigger';
    trigger.className = 'hmap-v72-trigger';
    trigger.innerHTML = '<span>🛣️</span><span>가는 길 실제도로 + 묶음 계획</span>';

    const panel = document.createElement('div');
    panel.id = 'hmap-v72-panel';
    panel.style.display = 'none';

    const btnRow = shareBtn.parentElement && shareBtn.parentElement.children.length > 1 ? shareBtn.parentElement : shareBtn;
    btnRow.insertAdjacentElement('afterend', trigger);
    trigger.insertAdjacentElement('afterend', panel);

    trigger.addEventListener('click', () => {
      const standalone = document.getElementById('aloha-v80-standalone-sheet');
      if (standalone) standalone.style.display = 'none';

      MapState.sheetSnap = 'half';
      MapState.sheetEl = sheetEl; MapState.panelEl = panel; MapState.triggerEl = trigger;
      MapState.stops = [place]; MapState.travelMode = 'driving';
      MapState.previewSpot = null; MapState.showDateTray = false;

      MapState.hiddenSheetNodes = [];
      Array.from(sheetEl.children).forEach((child) => {
        if (child !== panel && !child.contains(panel)) {
          child.classList.add('hmap-v75-hidden');
          MapState.hiddenSheetNodes.push(child);
        }
      });
      toggleTopSearchBars(true);
      sheetEl.classList.add('hmap-v75-sheet-planner');
      sheetEl.classList.remove('snap-peek', 'snap-full');
      trigger.style.display = 'none';
      panel.style.display = 'flex';
      renderPlannerDock(panel);
      _syncDockFn();
    });
  }

  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    let _raf = null;
    const obs = new MutationObserver(() => {
      if (_raf) return;
      _raf = requestAnimationFrame(() => { _raf = null; enhanceBottomSheetIfPresent(); });
    });
    const startObs = () => {
      if (document.body) {
        obs.observe(document.body, { childList: true, subtree: true });
        injectOfflineCardIntoHelperIfPresent();
        mountMapBottomDock();
      }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startObs);
    else startObs();
  }

  global.HawaiiRoadEngine = Object.freeze({
    VERSION: VER,
    HOME_ANCHOR,
    DRIVE_PRESETS,
    buildOahuFullpackTileList,
    runOfflineFullpackDownload,
    activateOfflineTileLayer,
    countStoredTiles,
    getState: () => ({ ...MapState }),
    getMap: () => _leafletMap,
    extractMajorOahuRoads,
    decodePolyline,
    resolveRealRoadRoute,
    findSmartCandidates,
    optimizeStopOrder,
    evaluateTimeBudget,
    buildGoogleMapsUrl,
    buildKakaoCourseText,
    openStandalonePlanner,
    clearOverlay: clearAllOverlay
  });
})(window);
