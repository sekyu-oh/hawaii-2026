/**
 * Hawaii 2026 PWA — map-routing.js (VER: v76)
 * Zero-Build Vanilla ES6+ / Leaflet 1.9.4 / Offline-First
 *
 * v76 긴급 버그 수정 & 창의 UX 혁신:
 * 1. [버그 근본 해결] Leaflet 3중 동기 캡처 (window.L 연쇄 트랩 + L.Map.addInitHook + L.Layer._layerAdd)
 *    + 전용 최상위 alohaRoutePane (zIndex: 625, L.svg 전용 렌더러, pointer-events: none) → 실제 도로선 100% 표시
 * 2. [풀맵 82% 2-State Peek Dock] 플래너 시 상단 검색·칩 바 자동 숨김(+90px) + [🗺️ 지도 크게] 1탭 시 64px 1줄 미니바로 접힘
 *    + 풀맵에서 주황(가는 길)/보라(근처) 핀을 직접 톡톡 눌러 말풍선([+ 경유 담기])으로 경로 조립
 * 3. [고스트 우회 미리보기] 카드 탭(담기 전) 시 주황 흐르는 점선으로 우회 경로 미리 표시 → [+ 경유 담기] 시 진한 실선 합체
 * 4. [구간별 도로 위 시간 배지 + 왕복 분리] 가는 길(틸 실선 + 36분) vs 복귀 길(인디고 점선 + ↩ 41분)
 * 5. [장거리 도심 필터 보정] 20km+ 원거리 드라이브 시 출발지 4.5km(와이키키·다운타운) 제외 → 진짜 경유지만 노출
 */
(function (global) {
  'use strict';

  const VER = 'v76';
  const CACHE_PREFIX = 'hawaii_road_v76_';
  const COURSE_STORAGE_KEY = 'aloha2026_courses_v75';
  const CACHE_MAX = 80;
  const OSRM_BASE = 'https://router.project-osrm.org/route/v1';
  const OSRM_TIMEOUT_MS = 4500;
  const ROUTE_PANE = 'alohaRoutePane';
  const BADGE_PANE = 'alohaBadgePane';

  const HOME_ANCHOR = Object.freeze({
    id: 'aston_waikiki_sunset',
    name: '숙소',
    fullName: '숙소(Aston Sunset)',
    lat: 21.274359,
    lng: -157.820539
  });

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
   * 1. [핵심 버그 수정] Leaflet Map 3중 동기 캡처 + 전용 최상위 Pane(625)
   * ----------------------------------------------------------------------- */
  let _leafletMap = null;
  let _routeRenderer = null;
  let _overlayGroup = null;
  let _ghostGroup = null;
  const HOOKED = '__alohaV76Hooked';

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
    if (!map || typeof map.getPane !== 'function') return;
    if (_leafletMap === map) return;
    _leafletMap = map;
    global._alohaLeafletMap = map;
    ensureRoutePanes(map);
    // 지도 드래그 시작 시 탐색 도크 자동 풀맵(peek) 전환
    map.on('dragstart', () => {
      if (state.active && !state.isPeek && global.innerWidth < 900) {
        state.isPeek = true;
        applyPeekVisualState();
      }
    });
  }

  function hookMapClass(MapClass) {
    if (!MapClass || MapClass[HOOKED]) return;
    MapClass[HOOKED] = true;
    if (typeof MapClass.addInitHook === 'function') {
      MapClass.addInitHook(function () { captureMap(this); });
    }
    if (MapClass.prototype && typeof MapClass.prototype.addLayer === 'function') {
      const origAdd = MapClass.prototype.addLayer;
      MapClass.prototype.addLayer = function () {
        if (!_leafletMap) captureMap(this);
        return origAdd.apply(this, arguments);
      };
    }
  }

  function hookLayerClass(LayerClass) {
    if (!LayerClass || !LayerClass.prototype || LayerClass[HOOKED]) return;
    LayerClass[HOOKED] = true;
    if (typeof LayerClass.prototype._layerAdd === 'function') {
      const origLA = LayerClass.prototype._layerAdd;
      LayerClass.prototype._layerAdd = function (e) {
        if (!_leafletMap && e && e.target) captureMap(e.target);
        return origLA.apply(this, arguments);
      };
    }
    if (typeof LayerClass.prototype.onAdd === 'function') {
      const origOnAdd = LayerClass.prototype.onAdd;
      LayerClass.prototype.onAdd = function (map) {
        if (!_leafletMap && map) captureMap(map);
        return origOnAdd.apply(this, arguments);
      };
    }
  }

  function hookPolylineClass(L) {
    if (!L || typeof L.polyline !== 'function' || L.polyline[HOOKED]) return;
    const origPoly = L.polyline;
    const wrapped = function (latlngs, options) {
      const poly = origPoly.call(this, latlngs, options);
      try {
        const opts = options || {};
        if (!opts._v76Own && Array.isArray(latlngs) && latlngs.length >= 2 && latlngs.length <= 25) {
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
    const wrapped = function () {
      const m = origFactory.apply(this, arguments);
      if (m) captureMap(m);
      return m;
    };
    wrapped[HOOKED] = true;
    L.map = wrapped;
  }

  function attachToLeaflet(L) {
    if (!L || typeof L !== 'object' || L[HOOKED]) return;
    L[HOOKED] = true;

    // 1) L.map(...) 팩토리 함수 할당 순간 동기 가로채기 (map-core.js 호출 100% 캡처)
    if (typeof L.map === 'function') hookMapFactory(L);
    else {
      let _mf;
      Object.defineProperty(L, 'map', {
        configurable: true, enumerable: true,
        get() { return _mf; },
        set(v) {
          if (typeof v === 'function' && !v[HOOKED]) {
            const w = function () { const m = v.apply(this, arguments); if (m) captureMap(m); return m; };
            w[HOOKED] = true;
            _mf = w;
          } else {
            _mf = v;
          }
        }
      });
    }

    // 2) L.Map & L.Layer (UMD 초기화 완료 직후 마이크로태스크 + 즉시 훅)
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

  // 즉시 window.L 트랩 설치 (Leaflet CDN 로드 0ms 동기 가로채기)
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
   * 2. v76 스타일 (2-State Peek Dock + 상단 검색/칩 자동 숨김 + 고스트 점선 + 시간 배지)
   * ----------------------------------------------------------------------- */
  function injectStyles() {
    const old = document.getElementById('hmap-v72-style');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'hmap-v72-style';
    style.textContent = `
      :root {
        --mr-accent: #0d7377; --mr-accent-soft: #f0fdfa;
        --mr-surface: #ffffff; --mr-subtle: #f8fafc;
        --mr-border: rgba(148,163,184,0.35); --mr-text: #0f172a; --mr-muted: #475569;
      }
      [data-theme="dark"] {
        --mr-accent: #14b8a6; --mr-accent-soft: #134e4a;
        --mr-surface: #1e293b; --mr-subtle: #0f172a;
        --mr-border: #334155; --mr-text: #f8fafc; --mr-muted: #cbd5e1;
      }
      [data-theme="sun"] {
        --mr-accent: #0b5c5f; --mr-accent-soft: #e6fffa;
        --mr-surface: #ffffff; --mr-subtle: #f1f5f9;
        --mr-border: #0f172a; --mr-text: #000000; --mr-muted: #1e293b;
      }

      /* 플래너 활성 시 상단 검색바·칩 바 자동 숨김 (+90px 지도 추가 확보) */
      .hmap-v76-top-hidden { display: none !important; }
      .hmap-v75-hidden { display: none !important; }

      .hmap-v75-sheet-planner {
        max-height: 48dvh !important;
        overflow-y: auto !important;
        overflow-x: clip !important;
        -webkit-overflow-scrolling: touch;
        box-sizing: border-box !important;
        padding-top: 8px !important;
        padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
        transition: max-height 0.24s ease;
      }
      .hmap-v75-sheet-planner.is-peek {
        max-height: 76px !important;
        overflow: hidden !important;
        padding: 8px 10px !important;
      }
      @media (min-width: 900px) {
        .hmap-v75-sheet-planner { max-height: 76vh !important; }
      }

      .hmap-v72-trigger {
        width: 100%; max-width: 100%; box-sizing: border-box;
        margin-top: 8px; padding: 10px 12px; border-radius: 12px;
        border: 1.5px solid var(--mr-accent); background: var(--mr-accent-soft); color: var(--mr-accent);
        font-size: 13px; font-weight: 700; cursor: pointer;
        display: flex; align-items: center; justify-content: center; gap: 6px;
      }
      #hmap-v72-panel, #hmap-v72-panel * { box-sizing: border-box; }
      #hmap-v72-panel {
        width: 100%; max-width: 100%; min-width: 0; overflow-x: clip;
        display: flex; flex-direction: column; gap: 6px;
        font-size: 12px; color: var(--mr-text);
        touch-action: pan-y; overscroll-behavior-x: none;
      }

      /* 64px 1줄 풀맵 미니바 (peek 모드 전용) */
      .mr-peek-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        width: 100%; min-width: 0;
      }
      .mr-peek-info {
        flex: 1 1 auto; min-width: 0; display: flex; align-items: center; gap: 7px; cursor: pointer;
      }
      .mr-peek-chev {
        width: 26px; height: 26px; border-radius: 999px; background: var(--mr-accent-soft);
        color: var(--mr-accent); font-size: 11px; font-weight: 800;
        display: grid; place-items: center; flex-shrink: 0;
      }
      .mr-peek-title { font-size: 12.5px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-peek-sub { font-size: 10.5px; color: var(--mr-accent); font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

      /* 헤더 */
      .mr-head { display: flex; align-items: center; justify-content: space-between; gap: 5px; width: 100%; min-width: 0; }
      .mr-head-left { min-width: 0; flex: 1; }
      .mr-head-title { font-size: 13px; font-weight: 800; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-head-roads { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; margin-top: 2px; font-size: 10px; color: var(--mr-muted); }
      .mr-road-tag { padding: 1px 6px; border-radius: 999px; background: var(--mr-subtle); border: 1px solid var(--mr-border); font-weight: 700; font-size: 10px; }
      .mr-head-btns { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .mr-pill-btn {
        padding: 5px 8px; border-radius: 999px; border: 1px solid var(--mr-border);
        background: var(--mr-subtle); color: var(--mr-text); font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap;
      }
      .mr-pill-btn.map-big { background: var(--mr-accent-soft); color: var(--mr-accent); border-color: var(--mr-accent); }

      /* 1줄 경유지 스트립 */
      .mr-strip-wrap {
        display: flex; align-items: center; gap: 4px; width: 100%; min-width: 0;
        background: var(--mr-subtle); border: 1px solid var(--mr-border); border-radius: 10px; padding: 4px 5px;
      }
      .mr-strip-track { display: flex; align-items: center; gap: 3px; flex: 1 1 auto; min-width: 0; overflow-x: auto; scrollbar-width: none; touch-action: pan-x; }
      .mr-strip-track::-webkit-scrollbar { display: none; }
      .mr-stop-chip {
        flex: 0 0 auto; display: inline-flex; align-items: center; gap: 3px;
        height: 25px; padding: 0 7px; border-radius: 999px;
        background: var(--mr-surface); border: 1px solid var(--mr-border);
        font-size: 11px; font-weight: 700; color: var(--mr-text); white-space: nowrap;
      }
      .mr-stop-chip.home { background: #0f172a; color: #fff; border-color: #0f172a; }
      .mr-stop-chip.ghost { border: 1.5px dashed #f97316; background: #fff7ed; color: #c2410c; }
      .mr-stop-name { max-width: 72px; overflow: hidden; text-overflow: ellipsis; }
      .mr-stop-x { border: none; background: transparent; color: #ef4444; font-size: 12px; font-weight: 800; padding: 0 2px; cursor: pointer; }
      .mr-arrow { font-size: 10px; opacity: 0.55; flex: 0 0 auto; }
      .mr-strip-dock { flex: 0 0 auto; display: flex; align-items: center; gap: 3px; padding-left: 4px; border-left: 1px solid var(--mr-border); }
      .mr-dock-btn { height: 25px; padding: 0 7px; border-radius: 8px; border: 1px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; }
      .mr-dock-btn.on { background: var(--mr-accent); color: #fff; border-color: var(--mr-accent); }

      /* 1줄 시간 예산 바 */
      .mr-budget {
        position: relative; overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: 4px;
        width: 100%; min-width: 0; padding: 5px 8px 8px; border-radius: 10px; border: 1px solid var(--mr-border); font-size: 11px; font-weight: 700;
      }
      .mr-budget.safe { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
      .mr-budget.tight { background: #fffbeb; color: #92400e; border-color: #fde68a; }
      .mr-budget.over { background: #fef2f2; color: #991b1b; border-color: #fecaca; }
      .mr-depart-seg { display: inline-flex; gap: 2px; flex-shrink: 0; }
      .mr-dep-btn { padding: 2px 5px; border-radius: 6px; border: 1px solid rgba(15,23,42,0.18); background: rgba(255,255,255,0.85); color: #0f172a; font-size: 10.5px; font-weight: 700; cursor: pointer; }
      .mr-dep-btn.active { background: #0f766e; color: #fff; border-color: #0f766e; }
      .mr-budget-mid { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
      .mr-rest-pill { flex-shrink: 0; padding: 2px 5px; border-radius: 6px; background: #f59e0b; color: #fff; font-size: 10px; font-weight: 800; }
      .mr-gauge-bg { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(15,23,42,0.1); display: flex; }
      .mr-gauge-drv { height: 100%; background: #2563eb; }
      .mr-gauge-stay { height: 100%; background: #0d9488; }

      /* 탭·칩·카드 */
      .mr-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; width: 100%; }
      .mr-tab { width: 100%; min-width: 0; padding: 6px; border-radius: 9px; border: 1px solid var(--mr-border); background: var(--mr-subtle); color: var(--mr-text); font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-tab.active { background: var(--mr-accent); color: #fff; border-color: var(--mr-accent); }
      .mr-chips { display: flex; gap: 5px; width: 100%; overflow-x: auto; scrollbar-width: none; touch-action: pan-x; }
      .mr-chips::-webkit-scrollbar { display: none; }
      .mr-chip { flex: 0 0 auto; padding: 4px 8px; border-radius: 999px; border: 1px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); font-size: 11px; font-weight: 600; white-space: nowrap; cursor: pointer; }
      .mr-chip.active { background: #1e293b; color: #fff; border-color: #1e293b; }
      .mr-chip.bundle { background: #fef3c7; color: #92400e; border-color: #fcd34d; font-weight: 700; }
      .mr-cards { display: flex; gap: 7px; width: 100%; overflow-x: auto; padding: 2px 0 4px; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; touch-action: pan-x; }
      .mr-card { width: 174px; min-width: 174px; max-width: 174px; flex: 0 0 auto; scroll-snap-align: start; padding: 8px 9px; border-radius: 11px; border: 1.5px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); display: flex; flex-direction: column; justify-content: space-between; gap: 5px; cursor: pointer; }
      .mr-card.previewing { border-color: #f97316; background: #fff7ed; box-shadow: 0 2px 10px rgba(249,115,22,0.22); }
      [data-theme="dark"] .mr-card.previewing { background: #431407; border-color: #fb923c; }
      .mr-card-title { font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-card-badges { display: flex; gap: 3px; flex-wrap: wrap; }
      .mr-tag { padding: 1px 5px; border-radius: 5px; font-size: 9.5px; font-weight: 700; background: var(--mr-accent-soft); color: var(--mr-accent); }
      .mr-card-meta { font-size: 10.5px; color: var(--mr-muted); line-height: 1.3; white-space: normal; word-break: keep-all; }
      .mr-add-btn { width: 100%; padding: 5px 6px; border-radius: 7px; border: 1px solid var(--mr-accent); background: var(--mr-surface); color: var(--mr-accent); font-size: 11px; font-weight: 700; cursor: pointer; }

      /* 하단 CTA */
      .mr-footer { display: flex; align-items: center; gap: 5px; width: 100%; min-width: 0; }
      .mr-nav-btn { flex: 1 1 auto; min-width: 0; padding: 9px 8px; border-radius: 10px; background: #1a73e8; color: #fff !important; text-decoration: none; font-size: 12px; font-weight: 700; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-act-btn { flex: 0 0 auto; padding: 9px 9px; border-radius: 10px; border: 1px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text); font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }
      .mr-act-btn.kakao { background: #fee500; color: #191919; border-color: #facc15; }

      /* 고스트 점선 애니메이션 & 도로 위 미니 시간 배지 */
      @keyframes mrGhostDash { from { stroke-dashoffset: 32; } to { stroke-dashoffset: 0; } }
      .mr-ghost-line { animation: mrGhostDash 1.1s linear infinite; }
      .mr-leg-pill {
        display: inline-flex; align-items: center; padding: 2px 7px; border-radius: 999px;
        font-size: 10.5px; font-weight: 800; white-space: nowrap;
        box-shadow: 0 2px 6px rgba(15,23,42,0.28); transform: translate(-50%, -50%);
      }
      .mr-leg-pill.out { background: #0f766e; color: #fff; border: 1.5px solid #fff; }
      .mr-leg-pill.ret { background: #eef2ff; color: #4338ca; border: 1.5px solid #4f46e5; }
      .mr-leg-pill.ghost { background: #f97316; color: #fff; border: 1.5px solid #fff; }

      .mr-pin {
        position: relative; width: 26px; height: 26px; border-radius: 999px;
        display: flex; align-items: center; justify-content: center;
        font-size: 11px; font-weight: 800; color: #fff;
        border: 2px solid #fff; box-shadow: 0 2px 7px rgba(0,0,0,0.34);
      }
      .mr-pin.pulse::after {
        content: ''; position: absolute; inset: -6px; border-radius: 999px;
        border: 3px solid #f97316; animation: mrPulse 1.1s ease-out infinite;
      }
      @keyframes mrPulse { 0% { transform: scale(0.8); opacity: 0.9; } 100% { transform: scale(1.7); opacity: 0; } }

      /* 풀맵 핀 원탭 말풍선 */
      .mr-pop { min-width: 170px; font-family: inherit; }
      .mr-pop-t { font-size: 12.5px; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
      .mr-pop-m { font-size: 11px; color: #475569; margin-bottom: 7px; }
      .mr-pop-b { width: 100%; padding: 6px 8px; border-radius: 8px; border: none; background: #0d7377; color: #fff; font-size: 11.5px; font-weight: 700; cursor: pointer; }

      .mr-toast {
        position: fixed; left: 50%; bottom: 82px; transform: translateX(-50%);
        z-index: 99999; padding: 8px 14px; border-radius: 10px;
        background: rgba(15,23,42,0.92); color: #fff; font-size: 12px; font-weight: 700;
        white-space: nowrap; box-shadow: 0 6px 20px rgba(0,0,0,0.25);
      }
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
    showMiniToast._t = setTimeout(() => el.remove(), 2200);
  }

  /* -----------------------------------------------------------------------
   * 3. 바텀 시트 좌우 스와이프 지점이동 차단 가드
   * ----------------------------------------------------------------------- */
  function attachSwipeBlockGuard(sheetEl) {
    if (!sheetEl || sheetEl.dataset.v76SwipeBlocked === '1') return;
    sheetEl.dataset.v76SwipeBlocked = '1';
    let sx = 0, sy = 0, horiz = false;
    sheetEl.addEventListener('touchstart', (e) => {
      if (!e.touches || !e.touches.length) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; horiz = false;
      if (e.target && e.target.closest && e.target.closest('#hmap-v72-panel')) e.stopPropagation();
    }, { capture: true, passive: true });
    sheetEl.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches.length) return;
      const dx = Math.abs(e.touches[0].clientX - sx), dy = Math.abs(e.touches[0].clientY - sy);
      if (dx > 10 && dx > dy) horiz = true;
      if (horiz || (e.target && e.target.closest && e.target.closest('#hmap-v72-panel'))) e.stopPropagation();
    }, { capture: true, passive: true });
    sheetEl.addEventListener('touchend', (e) => {
      if (horiz || (e.target && e.target.closest && e.target.closest('#hmap-v72-panel'))) e.stopPropagation();
      horiz = false;
    }, { capture: true, passive: true });
  }

  /* -----------------------------------------------------------------------
   * 4. 핵심 간선도로 추출 + Polyline 디코더 + OSRM 구간별 지오메트리
   * ----------------------------------------------------------------------- */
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
    const W = { 1: 3.0, 2: 2.5 };
    const minD = Math.min(350, totalDist * 0.04);
    const chosen = Array.from(roadMap.values())
      .filter((x) => x.distance >= minD)
      .map((x) => ({ ...x, score: x.distance * (W[x.tier] || 1), avgPos: x.wPos / x.distance }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
    return chosen.sort((a, b) => a.avgPos - b.avgPos).map((x) => x.label);
  }

  function decodePolyline(str, precision) {
    if (!str || typeof str !== 'string') return [];
    const factor = Math.pow(10, precision || 5);
    let idx = 0, lat = 0, lng = 0;
    const out = [];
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
        coords: decodePolyline(cached.encodedPath, 5),
        encodedPath: cached.encodedPath,
        legs: (cached.legs || []).map((l) => ({ ...l, coords: l.encoded ? decodePolyline(l.encoded, 5) : [] })),
        roads: cached.roads || [],
        totalDistM: cached.totalDistM || 0,
        totalDurSec: cached.totalDurSec || 0,
        isRealRoad: true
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
              // 각 leg의 step geometry를 모아 leg별 실제 좌표 구성
              const legCoords = [];
              (leg.steps || []).forEach((st) => {
                if (st.geometry) {
                  const pts = decodePolyline(st.geometry, 5);
                  pts.forEach((pt) => legCoords.push(pt));
                }
              });
              return {
                index: i,
                from: stops[i] ? stops[i].name : `#${i + 1}`,
                to: stops[i + 1] ? stops[i + 1].name : `#${i + 2}`,
                distanceM: Math.round(leg.distance),
                driveMin: Math.max(1, Math.round(leg.duration / 60)),
                coords: legCoords.length >= 2 ? legCoords : [[stops[i].lat, stops[i].lng], [stops[i + 1].lat, stops[i + 1].lng]]
              };
            });
            const cachePayload = {
              encodedPath: r.geometry,
              legs: legs.map((l) => ({ index: l.index, from: l.from, to: l.to, distanceM: l.distanceM, driveMin: l.driveMin })),
              roads,
              totalDistM: Math.round(r.distance),
              totalDurSec: Math.round(r.duration)
            };
            writeCache(cacheKey, cachePayload);
            return { coords: decodePolyline(r.geometry, 5), legs, roads, totalDistM: cachePayload.totalDistM, totalDurSec: cachePayload.totalDurSec, isRealRoad: true };
          }
        }
      } catch (_) {
        if (timer) clearTimeout(timer);
      }
    }

    let estDistM = 0;
    const estLegs = [];
    for (let i = 0; i < stops.length - 1; i++) {
      const d = haversineM(stops[i].lat, stops[i].lng, stops[i + 1].lat, stops[i + 1].lng) * 1.3;
      estDistM += d;
      estLegs.push({
        index: i, from: stops[i].name, to: stops[i + 1].name,
        distanceM: Math.round(d), driveMin: Math.max(2, Math.round((d / 1000) * 1.45)),
        coords: [[stops[i].lat, stops[i].lng], [stops[i + 1].lat, stops[i + 1].lng]]
      });
    }
    return {
      coords: stops.map((s) => [s.lat, s.lng]),
      legs: estLegs, roads: [], totalDistM: Math.round(estDistM), totalDurSec: Math.round((estDistM / 1000) * 88), isRealRoad: false
    };
  }

  /* -----------------------------------------------------------------------
   * 5. 공간 연산: 산맥 차단 12km 확장 + 장거리 도심(4.5km) 제외 + 4인 가족 스코어링
   * ----------------------------------------------------------------------- */
  function haversineM(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180, dLng = ((lng2 - lng1) * Math.PI) / 180;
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
  function projectOahu(lat, lng) {
    return { x: (lng - OAHU_REF_LNG) * M_PER_LNG, y: (lat - OAHU_REF_LAT) * M_PER_LAT };
  }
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
    let score = 50;
    const tags = [];
    const mins = mode === 'corridor' ? sp.extraMin : sp.driveMin;
    const m1 = Math.min(mins, 3), m2 = Math.max(0, Math.min(mins - 3, 5)), m3 = Math.max(0, mins - 8);
    score -= (mode === 'corridor' ? (m1 * 2 + m2 * 4 + m3 * 7) : (m1 * 1.5 + m2 * 3 + m3 * 5));
    if (mode === 'corridor') {
      if (sp.side === 'right') { score += 14; tags.push('우회전'); }
      else score -= 10;
    }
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
    // 20km+ 원거리 드라이브 시 출발지 4.5km(와이키키·다운타운 미술관 등) 제외
    const startCutoffM = idx.totalDistM > 20000 ? 4500 : (idx.totalDistM > 6000 ? 2500 : 800);
    const corridor = [], nearby = [];

    Object.keys(placesObj).forEach((id) => {
      if (excludeIds.has(id)) return;
      const pl = placesObj[id];
      if (!pl || typeof pl.lat !== 'number' || typeof pl.lng !== 'number') return;
      if (!matchesCat(pl, catFilter)) return;

      const distFromHome = haversineM(HOME_ANCHOR.lat, HOME_ANCHOR.lng, pl.lat, pl.lng);
      if (distFromHome <= startCutoffM) return;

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
        const minDistM = Math.round(Math.sqrt(bestSq));
        const side = bestCross < 0 ? 'right' : 'left';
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
    const rem = [...stops], ordered = [];
    let cur = HOME_ANCHOR;
    while (rem.length) {
      let bestI = 0, bestD = Infinity;
      for (let i = 0; i < rem.length; i++) {
        const d = haversineM(cur.lat, cur.lng, rem[i].lat, rem[i].lng);
        if (d < bestD) { bestD = d; bestI = i; }
      }
      cur = rem.splice(bestI, 1)[0];
      ordered.push(cur);
    }
    return ordered;
  }

  /* -----------------------------------------------------------------------
   * 6. 시간 예산 + 구글맵 URL + 카톡 공유 + 코스 저장
   * ----------------------------------------------------------------------- */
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

  function buildGoogleMapsUrl(userStops, isRoundTrip) {
    if (!userStops.length) return '#';
    const fmt = (s) => `${Number(s.lat).toFixed(6)},${Number(s.lng).toFixed(6)}`;
    const origin = fmt(HOME_ANCHOR);
    const dest = isRoundTrip ? origin : fmt(userStops[userStops.length - 1]);
    const wps = (isRoundTrip ? userStops : userStops.slice(0, -1)).slice(0, 9).map(fmt);
    const p = new URLSearchParams({ api: '1', origin, destination: dest, travelmode: 'driving' });
    if (wps.length) p.set('waypoints', wps.join('|'));
    return `https://www.google.com/maps/dir/?${p.toString()}`;
  }

  function buildKakaoCourseText(course) {
    const fmtMin = (m) => m >= 60 ? `${Math.floor(m / 60)}시간 ${m % 60 ? `${m % 60}분` : ''}`.trim() : `${m}분`;
    return [
      `🌴 [Aloha 2026] ${course.dateTag || '후보'} 드라이브 코스`,
      `📍 ${course.stops.map((s) => s.name).join(' → ')}`, '',
      '🗺️ 이동 순서',
      `  출발. 🏠 숙소(Aston Sunset)`,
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

  /* -----------------------------------------------------------------------
   * 7. 상태 & 지도 렌더링 (확정 경로 + 고스트 우회 미리보기 + 도로 위 시간 배지 + 풀맵 핀 말풍선)
   * ----------------------------------------------------------------------- */
  let _fetchCtrl = null;
  let _ghostCtrl = null;

  const state = {
    active: false,
    isPeek: false,
    stops: [],
    tripMode: 'round',
    departMin: 540,
    activeTab: 'corridor',
    catFilter: 'explore',
    previewSpot: null,
    showDateTray: false,
    corridorSpots: [],
    nearbySpots: [],
    lastRoute: null,
    sheetEl: null,
    panelEl: null,
    triggerEl: null,
    hiddenSheetNodes: [],
    hiddenTopNodes: []
  };

  function toggleTopSearchBars(hide) {
    if (hide) {
      state.hiddenTopNodes = [];
      const searchInput = document.querySelector('input[placeholder*="장소"], input[placeholder*="검색"]');
      if (searchInput) {
        const wrap = searchInput.closest('div');
        if (wrap && !wrap.classList.contains('hmap-v76-top-hidden')) {
          wrap.classList.add('hmap-v76-top-hidden');
          state.hiddenTopNodes.push(wrap);
          const next = wrap.nextElementSibling;
          if (next && /핵심|드라이브|일정동선/.test(next.textContent || '')) {
            next.classList.add('hmap-v76-top-hidden');
            state.hiddenTopNodes.push(next);
          }
        }
      }
    } else {
      state.hiddenTopNodes.forEach((el) => el.classList.remove('hmap-v76-top-hidden'));
      state.hiddenTopNodes = [];
    }
    if (_leafletMap) setTimeout(() => { try { _leafletMap.invalidateSize(); } catch (_) {} }, 260);
  }

  function applyPeekVisualState() {
    if (!state.sheetEl) return;
    state.sheetEl.classList.toggle('is-peek', state.isPeek);
    if (state.panelEl) renderCurrentPanelView();
  }

  function clearGhostPreview() {
    if (_ghostCtrl) { try { _ghostCtrl.abort(); } catch (_) {} _ghostCtrl = null; }
    if (_ghostGroup) { try { _ghostGroup.clearLayers(); } catch (_) {} }
    state.previewSpot = null;
  }

  function clearV76Overlay() {
    clearGhostPreview();
    if (_fetchCtrl) { try { _fetchCtrl.abort(); } catch (_) {} _fetchCtrl = null; }
    if (_overlayGroup) { try { _overlayGroup.clearLayers(); } catch (_) {} }
    state.hiddenSheetNodes.forEach((el) => el.classList.remove('hmap-v75-hidden'));
    state.hiddenSheetNodes = [];
    toggleTopSearchBars(false);
    if (state.sheetEl) state.sheetEl.classList.remove('hmap-v75-sheet-planner', 'is-peek');
    state.active = false;
    state.isPeek = false;
    state.showDateTray = false;
  }

  function getMidpoint(coords) {
    if (!coords || coords.length < 2) return coords && coords[0];
    return coords[Math.floor(coords.length / 2)];
  }

  function drawOverlayOnMap(fullStops, routeRes, highlightSpots) {
    if (!_leafletMap || !global.L) return;
    ensureRoutePanes(_leafletMap);
    const L = global.L;

    if (!_overlayGroup) _overlayGroup = L.layerGroup().addTo(_leafletMap);
    _overlayGroup.clearLayers();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const isRound = state.tripMode === 'round';
    const legs = (routeRes && routeRes.legs && routeRes.legs.length) ? routeRes.legs : null;
    const allCoords = (routeRes && routeRes.coords) || fullStops.map((s) => [s.lat, s.lng]);

    const lineOptsBase = {
      pane: ROUTE_PANE,
      renderer: _routeRenderer || undefined,
      interactive: false,
      lineCap: 'round',
      lineJoin: 'round',
      _v76Own: true
    };

    // 1) 확정 실제 도로선 (구간별 가는 길: 틸 실선 / 복귀 길: 인디고 점선 + 중간 시간 배지)
    let boundsLine = null;
    if (legs && legs.every((l) => l.coords && l.coords.length >= 2)) {
      legs.forEach((leg, i) => {
        const isRet = isRound && i === legs.length - 1;
        L.polyline(leg.coords, {
          ...lineOptsBase, color: isDark ? '#0f172a' : '#ffffff', weight: isRet ? 7 : 9, opacity: 0.9
        }).addTo(_overlayGroup);
        const ln = L.polyline(leg.coords, {
          ...lineOptsBase,
          color: isRet ? '#4f46e5' : (isDark ? '#38bdf8' : '#0f766e'),
          weight: isRet ? 4.5 : 5.5,
          opacity: 0.96,
          dashArray: isRet ? '7, 8' : null
        }).addTo(_overlayGroup);
        if (!boundsLine) boundsLine = ln;

        const mid = getMidpoint(leg.coords);
        if (mid && leg.driveMin) {
          L.marker(mid, {
            pane: BADGE_PANE, interactive: false,
            icon: L.divIcon({
              className: '', iconSize: [0, 0],
              html: `<div class="mr-leg-pill ${isRet ? 'ret' : 'out'}">${isRet ? '↩ ' : ''}${leg.driveMin}분</div>`
            })
          }).addTo(_overlayGroup);
        }
      });
    } else {
      L.polyline(allCoords, { ...lineOptsBase, color: isDark ? '#0f172a' : '#ffffff', weight: 9, opacity: 0.92 }).addTo(_overlayGroup);
      boundsLine = L.polyline(allCoords, {
        ...lineOptsBase, color: isDark ? '#38bdf8' : '#0f766e', weight: 5.5, opacity: 0.96,
        dashArray: (routeRes && routeRes.isRealRoad) ? null : '6, 8'
      }).addTo(_overlayGroup);
    }

    // 2) 출발·경유·목적지 번호 배지 마커
    const uniqueStops = [HOME_ANCHOR, ...state.stops];
    uniqueStops.forEach((st, idx) => {
      const isHome = idx === 0;
      const bg = isHome ? '#0f172a' : (idx === uniqueStops.length - 1 ? '#dc2626' : '#0f766e');
      const icon = L.divIcon({
        className: '', iconSize: [26, 26], iconAnchor: [13, 13],
        html: `<div class="mr-pin" style="background:${bg}">${isHome ? '🏠' : idx}</div>`
      });
      L.marker([st.lat, st.lng], { icon, zIndexOffset: 700 })
        .bindTooltip(st.name, { direction: 'top', offset: [0, -12] })
        .addTo(_overlayGroup);
    });

    // 3) 주황(가는 길) / 보라(근처) 핀 — 풀맵에서 톡톡 눌러 바로 [+ 경유 담기]!
    (highlightSpots || []).slice(0, 10).forEach((sp) => {
      const isPrev = state.previewSpot && state.previewSpot.id === sp.id;
      const color = state.activeTab === 'corridor' ? '#f97316' : '#8b5cf6';
      const icon = L.divIcon({
        className: '', iconSize: [22, 22], iconAnchor: [11, 11],
        html: `<div class="mr-pin ${isPrev ? 'pulse' : ''}" style="background:${color};width:22px;height:22px;font-size:10px;">★</div>`
      });
      const mk = L.marker([sp.lat, sp.lng], { icon, zIndexOffset: isPrev ? 950 : 400 }).addTo(_overlayGroup);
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
          ce.stopPropagation();
          _leafletMap.closePopup();
          addStopAndRefresh(sp);
        });
        mk.unbindPopup().bindPopup(popNode, { closeButton: false, offset: [0, -10] }).openPopup();
        showGhostDetourPreview(sp);
      });
    });

    // 가시 영역에 전체 경로 fitBounds
    try {
      const bnd = L.latLngBounds(allCoords);
      const isPc = global.innerWidth >= 900;
      const dockH = state.isPeek ? 86 : (state.sheetEl ? Math.round(state.sheetEl.getBoundingClientRect().height) : Math.round(global.innerHeight * 0.46));
      _leafletMap.fitBounds(bnd, {
        paddingTopLeft: isPc ? [420, 48] : [22, 24],
        paddingBottomRight: [22, isPc ? 48 : dockH + 18],
        maxZoom: 14
      });
    } catch (_) {}
  }

  // 고스트 우회 미리보기 (카드 1번 탭 → 주황 흐르는 점선 + 우회 시간 배지)
  async function showGhostDetourPreview(spot) {
    if (!_leafletMap || !global.L || !spot) return;
    ensureRoutePanes(_leafletMap);
    const L = global.L;

    if (!_ghostGroup) _ghostGroup = L.layerGroup().addTo(_leafletMap);
    _ghostGroup.clearLayers();
    if (_ghostCtrl) { try { _ghostCtrl.abort(); } catch (_) {} }
    _ghostCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;

    state.previewSpot = spot;
    const testStops = optimizeStopOrder([...state.stops, spot]);
    const fullTest = [HOME_ANCHOR, ...testStops];

    // 0ms 즉시 근사 주황 점선 먼저 표시
    const quickCoords = fullTest.map((s) => [s.lat, s.lng]);
    L.polyline(quickCoords, {
      pane: ROUTE_PANE, renderer: _routeRenderer || undefined, interactive: false,
      color: '#f97316', weight: 4.5, dashArray: '8, 8', className: 'mr-ghost-line', _v76Own: true
    }).addTo(_ghostGroup);

    L.marker([spot.lat, spot.lng], {
      pane: BADGE_PANE, interactive: false,
      icon: L.divIcon({
        className: '', iconSize: [0, 0],
        html: `<div class="mr-leg-pill ghost" style="margin-top:-26px;">${spot.extraMin ? `+${spot.extraMin}분 우회` : `차 ${spot.driveMin}분`}</div>`
      })
    }).addTo(_ghostGroup);

    // 비동기 실제 도로선으로 고스트선 교체
    const res = await resolveRealRoadRoute(fullTest, 'driving', _ghostCtrl ? _ghostCtrl.signal : undefined);
    if (!state.previewSpot || state.previewSpot.id !== spot.id) return;
    if (res && res.coords && res.coords.length >= 2) {
      _ghostGroup.clearLayers();
      L.polyline(res.coords, {
        pane: ROUTE_PANE, renderer: _routeRenderer || undefined, interactive: false,
        color: '#ffffff', weight: 7.5, opacity: 0.85, _v76Own: true
      }).addTo(_ghostGroup);
      L.polyline(res.coords, {
        pane: ROUTE_PANE, renderer: _routeRenderer || undefined, interactive: false,
        color: '#f97316', weight: 4.5, dashArray: '8, 8', className: 'mr-ghost-line', _v76Own: true
      }).addTo(_ghostGroup);
      L.marker([spot.lat, spot.lng], {
        pane: BADGE_PANE, interactive: false,
        icon: L.divIcon({
          className: '', iconSize: [0, 0],
          html: `<div class="mr-leg-pill ghost" style="margin-top:-26px;">${spot.extraMin ? `+${spot.extraMin}분 우회` : `차 ${spot.driveMin}분`}</div>`
        })
      }).addTo(_ghostGroup);
    }
  }

  function addStopAndRefresh(sp) {
    if (!sp || state.stops.some((s) => s.id === sp.id)) return;
    clearGhostPreview();
    state.stops.push(sp);
    state.stops = optimizeStopOrder(state.stops);
    showMiniToast(`+ "${sp.name}" 경유지에 담았습니다`);
    renderPlannerDock(state.panelEl, state.triggerEl);
  }

  /* -----------------------------------------------------------------------
   * 8. 플래너 도크 렌더링 (Expanded 46% ↔ Peek 64px 1줄 미니바)
   * ----------------------------------------------------------------------- */
  function renderCurrentPanelView() {
    const panelEl = state.panelEl;
    if (!panelEl || !state.lastRoute || !state.stops.length) return;

    const isRound = state.tripMode === 'round';
    const routeRes = state.lastRoute;
    const km = (routeRes.totalDistM / 1000).toFixed(1);
    const durMin = Math.max(1, Math.round(routeRes.totalDurSec / 60));
    const budget = evaluateTimeBudget(state.departMin, routeRes.legs, state.stops.length, isRound);
    const gmapsUrl = buildGoogleMapsUrl(state.stops, isRound);

    // [Peek 64px 1줄 미니바 모드 — 풀맵 82% 확보!]
    if (state.isPeek) {
      panelEl.innerHTML = `
        <div class="mr-peek-bar">
          <div class="mr-peek-info" id="mr-expand-dock">
            <div class="mr-peek-chev">▲</div>
            <div style="min-width:0;">
              <div class="mr-peek-title">${state.stops[0].name}${state.stops.length > 1 ? ` 외 ${state.stops.length - 1}곳` : ''} · ${km}km</div>
              <div class="mr-peek-sub">복귀 ${budget.returnText} (${budget.status.label}) · 핀 탭해 바로 담기</div>
            </div>
          </div>
          <a class="mr-nav-btn" style="flex:0 0 auto;padding:7px 10px;" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">길안내(${state.stops.length + 1}) ↗</a>
          <button type="button" class="mr-pill-btn" id="mr-close-planner">✕</button>
        </div>
      `;
      panelEl.querySelector('#mr-expand-dock')?.addEventListener('click', () => {
        state.isPeek = false;
        applyPeekVisualState();
      });
      panelEl.querySelector('#mr-close-planner')?.addEventListener('click', () => {
        clearV76Overlay();
        panelEl.style.display = 'none';
        if (state.triggerEl) state.triggerEl.style.display = 'flex';
      });
      return;
    }

    // [Expanded 46% 탐색 도크 모드]
    const activeList = state.activeTab === 'corridor' ? state.corridorSpots : state.nearbySpots;
    const savedList = loadCourses();
    const bundlePicks = [...state.nearbySpots, ...state.corridorSpots]
      .filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i).slice(0, 2);

    const roadsHtml = (routeRes.roads && routeRes.roads.length)
      ? routeRes.roads.map((r) => `<span class="mr-road-tag">${r}</span>`).join('<span class="mr-arrow">→</span>')
      : `<span class="mr-road-tag">${isRound ? '왕복' : '편도'} ${km}km</span>`;

    const stripChipsHtml = [
      `<span class="mr-stop-chip home">🏠 숙소</span>`,
      ...state.stops.map((s, i) => `
        <span class="mr-arrow">→</span>
        <span class="mr-stop-chip">
          <span>${i + 1}.</span><span class="mr-stop-name" title="${s.name}">${s.name}</span>
          ${state.stops.length > 1 ? `<button type="button" class="mr-stop-x" data-rm-stop="${s.id}">×</button>` : ''}
        </span>
      `),
      ...(state.previewSpot ? [`<span class="mr-arrow">→</span><span class="mr-stop-chip ghost">+ ${state.previewSpot.name.slice(0, 6)}</span>`] : []),
      ...(isRound ? [`<span class="mr-arrow">→</span><span class="mr-stop-chip" style="opacity:0.65;">↩숙소</span>`] : [])
    ].join('');

    const cardsHtml = activeList.length
      ? activeList.map((sp) => {
          const isPrev = state.previewSpot && state.previewSpot.id === sp.id;
          const meta = state.activeTab === 'corridor'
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
      <div class="mr-head">
        <div class="mr-head-left">
          <div class="mr-head-title">${state.stops[0].name}${state.stops.length > 1 ? ` 외 ${state.stops.length - 1}곳` : ''} · ${km}km (${durMin}분)</div>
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
          ${state.stops.length >= 2 ? `<button type="button" class="mr-dock-btn" id="mr-opt-order" title="최적 순서">⇅</button>` : ''}
          <button type="button" class="mr-dock-btn ${isRound ? 'on' : ''}" id="mr-toggle-round">${isRound ? '⇄왕복' : '→편도'}</button>
        </div>
      </div>

      <div class="mr-budget ${budget.status.cls}">
        <div class="mr-depart-seg">
          ${[[480, '08시'], [540, '09시'], [600, '10시']].map(([m, lbl]) => `
            <button type="button" class="mr-dep-btn ${state.departMin === m ? 'active' : ''}" data-dep="${m}">${lbl}</button>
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
        <button type="button" class="mr-tab ${state.activeTab === 'corridor' ? 'active' : ''}" data-tab="corridor">🛣️ 가는 길 (${state.corridorSpots.length})</button>
        <button type="button" class="mr-tab ${state.activeTab === 'nearby' ? 'active' : ''}" data-tab="nearby">📍 근처 20분 (${state.nearbySpots.length})</button>
      </div>

      <div class="mr-chips">
        ${bundlePicks.length >= 1 && state.stops.length === 1 ? `<button type="button" class="mr-chip bundle" id="mr-apply-bundle">✨ 추천 묶음 (+${bundlePicks.length}곳)</button>` : ''}
        ${[['explore', '🌴 탐험'], ['food', '🍽️ 맛집·마트'], ['utility', '🚽 화장실·주차'], ['all', '전체']].map(([k, lbl]) => `
          <button type="button" class="mr-chip ${state.catFilter === k ? 'active' : ''}" data-cat="${k}">${lbl}</button>
        `).join('')}
      </div>

      <div class="mr-cards">${cardsHtml}</div>

      ${state.showDateTray ? `
        <div class="mr-chips" style="padding:2px 0;">
          <span style="font-size:10.5px;font-weight:700;align-self:center;flex:0 0 auto;">저장 날짜:</span>
          ${TRIP_DATE_TAGS.map((t) => `<button type="button" class="mr-chip" data-save-date="${t}">${t}</button>`).join('')}
        </div>
      ` : ''}

      ${savedList.length ? `
        <div class="mr-chips">
          <span style="font-size:10.5px;font-weight:700;opacity:0.75;align-self:center;flex:0 0 auto;">저장됨:</span>
          ${savedList.slice(0, 5).map((c) => `<button type="button" class="mr-chip" data-load-course="${c.id}">⭐ ${c.dateTag} ${c.stops[0]?.name?.slice(0, 6) || ''}</button>`).join('')}
        </div>
      ` : ''}

      <div class="mr-footer">
        <a class="mr-nav-btn" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">Google 길안내 (${state.stops.length + 1}곳) ↗</a>
        <button type="button" class="mr-act-btn" id="mr-toggle-save">⭐ 저장</button>
        <button type="button" class="mr-act-btn kakao" id="mr-copy-kakao">💬 카톡</button>
      </div>
    `;

    panelEl.querySelector('#mr-peek-dock')?.addEventListener('click', () => {
      state.isPeek = true;
      applyPeekVisualState();
    });
    panelEl.querySelector('#mr-close-planner')?.addEventListener('click', () => {
      clearV76Overlay();
      panelEl.style.display = 'none';
      if (state.triggerEl) state.triggerEl.style.display = 'flex';
    });
    panelEl.querySelector('#mr-toggle-round')?.addEventListener('click', () => {
      state.tripMode = state.tripMode === 'round' ? 'oneway' : 'round';
      renderPlannerDock(panelEl, state.triggerEl);
    });
    panelEl.querySelector('#mr-opt-order')?.addEventListener('click', () => {
      state.stops = optimizeStopOrder(state.stops);
      showMiniToast('⇅ 최적 순서로 정렬했습니다');
      renderPlannerDock(panelEl, state.triggerEl);
    });
    panelEl.querySelectorAll('[data-dep]').forEach((b) => b.addEventListener('click', () => {
      state.departMin = Number(b.getAttribute('data-dep'));
      renderCurrentPanelView();
    }));
    panelEl.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
      state.activeTab = b.getAttribute('data-tab');
      clearGhostPreview();
      const fullStops = isRound ? [HOME_ANCHOR, ...state.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...state.stops];
      drawOverlayOnMap(fullStops, state.lastRoute, state.activeTab === 'corridor' ? state.corridorSpots : state.nearbySpots);
      renderCurrentPanelView();
    }));
    panelEl.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      state.catFilter = b.getAttribute('data-cat');
      renderPlannerDock(panelEl, state.triggerEl);
    }));
    panelEl.querySelector('#mr-apply-bundle')?.addEventListener('click', () => {
      bundlePicks.forEach((p) => { if (!state.stops.some((s) => s.id === p.id)) state.stops.push(p); });
      state.stops = optimizeStopOrder(state.stops);
      showMiniToast(`✨ 추천 묶음 ${bundlePicks.length}곳을 담았습니다`);
      renderPlannerDock(panelEl, state.triggerEl);
    });
    panelEl.querySelectorAll('[data-rm-stop]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = b.getAttribute('data-rm-stop');
      if (state.stops.length <= 1) return;
      state.stops = state.stops.filter((s) => s.id !== id);
      renderPlannerDock(panelEl, state.triggerEl);
    }));
    panelEl.querySelectorAll('[data-card-id]').forEach((card) => card.addEventListener('click', (e) => {
      const id = card.getAttribute('data-card-id');
      const sp = activeList.find((x) => x.id === id);
      if (!sp) return;
      if (e.target.closest('[data-add-stop]')) {
        e.stopPropagation();
        addStopAndRefresh(sp);
        return;
      }
      // 카드 본체 1번 탭 → 고스트 우회 미리보기(주황 점선)!
      if (state.previewSpot && state.previewSpot.id === sp.id) {
        clearGhostPreview();
      } else {
        showGhostDetourPreview(sp);
      }
      renderCurrentPanelView();
    }));
    panelEl.querySelector('#mr-toggle-save')?.addEventListener('click', () => {
      state.showDateTray = !state.showDateTray;
      renderCurrentPanelView();
    });
    panelEl.querySelectorAll('[data-save-date]').forEach((b) => b.addEventListener('click', () => {
      const dateTag = b.getAttribute('data-save-date');
      saveCourse({
        dateTag, stops: state.stops.map((s) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, cat: s.cat })),
        roundTrip: isRound, driveMin: durMin, distKm: km,
        departText: `${String(Math.floor(state.departMin / 60)).padStart(2, '0')}:00`,
        returnText: budget.returnText, statusLabel: budget.status.label, gmapsUrl
      });
      state.showDateTray = false;
      showMiniToast(`⭐ ${dateTag} 코스로 저장되었습니다`);
      renderCurrentPanelView();
    }));
    panelEl.querySelectorAll('[data-load-course]').forEach((b) => b.addEventListener('click', () => {
      const foundC = loadCourses().find((c) => c.id === b.getAttribute('data-load-course'));
      if (foundC && foundC.stops && foundC.stops.length) {
        state.stops = foundC.stops;
        state.tripMode = foundC.roundTrip === false ? 'oneway' : 'round';
        showMiniToast(`⭐ ${foundC.dateTag} 저장 코스를 불러왔습니다`);
        renderPlannerDock(panelEl, state.triggerEl);
      }
    }));
    panelEl.querySelector('#mr-copy-kakao')?.addEventListener('click', () => {
      const txt = buildKakaoCourseText({
        dateTag: '하와이', stops: state.stops, roundTrip: isRound, driveMin: durMin, distKm: km,
        departText: `${String(Math.floor(state.departMin / 60)).padStart(2, '0')}:00`,
        returnText: budget.returnText, statusLabel: budget.status.label, gmapsUrl
      });
      copyToClipboard(txt).then(() => showMiniToast('💬 카톡 공유용 코스 복사 완료!'));
    });
  }

  async function renderPlannerDock(panelEl, triggerEl) {
    if (!panelEl || !state.stops.length) return;
    if (_fetchCtrl) { try { _fetchCtrl.abort(); } catch (_) {} }
    _fetchCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    clearGhostPreview();

    const isRound = state.tripMode === 'round';
    const fullStops = isRound ? [HOME_ANCHOR, ...state.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...state.stops];
    panelEl.innerHTML = `<div style="padding:14px;text-align:center;opacity:0.7;">🛣️ 실제 도로 경로 계산 중...</div>`;

    const routeRes = await resolveRealRoadRoute(fullStops, 'driving', _fetchCtrl ? _fetchCtrl.signal : undefined);
    if (_fetchCtrl && _fetchCtrl.signal.aborted) return;
    state.lastRoute = routeRes;

    const excludeIds = new Set([HOME_ANCHOR.id, ...state.stops.map((s) => s.id)]);
    const selectedCats = new Set(state.stops.map((s) => s.cat || 'explore'));
    const tailStop = state.stops[state.stops.length - 1];
    const found = findSmartCandidates(routeRes.coords, tailStop, excludeIds, state.catFilter, selectedCats);
    state.corridorSpots = found.corridor;
    state.nearbySpots = found.nearby;

    renderCurrentPanelView();
    drawOverlayOnMap(fullStops, routeRes, state.activeTab === 'corridor' ? found.corridor : found.nearby);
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
    const shareBtn = Array.from(document.querySelectorAll('button, a')).find((el) => /공유복사/.test(el.textContent || ''));
    if (!shareBtn) {
      if (state.active) clearV76Overlay();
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
      state.active = true;
      state.isPeek = false;
      state.sheetEl = sheetEl;
      state.panelEl = panel;
      state.triggerEl = trigger;
      state.stops = [place];
      state.previewSpot = null;
      state.showDateTray = false;

      state.hiddenSheetNodes = [];
      Array.from(sheetEl.children).forEach((child) => {
        if (child !== panel && !child.contains(panel)) {
          child.classList.add('hmap-v75-hidden');
          state.hiddenSheetNodes.push(child);
        }
      });
      toggleTopSearchBars(true);
      sheetEl.classList.add('hmap-v75-sheet-planner');
      trigger.style.display = 'none';
      panel.style.display = 'flex';
      renderPlannerDock(panel, trigger);
    });
  }

  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    let _raf = null;
    const obs = new MutationObserver(() => {
      if (_raf) return;
      _raf = requestAnimationFrame(() => { _raf = null; enhanceBottomSheetIfPresent(); });
    });
    const startObs = () => { if (document.body) obs.observe(document.body, { childList: true, subtree: true }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startObs);
    else startObs();
  }

  global.HawaiiRoadEngine = Object.freeze({
    VERSION: VER,
    HOME_ANCHOR,
    getMap: () => _leafletMap,
    extractMajorOahuRoads,
    decodePolyline,
    resolveRealRoadRoute,
    findSmartCandidates,
    optimizeStopOrder,
    evaluateTimeBudget,
    buildGoogleMapsUrl,
    buildKakaoCourseText,
    clearOverlay: clearV76Overlay
  });
})(window);
