/* FILE: map-core.js | VER: v51 */
(function () {
  'use strict';

  // === OPTION A: CARTO API KEY SLOT ===
  // 2026-09-25부터 CARTO 무료 타일은 Referer 제한 API 키가 필요합니다.
  // 키를 아래에 입력하거나, 지도 탭 우측 [레이어 → CARTO 키 설정]에서 바로 등록할 수 있습니다.
  // 키가 비어 있으면 자동으로 무키 OSM + Esri 위성 + 오프라인 오아후 벡터 언더레이로 즉시 작동합니다.
  const DEFAULT_CARTO_KEY = 'cb1_5lqc_1_b1c8abcda0e967a920c481a3';
  const CARTO_KEY_STORAGE = 'hawaii_map_carto_key';

  const LEAFLET_VER = '1.9.4';
  const LEAFLET_CSS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
  const LEAFLET_JS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
  const CDN_TIMEOUT_MS = 4000;

  const CAT_META = {
    anchor:    { label: '거점', color: '#1e293b', icon: '🏠', z: 90 },
    explore:   { label: '탐험', color: '#0d9488', icon: '🌴', z: 50 },
    quickStop: { label: '들르기', color: '#0284c7', icon: '🚗', z: 45 },
    dining:    { label: '맛집', color: '#ea580c', icon: '🍽️', z: 55 },
    momKids:   { label: '학회·아이', color: '#e11d48', icon: '👶', z: 60 },
    event:     { label: '행사', color: '#e11d48', icon: '✨', z: 65 },
    mart:      { label: '마트', color: '#9333ea', icon: '🛒', z: 40 },
    parking:   { label: '주차', color: '#475569', icon: '🅿️', z: 30 },
    amenity:   { label: '편의', color: '#0369a1', icon: '🚻', z: 35 },
    transport: { label: '교통', color: '#334155', icon: '✈️', z: 40 },
    driving:   { label: '운전', color: '#b45309', icon: '⛽', z: 35 }
  };

  const QUICK_FILTERS = [
    { id: 'default',   label: '핵심' },
    { id: 'fav',       label: '⭐ 찜' },
    { id: 'explore',   label: '🌴 탐험' },
    { id: 'dining',    label: '🍽️ 맛집' },
    { id: 'quickStop', label: '🚗 들르기' },
    { id: 'indoor',    label: '☔ 실내' },
    { id: 'parking',   label: '🅿️ 주차' },
    { id: 'mart',      label: '🛒 마트' },
    { id: 'momEvent',  label: '📅 학회·행사' }
  ];

  let rootEl = null;
  let host = null;
  let mapData = null;
  let map = null;
  let canvasRenderer = null;
  let baseTileLayer = null;
  let underlayGroup = null;
  let markerGroup = null;
  let walkRingGroup = null;
  let userMarker = null;
  let allRecords = [];
  let mounted = false;
  let offlineDegraded = false;
  let tileErrorTimes = [];
  let forceOsmFallback = false;

  const ui = {
    filter: 'default',
    query: '',
    satMode: false,
    showWalkRings: false,
    selectedId: null,
    forcedId: null,
    returnTabLabel: null,
    userPos: null,
    userAcc: null,
    gpsCycle: 0,
    layerMenuOpen: false,
    sheetMode: 'closed', // 'closed' | 'preview' | 'cluster' | 'emergency'
    emergencyType: null,
    emergencyList: [],
    emergencyIdx: 0,
    clusterItems: [],
    collapsedTop: false
  };

  function getCartoKey() {
    try {
      const saved = localStorage.getItem(CARTO_KEY_STORAGE);
      if (saved && saved.trim()) return saved.trim();
    } catch (e) {}
    return DEFAULT_CARTO_KEY;
  }

  function setCartoKey(val) {
    try {
      if (val && val.trim()) localStorage.setItem(CARTO_KEY_STORAGE, val.trim());
      else localStorage.removeItem(CARTO_KEY_STORAGE);
    } catch (e) {}
    forceOsmFallback = false;
    tileErrorTimes = [];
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
    // Child-adjusted walking speed: 2.7 km/h (약 45 m/min)
    if (meters <= 1400) {
      const walkMin = Math.max(1, Math.round(roadM / 45));
      return `${distStr} · 유아도보 약 ${walkMin}분`;
    }
    const speedMpm = meters < 5000 ? 330 : 700; // Waikiki city vs highway
    const driveMin = Math.max(3, Math.round(roadM / speedMpm) + 3);
    return `${distStr} · 차량 약 ${driveMin}분`;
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

    // Enrich canonical places with linked source items from existing v50 data (non-destructive)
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

  function matchesFilter(rec, filterId) {
    if (ui.forcedId && rec.id === ui.forcedId) return true;
    if (ui.query) {
      const q = ui.query.toLowerCase();
      const hay = (rec.name + ' ' + (rec.area || '') + ' ' + (rec.tip || '') + ' ' + (rec.parkingNote || '') + ' ' + rec.tags.join(' ')).toLowerCase();
      if (!hay.includes(q)) return false;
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
      case 'momEvent':
        return rec.cat === 'momKids' || rec.cat === 'event' || rec.tags.includes('momKids') || rec.tags.includes('event');
      default:
        return true;
    }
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

  function renderShellHtml() {
    rootEl.innerHTML =
      '<div class="hmap-wrap">' +
        '<div id="hmap-canvas" class="hmap-canvas" aria-label="오아후 지도"></div>' +
        '<div id="hmap-offline-view" class="hmap-offline-view" style="display:none;"></div>' +
        '<div id="hmap-top" class="hmap-top">' +
          '<div class="hmap-search-row">' +
            '<button type="button" id="hmap-return-btn" class="hmap-return-btn" style="display:none;">← 복귀</button>' +
            '<input type="search" id="hmap-search" class="hmap-search" placeholder="오아후 장소·맛집·주차·화장실 검색" autocomplete="off">' +
            '<button type="button" id="hmap-search-clr" class="hmap-search-clr" style="display:none;" aria-label="검색 지우기">✕</button>' +
          '</div>' +
          '<div id="hmap-chips" class="hmap-chips"></div>' +
          '<div id="hmap-status-pill" class="hmap-status-pill" style="display:none;"></div>' +
        '</div>' +
        '<div id="hmap-fab-right" class="hmap-fab-right">' +
          '<button type="button" id="hmap-btn-gps" class="hmap-fab" aria-label="내 위치 및 거점 전환" title="내 위치 · 숙소 · 전체 오아후">📍</button>' +
          '<button type="button" id="hmap-btn-layer" class="hmap-fab" aria-label="지도 레이어 및 설정" title="레이어 · 선모드 · 도보링">☰</button>' +
        '</div>' +
        '<div id="hmap-layer-pop" class="hmap-layer-pop" style="display:none;"></div>' +
        '<div id="hmap-emerg-bar" class="hmap-emerg-bar">' +
          '<button type="button" id="hmap-emerg-wc" class="hmap-emerg-btn wc">🚻 화장실 최단</button>' +
          '<button type="button" id="hmap-emerg-rain" class="hmap-emerg-btn rain">☔ 비·더위 피신</button>' +
        '</div>' +
        '<div id="hmap-card" class="hmap-card" style="display:none;"></div>' +
      '</div>';
  }

  function applyBaseTile() {
    if (!map || !window.L) return;
    const L = window.L;
    if (baseTileLayer) {
      map.removeLayer(baseTileLayer);
      baseTileLayer = null;
    }

    const theme = host.getTheme();
    const cartoKey = getCartoKey();
    const pane = map.getPane('tilePane');
    if (pane) {
      pane.classList.remove('hmap-tile-dark-filter', 'hmap-tile-sun-filter');
    }

    let url = '';
    let opts = {
      maxZoom: 18,
      keepBuffer: 1,
      updateWhenZooming: false,
      updateWhenIdle: true,
      crossOrigin: true
    };

    if (ui.satMode) {
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      opts.maxNativeZoom = 18;
      opts.attribution = 'Source: Esri, Maxar, Earthstar Geographics';
    } else if (cartoKey && !forceOsmFallback) {
      const style = theme.darkMode ? 'dark_all' : 'rastertiles/voyager';
      url = `https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(cartoKey)}`;
      opts.subdomains = 'abcd';
      opts.maxNativeZoom = 19;
      opts.attribution = '© OpenStreetMap contributors, © CARTO';
    } else {
      url = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
      opts.maxNativeZoom = 19;
      opts.attribution = '© OpenStreetMap contributors';
      if (theme.darkMode && pane) pane.classList.add('hmap-tile-dark-filter');
    }

    if (theme.sunMode && !ui.satMode && pane) {
      pane.classList.add('hmap-tile-sun-filter');
    }

    baseTileLayer = L.tileLayer(url, opts);
    baseTileLayer.on('tileerror', () => {
      const now = Date.now();
      tileErrorTimes = tileErrorTimes.filter((t) => now - t < 5000);
      tileErrorTimes.push(now);
      if (tileErrorTimes.length >= 6) {
        if (cartoKey && !forceOsmFallback && !ui.satMode) {
          forceOsmFallback = true;
          tileErrorTimes = [];
          applyBaseTile();
          showStatusPill('CARTO 타일 오류 → 기본 지도로 자동 전환');
        } else {
          showStatusPill('오프라인 기본 지도 · 핀·거리 계산 정상 작동');
        }
      }
    });
    baseTileLayer.addTo(map);
  }

  function showStatusPill(msg) {
    const el = rootEl && rootEl.querySelector('#hmap-status-pill');
    if (!el) return;
    if (!msg) { el.style.display = 'none'; return; }
    el.textContent = msg;
    el.style.display = 'inline-block';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.display = 'none'; }, 4200);
  }

  function drawOfflineUnderlay() {
    if (!map || !window.L || !mapData.oahuOutline) return;
    const L = window.L;
    if (underlayGroup) map.removeLayer(underlayGroup);
    underlayGroup = L.layerGroup();

    const coast = mapData.oahuOutline.coast || [];
    if (coast.length) {
      L.polygon(coast, {
        renderer: canvasRenderer,
        color: '#0b6e75',
        weight: 1.5,
        fillColor: '#e7f1ed',
        fillOpacity: 0.45,
        interactive: false
      }).addTo(underlayGroup);
    }
    (mapData.oahuOutline.roads || []).forEach((line) => {
      L.polyline(line, {
        renderer: canvasRenderer,
        color: '#64748b',
        weight: 1.4,
        opacity: 0.5,
        dashArray: '4 4',
        interactive: false
      }).addTo(underlayGroup);
    });
    underlayGroup.addTo(map);
    if (underlayGroup.eachLayer) {
      underlayGroup.eachLayer((l) => { if (l.bringToBack) l.bringToBack(); });
    }
  }

  function drawWalkRings() {
    if (!map || !window.L) return;
    const L = window.L;
    if (walkRingGroup) {
      map.removeLayer(walkRingGroup);
      walkRingGroup = null;
    }
    if (!ui.showWalkRings) return;
    const home = mapData.places[mapData.anchors.home];
    walkRingGroup = L.layerGroup();
    // Child-adjusted walking radius rings from Aston Waikiki Sunset
    [
      { r: 250, label: '유아 도보 약 5분 (250m)', color: '#0d9488' },
      { r: 500, label: '유아 도보 약 10분 (500m)', color: '#0284c7' },
      { r: 750, label: '유아 도보 약 15분 (750m)', color: '#ea580c' }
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

  function renderChips() {
    const el = rootEl && rootEl.querySelector('#hmap-chips');
    if (!el) return;
    const bounds = map ? map.getBounds() : null;
    el.innerHTML = QUICK_FILTERS.map((f) => {
      const cnt = allRecords.filter((r) => {
        if (!matchesFilter(r, f.id)) return false;
        if (!bounds || r.cat === 'anchor') return true;
        return bounds.contains([r.lat, r.lng]);
      }).length;
      const act = ui.filter === f.id ? 'active' : '';
      return `<button type="button" class="hmap-chip ${act}" data-hf="${f.id}">${esc(f.label)} <span class="hmap-cnt">${cnt}</span></button>`;
    }).join('');
    el.querySelectorAll('.hmap-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.filter = btn.dataset.hf;
        ui.forcedId = null;
        renderChips();
        renderMarkers();
        if (offlineDegraded) renderOfflineList();
      });
    });
  }

  function renderMarkers() {
    if (!map || !window.L) return;
    const L = window.L;
    if (markerGroup) markerGroup.clearLayers();
    else markerGroup = L.layerGroup().addTo(map);

    const visible = allRecords.filter((r) => matchesFilter(r, ui.filter));
    const zoom = map.getZoom();
    const theme = host.getTheme();

    // Lightweight 46px screen-space grid clustering (zero external plugin!)
    const cellSize = zoom >= 17 ? 1 : 46;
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
        const radius = rec.cat === 'anchor' ? 11 : (sel ? 11 : (fav ? 9 : (rec.cat === 'parking' ? 7 : 8)));
        const strokeColor = fav ? '#f59e0b' : (theme.sunMode ? '#111827' : '#ffffff');
        const strokeW = fav ? 3 : (theme.sunMode ? 3 : 2.2);

        const m = L.circleMarker([rec.lat, rec.lng], {
          renderer: canvasRenderer,
          radius,
          fillColor: meta.color,
          fillOpacity: 0.95,
          color: strokeColor,
          weight: strokeW
        });
        m.on('click', () => openPreviewCard(rec));
        m.addTo(markerGroup);

        // Anchor label for home/conference
        if (rec.cat === 'anchor' || sel) {
          const icon = L.divIcon({
            className: 'hmap-pin-lbl-wrap',
            html: `<div class="hmap-pin-lbl ${rec.cat === 'anchor' ? 'is-anchor' : 'is-sel'}">${esc(rec.cat === 'anchor' ? (rec.id === mapData.anchors.home ? '🏠 숙소' : '🎓 학회') : rec.name.slice(0, 14))}</div>`,
            iconSize: [0, 0],
            iconAnchor: [0, -14]
          });
          L.marker([rec.lat, rec.lng], { icon, interactive: false }).addTo(markerGroup);
        }
      } else {
        // Cluster marker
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
            openClusterCard(group);
          }
        });
        cm.addTo(markerGroup);
      }
    });
  }

  function syncEmergencyBarVisibility() {
    const bar = rootEl && rootEl.querySelector('#hmap-emerg-bar');
    if (!bar) return;
    // State-exclusive: hide emergency bar when preview/cluster/emergency card is open
    bar.style.display = (ui.sheetMode === 'closed' && !offlineDegraded) ? 'flex' : 'none';
  }

  function closeCard() {
    ui.sheetMode = 'closed';
    ui.selectedId = null;
    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (card) card.style.display = 'none';
    syncEmergencyBarVisibility();
    renderMarkers();
  }

  function openPreviewCard(rec) {
    ui.selectedId = rec.id;
    ui.sheetMode = 'preview';
    ui.layerMenuOpen = false;
    toggleLayerPop(false);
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

    card.innerHTML =
      '<div class="hmap-card-head">' +
        '<div class="hmap-card-title-wrap">' +
          `<div class="hmap-badges">${badges.join('')}</div>` +
          `<div class="hmap-card-title">${esc(rec.name)}</div>` +
          `<div class="hmap-card-sub">${esc(origin.label)} 기준 ${esc(formatDistAndTime(distM))}${rec.area ? ' · ' + esc(rec.area) : ''}</div>` +
        '</div>' +
        '<div class="hmap-card-head-acts">' +
          `<button type="button" class="hmap-ico-btn ${fav ? 'on' : ''}" id="hmap-card-fav" aria-label="찜하기">${fav ? '★' : '☆'}</button>` +
          '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
        '</div>' +
      '</div>' +
      (rec.alert ? `<div class="hmap-alert">⚠️ ${esc(rec.alert)}</div>` : '') +
      (rec.tip || rec.parkingNote || rec.restroomNote ? `<div class="hmap-tip">${esc(rec.tip || rec.parkingNote || rec.restroomNote)}</div>` : '') +
      '<div class="hmap-actions">' +
        navLinks.map((l) => `<a class="hmap-act-btn ${l.primary ? 'primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('') +
        (primaryInfo ? '<button type="button" class="hmap-act-btn" id="hmap-open-detail">상세 보기</button>' : '') +
      '</div>' +
      '<div class="hmap-law-note">하와이 주법(HRS § 291C-137) 주행 중 조작 금지 · 정차 또는 동승자 이용</div>';

    card.style.display = 'block';
    syncEmergencyBarVisibility();

    card.querySelector('#hmap-card-close').addEventListener('click', closeCard);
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

  function openClusterCard(items) {
    ui.sheetMode = 'cluster';
    ui.clusterItems = items;
    const card = rootEl && rootEl.querySelector('#hmap-card');
    if (!card) return;
    const origin = getRefOrigin();
    const sorted = items.slice().sort((a, b) =>
      haversineM(origin.lat, origin.lng, a.lat, a.lng) - haversineM(origin.lat, origin.lng, b.lat, b.lng)
    );

    card.innerHTML =
      '<div class="hmap-card-head">' +
        `<div class="hmap-card-title">이 구역 장소 (${sorted.length}곳)</div>` +
        '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
      '</div>' +
      '<div class="hmap-cluster-list">' +
        sorted.map((it) => {
          const m = CAT_META[it.cat] || CAT_META.explore;
          const d = formatDistAndTime(haversineM(origin.lat, origin.lng, it.lat, it.lng));
          return `<button type="button" class="hmap-cluster-item" data-cid="${esc(it.id)}">` +
            `<span class="hmap-ci-dot" style="background:${m.color};">${m.icon}</span>` +
            `<span class="hmap-ci-body"><strong>${esc(it.name)}</strong><small>${esc(d)}</small></span>` +
            '<span class="hmap-ci-arr">›</span>' +
          '</button>';
        }).join('') +
      '</div>';

    card.style.display = 'block';
    syncEmergencyBarVisibility();
    card.querySelector('#hmap-card-close').addEventListener('click', closeCard);
    card.querySelectorAll('[data-cid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = allRecords.find((r) => r.id === btn.dataset.cid);
        if (rec) {
          if (map) map.flyTo([rec.lat, rec.lng], Math.max(map.getZoom(), 16), { duration: 0.3 });
          openPreviewCard(rec);
        }
      });
    });
  }

  function openEmergency(type) {
    // 3-second rule: skip map clutter, show #1 nearest A-grade restroom or indoor shelter directly
    const origin = getRefOrigin();
    const candidates = allRecords.filter((r) => {
      if (type === 'wc') return r.restroomGrade === 'A' || r.tags.includes('restroom');
      return r.tags.includes('indoor') || r.shade === true;
    }).map((r) => ({
      rec: r,
      dist: haversineM(origin.lat, origin.lng, r.lat, r.lng),
      gradeRank: (type === 'wc' && r.restroomGrade === 'A') ? 0 : 1
    })).sort((a, b) => {
      // Prioritize A-grade restrooms within 600m first
      if (type === 'wc' && a.dist < 600 && b.dist < 600 && a.gradeRank !== b.gradeRank) {
        return a.gradeRank - b.gradeRank;
      }
      return a.dist - b.dist;
    });

    ui.sheetMode = 'emergency';
    ui.emergencyType = type;
    ui.emergencyList = candidates.slice(0, 6);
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

    const titlePrefix = ui.emergencyType === 'wc' ? '🚻 최단 화장실' : '☔ 최단 실내·피신처';
    card.innerHTML =
      '<div class="hmap-card-head">' +
        '<div>' +
          `<div class="hmap-badges"><span class="hmap-b ${ui.emergencyType === 'wc' ? 'err' : 'ok'}">${titlePrefix} (${ui.emergencyIdx + 1}/${ui.emergencyList.length})</span>${rec.restroomGrade === 'A' ? '<span class="hmap-b ok">A급 실내</span>' : ''}</div>` +
          `<div class="hmap-card-title">${esc(rec.name)}</div>` +
          `<div class="hmap-card-sub">${esc(origin.label)} 기준 <strong>${esc(formatDistAndTime(cur.dist))}</strong></div>` +
        '</div>' +
        '<button type="button" class="hmap-ico-btn" id="hmap-card-close" aria-label="닫기">✕</button>' +
      '</div>' +
      (rec.restroomNote || rec.tip ? `<div class="hmap-tip">${esc(rec.restroomNote || rec.tip)}</div>` : '') +
      '<div class="hmap-actions">' +
        navLinks.map((l) => `<a class="hmap-act-btn ${l.primary ? 'primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('') +
        (ui.emergencyList.length > 1 ? '<button type="button" class="hmap-act-btn" id="hmap-emerg-next">다음 가까운 곳 →</button>' : '') +
        `<a class="hmap-act-btn soft" href="${esc(homeNav.url)}" target="_blank" rel="noopener noreferrer">🏠 숙소 바로 복귀</a>` +
      '</div>';

    card.style.display = 'block';
    syncEmergencyBarVisibility();

    card.querySelector('#hmap-card-close').addEventListener('click', closeCard);
    const nextBtn = card.querySelector('#hmap-emerg-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        ui.emergencyIdx = (ui.emergencyIdx + 1) % ui.emergencyList.length;
        renderEmergencyCard();
      });
    }
  }

  function toggleLayerPop(forceState) {
    const pop = rootEl && rootEl.querySelector('#hmap-layer-pop');
    if (!pop) return;
    ui.layerMenuOpen = typeof forceState === 'boolean' ? forceState : !ui.layerMenuOpen;
    if (!ui.layerMenuOpen) { pop.style.display = 'none'; return; }

    const theme = host.getTheme();
    const hasKey = !!getCartoKey();
    pop.innerHTML =
      '<div class="hmap-pop-title">지도 레이어 · 편의 설정</div>' +
      '<div class="hmap-pop-grid">' +
        `<button type="button" class="hmap-pop-btn ${!ui.satMode ? 'on' : ''}" data-la="street">🗺️ 일반 지도</button>` +
        `<button type="button" class="hmap-pop-btn ${ui.satMode ? 'on' : ''}" data-la="sat">🛰️ 위성 지도</button>` +
        `<button type="button" class="hmap-pop-btn ${theme.sunMode ? 'on' : ''}" data-la="sun">☀️ 야외 고대비</button>` +
        `<button type="button" class="hmap-pop-btn ${ui.showWalkRings ? 'on' : ''}" data-la="rings">👶 도보 5·10·15분</button>` +
        '<button type="button" class="hmap-pop-btn" data-la="home">🏠 숙소 중심</button>' +
        '<button type="button" class="hmap-pop-btn" data-la="oahu">🏝️ 오아후 전체</button>' +
      '</div>' +
      '<div class="hmap-pop-carto">' +
        `<div class="hmap-pop-sub">CARTO 고화질 키: <strong>${hasKey ? '등록됨' : '미등록 (기본 지도 사용 중)'}</strong></div>` +
        '<div class="hmap-pop-key-row">' +
          `<input type="text" id="hmap-carto-inp" class="hmap-carto-inp" placeholder="CARTO API 키 붙여넣기" value="${esc(getCartoKey())}">` +
          '<button type="button" class="hmap-pop-save" id="hmap-carto-save">적용</button>' +
        '</div>' +
      '</div>';

    pop.style.display = 'block';
    pop.querySelectorAll('[data-la]').forEach((b) => {
      b.addEventListener('click', () => {
        const act = b.dataset.la;
        if (act === 'street') { ui.satMode = false; applyBaseTile(); }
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
        } else if (act === 'home' && map) {
          const h = mapData.places[mapData.anchors.home];
          map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
          openPreviewCard(allRecords.find((r) => r.id === mapData.anchors.home));
        } else if (act === 'oahu' && map) {
          map.flyTo([21.46, -157.95], 10, { duration: 0.4 });
        }
        toggleLayerPop(false);
      });
    });

    const saveBtn = pop.querySelector('#hmap-carto-save');
    const inp = pop.querySelector('#hmap-carto-inp');
    if (saveBtn && inp) {
      saveBtn.addEventListener('click', () => {
        setCartoKey(inp.value);
        host.showToast(inp.value.trim() ? 'CARTO 고화질 타일 키를 적용했어요' : '기본 지도로 전환했어요');
        toggleLayerPop(false);
      });
    }
  }

  function handleGpsClick() {
    // Single-shot GPS request (no battery-draining watchPosition), cycles to Home -> Oahu on repeat
    if (!navigator.geolocation) {
      const h = mapData.places[mapData.anchors.home];
      if (map) map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
      showStatusPill('위치 기능 미지원 → 숙소 기준으로 이동');
      return;
    }

    if (ui.gpsCycle === 1 && map) {
      ui.gpsCycle = 2;
      const h = mapData.places[mapData.anchors.home];
      map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
      showStatusPill('🏠 숙소(Aston Waikiki Sunset) 중심으로 이동');
      return;
    }
    if (ui.gpsCycle === 2 && map) {
      ui.gpsCycle = 0;
      map.flyTo([21.46, -157.95], 10, { duration: 0.4 });
      showStatusPill('🏝️ 오아후 전체 보기로 전환');
      return;
    }

    showStatusPill('현재 위치 확인 중...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        ui.userPos = { lat: latitude, lng: longitude };
        ui.userAcc = accuracy;
        ui.gpsCycle = 1;

        const bb = mapData.BBOX;
        const inOahu = latitude >= bb.minLat && latitude <= bb.maxLat && longitude >= bb.minLng && longitude <= bb.maxLng;
        if (!inOahu) {
          const h = mapData.places[mapData.anchors.home];
          if (map) map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
          showStatusPill('현재 오아후 외부 → 숙소 기준으로 표시합니다');
          return;
        }
        if (accuracy > 50) {
          showStatusPill(`GPS 신호 약함(오차 약 ${Math.round(accuracy)}m) · 수동 확인 권장`);
        } else {
          showStatusPill('📍 내 위치로 이동 (다시 누르면 숙소 → 전체)');
        }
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
        ui.gpsCycle = 2;
        const h = mapData.places[mapData.anchors.home];
        if (map) map.flyTo([h.lat, h.lng], 15, { duration: 0.35 });
        showStatusPill('위치 권한 미허용 → 숙소(Aston Sunset) 기준으로 표시');
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
    );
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
      '<div class="hmap-off-banner">📡 오프라인·저속망 안전 모드 · 좌표 기반 거리순 목록 및 외부 길안내 정상 작동</div>' +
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
      renderChips();
      renderMarkers();
      if (offlineDegraded) renderOfflineList();
    });
    clrEl.addEventListener('click', () => {
      searchEl.value = '';
      ui.query = '';
      clrEl.style.display = 'none';
      renderChips();
      renderMarkers();
      if (offlineDegraded) renderOfflineList();
    });

    retBtn.addEventListener('click', () => {
      ui.returnTabLabel = null;
      retBtn.style.display = 'none';
      host.returnToPrevTab();
    });

    rootEl.querySelector('#hmap-btn-gps').addEventListener('click', handleGpsClick);
    rootEl.querySelector('#hmap-btn-layer').addEventListener('click', () => toggleLayerPop());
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

    try {
      const L = await loadLeafletWithTimeout();
      const home = mapData.places[mapData.anchors.home];
      const bb = mapData.BBOX;
      canvasRenderer = L.canvas({ padding: 0.5, tolerance: 12 });

      map = L.map(rootEl.querySelector('#hmap-canvas'), {
        center: [home.lat, home.lng],
        zoom: 14,
        minZoom: 9,
        maxZoom: 18,
        maxBounds: [[bb.minLat - 0.15, bb.minLng - 0.15], [bb.maxLat + 0.15, bb.maxLng + 0.15]],
        zoomControl: false,
        preferCanvas: true
      });

      drawOfflineUnderlay();
      applyBaseTile();
      renderMarkers();

      // Auto-collapse top filter chips on drag/zoom to maximize visible map viewport
      let moveTimer = null;
      map.on('movestart', () => {
        const topEl = rootEl.querySelector('#hmap-top');
        if (topEl && !ui.query) topEl.classList.add('is-compact');
        if (ui.layerMenuOpen) toggleLayerPop(false);
      });
      map.on('moveend zoomend', () => {
        clearTimeout(moveTimer);
        moveTimer = setTimeout(() => {
          renderChips();
          renderMarkers();
        }, 180);
      });
      map.on('click', () => {
        const topEl = rootEl.querySelector('#hmap-top');
        if (topEl) topEl.classList.remove('is-compact');
        if (ui.layerMenuOpen) toggleLayerPop(false);
      });

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') recoverWebKitCanvas();
      });
      window.addEventListener('pageshow', recoverWebKitCanvas);
      window.addEventListener('orientationchange', recoverWebKitCanvas);
    } catch (err) {
      offlineDegraded = true;
      renderOfflineList();
      syncEmergencyBarVisibility();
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
      recoverWebKitCanvas();
    } else if (offlineDegraded) {
      renderOfflineList();
    }
    renderChips();
    syncEmergencyBarVisibility();
  }

  function unmount() {
    mounted = false;
    toggleLayerPop(false);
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
    destroy
  });
})();
/* EOF: map-core.js | VER: v51 */
