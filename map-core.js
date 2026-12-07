/* FILE: map-core.js | VER: v64 */
(function () {
  'use strict';

  // === OPTION A: CARTO API KEY (Referer-restricted to sekyu-oh.github.io) ===
  const DEFAULT_CARTO_KEY = 'cb1_5lqc_1_b1c8abcda0e967a920c481a3';
  const CARTO_KEY_STORAGE = 'hawaii_map_carto_key';

  const LEAFLET_CSS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
  const LEAFLET_JS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
  const CDN_TIMEOUT_MS = 4000;

  const CAT_META = {
    anchor:    { label: '거점', color: '#1e293b', icon: '🏠' },
    explore:   { label: '탐험', color: '#0d9488', icon: '🌴' },
    quickStop: { label: '들르기', color: '#0284c7', icon: '🚗' },
    dining:    { label: '맛집', color: '#ea580c', icon: '🍽️' },
    momKids:   { label: '학회·아이', color: '#e11d48', icon: '👶' },
    event:     { label: '행사', color: '#db2777', icon: '✨' },
    mart:      { label: '마트', color: '#9333ea', icon: '🛒' },
    parking:   { label: '주차', color: '#475569', icon: '🅿️' },
    amenity:   { label: '편의', color: '#0369a1', icon: '🚻' },
    transport: { label: '교통', color: '#334155', icon: '✈️' },
    driving:   { label: '운전', color: '#b45309', icon: '⛽' }
  };

  const QUICK_FILTERS = [
    { id: 'default',   label: '핵심' },
    { id: 'drive',     label: '🛣️ 드라이브' },
    { id: 'schedule',  label: '📅 일정동선' },
    { id: 'fav',       label: '⭐ 찜' },
    { id: 'explore',   label: '🌴 탐험' },
    { id: 'dining',    label: '🍽️ 맛집' },
    { id: 'quickStop', label: '🚗 들르기' },
    { id: 'parking',   label: '🅿️ 주차' },
    { id: 'indoor',    label: '☔ 실내' },
    { id: 'mart',      label: '🛒 마트' },
    { id: 'xmas',      label: '🎄 12/25' }
  ];

  let rootEl = null;
  let host = null;
  let mapData = null;
  let map = null;
  let canvasRenderer = null;
  let baseTileLayer = null;
  let satLabelLayer = null;
  let underlayGroup = null;
  let routeGroup = null;
  let markerGroup = null;
  let walkRingGroup = null;
  let userMarker = null;
  let allRecords = [];
  let mounted = false;
  let offlineDegraded = false;
  let tileErrorTimes = [];
  let forceOsmFallback = false;
  let tileProvider = 'auto'; // 'auto' | 'carto' | 'esri' | 'osm'
  let cartoProbeState = 'pending'; // 'pending' | 'ok' | 'blocked'
  const CARTO_TILE_BUST = '63';
  let cartoRetryEpoch = 0;
  let cartoProbeSeq = 0;
  let cartoKeyOpen = false;
  let fallbackToastTimer = null;
  let cartoLayerClass = null;

  function updateDiag(patch) {
    try {
      window.__MAP_DIAG__ = Object.assign(window.__MAP_DIAG__ || {
        version: 'v64',
        activeProvider: 'INIT',
        cartoProbeState: 'pending',
        fallbackReason: 'NONE',
        probeStatus: 0,
        tileSizes: [],
        chromaticRatio: null,
        latencyMs: 0,
        retryEpoch: 0
      }, patch);
    } catch (e) {}
  }
  updateDiag({ version: 'v64' });
  let offlineUnderlayVisible = false;
  let mapHistPushed = false;

  const ui = {
    filter: 'default',
    query: '',
    activeDriveId: 'east_72',
    activeDayDate: '12/14',
    satMode: false,
    driveExtras: false,
    boundsOnly: false,
    showWalkRings: false,
    selectedId: null,
    forcedId: null,
    returnTabLabel: null,
    userPos: null,
    userAcc: null,
    layerMenuOpen: false,
    sheetMode: 'closed', // 'closed' | 'preview' | 'cluster' | 'list' | 'emergency' | 'drive'
    emergencyType: null,
    emergencyList: [],
    emergencyIdx: 0
  };

  function normalizeCartoKey(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    return /^cb1_/i.test(s) ? s.toLowerCase() : s;
  }

  function getCartoKey() {
    try {
      const saved = localStorage.getItem(CARTO_KEY_STORAGE);
      if (saved && saved.trim()) {
        const fixed = normalizeCartoKey(saved);
        if (fixed !== saved) {
          try { localStorage.setItem(CARTO_KEY_STORAGE, fixed); } catch (e) {}
        }
        return fixed;
      }
    } catch (e) {}
    return DEFAULT_CARTO_KEY;
  }


  async function analyzeTileChroma(blob) {
    try {
      const size = 64;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;

      if (typeof createImageBitmap === 'function') {
        const bmp = await createImageBitmap(blob);
        ctx.drawImage(bmp, 0, 0, size, size);
        if (typeof bmp.close === 'function') bmp.close();
      } else {
        const imgUrl = URL.createObjectURL(blob);
        try {
          await new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => { ctx.drawImage(img, 0, 0, size, size); resolve(); };
            img.onerror = reject;
            img.src = imgUrl;
          });
        } finally {
          URL.revokeObjectURL(imgUrl);
        }
      }

      const data = ctx.getImageData(0, 0, size, size).data;
      let opaque = 0;
      let chromatic = 0;
      let lightGray = 0;
      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a < 128) continue;
        opaque++;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const mx = r > g ? (r > b ? r : b) : (g > b ? g : b);
        const mn = r < g ? (r < b ? r : b) : (g < b ? g : b);
        if (mx - mn > 8) chromatic++;
        else if ((r + g + b) >= 480) lightGray++;
      }
      if (opaque < size * size * 0.1) return { chromaticRatio: 0, lightGrayRatio: 1, isWatermark: true };
      const chromaticRatio = chromatic / opaque;
      const lightGrayRatio = lightGray / opaque;
      return {
        chromaticRatio: Number(chromaticRatio.toFixed(4)),
        lightGrayRatio: Number(lightGrayRatio.toFixed(4)),
        isWatermark: chromaticRatio < 0.005 && lightGrayRatio > 0.7
      };
    } catch (e) {
      return null;
    }
  }

  function showFallbackToast(forceShow) {
    const el = rootEl && rootEl.querySelector('#hmap-fallback-toast');
    if (!el) return;
    try {
      if (!forceShow && sessionStorage.getItem('hmap_v62_fb_toast') === '1') return;
      sessionStorage.setItem('hmap_v62_fb_toast', '1');
    } catch (e) {}
    el.innerHTML =
      '<span class="hmap-ft-dot" aria-hidden="true"></span>' +
      '<span class="hmap-ft-txt">브라우저 보안 설정으로 Esri 도로 지도로 전환했어요</span>' +
      '<button type="button" class="hmap-ft-act" id="hmap-ft-open">지도 변경</button>' +
      '<button type="button" class="hmap-ft-x" id="hmap-ft-close" aria-label="닫기">×</button>';
    el.style.display = 'inline-flex';
    const openBtn = el.querySelector('#hmap-ft-open');
    const closeBtn = el.querySelector('#hmap-ft-close');
    const hide = () => { el.style.display = 'none'; clearTimeout(fallbackToastTimer); };
    if (openBtn) openBtn.addEventListener('click', () => { hide(); toggleLayerPop(true); });
    if (closeBtn) closeBtn.addEventListener('click', hide);
    clearTimeout(fallbackToastTimer);
    fallbackToastTimer = setTimeout(hide, 6000);
    el.onmouseenter = () => clearTimeout(fallbackToastTimer);
    el.onmouseleave = () => { clearTimeout(fallbackToastTimer); fallbackToastTimer = setTimeout(hide, 3000); };
  }

  function hideFallbackToast() {
    const el = rootEl && rootEl.querySelector('#hmap-fallback-toast');
    if (el) el.style.display = 'none';
    clearTimeout(fallbackToastTimer);
  }

  function probeCartoKey(cartoKey, isManualRetry) {
    if (!cartoKey) {
      cartoProbeState = 'blocked';
      updateDiag({ cartoProbeState: 'blocked', fallbackReason: 'NO_KEY', activeProvider: 'ESRI' });
      return Promise.resolve('blocked');
    }
    const seq = ++cartoProbeSeq;
    const t0 = Date.now();
    const q = '?key=' + encodeURIComponent(cartoKey) + '&v=' + CARTO_TILE_BUST + '&r=' + cartoRetryEpoch;
    // Two distinct Oahu z14 tiles (Waikiki coastline vs Diamond Head/East Honolulu)
    const url1 = 'https://basemaps.cartocdn.com/rastertiles/voyager/14/1009/7200@2x.png' + q;
    const url2 = 'https://basemaps.cartocdn.com/rastertiles/voyager/14/1010/7201@2x.png' + q;

    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctrl) { try { ctrl.abort(); } catch (e) {} } }, 2200);
    const fetchOpts = {
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'origin',
      signal: ctrl ? ctrl.signal : undefined
    };

    return Promise.all([fetch(url1, fetchOpts), fetch(url2, fetchOpts)])
      .then(async ([r1, r2]) => {
        clearTimeout(timer);
        if (seq !== cartoProbeSeq) return cartoProbeState;
        if (!r1.ok || !r2.ok) {
          cartoProbeState = 'blocked';
          updateDiag({
            cartoProbeState: 'blocked',
            activeProvider: ui.satMode ? 'SAT' : 'ESRI',
            fallbackReason: 'HTTP_' + r1.status + '_' + r2.status,
            probeStatus: r1.status,
            latencyMs: Date.now() - t0,
            retryEpoch: cartoRetryEpoch
          });
          if (!ui.satMode && (tileProvider === 'auto' || tileProvider === 'carto')) {
            if (tileProvider === 'carto') tileProvider = 'auto';
            applyBaseTile();
            showFallbackToast(!!isManualRetry);
          }
          return 'blocked';
        }
        const [b1, b2] = await Promise.all([r1.arrayBuffer(), r2.arrayBuffer()]);
        if (seq !== cartoProbeSeq) return cartoProbeState;

        const sizes = [b1.byteLength, b2.byteLength];
        // Check 1: Identical byte size for 2 completely different geographic tiles => 100% watermark
        let isWm = sizes[0] === sizes[1] || sizes[0] < 12000;
        let reason = sizes[0] === sizes[1] ? 'WATERMARK_DUPLICATE_TILE' : (sizes[0] < 12000 ? 'WATERMARK_SMALL_TILE' : 'NONE');
        let chromaInfo = null;

        // Check 2: 64x64 Canvas chroma inspection (watermark is 100% monochrome gray/white)
        if (!isWm) {
          chromaInfo = await analyzeTileChroma(new Blob([b1], { type: 'image/png' }));
          if (seq !== cartoProbeSeq) return cartoProbeState;
          if (chromaInfo && chromaInfo.isWatermark) {
            isWm = true;
            reason = 'WATERMARK_MONOCHROME';
          }
        }

        if (isWm) {
          cartoProbeState = 'blocked';
          updateDiag({
            cartoProbeState: 'blocked',
            activeProvider: ui.satMode ? 'SAT' : 'ESRI',
            fallbackReason: reason,
            probeStatus: r1.status,
            tileSizes: sizes,
            chromaticRatio: chromaInfo ? chromaInfo.chromaticRatio : 0,
            latencyMs: Date.now() - t0,
            retryEpoch: cartoRetryEpoch
          });
          if (!ui.satMode && (tileProvider === 'auto' || tileProvider === 'carto')) {
            if (tileProvider === 'carto') tileProvider = 'auto';
            applyBaseTile();
            showFallbackToast(!!isManualRetry);
          }
          return 'blocked';
        }

        cartoProbeState = 'ok';
        updateDiag({
          cartoProbeState: 'ok',
          activeProvider: ui.satMode ? 'SAT' : 'CARTO',
          fallbackReason: 'NONE',
          probeStatus: r1.status,
          tileSizes: sizes,
          chromaticRatio: chromaInfo ? chromaInfo.chromaticRatio : null,
          latencyMs: Date.now() - t0,
          retryEpoch: cartoRetryEpoch
        });
        hideFallbackToast();
        if (!ui.satMode && (tileProvider === 'auto' || tileProvider === 'carto')) {
          applyBaseTile();
          if (isManualRetry) showStatusPill('CARTO 고화질 지도로 전환했어요');
        }
        return 'ok';
      })
      .catch((err) => {
        clearTimeout(timer);
        if (seq !== cartoProbeSeq) return cartoProbeState;
        cartoProbeState = 'blocked';
        const isAbort = err && err.name === 'AbortError';
        updateDiag({
          cartoProbeState: 'blocked',
          activeProvider: ui.satMode ? 'SAT' : 'ESRI',
          fallbackReason: isAbort ? 'TIMEOUT' : 'EDGE_BLOCKED_OR_CORS',
          probeStatus: 0,
          latencyMs: Date.now() - t0,
          retryEpoch: cartoRetryEpoch
        });
        if (!ui.satMode && (tileProvider === 'auto' || tileProvider === 'carto')) {
          if (tileProvider === 'carto') tileProvider = 'auto';
          applyBaseTile();
          showFallbackToast(!!isManualRetry);
        }
        return 'blocked';
      });
  }

  function setCartoKey(val) {
    const fixed = normalizeCartoKey(val);
    try {
      if (fixed) localStorage.setItem(CARTO_KEY_STORAGE, fixed);
      else localStorage.removeItem(CARTO_KEY_STORAGE);
    } catch (e) {}
    forceOsmFallback = false;
    tileProvider = 'auto';
    cartoRetryEpoch++;
    cartoProbeState = 'pending';
    tileErrorTimes = [];
    hideOfflineUnderlay();
    applyBaseTile();
  }

  function isIOS() {
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function haversineM(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (d) => d * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDistAndTime(meters) {
    if (!Number.isFinite(meters)) return '';
    const roadM = meters * 1.3;
    const distStr = meters < 1000 ? `${Math.round(meters)}m` : `${(meters / 1000).toFixed(1)}km`;
    if (meters <= 1400) {
      const adultMin = Math.max(1, Math.round(roadM / 72));
      const kidMin = Math.max(1, Math.round(roadM / 45));
      return `${distStr} · 성인 ${adultMin}분 / 아이 약 ${kidMin}분`;
    }
    const speedMpm = meters < 5000 ? 330 : 700;
    const driveMin = Math.max(3, Math.round(roadM / speedMpm) + 3);
    return `${distStr} · 차량 약 ${driveMin}분`;
  }

  
  function minDistToRouteM(lat, lng, coords) {
    if (!coords || !coords.length) return Infinity;
    let best = Infinity;
    for (let i = 0; i < coords.length; i++) {
      const d = haversineM(lat, lng, coords[i][0], coords[i][1]);
      if (d < best) best = d;
      if (i + 1 < coords.length) {
        const midLat = (coords[i][0] + coords[i + 1][0]) * 0.5;
        const midLng = (coords[i][1] + coords[i + 1][1]) * 0.5;
        const dm = haversineM(lat, lng, midLat, midLng);
        if (dm < best) best = dm;
      }
    }
    return best;
  }

  function getFilteredSortedList() {
    const origin = getRefOrigin();
    const b = (ui.boundsOnly && map) ? map.getBounds() : null;
    return allRecords.filter((r) => {
      if (r.cat === 'anchor' && ui.filter !== 'default' && ui.filter !== 'parking' && ui.filter !== 'schedule') return false;
      if (!matchesFilter(r, ui.filter)) return false;
      if (b && r.cat !== 'anchor' && !b.contains([r.lat, r.lng])) return false;
      return true;
    }).sort((a, bRec) =>
      haversineM(origin.lat, origin.lng, a.lat, a.lng) - haversineM(origin.lat, origin.lng, bRec.lat, bRec.lng)
    );
  }

  function getRefOrigin() {
    if (ui.userPos && (!ui.userAcc || ui.userAcc <= 100)) {
      return { lat: ui.userPos.lat, lng: ui.userPos.lng, label: '내 위치' };
    }
    const home = mapData.places[mapData.anchors.home];
    return { lat: home.lat, lng: home.lng, label: '숙소' };
  }

  function buildNavLinks(place, meters) {
    const lat = place.lat.toFixed(6);
    const lng = place.lng.toFixed(6);
    const isWalk = Number.isFinite(meters) ? meters <= 1200 : false;
    const gMode = isWalk ? 'walking' : 'driving';
    const aFlag = isWalk ? 'w' : 'd';
    const links = [
      {
        label: isWalk ? 'Google 도보 ↗' : 'Google 길안내 ↗',
        url: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=${gMode}`,
        primary: true
      }
    ];
    if (isIOS()) {
      links.push({
        label: 'Apple 지도 ↗',
        url: `https://maps.apple.com/?daddr=${lat},${lng}&dirflg=${aFlag}`,
        primary: false
      });
    }
    if (!isWalk || place.cat === 'parking' || place.cat === 'driving') {
      links.push({
        label: 'Waze ↗',
        url: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`,
        primary: false
      });
    }
    return links;
  }

  function loadLeafletWithTimeout() {
    if (window.L && typeof window.L.map === 'function') return Promise.resolve(window.L);
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) { settled = true; reject(new Error('Leaflet CDN timeout')); }
      }, CDN_TIMEOUT_MS);

      if (!document.querySelector('link[data-hmap-leaflet]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = LEAFLET_CSS;
        link.crossOrigin = 'anonymous';
        link.dataset.hmapLeaflet = '1';
        document.head.appendChild(link);
      }

      const existing = document.querySelector('script[data-hmap-leaflet]');
      if (existing) {
        existing.addEventListener('load', () => {
          if (!settled && window.L) { settled = true; clearTimeout(timer); resolve(window.L); }
        });
        existing.addEventListener('error', () => {
          if (!settled) { settled = true; clearTimeout(timer); reject(new Error('Leaflet load error')); }
        });
        return;
      }

      const sc = document.createElement('script');
      sc.src = LEAFLET_JS;
      sc.async = true;
      sc.crossOrigin = 'anonymous';
      sc.dataset.hmapLeaflet = '1';
      sc.onload = () => {
        if (!settled && window.L) { settled = true; clearTimeout(timer); resolve(window.L); }
      };
      sc.onerror = () => {
        if (!settled) { settled = true; clearTimeout(timer); reject(new Error('Leaflet load error')); }
      };
      document.head.appendChild(sc);
    });
  }

  function buildRecords() {
    const data = host.getData();
    const T = data.tips || {};
    const S = data.schedule || {};
    const places = mapData.places;
    const im = mapData.indexMaps;

    const enriched = {};
    Object.entries(places).forEach(([id, p]) => {
      enriched[id] = Object.assign({}, p, {
        id,
        tags: Array.isArray(p.tags) ? p.tags.slice() : [],
        sources: []
      });
    });

    function attach(placeId, srcType, item) {
      const rec = enriched[placeId];
      if (!rec || !item) return;
      rec.sources.push({ type: srcType, item });
      if (item.quickStop && !rec.tags.includes('quickStop')) rec.tags.push('quickStop');
      if (item.indoor && !rec.tags.includes('indoor')) rec.tags.push('indoor');
      if (item.stroller && !rec.tags.includes('stroller')) rec.tags.push('stroller');
      if (item.highchair && !rec.tags.includes('highchair')) rec.tags.push('highchair');
      if (item.parking && !rec.tags.includes('freeParking')) rec.tags.push('freeParking');
      if (item.takeout && !rec.tags.includes('takeout')) rec.tags.push('takeout');
      if (!rec.hours && (item.hours || item.when)) rec.hours = item.hours || item.when;
      if (!rec.fee && item.fee) rec.fee = item.fee;
      if (!rec.familyCost && item.familyCost) rec.familyCost = item.familyCost;
      if (!rec.img && item.img) rec.img = item.img;
      if (!rec.mapUrl && (item.mapUrl || item.url)) rec.mapUrl = item.mapUrl || item.url;
      if (!rec.badge && item.badge) rec.badge = item.badge;
      if (srcType === 'parkingTable') {
        if (!rec.tags.includes('parking')) rec.tags.push('parking');
        rec.parkingFee = item.fee;
        rec.parkingNote = item.note;
      }
    }

    (T.familyCourses || []).forEach((it, i) => attach(im.familyCourses[i], 'familyCourses', it));
    (T.momKids || []).forEach((it, i) => attach(im.momKids[i], 'momKids', it));
    (T.events || []).forEach((it, i) => attach(im.events[i], 'events', it));
    (T.restaurants || []).forEach((it, i) => attach(im.restaurants[i], 'restaurants', it));
    (T.parkingTable || []).forEach((it, i) => attach(im.parkingTable[i], 'parkingTable', it));
    (S.events || []).forEach((ev) => attach(im.scheduleEvents[ev.id], 'schedule', ev));

    allRecords = Object.values(enriched);
  }

  function isRecFav(rec) {
    if (host.isFav(rec.name)) return true;
    for (let i = 0; i < rec.sources.length; i++) {
      const it = rec.sources[i].item;
      if (it && host.isFav(it.title || it.name || it.place)) return true;
    }
    return false;
  }

  function getPrimaryTitleForFav(rec) {
    for (let i = 0; i < rec.sources.length; i++) {
      const s = rec.sources[i];
      if (s.type === 'familyCourses' || s.type === 'restaurants' || s.type === 'momKids' || s.type === 'events') {
        return s.item.title || s.item.name;
      }
    }
    return rec.name;
  }

  function getPrimaryInfoItem(rec) {
    const order = ['familyCourses', 'restaurants', 'momKids', 'events'];
    for (let i = 0; i < order.length; i++) {
      const found = rec.sources.find((s) => s.type === order[i]);
      if (found) return found;
    }
    const sched = rec.sources.find((s) => s.type === 'schedule');
    if (sched) return sched;
    return null;
  }

  function getActiveDriveRoute() {
    const routes = mapData.driveRoutes || [];
    return routes.find((r) => r.id === ui.activeDriveId) || routes[0] || null;
  }

  function getDayScheduleStops(dateStr) {
    const S = (host.getData().schedule || {});
    const evs = (S.events || []).filter((e) => e.date === dateStr);
    const im = mapData.indexMaps.scheduleEvents || {};
    const stops = [];
    evs.forEach((ev, idx) => {
      const pid = im[ev.id] || mapData.anchors.home;
      const rec = allRecords.find((r) => r.id === pid);
      if (rec) stops.push({ seq: idx + 1, ev, rec });
    });
    return stops;
  }

  function matchesFilter(rec, filterId) {
    if (ui.forcedId && rec.id === ui.forcedId) return true;
    if (ui.query) {
      const q = ui.query.toLowerCase();
      const hay = (rec.name + ' ' + (rec.area || '') + ' ' + (rec.tip || '') + ' ' + (rec.parkingNote || '') + ' ' + (rec.restroomNote || '') + ' ' + rec.tags.join(' ')).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filterId === 'drive') {
      const rt = getActiveDriveRoute();
      if (!rt) return true;
      if (rt.stops.includes(rec.id)) return true;
      if (ui.driveExtras && (rec.cat === 'dining' || rec.restroomGrade === 'A')) {
        return minDistToRouteM(rec.lat, rec.lng, rt.coords) <= 1600;
      }
      return false;
    }
    if (filterId === 'schedule') {
      const stops = getDayScheduleStops(ui.activeDayDate);
      return rec.id === mapData.anchors.home || stops.some((s) => s.rec.id === rec.id);
    }
    if (filterId === 'xmas') {
      return rec.cat === 'anchor' || rec.tags.includes('xmasOpen') || /비치|해변|공원/.test(rec.name);
    }
    if (rec.cat === 'anchor') return true;
    switch (filterId) {
      case 'default':
        return rec.cat === 'explore' || rec.cat === 'dining' || rec.cat === 'momKids' || rec.cat === 'event';
      case 'fav':
        return isRecFav(rec);
      case 'explore':
        return rec.cat === 'explore' || rec.tags.includes('explore');
      case 'dining':
        return rec.cat === 'dining' || rec.tags.includes('dining');
      case 'quickStop':
        return rec.tags.includes('quickStop');
      case 'indoor':
        return rec.tags.includes('indoor') || rec.shade === true;
      case 'parking':
        return rec.tags.includes('parking') || rec.cat === 'parking';
      case 'mart':
        return rec.cat === 'mart' || rec.tags.includes('mart');
      default:
        return true;
    }
  }

  function renderShellHtml() {
    rootEl.innerHTML =
      '<div class="hmap-wrap">' +
        '<div id="hmap-canvas" class="hmap-canvas" aria-label="오아후 지도"></div>' +
        '<div id="hmap-offline-view" class="hmap-offline-view" style="display:none;"></div>' +
        '<div id="hmap-top" class="hmap-top">' +
          '<div class="hmap-search-row">' +
            '<button type="button" id="hmap-return-btn" class="hmap-return-btn" style="display:none;">← 복귀</button>' +
            '<input type="search" id="hmap-search" class="hmap-search" placeholder="장소·맛집·주차·화장실 검색" autocomplete="off">' +
            '<button type="button" id="hmap-search-clr" class="hmap-search-clr" style="display:none;" aria-label="검색 지우기">✕</button>' +
          '</div>' +
          '<div id="hmap-search-drop" class="hmap-search-drop" style="display:none;"></div>' +
          '<div id="hmap-chips" class="hmap-chips"></div>' +
          '<div id="hmap-subbar" class="hmap-subbar" style="display:none;"></div>' +
          '<div id="hmap-status-pill" class="hmap-status-pill" style="display:none;"></div>' +
          '<div id="hmap-fallback-toast" class="hmap-fallback-toast" style="display:none;" role="status" aria-live="polite"></div>' +
        '</div>' +
        '<div id="hmap-fab-right" class="hmap-fab-right">' +
          '<button type="button" id="hmap-btn-layer" class="hmap-fab" aria-label="레이어 및 설정" title="지도 스타일 · 권역 · 설정">☰</button>' +
          '<div class="hmap-fab-grp">' +
            '<button type="button" id="hmap-btn-gps" class="hmap-fab" aria-label="내 위치" title="내 위치">📍</button>' +
            '<button type="button" id="hmap-btn-home" class="hmap-fab" aria-label="숙소 도보권" title="숙소 중심 · 도보 5·10·15분 링">🏠</button>' +
          '</div>' +
          '<div class="hmap-fab-grp">' +
            '<button type="button" id="hmap-btn-zin" class="hmap-fab sm" aria-label="확대" title="확대">+</button>' +
            '<button type="button" id="hmap-btn-zout" class="hmap-fab sm" aria-label="축소" title="축소">−</button>' +
          '</div>' +
        '</div>' +
        '<div id="hmap-layer-pop" class="hmap-layer-pop" style="display:none;"></div>' +
        '<div id="hmap-bottom-dock" class="hmap-bottom-dock">' +
          '<div class="hmap-dock-row">' +
            '<button type="button" id="hmap-bounds-btn" class="hmap-list-pill">🗺️ 이 지역만</button>' +
            '<button type="button" id="hmap-list-btn" class="hmap-list-pill">📋 목록 보기</button>' +
            '<button type="button" id="hmap-emerg-wc" class="hmap-quick-ico wc" aria-label="가까운 화장실 TOP 3" title="가까운 화장실 TOP 3">🚻</button>' +
            '<button type="button" id="hmap-emerg-rain" class="hmap-quick-ico rain" aria-label="가까운 실내 피신 TOP 3" title="가까운 실내·피신처 TOP 3">☔</button>' +
          '</div>' +
        '</div>' +
        '<div id="hmap-card" class="hmap-card" style="display:none;"></div>' +
      '</div>';
  }

  function showOfflineUnderlay() {
    if (!map || !window.L || !mapData.oahuOutline || offlineUnderlayVisible) return;
    const L = window.L;
    offlineUnderlayVisible = true;
    if (underlayGroup) map.removeLayer(underlayGroup);
    underlayGroup = L.layerGroup();

    const coast = mapData.oahuOutline.coast || [];
    if (coast.length) {
      L.polygon(coast, {
        renderer: canvasRenderer,
        color: '#0b6e75',
        weight: 1.5,
        fillColor: '#e7f1ed',
        fillOpacity: 0.55,
        interactive: false
      }).addTo(underlayGroup);
    }
    (mapData.oahuOutline.roads || []).forEach((line) => {
      L.polyline(line, {
        renderer: canvasRenderer,
        color: '#64748b',
        weight: 1.5,
        opacity: 0.55,
        dashArray: '4 4',
        interactive: false
      }).addTo(underlayGroup);
    });
    underlayGroup.addTo(map);
  }

  function hideOfflineUnderlay() {
    if (underlayGroup && map) {
      map.removeLayer(underlayGroup);
      underlayGroup = null;
    }
    offlineUnderlayVisible = false;
  }

  function getCartoTileLayerClass(L) {
    if (!cartoLayerClass) {
      cartoLayerClass = L.TileLayer.extend({
        createTile: function (coords, done) {
          const tile = document.createElement('img');
          L.DomEvent.on(tile, 'load', L.Util.bind(this._tileOnLoad, this, done, tile));
          L.DomEvent.on(tile, 'error', L.Util.bind(this._tileOnError, this, done, tile));
          // Must set referrerPolicy BEFORE src so Edge/Chrome/Safari always transmit origin Referer
          tile.referrerPolicy = 'origin';
          tile.alt = '';
          tile.setAttribute('role', 'presentation');
          tile.src = this.getTileUrl(coords);
          return tile;
        }
      });
    }
    return cartoLayerClass;
  }

  function applyBaseTile() {
    if (!map || !window.L) return;
    const L = window.L;
    if (baseTileLayer) {
      map.removeLayer(baseTileLayer);
      baseTileLayer = null;
    }
    if (satLabelLayer) {
      map.removeLayer(satLabelLayer);
      satLabelLayer = null;
    }

    const theme = host.getTheme();
    const cartoKey = getCartoKey();
    const isAllowedCartoHost = !location.hostname || location.hostname === 'sekyu-oh.github.io';
    const pane = map.getPane('tilePane');
    if (pane) pane.classList.remove('hmap-tile-dark-filter', 'hmap-tile-sun-filter');

    const wrap = rootEl && rootEl.querySelector('.hmap-wrap');
    if (wrap) wrap.classList.toggle('is-sat', !!ui.satMode);

    let url = '';
    const opts = {
      maxZoom: 18,
      keepBuffer: 2,
      updateWhenZooming: false,
      updateWhenIdle: window.innerWidth < 1024
    };

    // 0-Second Watermark Guard: Only mount CARTO once pre-flight probe confirms 'ok'.
    // While 'pending', mount crisp keyless Esri immediately and swap to CARTO seamlessly on 'ok'!
    const canTryCarto = !ui.satMode && !!cartoKey && isAllowedCartoHost && !forceOsmFallback &&
      (tileProvider === 'auto' || tileProvider === 'carto');
    if (canTryCarto && cartoProbeState === 'pending') {
      probeCartoKey(cartoKey, false);
    }
    const useCarto = canTryCarto && cartoProbeState === 'ok';

    if (ui.satMode) {
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      opts.maxNativeZoom = 18;
      opts.attribution = 'Source: Esri, Maxar';
      updateDiag({ activeProvider: 'SAT' });
    } else if (useCarto) {
      const style = theme.darkMode ? 'dark_all' : 'rastertiles/voyager';
      url = 'https://basemaps.cartocdn.com/' + style + '/{z}/{x}/{y}@2x.png?key=' +
        encodeURIComponent(cartoKey) + '&v=' + CARTO_TILE_BUST + '&r=' + cartoRetryEpoch;
      opts.maxNativeZoom = 19;
      opts.attribution = '© OSM, © CARTO';
      updateDiag({ activeProvider: 'CARTO' });
    } else if (tileProvider === 'osm') {
      url = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
      opts.maxNativeZoom = 19;
      opts.attribution = '© OpenStreetMap';
      if (theme.darkMode && pane) pane.classList.add('hmap-tile-dark-filter');
      updateDiag({ activeProvider: 'OSM' });
    } else {
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
      opts.maxNativeZoom = 18;
      opts.attribution = 'Tiles © Esri';
      if (theme.darkMode && pane) pane.classList.add('hmap-tile-dark-filter');
      updateDiag({ activeProvider: 'ESRI' });
    }

    if (theme.sunMode && !ui.satMode && pane) pane.classList.add('hmap-tile-sun-filter');

    if (useCarto) {
      const CartoCls = getCartoTileLayerClass(L);
      baseTileLayer = new CartoCls(url, opts);
    } else {
      baseTileLayer = L.tileLayer(url, opts);
    }

    baseTileLayer.on('tileload', () => {
      if (offlineUnderlayVisible) hideOfflineUnderlay();
    });
    baseTileLayer.on('tileerror', () => {
      const now = Date.now();
      tileErrorTimes = tileErrorTimes.filter((t) => now - t < 5000);
      tileErrorTimes.push(now);
      if (tileErrorTimes.length >= 6) {
        if (useCarto) {
          cartoProbeState = 'blocked';
          tileProvider = 'auto';
          tileErrorTimes = [];
          updateDiag({ cartoProbeState: 'blocked', activeProvider: 'ESRI', fallbackReason: 'RUNTIME_TILEERROR' });
          applyBaseTile();
          showFallbackToast(false);
        } else if (tileProvider !== 'osm' && !ui.satMode) {
          tileProvider = 'osm';
          tileErrorTimes = [];
          applyBaseTile();
          showStatusPill('OSM 기본 지도로 전환');
        } else {
          showOfflineUnderlay();
          showStatusPill('오프라인 기본 지도 · 핀·거리 계산 정상');
        }
      }
    });
    baseTileLayer.addTo(map);

    if (ui.satMode && cartoKey && isAllowedCartoHost && cartoProbeState === 'ok') {
      const CartoCls = getCartoTileLayerClass(L);
      satLabelLayer = new CartoCls(
        'https://basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}@2x.png?key=' +
          encodeURIComponent(cartoKey) + '&v=' + CARTO_TILE_BUST + '&r=' + cartoRetryEpoch,
        { maxZoom: 18, maxNativeZoom: 19, keepBuffer: 1, updateWhenZooming: false, updateWhenIdle: true, opacity: 0.95 }
      );
      satLabelLayer.addTo(map);
    }
  }

  function showStatusPill(msg) {
    const el = rootEl && rootEl.querySelector('#hmap-status-pill');
    if (!el) return;
    if (!msg) { el.style.display = 'none'; return; }
    el.textContent = msg;
    el.style.display = 'inline-block';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.display = 'none'; }, 3800);
  }

  function drawWalkRings() {
    if (!map || !window.L) return;
    const L = window.L;
    if (walkRingGroup) { map.removeLayer(walkRingGroup); walkRingGroup = null; }
    if (!ui.showWalkRings) return;
    const home = mapData.places[mapData.anchors.home];
    walkRingGroup = L.layerGroup();
    [
      { r: 250, color: '#0d9488' },
      { r: 500, color: '#0284c7' },
      { r: 750, color: '#ea580c' }
    ].forEach((ring) => {
      L.circle([home.lat, home.lng], {
        renderer: canvasRenderer,
        radius: ring.r,
        color: ring.color,
        weight: 1.8,
        dashArray: '5 5',
        fillColor: ring.color,
        fillOpacity: 0.05,
        interactive: false
      }).addTo(walkRingGroup);
    });
    walkRingGroup.addTo(map);
  }

  function drawRouteOverlay() {
    if (!map || !window.L) return;
    const L = window.L;
    if (routeGroup) { map.removeLayer(routeGroup); routeGroup = null; }

    if (ui.filter === 'drive') {
      const rt = getActiveDriveRoute();
      if (!rt) return;
      routeGroup = L.layerGroup();
      L.polyline(rt.coords, {
        renderer: canvasRenderer,
        color: '#ffffff',
        weight: 7,
        opacity: 0.85,
        interactive: false
      }).addTo(routeGroup);
      L.polyline(rt.coords, {
        renderer: canvasRenderer,
        color: rt.color,
        weight: 4,
        opacity: 0.95,
        interactive: false
      }).addTo(routeGroup);
      routeGroup.addTo(map);
    } else if (ui.filter === 'schedule') {
      const stops = getDayScheduleStops(ui.activeDayDate);
      if (!stops.length) return;
      routeGroup = L.layerGroup();
      const home = mapData.places[mapData.anchors.home];
      const pts = [[home.lat, home.lng], ...stops.map((s) => [s.rec.lat, s.rec.lng])];
      if (pts.length >= 2) {
        L.polyline(pts, {
          renderer: canvasRenderer,
          color: '#0b6e75',
          weight: 3.5,
          opacity: 0.9,
          dashArray: '6 6',
          interactive: false
        }).addTo(routeGroup);
      }
      routeGroup.addTo(map);
    }
  }

  function getFitOpts(pad) {
    const isPc = document.body.classList.contains('pc-mode') && window.innerWidth >= 1024;
    if (isPc) {
      return { paddingTopLeft: [420, pad], paddingBottomRight: [68, pad] };
    }
    return { padding: [pad, pad] };
  }

  function enableMouseDragScroll(el) {
    if (!el || el.dataset.dragScrollBound) return;
    el.dataset.dragScrollBound = '1';
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    el.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isDown = true;
      moved = false;
      startX = e.pageX;
      startScroll = el.scrollLeft;
      el.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      if (moved) {
        e.preventDefault();
        el.scrollLeft = startScroll - dx;
      }
    });
    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove('is-dragging');
      if (moved) {
        el.dataset.suppressClickUntil = String(Date.now() + 120);
      }
    });
    el.addEventListener('click', (e) => {
      const until = Number(el.dataset.suppressClickUntil || 0);
      if (Date.now() < until) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
    el.addEventListener('wheel', (e) => {
      if (el.scrollWidth > el.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    }, { passive: false });
  }

  function renderSubbar() {
    const subEl = rootEl && rootEl.querySelector('#hmap-subbar');
    if (!subEl) return;
    enableMouseDragScroll(subEl);
    const prevSubScroll = subEl.scrollLeft;

    if (ui.filter === 'drive') {
      const routes = mapData.driveRoutes || [];
      subEl.style.display = 'flex';
      subEl.innerHTML =
        `<button type="button" class="hmap-sub-btn extra ${ui.driveExtras ? 'active' : ''}" id="hmap-drv-extras">🍽️·🚻 주변 함께보기</button>` +
        routes.map((rt) =>
          `<button type="button" class="hmap-sub-btn ${ui.activeDriveId === rt.id ? 'active' : ''}" data-drv="${esc(rt.id)}">${esc(rt.name)}</button>`
        ).join('');
      subEl.scrollLeft = prevSubScroll;
      const exBtn = subEl.querySelector('#hmap-drv-extras');
      if (exBtn) {
        exBtn.addEventListener('click', () => {
          ui.driveExtras = !ui.driveExtras;
          renderSubbar();
          renderMarkers();
          updateListPill();
          showStatusPill(ui.driveExtras ? '드라이브 경로 1.6km 이내 맛집·A급 화장실 함께 표시' : '드라이브 기본 경유지만 표시');
        });
      }
      subEl.querySelectorAll('[data-drv]').forEach((b) => {
        b.addEventListener('click', () => {
          ui.activeDriveId = b.dataset.drv;
          renderSubbar();
          drawRouteOverlay();
          renderMarkers();
          const rt = getActiveDriveRoute();
          if (rt && map && window.L) {
            map.fitBounds(window.L.latLngBounds(rt.coords), getFitOpts(55));
            openDriveSummaryCard(rt);
          }
        });
      });
    } else if (ui.filter === 'schedule') {
      const days = (host.getData().schedule || {}).days || [];
      subEl.style.display = 'flex';
      subEl.innerHTML = days.map((d, i) =>
        `<button type="button" class="hmap-sub-btn ${ui.activeDayDate === d.date ? 'active' : ''}" data-day="${esc(d.date)}">D${i + 1} ${esc(d.date)}</button>`
      ).join('');
      subEl.scrollLeft = prevSubScroll;
      subEl.querySelectorAll('[data-day]').forEach((b) => {
        b.addEventListener('click', () => {
          ui.activeDayDate = b.dataset.day;
          renderSubbar();
          drawRouteOverlay();
          renderMarkers();
          const stops = getDayScheduleStops(ui.activeDayDate);
          if (stops.length && map && window.L) {
            const pts = stops.map((s) => [s.rec.lat, s.rec.lng]);
            if (pts.length === 1) map.flyTo(pts[0], 14, { duration: 0.35 });
            else map.fitBounds(window.L.latLngBounds(pts), getFitOpts(65));
          }
          openDayListCard(ui.activeDayDate);
        });
      });
    } else if (ui.filter === 'xmas') {
      subEl.style.display = 'flex';
      subEl.innerHTML = '<div class="hmap-xmas-note">🎄 12/25 정상 운영 장소만 표시 · 주의: 칼라카우아 공원변 미터기 및 미터 주차장은 성탄절에도 유료 단속!</div>';
    } else {
      subEl.style.display = 'none';
      subEl.innerHTML = '';
    }
  }

  function renderChips() {
    const el = rootEl && rootEl.querySelector('#hmap-chips');
    if (!el) return;
    enableMouseDragScroll(el);
    const prevScroll = el.scrollLeft;

    el.innerHTML = QUICK_FILTERS.map((f) => {
      let badge = '';
      if (f.id !== 'drive' && f.id !== 'schedule') {
        const cnt = allRecords.filter((r) => {
          if (r.cat === 'anchor' && f.id !== 'default' && f.id !== 'parking') return false;
          return matchesFilter(r, f.id);
        }).length;
        badge = ` <span class="hmap-cnt">${cnt}</span>`;
      }
      const act = ui.filter === f.id ? 'active' : '';
      return `<button type="button" class="hmap-chip ${act}" data-hf="${f.id}">${esc(f.label)}${badge}</button>`;
    }).join('');
    el.scrollLeft = prevScroll;

    el.querySelectorAll('.hmap-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.filter = btn.dataset.hf;
        ui.forcedId = null;
        renderChips();
        renderSubbar();
        drawRouteOverlay();
        renderMarkers();
        updateListPill();

        if (ui.filter === 'drive') {
          const rt = getActiveDriveRoute();
          if (rt && map && window.L) {
            map.fitBounds(window.L.latLngBounds(rt.coords), getFitOpts(55));
            openDriveSummaryCard(rt);
          }
        } else if (ui.filter === 'schedule') {
          const stops = getDayScheduleStops(ui.activeDayDate);
          if (stops.length && map && window.L) {
            const pts = stops.map((s) => [s.rec.lat, s.rec.lng]);
            if (pts.length === 1) map.flyTo(pts[0], 14, { duration: 0.35 });
            else map.fitBounds(window.L.latLngBounds(pts), getFitOpts(65));
          }
          openDayListCard(ui.activeDayDate);
        } else if (ui.filter === 'fav') {
          const favs = getFilteredSortedList();
          if (favs.length && map && window.L) {
            const pts = favs.map((r) => [r.lat, r.lng]);
            if (pts.length === 1) map.flyTo(pts[0], 15, { duration: 0.35 });
            else map.fitBounds(window.L.latLngBounds(pts), getFitOpts(60));
            showStatusPill(`⭐ 찜한 곳 ${favs.length}곳을 한 화면에 표시`);
          }
          if (ui.sheetMode === 'drive') closeCard();
        } else {
          if (ui.sheetMode === 'drive') closeCard();
        }
        if (offlineDegraded) renderOfflineList();
      });
    });
    updateListPill();
  }

  function updateListPill() {
    const btn = rootEl && rootEl.querySelector('#hmap-list-btn');
    if (btn) {
      const cnt = getFilteredSortedList().length;
      btn.textContent = `📋 목록 보기 (${cnt})`;
    }
    const bBtn = rootEl && rootEl.querySelector('#hmap-bounds-btn');
    if (bBtn) {
      bBtn.classList.toggle('is-on', ui.boundsOnly);
      bBtn.textContent = ui.boundsOnly ? '🗺️ 이 지역만 ON' : '🗺️ 이 지역만';
    }
  }

  function renderMarkers() {
    if (!map || !window.L) return;
    const L = window.L;
    if (markerGroup) markerGroup.clearLayers();
    else markerGroup = L.layerGroup().addTo(map);

    const zoom = map.getZoom();

    // Schedule Mode: draw numbered sequence markers (1, 2, 3...)
    if (ui.filter === 'schedule') {
      const stops = getDayScheduleStops(ui.activeDayDate);
      const home = allRecords.find((r) => r.id === mapData.anchors.home);
      if (home) addIconMarker(home, '🏠', '#1e293b', '숙소', false);
      stops.forEach((s) => {
        const icon = L.divIcon({
          className: 'hmap-seq-wrap',
          html: `<div class="hmap-seq-pin">${s.seq}</div><div class="hmap-pin-lbl is-sel">${esc(s.ev.title.slice(0, 14))}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });
        const m = L.marker([s.rec.lat, s.rec.lng], { icon });
        m.on('click', () => openPreviewCard(s.rec));
        m.addTo(markerGroup);
      });
      return;
    }

    const visible = allRecords.filter((r) => matchesFilter(r, ui.filter));
    const cellSize = zoom >= 16 ? 1 : 44;
    const buckets = new Map();

    visible.forEach((rec) => {
      if (rec.cat === 'anchor' || rec.id === ui.selectedId || rec.id === ui.forcedId) {
        buckets.set('solo:' + rec.id, [rec]);
        return;
      }
      const pt = map.latLngToContainerPoint([rec.lat, rec.lng]);
      const key = Math.floor(pt.x / cellSize) + ':' + Math.floor(pt.y / cellSize);
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(rec);
    });

    buckets.forEach((group) => {
      if (group.length === 1) {
        const rec = group[0];
        const meta = CAT_META[rec.cat] || CAT_META.explore;
        const fav = isRecFav(rec);
        const sel = rec.id === ui.selectedId;
        let lbl = '';
        if (rec.id === mapData.anchors.home) lbl = '숙소';
        else if (rec.id === mapData.anchors.conference && zoom >= 13) lbl = '학회';
        else if (sel || zoom >= 15) lbl = rec.name.replace(/\s*\([^)]*\)/g, '').slice(0, 13);

        addIconMarker(rec, meta.icon, meta.color, lbl, fav, sel);
      } else {
        let latSum = 0, lngSum = 0, hasFav = false;
        group.forEach((g) => { latSum += g.lat; lngSum += g.lng; if (isRecFav(g)) hasFav = true; });
        const cLat = latSum / group.length;
        const cLng = lngSum / group.length;
        const icon = L.divIcon({
          className: 'hmap-cluster-wrap',
          html: `<div class="hmap-cluster ${hasFav ? 'has-fav' : ''}">${group.length}</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17]
        });
        const cm = L.marker([cLat, cLng], { icon });
        cm.on('click', () => {
          if (map.getZoom() < 15 && group.length > 6) {
            map.flyTo([cLat, cLng], Math.min(16, map.getZoom() + 2), { duration: 0.35 });
          } else {
            openPlaceListCard(`이 구역 장소 (${group.length}곳)`, group);
          }
        });
        cm.addTo(markerGroup);
      }
    });
  }

  function addIconMarker(rec, emoji, color, label, fav, sel) {
    const L = window.L;
    const isAnchor = rec.cat === 'anchor';
    const cls = `hmap-ico-pin${isAnchor ? ' is-anchor' : ''}${fav ? ' is-fav' : ''}${sel ? ' is-sel' : ''}`;
    const lblHtml = label ? `<div class="hmap-pin-lbl ${isAnchor ? 'is-anchor' : (sel ? 'is-sel' : '')}">${esc(label)}</div>` : '';
    const icon = L.divIcon({
      className: 'hmap-ico-wrap',
      html: `<div class="${cls}" style="background:${color};">${emoji}</div>${lblHtml}`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
    const m = L.marker([rec.lat, rec.lng], { icon, zIndexOffset: sel ? 600 : (isAnchor ? 400 : (fav ? 300 : 100)) });
    m.on('click', () => openPreviewCard(rec));
    m.addTo(markerGroup);
  }

  function syncBottomDockVisibility() {
    const dock = rootEl && rootEl.querySelector('#hmap-bottom-dock');
    if (!dock) return;
    dock.style.display = (ui.sheetMode === 'closed' && !offlineDegraded) ? 'flex' : 'none';
  }

  
  function bindCardSwipeDown(card, onHorizontalSwipe) {
    if (!card) return;
    card.style.transition = '';
    card.style.transform = '';
    let startX = 0, startY = 0, curDy = 0, axis = null, dragging = false;

    card.ontouchstart = (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      curDy = 0;
      axis = null;
      dragging = false;
    };
    card.ontouchmove = (e) => {
      if (!startY || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (!axis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        axis = Math.abs(dy) >= Math.abs(dx) ? 'y' : 'x';
      }
      if (axis === 'y') {
        const atTop = card.scrollTop <= 1;
        const inHandle = !!(e.target && e.target.closest && e.target.closest('.hmap-drag-zone'));
        if (dy > 0 && (atTop || inHandle)) {
          dragging = true;
          curDy = dy;
          card.style.transition = 'none';
          card.style.transform = `translateY(${Math.min(dy, 360)}px)`;
          e.preventDefault();
        }
      }
    };
    card.ontouchend = (e) => {
      if (dragging) {
        dragging = false;
        if (curDy > 72) {
          card.style.transition = 'transform 0.2s ease-out';
          card.style.transform = 'translateY(115%)';
          setTimeout(() => {
            card.style.transition = '';
            card.style.transform = '';
            closeCard();
          }, 190);
        } else {
          card.style.transition = 'transform 0.2s cubic-bezier(0.22,1,0.36,1)';
          card.style.transform = 'translateY(0)';
          setTimeout(() => { card.style.transition = ''; }, 210);
        }
        startY = 0;
        return;
      }
      if (axis === 'x' && typeof onHorizontalSwipe === 'function' && e.changedTouches.length) {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 55) onHorizontalSwipe(dx < 0 ? 1 : -1);
      }
      startY = 0;
    };
  }

  const DRAG_HANDLE_HTML = '<div class="hmap-drag-zone" aria-label="아래로 내려서 닫기"><div class="hmap-drag-bar"></div></div>';

  
  function pushMapHistory() {
    if (!mapHistPushed) {
      try { history.pushState({ alohaModal: 'map-popup' }, ''); mapHistPushed = true; } catch (e) {}
    }
  }

  function popMapHistory(fromPop) {
    if (!fromPop && mapHistPushed) {
      mapHistPushed = false;
      try { history.back(); } catch (e) {}
    } else {
      mapHistPushed = false;
    }
  }

  function hasOpenPopup() {
    return !!(ui.layerMenuOpen || ui.sheetMode !== 'closed');
  }

  function closePopup(fromPop) {
    if (ui.layerMenuOpen) {
      toggleLayerPop(false, fromPop);
      return true;
    }
    if (ui.sheetMode !== 'closed') {
      closeCard(fromPop);
      return true;
    }
    return false;
  }

  function closeCard(fromPop) {
    const wasOpen = ui.sheetMode !== 'closed';
    ui.sheetMode = 'closed';
    ui.selectedId = null;
    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (card) {
      card.style.display = 'none';
      card.style.transform = '';
      card.style.transition = '';
    }
    syncBottomDockVisibility();
    renderMarkers();
    if (wasOpen && !ui.layerMenuOpen) popMapHistory(!!fromPop);
  }

  function openPreviewCard(rec) {
    const wasClosed = ui.sheetMode === 'closed';
    ui.selectedId = rec.id;
    ui.sheetMode = 'preview';
    toggleLayerPop(false, true);
    if (wasClosed) pushMapHistory();
    hideSearchDropdown();
    renderMarkers();

    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (!card) return;
    const origin = getRefOrigin();
    const distM = haversineM(origin.lat, origin.lng, rec.lat, rec.lng);
    const meta = CAT_META[rec.cat] || CAT_META.explore;
    const fav = isRecFav(rec);
    const favTitle = getPrimaryTitleForFav(rec);
    const navLinks = buildNavLinks(rec, distM);
    const primaryInfo = getPrimaryInfoItem(rec);

    const badges = [];
    badges.push(`<span class="hmap-b" style="background:${meta.color};color:#fff;">${meta.icon} ${esc(meta.label)}</span>`);
    if (rec.restroomGrade === 'A') badges.push('<span class="hmap-b ok">🚻 A급 실내화장실</span>');
    if (rec.shower) badges.push('<span class="hmap-b">🚿 샤워</span>');
    if (rec.parkingTier === 'free') badges.push('<span class="hmap-b ok">🅿️ 무료주차</span>');
    else if (rec.parkingTier === 'budget') badges.push('<span class="hmap-b">🅿️ 저렴/할인주차</span>');
    else if (rec.parkingTier === 'paid') badges.push('<span class="hmap-b warn">🅿️ 유료주차</span>');
    if (rec.tags.includes('xmasOpen')) badges.push('<span class="hmap-b ok">🎄 12/25 정상</span>');

    const hilton = mapData.places[mapData.anchors.conference];
    const hiltonDistM = (rec.id !== mapData.anchors.conference && hilton) ? haversineM(hilton.lat, hilton.lng, rec.lat, rec.lng) : null;
    const hiltonSub = (hiltonDistM !== null && hiltonDistM <= 4500) ? ` · 🎓 학회 ${formatDistAndTime(hiltonDistM)}` : '';

    card.innerHTML =
      DRAG_HANDLE_HTML +
      '<div class="hmap-card-head">' +
        '<div class="hmap-card-title-wrap">' +
          `<div class="hmap-badges">${badges.join('')}</div>` +
          `<div class="hmap-card-title">${esc(rec.name)}</div>` +
          `<div class="hmap-card-sub">${esc(origin.label)} ${esc(formatDistAndTime(distM))}${esc(hiltonSub)}</div>` +
        '</div>' +
        '<div class="hmap-card-head-acts">' +
          '<button type="button" class="hmap-ico-btn" id="hmap-card-prev" aria-label="이전 장소">‹</button>' +
          '<button type="button" class="hmap-ico-btn" id="hmap-card-next" aria-label="다음 장소">›</button>' +
          `<button type="button" class="hmap-ico-btn ${fav ? 'on' : ''}" id="hmap-card-fav" aria-label="찜하기">${fav ? '★' : '☆'}</button>` +
          '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
        '</div>' +
      '</div>' +
      (rec.alert ? `<div class="hmap-alert">⚠️ ${esc(rec.alert)}</div>` : '') +
      (rec.tip || rec.parkingNote || rec.restroomNote ? `<div class="hmap-tip">${esc(rec.tip || rec.parkingNote || rec.restroomNote)}</div>` : '') +
      '<div class="hmap-actions">' +
        navLinks.map((l) => `<a class="hmap-act-btn ${l.primary ? 'primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('') +
        (primaryInfo ? '<button type="button" class="hmap-act-btn" id="hmap-open-detail">상세 보기</button>' : '') +
        '<button type="button" class="hmap-act-btn soft" id="hmap-copy-loc">📋 공유복사</button>' +
      '</div>' +
      '<div class="hmap-law-note">하와이 주법(HRS § 291C-137) 주행 중 조작 금지 · 정차 또는 동승자 이용</div>';

    card.style.display = 'block';
    syncBottomDockVisibility();

    card.querySelector('#hmap-card-close').addEventListener('click', () => closeCard(false));
    const stepPreview = (delta) => {
      const list = getFilteredSortedList();
      if (list.length < 2) return;
      const curIdx = list.findIndex((r) => r.id === rec.id);
      const nextIdx = curIdx === -1 ? 0 : (curIdx + delta + list.length) % list.length;
      const nextRec = list[nextIdx];
      if (nextRec) {
        if (map) map.flyTo([nextRec.lat, nextRec.lng], Math.max(map.getZoom(), 15), { duration: 0.3 });
        openPreviewCard(nextRec);
      }
    };
    const prevBtn = card.querySelector('#hmap-card-prev');
    const nextBtn = card.querySelector('#hmap-card-next');
    if (prevBtn) prevBtn.addEventListener('click', () => stepPreview(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepPreview(1));
    const copyLocBtn = card.querySelector('#hmap-copy-loc');
    if (copyLocBtn) {
      copyLocBtn.addEventListener('click', () => {
        const gUrl = `https://www.google.com/maps/search/?api=1&query=${rec.lat.toFixed(6)},${rec.lng.toFixed(6)}`;
        const txt = [`📍 ${rec.name}`, rec.tip || rec.parkingNote || rec.restroomNote || '', gUrl].filter(Boolean).join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => host.showToast('위치·구글맵 링크를 복사했어요')).catch(() => host.showToast('복사 권한을 확인해 주세요'));
        } else {
          host.showToast('브라우저에서 복사를 지원하지 않습니다');
        }
      });
    }
    bindCardSwipeDown(card, stepPreview);
    const favBtn = card.querySelector('#hmap-card-fav');
    favBtn.addEventListener('click', () => {
      const nowOn = host.toggleFav(favTitle);
      favBtn.classList.toggle('on', nowOn);
      favBtn.textContent = nowOn ? '★' : '☆';
      renderChips();
      renderMarkers();
    });
    const detailBtn = card.querySelector('#hmap-open-detail');
    if (detailBtn && primaryInfo) {
      detailBtn.addEventListener('click', () => {
        if (primaryInfo.type === 'schedule') host.openEventModal(primaryInfo.item);
        else host.openInfoModal(primaryInfo.item, { fromMap: true });
      });
    }
  }

  function openDriveSummaryCard(rt) {
    const wasClosed = ui.sheetMode === 'closed';
    ui.sheetMode = 'drive';
    if (wasClosed) pushMapHistory();
    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (!card) return;
    const stopRecs = rt.stops.map((id) => allRecords.find((r) => r.id === id)).filter(Boolean);

    card.innerHTML =
      DRAG_HANDLE_HTML +
      '<div class="hmap-card-head">' +
        '<div>' +
          `<div class="hmap-badges"><span class="hmap-b" style="background:${rt.color};color:#fff;">추천 드라이브</span><span class="hmap-b">${esc(rt.duration)}</span></div>` +
          `<div class="hmap-card-title">${esc(rt.name)}</div>` +
        '</div>' +
        '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
      '</div>' +
      `<div class="hmap-tip">${esc(rt.summary)}</div>` +
      `<div class="hmap-alert">💡 ${esc(rt.tip)}</div>` +
      '<div class="hmap-cluster-list">' +
        stopRecs.map((it, idx) => {
          const m = CAT_META[it.cat] || CAT_META.explore;
          return `<button type="button" class="hmap-cluster-item" data-cid="${esc(it.id)}">` +
            `<span class="hmap-ci-dot" style="background:${rt.color};">${idx + 1}</span>` +
            `<span class="hmap-ci-body"><strong>${esc(it.name)}</strong><small>${m.icon} ${esc(it.parkingFee || it.area || m.label)}</small></span>` +
            '<span class="hmap-ci-arr">›</span>' +
          '</button>';
        }).join('') +
      '</div>';

    card.style.display = 'block';
    syncBottomDockVisibility();
    card.querySelector('#hmap-card-close').addEventListener('click', () => closeCard(false));
    bindCardSwipeDown(card, null);
    card.querySelectorAll('[data-cid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = allRecords.find((r) => r.id === btn.dataset.cid);
        if (rec) {
          if (map) map.flyTo([rec.lat, rec.lng], 15, { duration: 0.35 });
          openPreviewCard(rec);
        }
      });
    });
  }

  function openDayListCard(dateStr) {
    const stops = getDayScheduleStops(dateStr);
    const wasClosed = ui.sheetMode === 'closed';
    ui.sheetMode = 'list';
    if (wasClosed) pushMapHistory();
    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (!card) return;
    card.innerHTML =
      DRAG_HANDLE_HTML +
      '<div class="hmap-card-head">' +
        `<div class="hmap-card-title">📅 ${esc(dateStr)} 일정 동선 (${stops.length}개)</div>` +
        '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
      '</div>' +
      '<div class="hmap-cluster-list">' +
        stops.map((s) =>
          `<button type="button" class="hmap-cluster-item" data-cid="${esc(s.rec.id)}">` +
            `<span class="hmap-ci-dot" style="background:#0b6e75;">${s.seq}</span>` +
            `<span class="hmap-ci-body"><strong>${esc(s.ev.title)}</strong><small>${esc(s.ev.time || '')} · ${esc(s.ev.place || s.rec.name)}</small></span>` +
            '<span class="hmap-ci-arr">›</span>' +
          '</button>'
        ).join('') +
      '</div>';
    card.style.display = 'block';
    syncBottomDockVisibility();
    card.querySelector('#hmap-card-close').addEventListener('click', () => closeCard(false));
    bindCardSwipeDown(card, null);
    card.querySelectorAll('[data-cid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = allRecords.find((r) => r.id === btn.dataset.cid);
        if (rec) {
          if (map) map.flyTo([rec.lat, rec.lng], 15, { duration: 0.35 });
          openPreviewCard(rec);
        }
      });
    });
  }

  function openPlaceListCard(title, items) {
    const wasClosed = ui.sheetMode === 'closed';
    ui.sheetMode = 'list';
    if (wasClosed) pushMapHistory();
    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (!card) return;
    const origin = getRefOrigin();
    const sorted = items.slice().sort((a, b) =>
      haversineM(origin.lat, origin.lng, a.lat, a.lng) - haversineM(origin.lat, origin.lng, b.lat, b.lng)
    );

    card.innerHTML =
      DRAG_HANDLE_HTML +
      '<div class="hmap-card-head">' +
        `<div class="hmap-card-title">${esc(title)}</div>` +
        '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
      '</div>' +
      `<div class="hmap-card-sub" style="margin-bottom:6px;">${esc(origin.label)}에서 가까운 순 정렬</div>` +
      '<div class="hmap-cluster-list">' +
        sorted.slice(0, 60).map((it) => {
          const m = CAT_META[it.cat] || CAT_META.explore;
          const d = formatDistAndTime(haversineM(origin.lat, origin.lng, it.lat, it.lng));
          const favMark = isRecFav(it) ? ' ⭐' : '';
          return `<button type="button" class="hmap-cluster-item" data-cid="${esc(it.id)}">` +
            `<span class="hmap-ci-dot" style="background:${m.color};">${m.icon}</span>` +
            `<span class="hmap-ci-body"><strong>${esc(it.name)}${favMark}</strong><small>${esc(d)}</small></span>` +
            '<span class="hmap-ci-arr">›</span>' +
          '</button>';
        }).join('') +
      '</div>';

    card.style.display = 'block';
    syncBottomDockVisibility();
    card.querySelector('#hmap-card-close').addEventListener('click', () => closeCard(false));
    bindCardSwipeDown(card, null);
    card.querySelectorAll('[data-cid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = allRecords.find((r) => r.id === btn.dataset.cid);
        if (rec) {
          if (map) map.flyTo([rec.lat, rec.lng], Math.max(map.getZoom(), 15), { duration: 0.35 });
          openPreviewCard(rec);
        }
      });
    });
  }

  function openEmergency(type) {
    const origin = getRefOrigin();
    const candidates = allRecords.filter((r) => {
      if (type === 'wc') return r.restroomGrade === 'A' || r.tags.includes('restroom');
      return r.tags.includes('indoor') || r.shade === true;
    }).map((r) => ({
      rec: r,
      dist: haversineM(origin.lat, origin.lng, r.lat, r.lng),
      gradeRank: (type === 'wc' && r.restroomGrade === 'A') ? 0 : 1
    })).sort((a, b) => {
      if (type === 'wc' && a.dist < 600 && b.dist < 600 && a.gradeRank !== b.gradeRank) return a.gradeRank - b.gradeRank;
      return a.dist - b.dist;
    });

    const wasClosed = ui.sheetMode === 'closed';
    ui.sheetMode = 'emergency';
    if (wasClosed) pushMapHistory();
    ui.emergencyType = type;
    ui.emergencyList = candidates.slice(0, 3);
    ui.emergencyIdx = 0;
    renderEmergencyCard();
  }

  function renderEmergencyCard() {
    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (!card || !ui.emergencyList.length) return;
    const cur = ui.emergencyList[ui.emergencyIdx];
    const rec = cur.rec;
    const origin = getRefOrigin();
    const home = mapData.places[mapData.anchors.home];
    const homeDist = haversineM(origin.lat, origin.lng, home.lat, home.lng);
    const navLinks = buildNavLinks(rec, cur.dist);
    const homeNav = buildNavLinks(home, homeDist)[0];

    if (map) map.flyTo([rec.lat, rec.lng], 16, { duration: 0.35 });
    ui.selectedId = rec.id;
    renderMarkers();

    const titlePrefix = ui.emergencyType === 'wc' ? '🚻 가까운 화장실 TOP 3' : '☔ 가까운 실내·피신처 TOP 3';
    card.innerHTML =
      DRAG_HANDLE_HTML +
      '<div class="hmap-card-head">' +
        `<div class="hmap-card-title">${titlePrefix}</div>` +
        '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
      '</div>' +
      '<div class="hmap-top3-tabs">' +
        ui.emergencyList.map((it, idx) =>
          `<button type="button" class="hmap-top3-btn ${idx === ui.emergencyIdx ? 'active' : ''}" data-eidx="${idx}">${idx + 1}위 · ${Math.round(it.dist)}m</button>`
        ).join('') +
      '</div>' +
      `<div class="hmap-card-title" style="margin-top:6px;">${esc(rec.name)}</div>` +
      `<div class="hmap-card-sub">${esc(origin.label)} 기준 <strong>${esc(formatDistAndTime(cur.dist))}</strong></div>` +
      (rec.restroomNote || rec.tip ? `<div class="hmap-tip">${esc(rec.restroomNote || rec.tip)}</div>` : '') +
      '<div class="hmap-actions">' +
        navLinks.map((l) => `<a class="hmap-act-btn ${l.primary ? 'primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('') +
        `<a class="hmap-act-btn soft" href="${esc(homeNav.url)}" target="_blank" rel="noopener noreferrer">🏠 숙소 바로 복귀</a>` +
      '</div>';

    card.style.display = 'block';
    syncBottomDockVisibility();
    card.querySelector('#hmap-card-close').addEventListener('click', () => closeCard(false));
    bindCardSwipeDown(card, null);
    card.querySelectorAll('[data-eidx]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.emergencyIdx = Number(b.dataset.eidx);
        renderEmergencyCard();
      });
    });
  }

  function renderSearchDropdown() {
    const drop = rootEl && rootEl.querySelector('#hmap-search-drop');
    if (!drop) return;
    if (!ui.query) { drop.style.display = 'none'; return; }

    const q = ui.query.toLowerCase();
    const origin = getRefOrigin();
    const hits = allRecords.filter((rec) => {
      const hay = (rec.name + ' ' + (rec.area || '') + ' ' + (rec.tip || '') + ' ' + (rec.parkingNote || '') + ' ' + (rec.restroomNote || '') + ' ' + rec.tags.join(' ')).toLowerCase();
      return hay.includes(q);
    }).map((rec) => ({
      rec,
      dist: haversineM(origin.lat, origin.lng, rec.lat, rec.lng)
    })).sort((a, b) => a.dist - b.dist).slice(0, 8);

    if (!hits.length) {
      drop.innerHTML = '<div class="hmap-sd-empty">일치하는 장소가 없습니다</div>';
      drop.style.display = 'block';
      return;
    }

    drop.innerHTML = hits.map(({ rec, dist }) => {
      const m = CAT_META[rec.cat] || CAT_META.explore;
      return `<button type="button" class="hmap-sd-item" data-sid="${esc(rec.id)}">` +
        `<span class="hmap-sd-ico" style="background:${m.color};">${m.icon}</span>` +
        `<span class="hmap-sd-txt"><strong>${esc(rec.name)}</strong><small>${esc(formatDistAndTime(dist))}</small></span>` +
      '</button>';
    }).join('');
    drop.style.display = 'block';

    drop.querySelectorAll('[data-sid]').forEach((b) => {
      b.addEventListener('click', () => {
        const rec = allRecords.find((r) => r.id === b.dataset.sid);
        if (rec) {
          hideSearchDropdown();
          ui.forcedId = rec.id;
          if (map) map.flyTo([rec.lat, rec.lng], 16, { duration: 0.35 });
          openPreviewCard(rec);
        }
      });
    });
  }

  function hideSearchDropdown() {
    const drop = rootEl && rootEl.querySelector('#hmap-search-drop');
    if (drop) drop.style.display = 'none';
  }

  function toggleLayerPop(forceState, silentPop) {
    const pop = rootEl && rootEl.querySelector('#hmap-layer-pop');
    if (!pop) return;
    const prev = ui.layerMenuOpen;
    ui.layerMenuOpen = typeof forceState === 'boolean' ? forceState : !ui.layerMenuOpen;
    if (!ui.layerMenuOpen) {
      pop.style.display = 'none';
      if (prev && ui.sheetMode === 'closed') popMapHistory(!!silentPop);
      return;
    }
    if (!prev && ui.sheetMode === 'closed') pushMapHistory();

    const theme = host.getTheme();
    const hasKey = !!getCartoKey();
    const isCartoOn = !ui.satMode && ((tileProvider === 'carto' && cartoProbeState === 'ok') || (tileProvider === 'auto' && cartoProbeState === 'ok'));
    const isEsriOn = !ui.satMode && (tileProvider === 'esri' || ((tileProvider === 'auto' || tileProvider === 'carto') && cartoProbeState !== 'ok'));
    const isOsmOn = !ui.satMode && tileProvider === 'osm';
    const isSatOn = !!ui.satMode;
    const cartoBadge = cartoProbeState === 'blocked'
      ? '<span class="hmap-tile-badge blocked">차단됨</span>'
      : (cartoProbeState === 'pending' ? '<span class="hmap-tile-badge probing">확인중</span>' : '');

    pop.innerHTML =
      '<div class="hmap-pop-title">지도 스타일</div>' +
      '<div class="hmap-tile-grid">' +
        '<button type="button" class="hmap-tile-card ' + (isCartoOn ? 'on' : '') + '" data-la="street">' +
          '<div class="hmap-tile-swatch carto">' + cartoBadge + '</div>' +
          '<div class="hmap-tile-name"><span>CARTO</span>' + (isCartoOn ? '<span class="hmap-tile-chk">✓</span>' : '') + '</div>' +
        '</button>' +
        '<button type="button" class="hmap-tile-card ' + (isEsriOn ? 'on' : '') + '" data-la="esri">' +
          '<div class="hmap-tile-swatch esri"></div>' +
          '<div class="hmap-tile-name"><span>Esri 도로</span>' + (isEsriOn ? '<span class="hmap-tile-chk">✓</span>' : '') + '</div>' +
        '</button>' +
        '<button type="button" class="hmap-tile-card ' + (isOsmOn ? 'on' : '') + '" data-la="osm">' +
          '<div class="hmap-tile-swatch osm"></div>' +
          '<div class="hmap-tile-name"><span>OSM 기본</span>' + (isOsmOn ? '<span class="hmap-tile-chk">✓</span>' : '') + '</div>' +
        '</button>' +
        '<button type="button" class="hmap-tile-card ' + (isSatOn ? 'on' : '') + '" data-la="sat">' +
          '<div class="hmap-tile-swatch sat"></div>' +
          '<div class="hmap-tile-name"><span>위성 지도</span>' + (isSatOn ? '<span class="hmap-tile-chk">✓</span>' : '') + '</div>' +
        '</button>' +
      '</div>' +
      (cartoProbeState === 'blocked'
        ? '<button type="button" class="hmap-retry-btn" id="hmap-carto-retry">🔄 CARTO 다시 시도 (캐시 우회)</button>'
        : '') +
      '<div class="hmap-pop-grid">' +
        '<button type="button" class="hmap-pop-btn ' + (theme.sunMode ? 'on' : '') + '" data-la="sun">☀️ 야외 고대비</button>' +
        '<button type="button" class="hmap-pop-btn ' + (ui.showWalkRings ? 'on' : '') + '" data-la="rings">👶 도보 5·10·15분</button>' +
        '<button type="button" class="hmap-pop-btn" data-la="hilton">🎓 학회장(힐튼)</button>' +
        '<button type="button" class="hmap-pop-btn" data-la="oahu">🏝️ 오아후 전체</button>' +
      '</div>' +
      '<div class="hmap-pop-regions">' +
        '<div class="hmap-pop-sub">권역 빠른 이동</div>' +
        '<div class="hmap-reg-row">' +
          '<button type="button" class="hmap-reg-btn" data-reg="waikiki">와이키키</button>' +
          '<button type="button" class="hmap-reg-btn" data-reg="east">동부·카일루아</button>' +
          '<button type="button" class="hmap-reg-btn" data-reg="north">노스쇼어</button>' +
          '<button type="button" class="hmap-reg-btn" data-reg="west">중부·서부</button>' +
        '</div>' +
      '</div>' +
      '<div class="hmap-pop-carto">' +
        '<button type="button" class="hmap-pop-acc-btn" id="hmap-carto-acc">' +
          '<span>🔑 CARTO 키·고급 설정 (' + (hasKey ? '등록됨' : '미등록') + ')</span>' +
          '<span>' + (cartoKeyOpen ? '▴' : '▾') + '</span>' +
        '</button>' +
        '<div id="hmap-carto-body" style="display:' + (cartoKeyOpen ? 'block' : 'none') + ';">' +
          '<div class="hmap-pop-tip">Edge에서 CARTO가 차단되면 주소창 자물쇠 → 추적 방지 끄기 후 다시 시도하세요.</div>' +
          '<div class="hmap-pop-key-row">' +
            '<input type="text" id="hmap-carto-inp" class="hmap-carto-inp" placeholder="CARTO API 키" value="' + esc(getCartoKey()) + '">' +
            '<button type="button" class="hmap-pop-save" id="hmap-carto-save">적용</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    pop.style.display = 'block';
    const retryBtn = pop.querySelector('#hmap-carto-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        retryBtn.disabled = true;
        retryBtn.textContent = 'CARTO 연결 확인 중...';
        cartoRetryEpoch++;
        ui.satMode = false;
        tileProvider = 'auto';
        cartoProbeState = 'pending';
        probeCartoKey(getCartoKey(), true).then((st) => {
          if (st === 'ok') {
            toggleLayerPop(false);
          } else {
            cartoKeyOpen = true;
            toggleLayerPop(true, true);
            showStatusPill('브라우저 차단 유지 · Esri 도로 지도 유지');
          }
        });
      });
    }

    const accBtn = pop.querySelector('#hmap-carto-acc');
    if (accBtn) {
      accBtn.addEventListener('click', () => {
        cartoKeyOpen = !cartoKeyOpen;
        const body = pop.querySelector('#hmap-carto-body');
        if (body) body.style.display = cartoKeyOpen ? 'block' : 'none';
        accBtn.lastElementChild.textContent = cartoKeyOpen ? '▴' : '▾';
      });
    }

    pop.querySelectorAll('[data-la]').forEach((b) => {
      b.addEventListener('click', () => {
        const act = b.dataset.la;
        if (act === 'street') {
          if (cartoProbeState === 'blocked') {
            cartoKeyOpen = true;
            cartoRetryEpoch++;
            ui.satMode = false;
            tileProvider = 'auto';
            cartoProbeState = 'pending';
            showStatusPill('CARTO 연결 다시 확인 중...');
            probeCartoKey(getCartoKey(), true).then((st) => {
              if (st !== 'ok' && ui.layerMenuOpen) toggleLayerPop(true, true);
            });
            toggleLayerPop(true, true);
            return;
          }
          ui.satMode = false;
          tileProvider = 'carto';
          forceOsmFallback = false;
          applyBaseTile();
        }
        else if (act === 'esri') { ui.satMode = false; tileProvider = 'esri'; applyBaseTile(); }
        else if (act === 'osm') { ui.satMode = false; tileProvider = 'osm'; applyBaseTile(); }
        else if (act === 'sat') { ui.satMode = true; applyBaseTile(); }
        else if (act === 'sun') { host.toggleSunMode(); applyBaseTile(); renderMarkers(); }
        else if (act === 'rings') {
          ui.showWalkRings = !ui.showWalkRings;
          drawWalkRings();
          if (ui.showWalkRings && map) {
            const h = mapData.places[mapData.anchors.home];
            map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
            showStatusPill('숙소 기준 유아 도보 5·10·15분 반경 링 표시');
          }
        } else if (act === 'hilton' && map) {
          const hl = mapData.places[mapData.anchors.conference];
          map.flyTo([hl.lat, hl.lng], 15, { duration: 0.35 });
          openPreviewCard(allRecords.find((r) => r.id === mapData.anchors.conference));
        } else if (act === 'oahu' && map) {
          map.flyTo([21.46, -157.95], 10, { duration: 0.4 });
        }
        toggleLayerPop(false);
      });
    });

    const REG_VIEWS = {
      waikiki: { center: [21.278, -157.829], zoom: 14, label: '와이키키·시내' },
      east:    { center: [21.345, -157.715], zoom: 12, label: '동부·카일루아' },
      north:   { center: [21.625, -158.020], zoom: 11, label: '노스쇼어·북부' },
      west:    { center: [21.395, -158.015], zoom: 11, label: '중부·서부' }
    };
    pop.querySelectorAll('[data-reg]').forEach((rb) => {
      rb.addEventListener('click', () => {
        const rv = REG_VIEWS[rb.dataset.reg];
        if (rv && map) {
          map.flyTo(rv.center, rv.zoom, { duration: 0.4 });
          showStatusPill('📍 ' + rv.label + ' 권역으로 이동');
        }
        toggleLayerPop(false);
      });
    });
    const saveBtn = pop.querySelector('#hmap-carto-save');
    const inp = pop.querySelector('#hmap-carto-inp');
    if (saveBtn && inp) {
      saveBtn.addEventListener('click', () => {
        setCartoKey(inp.value);
        host.showToast(inp.value.trim() ? 'CARTO 고화질 타일 키를 적용하고 연결을 확인 중이에요' : '기본 지도로 전환했어요');
        toggleLayerPop(false);
      });
    }
  }

  function handleGpsClick() {
    if (!navigator.geolocation) {
      const h = mapData.places[mapData.anchors.home];
      if (map) map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
      showStatusPill('위치 기능 미지원 → 숙소 기준으로 이동');
      return;
    }
    showStatusPill('현재 위치 확인 중...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        ui.userPos = { lat: latitude, lng: longitude };
        ui.userAcc = accuracy;
        const bb = mapData.BBOX;
        const inOahu = latitude >= bb.minLat && latitude <= bb.maxLat && longitude >= bb.minLng && longitude <= bb.maxLng;
        if (!inOahu) { ui.userPos = null; ui.userAcc = null;
          const h = mapData.places[mapData.anchors.home];
          if (map) map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
          showStatusPill('현재 오아후 외부 → 숙소(2510호) 중심으로 표시');
          return;
        }
        if (accuracy > 50) showStatusPill(`GPS 신호 약함(오차 약 ${Math.round(accuracy)}m)`);
        else showStatusPill('📍 내 위치로 이동했습니다');
        if (map && window.L) {
          if (userMarker) map.removeLayer(userMarker);
          userMarker = window.L.circleMarker([latitude, longitude], {
            renderer: canvasRenderer,
            radius: 8,
            fillColor: '#2563eb',
            fillOpacity: 1,
            color: '#ffffff',
            weight: 3
          }).addTo(map);
          map.flyTo([latitude, longitude], 15, { duration: 0.35 });
        }
      },
      () => {
        const h = mapData.places[mapData.anchors.home];
        if (map) map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
        showStatusPill('위치 권한 미허용 → 숙소(2510호) 중심으로 이동');
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
    );
  }

  function handleHomeWalkClick() {
    const h = mapData.places[mapData.anchors.home];
    ui.showWalkRings = !ui.showWalkRings;
    drawWalkRings();
    if (map) map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
    const homeBtn = rootEl && rootEl.querySelector('#hmap-btn-home');
    if (homeBtn) homeBtn.classList.toggle('is-on', ui.showWalkRings);
    showStatusPill(ui.showWalkRings ? '🏠 숙소 중심 · 유아 도보 5·10·15분 링 ON' : '🏠 숙소(2510호) 중심으로 이동');
  }

  function renderOfflineList() {
    const ov = rootEl && rootEl.querySelector('#hmap-offline-view');
    if (!ov) return;
    const origin = getRefOrigin();
    const list = allRecords
      .filter((r) => matchesFilter(r, ui.filter))
      .map((r) => ({ rec: r, dist: haversineM(origin.lat, origin.lng, r.lat, r.lng) }))
      .sort((a, b) => a.dist - b.dist);

    ov.style.display = 'block';
    ov.innerHTML =
      '<div class="hmap-off-banner">📡 오프라인 안전 모드 · 거리순 목록 및 외부 길안내 정상 작동</div>' +
      '<div class="hmap-off-list">' +
        list.slice(0, 50).map(({ rec, dist }) => {
          const m = CAT_META[rec.cat] || CAT_META.explore;
          const nav = buildNavLinks(rec, dist)[0];
          return '<div class="hmap-off-item">' +
            `<div class="hmap-off-main"><span class="hmap-b" style="background:${m.color};color:#fff;">${m.icon} ${esc(m.label)}</span> <strong>${esc(rec.name)}</strong><div class="hmap-card-sub">${esc(origin.label)} 기준 ${esc(formatDistAndTime(dist))}</div></div>` +
            `<a class="hmap-act-btn primary" href="${esc(nav.url)}" target="_blank" rel="noopener noreferrer">길안내 ↗</a>` +
          '</div>';
        }).join('') +
      '</div>';
  }

  function bindControls() {
    const searchEl = rootEl.querySelector('#hmap-search');
    const clrEl = rootEl.querySelector('#hmap-search-clr');
    const retBtn = rootEl.querySelector('#hmap-return-btn');

    searchEl.addEventListener('input', () => {
      ui.query = searchEl.value.trim();
      clrEl.style.display = ui.query ? 'inline-flex' : 'none';
      renderSearchDropdown();
      renderChips();
      renderMarkers();
      if (offlineDegraded) renderOfflineList();
    });
    searchEl.addEventListener('focus', () => {
      if (ui.query) renderSearchDropdown();
    });
    clrEl.addEventListener('click', () => {
      searchEl.value = '';
      ui.query = '';
      clrEl.style.display = 'none';
      hideSearchDropdown();
      renderChips();
      renderMarkers();
      if (offlineDegraded) renderOfflineList();
    });

    retBtn.addEventListener('click', () => {
      ui.returnTabLabel = null;
      retBtn.style.display = 'none';
      host.returnToPrevTab();
    });

    rootEl.querySelector('#hmap-btn-zin').addEventListener('click', () => { if (map) map.zoomIn(); });
    rootEl.querySelector('#hmap-btn-zout').addEventListener('click', () => { if (map) map.zoomOut(); });
    rootEl.querySelector('#hmap-btn-gps').addEventListener('click', handleGpsClick);
    rootEl.querySelector('#hmap-btn-home').addEventListener('click', handleHomeWalkClick);
    rootEl.querySelector('#hmap-btn-layer').addEventListener('click', () => toggleLayerPop());
    rootEl.querySelector('#hmap-bounds-btn').addEventListener('click', () => {
      ui.boundsOnly = !ui.boundsOnly;
      updateListPill();
      showStatusPill(ui.boundsOnly ? '현재 보고 있는 지도 화면 안의 장소만 목록에 표시' : '오아후 전체 기준으로 목록 표시');
    });
    rootEl.querySelector('#hmap-list-btn').addEventListener('click', () => {
      if (ui.filter === 'drive' && !ui.driveExtras) {
        const rt = getActiveDriveRoute();
        if (rt) openDriveSummaryCard(rt);
      } else if (ui.filter === 'schedule') {
        openDayListCard(ui.activeDayDate);
      } else {
        const curLabel = (QUICK_FILTERS.find((f) => f.id === ui.filter) || {}).label || '전체';
        const items = getFilteredSortedList();
        const scopeTxt = ui.boundsOnly ? '현재 화면 ' : '';
        openPlaceListCard(`${scopeTxt}${curLabel} 목록 (${items.length}곳)`, items);
      }
    });
    rootEl.querySelector('#hmap-emerg-wc').addEventListener('click', () => openEmergency('wc'));
    rootEl.querySelector('#hmap-emerg-rain').addEventListener('click', () => openEmergency('rain'));
  }

  function updateReturnButton() {
    const retBtn = rootEl && rootEl.querySelector('#hmap-return-btn');
    if (!retBtn) return;
    if (ui.returnTabLabel) {
      retBtn.textContent = `← ${ui.returnTabLabel}`;
      retBtn.style.display = 'inline-flex';
    } else {
      retBtn.style.display = 'none';
    }
  }

  function recoverWebKitCanvas() {
    if (!mounted || !map) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!map) return;
        map.invalidateSize({ pan: false, animate: false });
        if (baseTileLayer && baseTileLayer.redraw) baseTileLayer.redraw();
        renderMarkers();
      });
    });
  }

  async function init(containerEl, hostApi, dataObj) {
    rootEl = containerEl;
    host = hostApi;
    mapData = dataObj;

    buildRecords();
    renderShellHtml();
    bindControls();
    renderChips();
    renderSubbar();

    try {
      const L = await loadLeafletWithTimeout();
      const home = mapData.places[mapData.anchors.home];
      const bb = mapData.BBOX;
      canvasRenderer = L.canvas({ padding: 0.5, tolerance: 12 });

      // Start centered on Waikiki/Home (zoom 14) so Mom & Dad immediately see usable Waikiki area!
      map = L.map(rootEl.querySelector('#hmap-canvas'), {
        center: [home.lat, home.lng],
        zoom: 14,
        minZoom: 9,
        maxZoom: 18,
        maxBounds: [[bb.minLat - 2.2, bb.minLng - 3.0], [bb.maxLat + 2.2, bb.maxLng + 3.0]],
        maxBoundsViscosity: 0.4,
        zoomControl: false,
        preferCanvas: true
      });

      applyBaseTile();
      drawRouteOverlay();
      renderMarkers();

      let moveTimer = null;
      map.on('movestart', () => {
        if (ui.layerMenuOpen) toggleLayerPop(false);
        hideSearchDropdown();
      });
      map.on('moveend zoomend', () => {
        clearTimeout(moveTimer);
        moveTimer = setTimeout(() => { renderMarkers(); updateListPill(); }, 150);
      });
      map.on('click', () => {
        if (ui.layerMenuOpen) toggleLayerPop(false);
        hideSearchDropdown();
      });

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') recoverWebKitCanvas();
      });
      window.addEventListener('pageshow', recoverWebKitCanvas);
      window.addEventListener('orientationchange', recoverWebKitCanvas);
    } catch (err) {
      offlineDegraded = true;
      renderOfflineList();
      syncBottomDockVisibility();
      host.reportError(err, 'leaflet-fallback');
    }
  }

  function mount(params) {
    mounted = true;
    buildRecords();
    if (params && params.returnTabLabel) ui.returnTabLabel = params.returnTabLabel;
    updateReturnButton();
    if (map) {
      applyBaseTile();
      drawRouteOverlay();
      recoverWebKitCanvas();
    } else if (offlineDegraded) {
      renderOfflineList();
    }
    renderChips();
    renderSubbar();
    syncBottomDockVisibility();
  }

  function unmount() {
    mounted = false;
    toggleLayerPop(false, true);
    hideSearchDropdown();
    if (map && map.stop) map.stop();
  }

  function focusItem(titleOrId, opts) {
    if (!mapData) return false;
    const placeId = mapData.places[titleOrId] ? titleOrId : mapData.aliases[titleOrId];
    if (!placeId) return false;
    const rec = allRecords.find((r) => r.id === placeId);
    if (!rec) return false;

    ui.forcedId = placeId;
    if (opts && opts.returnTabLabel) {
      ui.returnTabLabel = opts.returnTabLabel;
      updateReturnButton();
    }
    if (map) {
      requestAnimationFrame(() => {
        map.invalidateSize({ pan: false, animate: false });
        map.flyTo([rec.lat, rec.lng], 16, { duration: 0.4 });
        openPreviewCard(rec);
      });
    } else {
      openPreviewCard(rec);
    }
    return true;
  }

  function destroy() {
    mounted = false;
    if (map) {
      try { map.remove(); } catch (e) {}
      map = null;
    }
    if (rootEl) rootEl.innerHTML = '';
  }

  window.HawaiiMapModule = Object.freeze({
    CONTRACT_VERSION: 1,
    init,
    mount,
    unmount,
    focusItem,
    hasOpenPopup,
    closePopup,
    destroy
  });
})();
/* EOF: map-core.js | VER: v64 */
/* v79_CORE_OK */
/* v80_CORE_OK */
/* v81_CORE_OK */
