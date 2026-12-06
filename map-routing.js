/**
 * Hawaii 2026 PWA — map-routing.js (VER: v78 · 하단 도크 격리 + 비행기 완전 오프라인 풀팩)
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

  const VER = 'v78';
  const CACHE_PREFIX = 'hawaii_road_v78_';
  const FULLPACK_CACHE = 'aloha-offline-fullpack-v78';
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
        { id: 'diamond_head', name: '다이아몬드헤드', lat: 21.263798, lng: -157.804094, cat: 'explore' },
        { id: 'hanauma_bay', name: '하나우마베이', lat: 21.271301, lng: -157.694901, cat: 'explore' },
        { id: 'kailua_beach', name: '카일루아 비치', lat: 21.397396, lng: -157.727218, cat: 'explore' },
        { id: 'hoomaluhia', name: '호오말루히아 식물원', lat: 21.387168, lng: -157.803824, cat: 'explore' },
        { id: 'kualoa_ranch', name: '쿠알로아 랜치', lat: 21.518663, lng: -157.853346, cat: 'explore' }
      ]
    },
    {
      id: 'windward_family', title: '동북부 힐링 (뵤도인·쿠알로아)', sub: 'HI-63 · HI-83 · 유아 추천', mode: 'driving',
      stops: [
        { id: 'hoomaluhia', name: '호오말루히아 식물원', lat: 21.387168, lng: -157.803824, cat: 'explore' },
        { id: 'byodo_in', name: '뵤도인 사원', lat: 21.430900, lng: -157.831800, cat: 'explore' },
        { id: 'kualoa_ranch', name: '쿠알로아 랜치', lat: 21.518663, lng: -157.853346, cat: 'explore' }
      ]
    },
    {
      id: 'north_shore', title: '노스쇼어 일주 (12월 빅스웰)', sub: 'H-2 · HI-83 · 입수금지/관람', mode: 'driving',
      stops: [
        { id: 'dole_plantation', name: '돌 플랜테이션', lat: 21.526052, lng: -158.037648, cat: 'explore' },
        { id: 'haleiwa_town', name: '할레이바 타운', lat: 21.592800, lng: -158.103400, cat: 'dining' },
        { id: 'waimea_bay', name: '와이메아 베이', lat: 21.639827, lng: -158.063359, cat: 'explore' },
        { id: 'kahuku_shrimp', name: '카후쿠 새우트럭', lat: 21.677350, lng: -157.948704, cat: 'dining' }
      ]
    },
    {
      id: 'west_koolina', title: '서부 (진주만·아울렛·코올리나)', sub: 'H-1 서행 · 토요일 쾌적', mode: 'driving',
      stops: [
        { id: 'pearl_harbor', name: '진주만 기념관', lat: 21.367599, lng: -157.938858, cat: 'explore' },
        { id: 'waikele_outlets', name: '와이켈레 아울렛', lat: 21.402280, lng: -158.006757, cat: 'mart' },
        { id: 'koolina_aulani', name: '코올리나 라군', lat: 21.339328, lng: -158.123529, cat: 'explore' }
      ]
    },
    {
      id: 'mom_kids_walk', title: '엄마+아이 동부 도보·유모차', sub: '12/15–18 학회 기간 · 평지 32분', mode: 'walking',
      stops: [
        { id: 'waikiki_wall', name: '쿠히오 방파제(Waikiki Wall)', lat: 21.271388, lng: -157.823012, cat: 'momKids' },
        { id: 'honolulu_zoo', name: '호놀룰루 동물원', lat: 21.271090, lng: -157.821478, cat: 'momKids' },
        { id: 'waikiki_aquarium', name: '와이키키 아쿠아리움', lat: 21.265812, lng: -157.821645, cat: 'momKids' }
      ]
    }
  ]);

  const TRIP_DATE_TAGS = [
    '12/19(토)', '12/20(일)', '12/21(월)', '12/22(화)', '12/23(수)',
    '12/24(목)', '12/25(금)', '12/26(토)', '12/15(화)', '12/16(수)',
    '12/17(목)', '12/18(금)', '후보'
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

  // 앱 전역 데이터에서 사진·이미지 URL 자동 수집
  function collectAllAppImageUrls() {
    const urls = new Set();
    const visited = new WeakSet();
    const imgRe = /^https:\/\/.+\.(jpg|jpeg|png|webp)(\?.*)?$/i;

    function scan(obj, depth) {
      if (!obj || depth > 5) return;
      if (typeof obj === 'string') {
        if (imgRe.test(obj) || obj.includes('upload.wikimedia.org/')) urls.add(obj);
        return;
      }
      if (typeof obj !== 'object' || visited.has(obj)) return;
      visited.add(obj);
      if (Array.isArray(obj)) {
        for (let i = 0; i < obj.length; i++) scan(obj[i], depth + 1);
      } else {
        const keys = Object.keys(obj);
        for (let i = 0; i < keys.length; i++) scan(obj[keys[i]], depth + 1);
      }
    }

    // 앱 데이터 전역 변수 및 현재 DOM 이미지 스캔
    const roots = [
      global.HAWAII_MAP_DATA, global.T, global.EXPLORE_DATA, global.DINING_DATA,
      global.SHOPPING_DATA, global.GUIDEBOOK_DATA, global.SCHEDULE_DATA
    ];
    roots.forEach((r) => scan(r, 0));
    if (typeof document !== 'undefined') {
      document.querySelectorAll('img[src^="https://"]').forEach((img) => urls.add(img.src));
    }
    return Array.from(urls).slice(0, 260);
  }

  // 비행기 오프라인 풀팩 일괄 다운로드 실행기
  async function runOfflineFullpackDownload(onProgress) {
    if (_isDownloading) return;
    _isDownloading = true;
    _downloadAbort = false;

    const report = (pct, text) => { if (typeof onProgress === 'function') onProgress(pct, text); };

    try {
      // 0) 영구 저장소 보호 요청
      if (navigator.storage && navigator.storage.persist) {
        try { await navigator.storage.persist(); } catch (_) {}
      }

      // 1) 앱 본체 + 전체 데이터 JS + Leaflet CDN (0% → 12%)
      report(3, '1/4 앱 본체 · 일정 · 영어 · Leaflet 엔진 저장 중...');
      const coreUrls = [
        './', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
        `./schedule-data.js?v=${VER}`, `./explore-data.js?v=${VER}`,
        `./dining-tips-data.js?v=${VER}`, `./shopping-data.js?v=${VER}`,
        `./guidebook-data.js?v=${VER}`, `./phrases-data.js?v=${VER}`,
        `./map-data.js?v=${VER}`, `./map-routing.js?v=${VER}`, `./map-core.js?v=${VER}`,
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js',
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'
      ];
      if (typeof caches !== 'undefined') {
        const cache = await caches.open(FULLPACK_CACHE);
        await Promise.allSettled(coreUrls.map((u) => fetch(u).then((r) => (r.ok ? cache.put(u, r) : null)).catch(() => null)));
      }
      if (_downloadAbort) return;

      // 2) 오아후 5대 코스 + 14일 일정 실제 도로 경로 OSRM 저장 (12% → 25%)
      report(14, '2/4 오아후 5대 코스 실제 도로 경로 저장 중...');
      let routesSaved = 0;
      for (let i = 0; i < DRIVE_PRESETS.length; i++) {
        if (_downloadAbort) return;
        const p = DRIVE_PRESETS[i];
        const stops = p.mode === 'driving' ? [HOME_ANCHOR, ...p.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...p.stops];
        const res = await resolveRealRoadRoute(stops, p.mode);
        if (res && res.isRealRoad) routesSaved++;
        report(14 + Math.round(((i + 1) / DRIVE_PRESETS.length) * 11), `2/4 실제 도로 경로 (${i + 1}/${DRIVE_PRESETS.length}) 저장 중...`);
        await new Promise((r) => setTimeout(r, 250));
      }

      // 3) 앱 내 모든 사진·썸네일 프리캐시 (25% → 45%)
      const imgUrls = collectAllAppImageUrls();
      let imgsSaved = 0;
      if (imgUrls.length && typeof caches !== 'undefined') {
        const imgCache = await caches.open(FULLPACK_CACHE);
        const CONC = 6;
        for (let i = 0; i < imgUrls.length; i += CONC) {
          if (_downloadAbort) return;
          const batch = imgUrls.slice(i, i + CONC);
          await Promise.allSettled(batch.map(async (u) => {
            try {
              const hit = await imgCache.match(u);
              if (hit) { imgsSaved++; return; }
              const res = await fetch(u, { mode: 'cors' });
              if (res && res.ok) { await imgCache.put(u, res); imgsSaved++; }
            } catch (_) {
              try {
                const res2 = await fetch(u, { mode: 'no-cors' });
                if (res2) { await imgCache.put(u, res2); imgsSaved++; }
              } catch (__) {}
            }
          }));
          report(25 + Math.round((Math.min(i + CONC, imgUrls.length) / imgUrls.length) * 20), `3/4 여행 사진 저장 중 (${imgsSaved}/${imgUrls.length})...`);
        }
      }

      // 4) 오아후 고화질 오프라인 지도 타일 풀팩 (45% → 98%)
      const tiles = buildOahuFullpackTileList();
      let tilesSaved = 0;
      const TILE_CONC = 8;
      for (let i = 0; i < tiles.length; i += TILE_CONC) {
        if (_downloadAbort) return;
        const batch = tiles.slice(i, i + TILE_CONC);
        await Promise.allSettled(batch.map(async (t) => {
          const existing = await getTileBlob(t.key);
          if (existing) { tilesSaved++; return; }
          const url = ESRI_TILE_URL.replace('{z}', t.z).replace('{y}', t.y).replace('{x}', t.x);
          try {
            const res = await fetch(url);
            if (res && res.ok) {
              const blob = await res.blob();
              await saveTileBlob(t.key, blob);
              tilesSaved++;
            }
          } catch (_) {}
        }));
        report(45 + Math.round((Math.min(i + TILE_CONC, tiles.length) / tiles.length) * 53), `4/4 오아후 고화질 지도 타일 (${tilesSaved}/${tiles.length}장)...`);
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
        estMB
      };
      try { global.localStorage.setItem(OFFLINE_META_KEY, JSON.stringify(meta)); } catch (_) {}
      report(100, `✅ 기내 오프라인 풀팩 완료! (타일 ${tilesSaved}장 · 사진 ${imgsSaved}장 · ${estMB || '저장됨'})`);
    } finally {
      _isDownloading = false;
    }
  }

  function readOfflineMeta() {
    try { return JSON.parse(global.localStorage.getItem(OFFLINE_META_KEY) || 'null'); }
    catch (_) { return null; }
  }

  // 오프라인(비행기 모드) 시 IndexedDB 타일을 바로 그려주는 Leaflet 커스텀 타일 레이어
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
      const OfflineLayer = global.L.TileLayer.extend({
        createTile: function (coords, done) {
          const tile = document.createElement('img');
          tile.alt = '';
          const key = `${coords.z}/${coords.x}/${coords.y}`;
          getTileBlob(key).then((blob) => {
            if (blob) {
              const objUrl = URL.createObjectURL(blob);
              tile.onload = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
              tile.onerror = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
              tile.src = objUrl;
            } else {
              tile.style.background = '#e2e8f0';
              done(null, tile);
            }
          }).catch(() => done(null, tile));
          return tile;
        }
      });
      _offlineTileLayer = new OfflineLayer('', { maxZoom: 16, minZoom: 9, zIndex: 250 });
    }
    if (!_leafletMap.hasLayer(_offlineTileLayer)) {
      _offlineTileLayer.addTo(_leafletMap);
    }
    MapState.offlineMapActive = true;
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
  const HOOKED = '__alohaV78Hooked';

  function ensureRoutePanes(map) {
    if (!map || typeof map.getPane !== 'function') return;
    let rp = map.getPane(ROUTE_PANE);
    if (!rp) rp = map.createPane(ROUTE_PANE);
    rp.style.zIndex = '625';
    rp.style.pointerEvents = 'none';

    let bp = map.getPane(BADGE_PANE);
    if (!bp) bp = map.createPane(BADGE_PANE);
    bp.style.zIndex = '640';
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
    map.on('dragstart', () => {
      if ((MapState.sheetSnap === 'half' || MapState.sheetSnap === 'full') && global.innerWidth < 900) {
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
      if (L.polyline) hookPolylineClass(L);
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
    style.id = 'hmap-v72-style';
    style.textContent = `
      :root {
        --mr-primary: #0b5fff; --mr-accent: #0f766e; --mr-accent-soft: #f0fdfa;
        --mr-alert: #d93025; --mr-surface: #ffffff; --mr-subtle: #f8fafc;
        --mr-border: rgba(15,23,42,0.12); --mr-text: #0f172a; --mr-muted: #475569; --mr-bw: 1px;
      }
      [data-theme="dark"] {
        --mr-primary: #38bdf8; --mr-accent: #2dd4bf; --mr-accent-soft: #134e4a;
        --mr-alert: #f87171; --mr-surface: #1e293b; --mr-subtle: #0f172a;
        --mr-border: #334155; --mr-text: #f1f5f9; --mr-muted: #94a3b8;
      }
      [data-theme="sun"] {
        --mr-primary: #00449e; --mr-accent: #064e3b; --mr-accent-soft: #e6fffa;
        --mr-alert: #b91c1c; --mr-surface: #ffffff; --mr-subtle: #f1f5f9;
        --mr-border: #000000; --mr-text: #000000; --mr-muted: #1e293b; --mr-bw: 2px;
      }

      .hmap-v76-top-hidden, .hmap-v75-hidden { display: none !important; }

      /* [핵심 수정] 지도 탭 전용 하단 슬림 도크 — 상단 메뉴/검색바 침범 0px, 엄지 영역 최적화 */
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
      [data-theme="dark"] .v78-offline-card {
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

      /* 3단 바텀시트 */
      .hmap-v75-sheet-planner {
        max-height: 46dvh !important; overflow-y: auto !important; overflow-x: clip !important;
        -webkit-overflow-scrolling: touch; box-sizing: border-box !important;
        padding: 6px 12px calc(10px + env(safe-area-inset-bottom, 0px)) !important;
        transition: max-height 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .hmap-v75-sheet-planner.snap-peek { max-height: 74px !important; overflow: hidden !important; padding: 8px 10px !important; }
      .hmap-v75-sheet-planner.snap-full { max-height: 78dvh !important; }
      @media (min-width: 900px) { .hmap-v75-sheet-planner { max-height: 76vh !important; } }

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
      [data-theme="dark"] .mr-card.previewing { background: #431407; border-color: #fb923c; }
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
   * 5. 엄격한 지도 탭 가시성 판별 + 하단 슬림 도크 + 가이드 오프라인 카드 주입
   * ----------------------------------------------------------------------- */
  function isMapTabTrulyActive() {
    if (typeof document === 'undefined') return false;
    const mapEl = document.querySelector('.leaflet-container');
    if (!mapEl) return false;

    // 1) 모든 조상 요소의 display / visibility / opacity 검사
    let cur = mapEl;
    while (cur && cur !== document.body) {
      const st = global.getComputedStyle(cur);
      if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity || '1') < 0.1) {
        return false;
      }
      cur = cur.parentElement;
    }

    // 2) 실제 화면 중앙 픽셀에서 지도가 최상단에 보이는지 확인 (다른 탭이 덮고 있으면 false!)
    const rect = mapEl.getBoundingClientRect();
    if (rect.width < 140 || rect.height < 140) return false;
    if (rect.right <= 0 || rect.left >= global.innerWidth || rect.bottom <= 0 || rect.top >= global.innerHeight) return false;

    if (typeof document.elementFromPoint === 'function') {
      const cx = Math.round(Math.max(10, Math.min(global.innerWidth - 10, rect.left + rect.width * 0.5)));
      const cy = Math.round(Math.max(80, Math.min(global.innerHeight - 100, rect.top + rect.height * 0.42)));
      const topEl = document.elementFromPoint(cx, cy);
      if (topEl && !mapEl.contains(topEl) && !topEl.closest('#aloha-v78-dock, #aloha-v78-drawer, #hmap-v72-panel, [class*="sheet"], [class*="card"]')) {
        return false;
      }
    }
    return true;
  }

  function renderOfflineCenterHtml(containerId) {
    const meta = readOfflineMeta();
    const statusLine = meta
      ? `✅ 마지막 저장: ${meta.savedAt} · 타일 ${meta.tilesSaved}장 · 사진 ${meta.imgsSaved}장 ${meta.estMB ? `(${meta.estMB})` : ''}`
      : '아직 저장 전입니다. 인천공항 T2 또는 집 Wi-Fi에서 1번만 다운로드해 두세요.';
    return `
      <div class="v78-offline-card" id="${containerId}">
        <div class="v78-off-head">
          <span class="v78-off-title">✈️ 비행기 모드 완전 오프라인 풀팩</span>
          <span style="font-size:11px;font-weight:800;color:#0f766e;">Wi-Fi 권장</span>
        </div>
        <div class="v78-off-desc">
          앱 본체 + 14일 일정 + 영어 515문장 + <strong>전체 사진</strong> + <strong>5대 실제 도로 경로</strong> + <strong>오아후 고화질 오프라인 지도 타일(~600장, 약 25–50MB)</strong>을 한 번에 기기에 저장합니다.
        </div>
        <div class="v78-off-status" style="font-size:11.5px;font-weight:700;margin-bottom:4px;">${statusLine}</div>
        <div class="v78-off-bar-bg"><div class="v78-off-bar-fill" style="width:${meta ? 100 : 0}%"></div></div>
        <div style="display:flex;gap:6px;margin-top:8px;">
          <button type="button" class="v78-off-btn" data-run-fullpack="1">📥 비행기 오프라인 풀팩 일괄 다운로드</button>
        </div>
        <div class="v78-off-checklist">
          <strong>기내 사용 1분 준비:</strong> ① Chrome 메뉴 → <b>홈 화면에 추가(앱 설치)</b> → ② 홈 화면 아이콘으로 열기 → ③ 위 일괄 다운로드 100% 완료 → ④ 비행기 모드 켜고 앱 정상 실행 확인
        </div>
      </div>
    `;
  }

  function bindOfflineCardEvents(rootEl) {
    const btn = rootEl.querySelector('[data-run-fullpack]');
    const statusEl = rootEl.querySelector('.v78-off-status');
    const fillEl = rootEl.querySelector('.v78-off-bar-fill');
    if (!btn || btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', async () => {
      if (_isDownloading) {
        _downloadAbort = true;
        btn.textContent = '중단 중...';
        return;
      }
      btn.textContent = '⏳ 다운로드 중... (탭하면 중단)';
      await runOfflineFullpackDownload((pct, msg) => {
        if (fillEl) fillEl.style.width = `${pct}%`;
        if (statusEl) statusEl.textContent = `${pct}% · ${msg}`;
      });
      btn.textContent = '🔄 오프라인 풀팩 다시 받기 / 최신화';
    });
  }

  // 탐험 → 가이드 서브탭 상단에 자동으로 오프라인 일괄 다운로드 카드 삽입
  function injectOfflineCardIntoGuideIfPresent() {
    if (typeof document === 'undefined' || document.getElementById('v78-guide-offline-card')) return;
    const candidates = Array.from(document.querySelectorAll('h1, h2, h3, button, div'));
    const anchor = candidates.find((el) => el.children.length <= 2 && /인천공항\s*\(T2\)|비행기|T2\s*가이드/.test(el.textContent || ''));
    if (!anchor) return;
    // 지도 탭 내부가 아닌 경우에만 삽입
    if (anchor.closest('.leaflet-container')) return;
    const host = anchor.closest('section, article, div');
    if (!host || !host.parentElement) return;
    injectStyles();
    const wrap = document.createElement('div');
    wrap.innerHTML = renderOfflineCenterHtml('v78-guide-offline-card');
    host.parentElement.insertBefore(wrap.firstElementChild, host);
    bindOfflineCardEvents(document.getElementById('v78-guide-offline-card'));
  }

  function mountMapBottomDock() {
    if (typeof document === 'undefined' || !document.body) return;
    injectStyles();
    if (document.getElementById('aloha-v78-dock')) return;

    const dock = document.createElement('div');
    dock.id = 'aloha-v78-dock';
    const drawer = document.createElement('div');
    drawer.id = 'aloha-v78-drawer';
    document.body.appendChild(dock);
    document.body.appendChild(drawer);

    function syncDockVisibility() {
      const active = isMapTabTrulyActive() && MapState.sheetSnap === 'closed' && !document.querySelector('#hmap-v72-trigger');
      dock.style.display = active ? 'flex' : 'none';
      if (!active) drawer.classList.remove('open');
    }

    function renderDock() {
      const isField = MapState.contextMode === 'field';
      const savedCnt = loadCourses().length;
      dock.innerHTML = `
        <div class="v78-dock-seg">
          <button type="button" class="v78-dock-btn ${MapState.activeDockMenu === 'drive' ? 'active' : ''}" data-dm="drive">🚗 5대코스</button>
          <button type="button" class="v78-dock-btn ${MapState.activeDockMenu === 'plan' ? 'active' : ''}" data-dm="plan">⭐ 내동선${savedCnt ? `(${savedCnt})` : ''}</button>
          <button type="button" class="v78-dock-btn ${MapState.activeDockMenu === 'offline' ? 'active' : ''}" data-dm="offline">✈️ 오프라인</button>
          ${isField ? `<button type="button" class="v78-dock-btn ${MapState.activeDockMenu === 'field' ? 'active' : ''}" data-dm="field">⚡ 3초긴급</button>` : ''}
        </div>
        <button type="button" class="v78-ctx-btn ${isField ? 'field' : ''}" id="v78-ctx-toggle">${isField ? '🌺 현지' : '🇰🇷 계획'}</button>
      `;

      dock.querySelectorAll('[data-dm]').forEach((b) => {
        b.addEventListener('click', () => {
          const m = b.getAttribute('data-dm');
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

      dock.querySelector('#v78-ctx-toggle')?.addEventListener('click', () => {
        MapState.contextMode = MapState.contextMode === 'plan' ? 'field' : 'plan';
        showMiniToast(MapState.contextMode === 'field' ? '🌺 현지 모드: 3초 긴급 퀵바 활성화' : '🇰🇷 계획 모드: 숙소 기준 동선 조립');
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
      if (menu === 'offline') {
        drawer.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">✈️ 비행기 모드 완전 오프라인</strong>
            <button type="button" class="mr-pill-btn" id="v78-close-dr">닫기</button>
          </div>
          ${renderOfflineCenterHtml('v78-map-offline-card')}
          <button type="button" class="v77-preset-item" style="justify-content:center;font-weight:800;" id="v78-toggle-offmap">
            ${MapState.offlineMapActive ? '🌐 온라인 CARTO 지도로 복귀' : '🗺️ 저장된 오프라인 지도 미리보기'}
          </button>
        `;
        bindOfflineCardEvents(drawer.querySelector('#v78-map-offline-card'));
        drawer.querySelector('#v78-close-dr')?.addEventListener('click', () => { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); });
        drawer.querySelector('#v78-toggle-offmap')?.addEventListener('click', async () => {
          if (MapState.offlineMapActive) {
            activateOfflineTileLayer(false);
            showMiniToast('🌐 온라인 지도로 복귀했습니다');
          } else {
            const cnt = await countStoredTiles();
            if (cnt === 0) { showMiniToast('먼저 위 일괄 다운로드를 실행해 주세요'); return; }
            activateOfflineTileLayer(true);
            showMiniToast(`✈️ 오프라인 지도 활성화 (저장 타일 ${cnt}장)`);
          }
          renderDockDrawer('offline');
        });
        return;
      }

      if (menu === 'drive') {
        drawer.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">🚗 오아후 5대 검증 코스 (1탭 실제도로)</strong>
            <button type="button" class="mr-pill-btn" id="v78-close-dr">닫기</button>
          </div>
          ${DRIVE_PRESETS.map((p) => `
            <button type="button" class="v77-preset-item" data-preset="${p.id}">
              <div><div class="v77-preset-t">${p.title}</div><div class="v77-preset-s">${p.sub} · ${p.stops.length}곳</div></div>
              <span style="font-weight:800;color:var(--mr-accent);">보기 →</span>
            </button>
          `).join('')}
        `;
        drawer.querySelector('#v78-close-dr')?.addEventListener('click', () => { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); });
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
            <button type="button" class="mr-pill-btn" id="v78-close-dr">닫기</button>
          </div>
          ${list.length ? list.map((c) => `
            <div class="v77-preset-item" style="flex-direction:column;align-items:stretch;">
              <span class="v77-preset-t">${c.dateTag} · ${c.stops.map((s) => s.name).join(' → ')}</span>
              <div class="v77-preset-s">${c.distKm}km · 주행 ${c.driveMin}분 · 복귀 ${c.returnText} (${c.statusLabel})</div>
              <div style="display:flex;gap:5px;margin-top:6px;">
                <button type="button" class="mr-pill-btn map-big" data-open-c="${c.id}">🗺️ 지도에 표시</button>
                <button type="button" class="mr-pill-btn" style="background:#fee500;color:#191919;" data-kakao-c="${c.id}">💬 카톡 복사</button>
                <button type="button" class="mr-pill-btn" data-del-c="${c.id}">🗑️</button>
              </div>
            </div>
          `).join('') : `<div style="padding:14px;text-align:center;color:var(--mr-muted);font-size:12px;">핀을 눌러 묶음을 조립하고 ⭐ 저장해 보세요!</div>`}
        `;
        drawer.querySelector('#v78-close-dr')?.addEventListener('click', () => { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); });
        drawer.querySelectorAll('[data-open-c]').forEach((b) => b.addEventListener('click', () => {
          const c = loadCourses().find((x) => x.id === b.getAttribute('data-open-c'));
          if (c && c.stops) { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); openStandalonePlanner(c.stops, 'driving', c.roundTrip === false ? 'oneway' : 'round'); }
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
            <button type="button" class="mr-pill-btn" id="v78-close-dr">닫기</button>
          </div>
          <div style="padding:8px 10px;border-radius:10px;background:#fef3c7;color:#92400e;font-size:11.5px;font-weight:700;">
            ⚠️ 숙소(Aston Sunset) 높이 6ft(183cm) 제한 · Kūhiō → Paoakalani 일방통행 · 전면주차 필수
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <a class="v77-preset-item" style="text-decoration:none;justify-content:center;font-weight:800;" href="${homeUrl}" target="_blank" rel="noopener noreferrer">🏨 숙소 바로 복귀 ↗</a>
            <button type="button" class="v77-preset-item" style="justify-content:center;font-weight:800;" id="v78-near-restroom">🚽 가까운 화장실A+</button>
          </div>
        `;
        drawer.querySelector('#v78-close-dr')?.addEventListener('click', () => { MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock(); });
        drawer.querySelector('#v78-near-restroom')?.addEventListener('click', () => {
          const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
          if (!placesObj || !_leafletMap) return;
          const ctr = _leafletMap.getCenter();
          const list = Object.keys(placesObj).map((id) => ({ id, ...placesObj[id] }))
            .filter((p) => p && ['S', 'A'].includes(p.restroomGrade))
            .map((p) => ({ ...p, d: haversineM(ctr.lat, ctr.lng, p.lat, p.lng) }))
            .sort((a, b) => a.d - b.d).slice(0, 3);
          if (list.length) {
            MapState.activeDockMenu = null; drawer.classList.remove('open'); renderDock();
            showMiniToast(`🚽 가까운 화장실A+: ${list[0].name} (${(list[0].d / 1000).toFixed(1)}km)`);
            openStandalonePlanner([list[0]], 'driving', 'oneway');
          }
        });
      }
    }

    renderDock();
    syncDockVisibility();
    setInterval(syncDockVisibility, 450);
  }

  function openStandalonePlanner(stops, travelMode, tripMode) {
    let host = document.getElementById('aloha-v77-standalone-sheet');
    if (!host) {
      host = document.createElement('div');
      host.id = 'aloha-v77-standalone-sheet';
      host.style.cssText = 'position:fixed;left:8px;right:8px;bottom:64px;z-index:480;border-radius:18px;background:var(--mr-surface);border:var(--mr-bw) solid var(--mr-border);box-shadow:0 10px 30px rgba(15,23,42,0.24);max-width:520px;margin:0 auto;';
      document.body.appendChild(host);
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
              legs: legs.map((l) => ({ index: l.index, from: l.from, to: l.to, distanceM: l.distanceM, driveMin: l.driveMin })),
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
        distanceM: Math.round(d), driveMin: Math.max(2, Math.round((d / 1000) * 1.45)),
        coords: [[stops[i].lat, stops[i].lng], [stops[i + 1].lat, stops[i + 1].lng]]
      });
    }
    return { coords: stops.map((s) => [s.lat, s.lng]), legs: estLegs, roads: [], totalDistM: Math.round(estDistM), totalDurSec: Math.round((estDistM / 1000) * 88), isRealRoad: false };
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
    if (!catFilter || catFilter === 'all') return true;
    const c = pl.cat || '';
    if (catFilter === 'explore') return ['explore', 'quickStop', 'momKids', 'event'].includes(c);
    if (catFilter === 'food') return ['dining', 'mart'].includes(c);
    if (catFilter === 'utility') return c === 'parking' || ['S', 'A'].includes(pl.restroomGrade) || Boolean(pl.shower);
    return true;
  }
  function scoreSpot(sp, mode, selectedCats) {
    let score = 50; const tags = [];
    const mins = mode === 'corridor' ? sp.extraMin : sp.driveMin;
    const m1 = Math.min(mins, 3), m2 = Math.max(0, Math.min(mins - 3, 5)), m3 = Math.max(0, mins - 8);
    score -= (mode === 'corridor' ? (m1 * 2 + m2 * 4 + m3 * 7) : (m1 * 1.5 + m2 * 3 + m3 * 5));
    if (mode === 'corridor') { if (sp.side === 'right') { score += 14; tags.push('우회전'); } else score -= 10; }
    score += ({ explore: 14, dining: 15, quickStop: 13, mart: 10, momKids: 14, parking: 8 }[sp.cat] || 6);
    if (['S', 'A'].includes(sp.restroomGrade)) { score += 14; tags.push(`화장실 ${sp.restroomGrade}`); }
    if (sp.shower) { score += 5; tags.push('샤워'); }
    if (selectedCats.has(sp.cat)) score -= 8;
    else if (['dining', 'mart', 'quickStop'].includes(sp.cat)) { score += 15; tags.push('일정 보완'); }
    return { ...sp, score: Math.max(0, Math.min(100, Math.round(score))), tags: tags.slice(0, 2) };
  }

  function findSmartCandidates(routeCoords, tailPlace, excludeIds, catFilter, selectedCats) {
    const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
    if (!placesObj || !routeCoords || routeCoords.length < 2) return { corridor: [], nearby: [] };
    const idx = buildRouteIndex(routeCoords);
    const CORRIDOR_R = 1400, NEARBY_R = 12000;
    const startCutoffM = idx.totalDistM > 20000 ? 4500 : (idx.totalDistM > 6000 ? 2500 : 800);
    const corridor = [], nearby = [];

    Object.keys(placesObj).forEach((id) => {
      if (excludeIds.has(id)) return;
      const pl = placesObj[id];
      if (!pl || typeof pl.lat !== 'number' || typeof pl.lng !== 'number') return;
      if (!matchesCat(pl, catFilter)) return;
      if (haversineM(HOME_ANCHOR.lat, HOME_ANCHOR.lng, pl.lat, pl.lng) <= startCutoffM) return;

      const distToTailM = haversineM(pl.lat, pl.lng, tailPlace.lat, tailPlace.lng);
      if (distToTailM <= NEARBY_R) {
        const isRidgeExempt = /pali|팔리|tantalus|탄탈루스/i.test(pl.name || '');
        if (isRidgeExempt || !crossesMountainBarrier([tailPlace.lat, tailPlace.lng], [pl.lat, pl.lng])) {
          const driveMin = Math.max(2, Math.round(((distToTailM / 1000) * 1.24 / 45) * 60 + 2));
          if (driveMin <= 22) {
            nearby.push(scoreSpot({
              id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
              distM: Math.round(distToTailM), driveMin, restroomGrade: pl.restroomGrade || '', shower: Boolean(pl.shower)
            }, 'nearby', selectedCats));
          }
        }
      }

      const p = projectOahu(pl.lat, pl.lng);
      if (p.x < idx.bbox.minX - CORRIDOR_R || p.x > idx.bbox.maxX + CORRIDOR_R ||
          p.y < idx.bbox.minY - CORRIDOR_R || p.y > idx.bbox.maxY + CORRIDOR_R) return;

      let bestSq = CORRIDOR_R * CORRIDOR_R, bestAlong = 0, bestCross = 0, found = false;
      for (let i = 0; i < idx.pts.length - 1; i++) {
        const a = idx.pts[i], b = idx.pts[i + 1];
        const abx = b.x - a.x, aby = b.y - a.y, lenSq = abx * abx + aby * aby;
        let t = lenSq > 1e-6 ? ((p.x - a.x) * abx + (p.y - a.y) * aby) / lenSq : 0;
        if (t < 0) t = 0; else if (t > 1) t = 1;
        const dx = p.x - (a.x + t * abx), dy = p.y - (a.y + t * aby), dSq = dx * dx + dy * dy;
        if (dSq <= bestSq) { bestSq = dSq; bestAlong = idx.cumDist[i] + t * idx.segLen[i]; bestCross = abx * (p.y - a.y) - aby * (p.x - a.x); found = true; }
      }
      if (found && bestAlong > startCutoffM && bestAlong < Math.max(startCutoffM + 200, idx.totalDistM - 500)) {
        const minDistM = Math.round(Math.sqrt(bestSq)), side = bestCross < 0 ? 'right' : 'left';
        const extraDistM = Math.round((minDistM * 2 * (side === 'left' ? 1.45 : 1.25)) / 50) * 50;
        const extraMin = Math.max(1, Math.round(extraDistM / 583 + (side === 'left' ? 3.0 : 1.5)));
        if (extraMin <= 15) {
          corridor.push(scoreSpot({
            id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
            distM: minDistM, side, extraDistM, extraMin, alongRouteM: Math.round(bestAlong),
            restroomGrade: pl.restroomGrade || '', shower: Boolean(pl.shower)
          }, 'corridor', selectedCats));
        }
      }
    });
    corridor.sort((a, b) => b.score - a.score || a.extraMin - b.extraMin);
    nearby.sort((a, b) => b.score - a.score || a.driveMin - b.driveMin);
    return { corridor: corridor.slice(0, 12), nearby: nearby.slice(0, 12) };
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
    const totalDrive = isRoundTrip ? oneWayDrive : oneWayDrive * 2;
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
    if (hide) {
      MapState.hiddenTopNodes = [];
      const searchInput = document.querySelector('input[placeholder*="장소"], input[placeholder*="검색"]');
      if (searchInput) {
        const wrap = searchInput.closest('div');
        if (wrap && !wrap.classList.contains('hmap-v76-top-hidden')) {
          wrap.classList.add('hmap-v76-top-hidden');
          MapState.hiddenTopNodes.push(wrap);
          const next = wrap.nextElementSibling;
          if (next && /핵심|드라이브|일정동선/.test(next.textContent || '')) {
            next.classList.add('hmap-v76-top-hidden');
            MapState.hiddenTopNodes.push(next);
          }
        }
      }
    } else {
      MapState.hiddenTopNodes.forEach((el) => el.classList.remove('hmap-v76-top-hidden'));
      MapState.hiddenTopNodes = [];
    }
    if (_leafletMap) setTimeout(() => { try { _leafletMap.invalidateSize(); } catch (_) {} }, 250);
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
    toggleTopSearchBars(false);
    if (MapState.sheetEl) {
      MapState.sheetEl.classList.remove('hmap-v75-sheet-planner', 'snap-peek', 'snap-full');
      if (MapState.sheetEl.id === 'aloha-v77-standalone-sheet') MapState.sheetEl.style.display = 'none';
    }
    MapState.sheetSnap = 'closed';
    MapState.showDateTray = false;
  }

  function drawOverlayOnMap(fullStops, routeRes, highlightSpots) {
    if (!_leafletMap || !global.L) return;
    ensureRoutePanes(_leafletMap);
    const L = global.L;
    if (!_overlayGroup) _overlayGroup = L.layerGroup().addTo(_leafletMap);
    _overlayGroup.clearLayers();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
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
      const isPc = global.innerWidth >= 900;
      const dockH = MapState.sheetSnap === 'peek' ? 84 : (MapState.sheetEl ? Math.round(MapState.sheetEl.getBoundingClientRect().height) : Math.round(global.innerHeight * 0.46));
      _leafletMap.fitBounds(bnd, { paddingTopLeft: isPc ? [420, 52] : [22, 26], paddingBottomRight: [22, isPc ? 52 : dockH + 18], maxZoom: 14 });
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

  function renderCurrentPanelView() {
    const panelEl = MapState.panelEl;
    if (!panelEl || !MapState.lastRoute || !MapState.stops.length) return;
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
            ? `우회 +${sp.extraMin}분 · ${sp.side === 'right' ? '우측 진입' : '반대 차선'}`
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
          <div class="mr-head-title">${MapState.stops[0].name}${MapState.stops.length > 1 ? ` 외 ${MapState.stops.length - 1}곳` : ''} · ${km}km (${durMin}분)</div>
          <div class="mr-head-roads">${roadsHtml}</div>
        </div>
        <div class="mr-head-btns">
          <button type="button" class="mr-pill-btn map-big" id="mr-peek-dock">🗺️ 지도 크게</button>
          <button type="button" class="mr-pill-btn" id="mr-close-planner">✕</button>
        </div>
      </div>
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
        <div class="mr-budget-mid">복귀 <strong>${budget.returnText}</strong> · ${budget.status.label}</div>
        ${budget.needsRestroom ? `<span class="mr-rest-pill">🚻${budget.maxStretchMin}m</span>` : ''}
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
        ${[['explore', '🌴 탐험'], ['food', '🍽️ 맛집·마트'], ['utility', '🚽 화장실·주차'], ['all', '전체']].map(([k, lbl]) => `
          <button type="button" class="mr-chip ${MapState.catFilter === k ? 'active' : ''}" data-cat="${k}">${lbl}</button>
        `).join('')}
      </div>
      <div class="mr-cards">${cardsHtml}</div>
      ${MapState.showDateTray ? `
        <div class="mr-chips" style="padding:2px 0;">
          <span style="font-size:10.5px;font-weight:700;align-self:center;flex:0 0 auto;">저장 날짜:</span>
          ${TRIP_DATE_TAGS.map((t) => `<button type="button" class="mr-chip" data-save-date="${t}">${t}</button>`).join('')}
        </div>
      ` : ''}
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
    panelEl.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { MapState.catFilter = b.getAttribute('data-cat'); renderPlannerDock(panelEl); }));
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
  }

  async function renderPlannerDock(panelEl) {
    if (!panelEl || !MapState.stops.length) return;
    if (_fetchCtrl) { try { _fetchCtrl.abort(); } catch (_) {} }
    _fetchCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    clearGhostPreview();

    const isRound = MapState.tripMode === 'round';
    const fullStops = isRound ? [HOME_ANCHOR, ...MapState.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...MapState.stops];
    panelEl.innerHTML = `<div style="padding:14px;text-align:center;opacity:0.7;">🛣️ 실제 도로 경로 계산 중...</div>`;

    const routeRes = await resolveRealRoadRoute(fullStops, MapState.travelMode, _fetchCtrl ? _fetchCtrl.signal : undefined);
    if (_fetchCtrl && _fetchCtrl.signal.aborted) return;
    MapState.lastRoute = routeRes;

    const excludeIds = new Set([HOME_ANCHOR.id, ...MapState.stops.map((s) => s.id)]);
    const selectedCats = new Set(MapState.stops.map((s) => s.cat || 'explore'));
    const tailStop = MapState.stops[MapState.stops.length - 1];
    const found = findSmartCandidates(routeRes.coords, tailStop, excludeIds, MapState.catFilter, selectedCats);
    MapState.corridorSpots = found.corridor;
    MapState.nearbySpots = found.nearby;

    renderCurrentPanelView();
    drawOverlayOnMap(fullStops, routeRes, MapState.subTab === 'corridor' ? found.corridor : found.nearby);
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
    injectOfflineCardIntoGuideIfPresent();

    const shareBtn = Array.from(document.querySelectorAll('button, a')).find((el) => /공유복사/.test(el.textContent || ''));
    if (!shareBtn) {
      if (MapState.sheetSnap !== 'closed' && MapState.sheetEl && MapState.sheetEl.id !== 'aloha-v77-standalone-sheet') {
        clearAllOverlay();
      }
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
      const standalone = document.getElementById('aloha-v77-standalone-sheet');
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
        injectOfflineCardIntoGuideIfPresent();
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
