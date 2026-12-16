/**
 * Hawaii 2026 PWA — map-core.js (VER: v128 · Clean-Slate Unified Map Controller)
 * Zero-Build Vanilla ES6+ / Leaflet 1.9.4 / Single State Machine / 60fps rAF 3-Snap Drag Sheet
 *
 * 호스트 계약 (index.html 1:1 준수):
 * - window.HawaiiMapModule: { CONTRACT_VERSION: 1, init, mount, unmount, focusItem, hasOpenPopup, closePopup, destroy }
 * - window.__MAP_DIAG__: 기존 9개 진단 키 + v82 확장 상태
 * - mapHostApi (10개): isFav, toggleFav, openInfoModal, openEventModal, getTheme, toggleSunMode, showToast, returnToPrevTab, getData, reportError
 */
(function (global) {
  'use strict';

  const VER = 'v136';
  let _globalHandlersBound = false, _onGlobalOffline = null, _onGlobalOnline = null, _onGlobalForceOffline = null;
  let _resizeObserver = null, _onOrientationChange = null, _resizeFollowTimer = null, _lastIsPc = null;
  const DEFAULT_CARTO_KEY = 'cb1_5lqc_1_b1c8abcda0e967a920c481a3';
  const CARTO_KEY_STORAGE = 'hawaii_map_carto_key';
  const ROUTE_PANE = 'alohaRoutePane';
  const BADGE_PANE = 'alohaBadgePane';
  const MISSING_TILE_SVG = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#eceae2"/></svg>'
  );

  const REGIONS = Object.freeze([
    { id: 'waikiki', label: '와이키키', lat: 21.2768, lng: -157.8268, zoom: 14 },
    { id: 'east', label: '동부·카일루아', lat: 21.375, lng: -157.725, zoom: 12 },
    { id: 'north', label: '노스쇼어', lat: 21.615, lng: -158.055, zoom: 12 },
    { id: 'west', label: '서부·코올리나', lat: 21.365, lng: -158.035, zoom: 12 }
  ]);

  const PRIMARY_FILTERS = Object.freeze([
    { id: 'all', label: '전체' },
    { id: 'schedule', label: '일정동선' },
    { id: 'drive', label: '드라이브' },
    { id: 'food', label: '맛집' },
    { id: 'beach', label: '🏖️ 해변·바다' },
    { id: 'nature', label: '🌿 자연·전망' },
    { id: 'activity', label: '🎡 체험·공연' },
    { id: 'culture', label: '🏛️ 역사·문화' },
    { id: 'town', label: '🛍️ 타운·쇼핑' },
    { id: 'fav', label: '찜' }
  ]);

  const EXTRA_FILTERS = Object.freeze([
    { id: 'indoor', label: '☔ 실내' },
    { id: 'quick', label: '🚗 들르기' },
    { id: 'mart', label: '🛒 마트' },
    { id: 'parking', label: '🅿️ 무료주차' },
    { id: 'restroom', label: '🚻 화장실 A' },
    { id: 'events', label: '🎉 연말행사' },
    { id: 'xmas', label: '🎄 12/25 확정' }
  ]);

  const DIAG = {
    version: VER,
    activeProvider: 'CARTO',
    cartoProbeState: 'idle',
    fallbackReason: '',
    probeStatus: 'ok',
    tileSizes: [],
    chromaticRatio: 1,
    latencyMs: 0,
    retryEpoch: 0,
    placeCount: 0,
    aliasCount: 0,
    mode: 'Explore',
    sheetSnap: 'closed',
    osrmStats: {}
  };
  global.__MAP_DIAG__ = DIAG;

  /* -----------------------------------------------------------------------
   * 1. Scoped CSS (.amap-root 전용 · 라이트/다크/고대비 3테마 + PC 400px + Zero-Jitter)
   * ----------------------------------------------------------------------- */
  function injectScopedStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('aloha-map-v2-css')) return;
    const st = document.createElement('style');
    st.id = 'aloha-map-v2-css';
    st.textContent = `
      .amap-root {
        --am-bg: #f7f6f2; --am-surface: #ffffff; --am-sand: #f0eee9;
        --am-teal: #0f6e6e; --am-teal-soft: #e6f4f3; --am-coral: #d94f30; --am-text: #1a2421; --am-muted: #5a6662;
        --am-border: rgba(15, 110, 110, 0.16);
        --am-warn-bg: #fff3eb; --am-warn-fg: #c2410c;
        --am-danger-bg: #fef2f2; --am-danger-fg: #b91c1c;
        --am-ok-bg: #eaf7f0; --am-ok-fg: #157347;
        --am-shadow: 0 8px 24px rgba(15, 23, 42, 0.14);
        position: relative; width: 100%; height: 100%; overflow: hidden;
        background: var(--am-bg); color: var(--am-text);
        font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
        overscroll-behavior: none; box-sizing: border-box;
      }
      .amap-root *, .amap-root *::before, .amap-root *::after { box-sizing: border-box; }
      body.dark-mode .amap-root {
        --am-bg: #121818; --am-surface: #1b2424; --am-sand: #243030;
        --am-teal: #2dd4bf; --am-teal-soft: rgba(45, 212, 191, 0.16);
        --am-text: #f1f5f4; --am-muted: #9eb0ab; --am-border: rgba(45, 212, 191, 0.24);
        --am-warn-bg: #332215; --am-warn-fg: #fdba74;
        --am-danger-bg: rgba(239, 68, 68, 0.18); --am-danger-fg: #fca5a5;
        --am-ok-bg: #142d20; --am-ok-fg: #4ade80;
      }
      body.sun-mode .amap-root {
        --am-bg: #ffffff; --am-surface: #ffffff; --am-sand: #ecece6;
        --am-teal: #004d4d; --am-teal-soft: #d1fae5; --am-text: #000000; --am-muted: #1f2937;
        --am-border: #000000; --am-shadow: none;
      }
      .amap-canvas { position: absolute; inset: 0; z-index: 1; background: #dceef5; }
      .amap-top {
        position: absolute; top: 8px; left: 10px; right: 10px; z-index: 410;
        display: flex; flex-direction: column; gap: 6px; pointer-events: none;
      }
      .amap-top > * { pointer-events: auto; }
      .amap-search-bar {
        display: flex; align-items: center; gap: 6px; height: 46px; padding: 0 8px;
        border-radius: 999px; background: var(--am-surface); border: 1px solid var(--am-border);
        box-shadow: var(--am-shadow);
      }
      .amap-icon-btn {
        flex: 0 0 auto; width: 38px; height: 38px; border-radius: 999px; border: none;
        background: transparent; color: var(--am-text); font-size: 16px; font-weight: 800;
        cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      }
      .amap-search-inp {
        flex: 1; min-width: 0; border: none; background: transparent; color: var(--am-text);
        font-size: 16px; outline: none; padding: 0 4px;
      }
      .amap-search-drop {
        display: none; flex-direction: column; border-radius: 14px; background: var(--am-surface);
        border: 1px solid var(--am-border); box-shadow: var(--am-shadow);
        max-height: 240px; overflow-y: auto;
      }
      .amap-search-drop.open { display: flex; }
      .amap-search-row-item {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 11px 14px; border: none; background: transparent; color: var(--am-text);
        text-align: left; font-size: 13.5px; font-weight: 700; cursor: pointer;
        border-bottom: 1px solid var(--am-sand);
      }
      .amap-chips-row {
        display: flex; align-items: center; gap: 6px; overflow-x: auto; padding-bottom: 2px;
        scrollbar-width: none; -webkit-overflow-scrolling: touch;
      }
      .amap-chips-row::-webkit-scrollbar { display: none; }
      .amap-chip {
        flex: 0 0 auto; min-height: 36px; padding: 0 12px; border-radius: 999px;
        border: 1px solid var(--am-border); background: var(--am-surface); color: var(--am-text);
        font-size: 12.5px; font-weight: 800; cursor: pointer; white-space: nowrap;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
      }
      .amap-chip.active { background: var(--am-teal); color: #ffffff; border-color: var(--am-teal); }
      body.dark-mode .amap-root .amap-chip.active { color: #0b1615; }
      .amap-extra-filters {
        display: none; flex-wrap: wrap; gap: 6px; padding: 8px 10px; border-radius: 14px;
        background: var(--am-surface); border: 1px solid var(--am-border); box-shadow: var(--am-shadow);
      }
      .amap-extra-filters.open { display: flex; }
      .amap-day-strip { display: none; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 0 4px; pointer-events: auto; -webkit-overflow-scrolling: touch; }
      .amap-day-strip::-webkit-scrollbar { display: none; }
      .amap-day-strip.open { display: flex; }
      .amap-day-pill { flex: 0 0 auto; min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--am-border); background: var(--am-surface); color: var(--am-text); font-size: 12px; font-weight: 800; cursor: pointer; box-shadow: 0 2px 8px rgba(15,23,42,0.15); white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; }
      .amap-day-pill.active { background: #0f6e6e !important; color: #ffffff !important; border-color: #0f6e6e !important; box-shadow: 0 3px 10px rgba(15,110,110,0.35); }
      .amap-day-pill.today { border-color: #d94f30; color: #d94f30; }
      .amap-day-pill.active.today { background: #d94f30 !important; color: #ffffff !important; border-color: #d94f30 !important; box-shadow: 0 3px 10px rgba(217,79,48,0.38); }
      .amap-day-pill.empty { opacity: 0.9; color: var(--am-muted); }
      .amap-sched-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; margin-bottom: 10px; border-radius: 12px; background: var(--am-teal-soft); border: 1px solid rgba(15,101,104,0.18); }
      .amap-sched-nav { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; padding: 6px 8px; border-radius: 11px; background: var(--am-teal-soft); border: 1px solid rgba(15,101,104,0.18); }
      .amap-rebounds-pill {
        align-self: center; display: none; align-items: center; gap: 4px;
        min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--am-teal);
        background: var(--am-surface); color: var(--am-teal); font-size: 12.5px; font-weight: 800;
        box-shadow: var(--am-shadow); cursor: pointer;
      }
      .amap-rebounds-pill.show { display: inline-flex; }
      .amap-slim-bar {
        display: none; align-items: center; justify-content: space-between; gap: 8px;
        height: 46px; padding: 0 10px; border-radius: 999px;
        background: var(--am-surface); border: 1px solid var(--am-border); box-shadow: var(--am-shadow);
      }
      .amap-slim-bar.open { display: flex; }
      .amap-slim-title { flex: 1; min-width: 0; font-size: 13.5px; font-weight: 800; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

      /* 우측 플로팅 컨트롤 (transform 전용 GPU 이동) */
      .amap-fabs {
        position: absolute; right: 10px; bottom: 14px; z-index: 420;
        display: flex; flex-direction: column; gap: 8px; will-change: transform;
      }
      .amap-fab {
        width: 44px; height: 44px; border-radius: 14px; border: 1px solid var(--am-border);
        background: var(--am-surface); color: var(--am-text); font-size: 16px; font-weight: 800;
        box-shadow: var(--am-shadow); cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      }
      .amap-fab.active { background: var(--am-teal); color: #ffffff; border-color: var(--am-teal); }
      body.dark-mode .amap-root .amap-fab.active { color: #0b1615; }
      .amap-fab.sos { background: var(--am-warn-bg); color: var(--am-warn-fg); border-color: var(--am-warn-fg); font-size: 13px; }

      /* 하단 미니 필 (필터 목록 / 활성 동선 요약) */
      .amap-mini-pill {
        position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); z-index: 425;
        display: none; align-items: center; gap: 6px; min-height: 44px; padding: 0 16px;
        border-radius: 999px; border: none; background: var(--am-teal); color: #ffffff;
        font-size: 13px; font-weight: 800; box-shadow: var(--am-shadow); cursor: pointer; white-space: nowrap;
      }
      body.dark-mode .amap-root .amap-mini-pill { color: #0b1615; }
      .amap-mini-pill.show { display: inline-flex; }

      /* 단일 3단 터치 드래그 바텀시트 (#aloha-sheet-root) — Full 높이 고정 + translate3d 전용 */
      #aloha-sheet-root {
        position: absolute; left: 0; right: 0; bottom: 0; height: 84%; z-index: 460;
        background: var(--am-surface); border-radius: 20px 20px 0 0;
        border-top: 1px solid var(--am-border); box-shadow: 0 -8px 28px rgba(15, 23, 42, 0.18);
        display: flex; flex-direction: column; overflow: hidden;
        transform: translate3d(0, 110%, 0); pointer-events: none; will-change: transform;
      }
      #aloha-sheet-root.open { pointer-events: auto; }
      .amap-handle-zone {
        flex: 0 0 auto; padding: 10px 0 6px; display: flex; justify-content: center;
        touch-action: none; cursor: grab;
      }
      .amap-handle-bar { width: 38px; height: 4px; border-radius: 999px; background: var(--am-border); }
      .amap-critical-bar {
        display: none; margin: 0 12px 6px; padding: 7px 10px; border-radius: 10px;
        background: var(--am-danger-bg); color: var(--am-danger-fg);
        font-size: 11.5px; font-weight: 800; line-height: 1.35;
      }
      .amap-critical-bar.show { display: block; }
      .amap-sheet-head {
        flex: 0 0 auto; padding: 0 14px 8px; touch-action: none;
        display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
      }
      .amap-sheet-title { font-size: 17px; font-weight: 800; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .amap-sheet-sub { font-size: 12.5px; font-weight: 700; color: var(--am-muted); margin-top: 3px; font-variant-numeric: tabular-nums; }
      .amap-sheet-actions-top { display: flex; gap: 6px; flex: 0 0 auto; }
      .amap-btn-sm {
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        min-height: 34px; min-width: 36px; padding: 0 11px; border-radius: 10px;
        border: 1px solid var(--am-border); background: var(--am-sand); color: var(--am-text);
        font-size: 12.5px; font-weight: 800; line-height: 1; white-space: nowrap; cursor: pointer;
      }
      .amap-scroll {
        flex: 1 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior-y: contain;
        padding: 4px 14px 104px; touch-action: pan-y;
      }
      #aloha-sheet-root[data-snap="peek"] .amap-scroll { display: none; }
      /* v92: 세그먼트 모드 스위치, 장소 썸네일, 활성 스타일 강조, 경로 종료 버튼 */
      .amap-seg {
        display: inline-flex; align-items: center; background: var(--am-sand);
        border: 1px solid var(--am-border); border-radius: 10px; padding: 2px; gap: 2px;
      }
      .amap-seg button {
        border: none; background: transparent; color: var(--am-muted); font-size: 11.5px; font-weight: 800;
        padding: 5px 8px; border-radius: 8px; cursor: pointer; white-space: nowrap;
      }
      .amap-seg button.active {
        background: var(--am-teal); color: #ffffff; box-shadow: 0 1px 4px rgba(15,110,110,0.28);
      }
      body.dark-mode .amap-root .amap-seg button.active { color: #0b1615; }
      .amap-btn-danger {
        background: #fef2f2 !important; color: #b91c1c !important; border-color: #fecaca !important;
      }
      body.dark-mode .amap-root .amap-btn-danger {
        background: rgba(153,27,27,0.32) !important; color: #fca5a5 !important; border-color: rgba(248,113,113,0.4) !important;
      }
      .amap-place-hero {
        display: flex; gap: 10px; align-items: center; margin-bottom: 10px;
        background: var(--am-sand); border-radius: 12px; padding: 8px;
      }
      .amap-place-thumb {
        width: 72px; height: 72px; border-radius: 10px; object-fit: cover; flex-shrink: 0; background: var(--am-border);
      }
      .amap-style-grid .amap-btn-sm.active {
        background: var(--am-teal); color: #ffffff; border-color: var(--am-teal);
      }
      body.dark-mode .amap-root .amap-style-grid .amap-btn-sm.active { color: #0b1615; }
      .amap-legend-pill {
        display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700;
        color: var(--am-muted); margin-bottom: 6px;
      }
      .amap-dot-gold {
        width: 10px; height: 10px; border-radius: 999px; background: #f59e0b; border: 1.5px solid #fff;
        box-shadow: 0 0 0 1px rgba(245,158,11,0.5); display: inline-block;
      }
      .amap-time-inp {
        border: 1px solid var(--am-border); background: var(--am-surface); color: var(--am-text);
        border-radius: 8px; padding: 2px 6px; font-size: 12px; font-weight: 700; min-height: 28px;
      }

      /* 독립 형제 Sticky CTA Footer (#aloha-sheet-footer) — 0px 점프, 60fps 고정 */
      #aloha-sheet-footer {
        position: absolute; left: 0; right: 0; bottom: 0; z-index: 465;
        padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
        background: var(--am-surface); border-top: 1px solid var(--am-border);
        display: flex; align-items: center; gap: 8px;
        transform: translate3d(0, 110%, 0); pointer-events: none; will-change: transform;
      }
      #aloha-sheet-footer.show { transform: translate3d(0, 0, 0); pointer-events: auto; }
      .amap-cta-primary {
        flex: 1; min-height: 46px; border-radius: 14px; border: none;
        background: var(--am-teal); color: #ffffff; font-size: 14.5px; font-weight: 800;
        text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;
      }
      body.dark-mode .amap-root .amap-cta-primary { color: #0b1615; }
      .amap-cta-sec {
        flex: 0 0 auto; min-height: 46px; min-width: 48px; padding: 0 12px; border-radius: 14px;
        border: 1px solid var(--am-border); background: var(--am-sand); color: var(--am-text);
        font-size: 13px; font-weight: 800; text-decoration: none;
        display: inline-flex; align-items: center; justify-content: center; gap: 4px; cursor: pointer;
      }

      /* 경유지 스트립 & 추천 카드 */
      .amap-strip-wrap { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
      .amap-strip { display: flex; align-items: center; gap: 5px; overflow-x: auto; flex: 1; min-width: 0; scrollbar-width: none; touch-action: pan-x; }
      .amap-strip::-webkit-scrollbar { display: none; }
      .amap-stop-chip {
        flex: 0 0 auto; display: inline-flex; align-items: center; gap: 4px;
        min-height: 32px; padding: 0 9px; border-radius: 999px;
        background: var(--am-sand); color: var(--am-text); font-size: 12px; font-weight: 800; white-space: nowrap;
      }
      .amap-stop-chip.home { background: var(--am-teal); color: #ffffff; }
      body.dark-mode .amap-root .amap-stop-chip.home { color: #0b1615; }
      .amap-stop-x { border: none; background: transparent; color: inherit; font-weight: 900; padding: 2px 4px; cursor: pointer; font-size: 13px; }
      .amap-budget-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap;
        padding: 7px 10px; border-radius: 12px; background: var(--am-ok-bg); color: var(--am-ok-fg);
        font-size: 12px; font-weight: 800; margin-bottom: 8px;
      }
      .amap-budget-bar.tight, .amap-budget-bar.over { background: var(--am-warn-bg); color: var(--am-warn-fg); }
      .amap-rest-btn {
        border: none; border-radius: 999px; padding: 4px 9px; background: var(--am-warn-fg); color: #ffffff;
        font-size: 11.5px; font-weight: 800; cursor: pointer;
      }
      .amap-subtabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }
      .amap-subtab {
        min-height: 36px; border-radius: 10px; border: 1px solid var(--am-border);
        background: var(--am-sand); color: var(--am-text); font-size: 12.5px; font-weight: 800; cursor: pointer;
      }
      .amap-subtab.active { background: var(--am-teal); color: #ffffff; border-color: var(--am-teal); }
      body.dark-mode .amap-root .amap-subtab.active { color: #0b1615; }
      .amap-cards {
        display: flex; gap: 10px; overflow-x: auto; padding: 4px 0 8px;
        scrollbar-width: none; touch-action: pan-x; -webkit-overflow-scrolling: touch;
      }
      .amap-cards::-webkit-scrollbar { display: none; }
      .amap-card {
        flex: 0 0 212px; padding: 11px; border-radius: 14px;
        background: var(--am-bg); border: 1px solid var(--am-border);
        display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
      }
      .amap-card.previewing { border-color: #ea580c; box-shadow: 0 0 0 2px rgba(234, 88, 12, 0.25); }
      .amap-card-t { font-size: 13.5px; font-weight: 800; line-height: 1.3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .amap-badges { display: flex; gap: 4px; flex-wrap: wrap; margin-top: 4px; }
      .amap-badge { padding: 2px 6px; border-radius: 6px; font-size: 10.5px; font-weight: 800; background: var(--am-teal-soft); color: var(--am-teal); }
      .amap-badge.warn { background: var(--am-warn-bg); color: var(--am-warn-fg); }
      .amap-add-btn {
        min-height: 40px; width: 100%; border-radius: 10px; border: 1px solid var(--am-teal);
        background: var(--am-surface); color: var(--am-teal); font-size: 13px; font-weight: 800; cursor: pointer;
      }
      .amap-add-btn.added { background: var(--am-teal); color: #ffffff; }
      body.dark-mode .amap-root .amap-add-btn.added { color: #0b1615; }

      /* QuickDrawer & LayerPop */
      .amap-backdrop {
        position: absolute; inset: 0; z-index: 470; background: rgba(15, 23, 42, 0.42);
        display: none;
      }
      .amap-backdrop.open { display: block; }
      #aloha-quick-drawer {
        position: absolute; top: 0; bottom: 0; left: 0; width: 82%; max-width: 340px; z-index: 480;
        background: var(--am-surface); box-shadow: 8px 0 28px rgba(15, 23, 42, 0.24);
        display: flex; flex-direction: column; transform: translate3d(-105%, 0, 0);
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #aloha-quick-drawer.open { transform: translate3d(0, 0, 0); }
      .amap-layer-pop {
        position: absolute; top: 62px; right: 10px; width: 248px; z-index: 490;
        border-radius: 16px; background: var(--am-surface); border: 1px solid var(--am-border);
        box-shadow: var(--am-shadow); padding: 12px; display: none; flex-direction: column; gap: 10px;
      }
      .amap-layer-pop.open { display: flex; }
      .amap-style-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .amap-list-row {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 10px; border-radius: 12px; background: var(--am-bg); border: 1px solid var(--am-border);
        margin-bottom: 6px; cursor: pointer;
      }
      .amap-list-row.visited { opacity: 0.62; }
      .amap-toast {
        position: absolute; top: 62px; left: 50%; transform: translateX(-50%); z-index: 500;
        background: rgba(15, 23, 42, 0.92); color: #ffffff; padding: 9px 14px; border-radius: 999px;
        font-size: 12.5px; font-weight: 800; display: none; align-items: center; gap: 8px;
        max-width: 92%; white-space: nowrap; box-shadow: var(--am-shadow);
      }
      .amap-toast.show { display: inline-flex; }

      /* PC 모드 (body.pc-mode, >= 1024px) 좌측 400px 고정 사이드패널 */
      @media (min-width: 1024px) {
        body.pc-mode .amap-root .amap-top { left: 16px; right: auto; width: 400px; z-index: 465; }
        body.pc-mode .amap-root #aloha-sheet-root {
          left: 16px; right: auto; top: 112px; bottom: 82px; width: 400px; height: auto;
          border-radius: 16px; transform: translate3d(0, 0, 0) !important; display: none;
        }
        body.pc-mode .amap-root #aloha-sheet-root.open { display: flex; }
        body.pc-mode .amap-root #aloha-sheet-root .amap-scroll { overflow-y: auto !important; display: block !important; }
        body.pc-mode .amap-root #aloha-sheet-footer {
          left: 16px; right: auto; bottom: 16px; width: 400px; border-radius: 16px;
        }
      }
    `;
    document.head.appendChild(st);
  }

  /* -----------------------------------------------------------------------
   * 2. 60fps rAF Spring Physics Controller (Zero-Jitter Sheet + FAB + Footer)
   * ----------------------------------------------------------------------- */
  function createSheetPhysics(rootEl, sheetEl, footerEl, fabsEl, onSnapChange) {
    let shellH = 740;
    let yFull = 0, yHalf = 280, yPeek = 500, yClosed = 780;
    let currentY = yClosed;
    let targetY = yClosed;
    let velocity = 0;
    let currentSnap = 'closed';
    let rafId = null;
    let isDragging = false;
    let keyboardFrozen = false;

    function recalcBounds() {
      if (keyboardFrozen) return;
      const rect = rootEl && rootEl.getBoundingClientRect ? rootEl.getBoundingClientRect() : { height: 740 };
      shellH = Math.max(460, rect.height || (global.innerHeight || 740));
      const fullH = Math.round(shellH * 0.84);
      const halfH = Math.max(300, Math.min(500, Math.round(shellH * 0.46)));
      const peekH = Math.max(112, Math.round(shellH * 0.16));
      yFull = 0;
      yHalf = Math.max(40, fullH - halfH);
      yPeek = Math.max(yHalf + 60, fullH - peekH);
      yClosed = fullH + 40;
      if (currentSnap === 'closed') currentY = targetY = yClosed;
      else if (currentSnap === 'peek') currentY = targetY = yPeek;
      else if (currentSnap === 'half') currentY = targetY = yHalf;
      else if (currentSnap === 'full') currentY = targetY = yFull;
      applyFrame();
    }

    function applyFrame() {
      if (!sheetEl) return;
      const isPc = typeof document !== 'undefined' && document.body.classList.contains('pc-mode') && (global.innerWidth || 0) >= 1024;
      if (isPc) {
        sheetEl.style.transform = '';
        if (footerEl) footerEl.style.transform = '';
        if (fabsEl) fabsEl.style.transform = '';
        sheetEl.classList.toggle('open', currentSnap !== 'closed');
        if (footerEl) {
          const hasFooterContent = footerEl.innerHTML.trim() !== '';
          footerEl.classList.toggle('show', currentSnap !== 'closed' && !Store.listModeOpen && hasFooterContent);
        }
        return;
      }
      sheetEl.style.transform = `translate3d(0, ${Math.round(currentY)}px, 0)`;
      sheetEl.classList.toggle('open', currentSnap !== 'closed' || currentY < yClosed - 10);
      sheetEl.setAttribute('data-snap', currentSnap);

      // 독립 형제 Footer: Half <-> Full에서는 0px 고정, Peek/Closed 구간에서만 부드럽게 숨김
      if (footerEl) {
        if (currentSnap === 'closed' || currentY >= yPeek - 8) {
          footerEl.classList.remove('show');
          footerEl.style.transform = 'translate3d(0, 110%, 0)';
        } else if (currentY > yHalf) {
          const ratio = Math.min(1, Math.max(0, (currentY - yHalf) / Math.max(1, yPeek - yHalf)));
          footerEl.classList.add('show');
          footerEl.style.transform = `translate3d(0, ${Math.round(ratio * 110)}%, 0)`;
        } else {
          footerEl.classList.add('show');
          footerEl.style.transform = 'translate3d(0, 0, 0)';
        }
      }

      // FAB도 transform 전용 GPU 이동 (Reflow 0건)
      if (fabsEl) {
        const fullH = Math.round(shellH * 0.84);
        const visibleH = currentSnap === 'closed' ? 0 : Math.max(0, fullH - currentY);
        const fabShift = Math.min(Math.round(shellH * 0.48), visibleH);
        fabsEl.style.transform = `translate3d(0, ${-fabShift}px, 0)`;
      }
    }

    function tick() {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.8 && Math.abs(velocity) < 0.1) {
        currentY = targetY;
        velocity = 0;
        rafId = null;
        applyFrame();
        return;
      }
      // 임계 감쇠 스프링 보간
      const force = diff * 0.22;
      velocity = (velocity + force) * 0.62;
      currentY += velocity;
      applyFrame();
      rafId = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(tick) : null;
    }

    function snapTo(snap, immediate) {
      currentSnap = snap;
      DIAG.sheetSnap = snap;
      targetY = snap === 'full' ? yFull : (snap === 'half' ? yHalf : (snap === 'peek' ? yPeek : yClosed));
      if (immediate || typeof requestAnimationFrame !== 'function') {
        if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
        rafId = null;
        currentY = targetY;
        velocity = 0;
        applyFrame();
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
      if (typeof onSnapChange === 'function') onSnapChange(snap);
    }

    // Touch Gesture Binding (Zone 1 handle/head, Zone 2 horizontal cards, Zone 3 scroll body)
    let startX = 0, startY = 0, startSheetY = 0, startScrollTop = 0, lock = 'undecided', samples = [];

    function onTouchStart(e) {
      if (!e.touches || e.touches.length > 1 || currentSnap === 'closed') return;
      if (rafId && typeof cancelAnimationFrame === 'function') { cancelAnimationFrame(rafId); rafId = null; }
      const t = e.touches[0];
      startX = t.clientX; startY = t.clientY;
      startSheetY = currentY;
      const scrollEl = sheetEl.querySelector('.amap-scroll');
      startScrollTop = scrollEl ? scrollEl.scrollTop : 0;
      lock = 'undecided';
      isDragging = false;
      samples = [{ y: t.clientY, t: Date.now() }];
    }

    function onTouchMove(e) {
      if (!e.touches || e.touches.length > 1 || currentSnap === 'closed') return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (lock === 'undecided') {
        if (Math.hypot(dx, dy) < 8) return;
        const target = e.target;
        const inZone1 = Boolean(target && target.closest && target.closest('.amap-handle-zone, .amap-sheet-head'));
        const inZone2 = Boolean(target && target.closest && target.closest('.amap-cards, .amap-strip, .amap-chips-row'));

        if (inZone1) {
          lock = 'sheet';
        } else if (inZone2 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          lock = 'horizontal';
          return;
        } else if (currentSnap !== 'full' && dy < 0) {
          lock = 'sheet';
        } else if (dy > 0 && startScrollTop <= 0) {
          lock = 'sheet';
        } else {
          lock = 'scroll';
          return;
        }
      }

      if (lock !== 'sheet') return;
      if (e.cancelable) e.preventDefault();
      isDragging = true;
      const rawY = startSheetY + dy;
      if (rawY < yFull) currentY = rawY / (1 + Math.abs(rawY) * 0.015);
      else if (rawY > yPeek) currentY = yPeek + (rawY - yPeek) / (1 + (rawY - yPeek) * 0.015);
      else currentY = rawY;

      const now = Date.now();
      samples.push({ y: t.clientY, t: now });
      if (samples.length > 6) samples.shift();
      applyFrame();
    }

    function onTouchEnd() {
      if (lock !== 'sheet' || !isDragging) { isDragging = false; lock = 'undecided'; return; }
      isDragging = false;
      lock = 'undecided';
      const s0 = samples[0], s1 = samples[samples.length - 1];
      const vy = (s1.y - s0.y) / Math.max(1, s1.t - s0.t);
      let next = currentSnap;
      if (Math.abs(vy) >= 1.1) next = vy < 0 ? 'full' : 'peek';
      else if (Math.abs(vy) >= 0.42) {
        if (vy < 0) next = currentSnap === 'peek' ? 'half' : 'full';
        else next = currentSnap === 'full' ? 'half' : 'peek';
      } else if (Math.abs(currentY - startSheetY) >= 28) {
        const dists = [['full', Math.abs(currentY - yFull)], ['half', Math.abs(currentY - yHalf)], ['peek', Math.abs(currentY - yPeek)]];
        dists.sort((a, b) => a[1] - b[1]);
        next = dists[0][0];
      }
      snapTo(next);
    }

    if (sheetEl && sheetEl.addEventListener) {
      sheetEl.addEventListener('touchstart', onTouchStart, { passive: true });
      sheetEl.addEventListener('touchmove', onTouchMove, { passive: false });
      sheetEl.addEventListener('touchend', onTouchEnd, { passive: true });
      sheetEl.addEventListener('touchcancel', onTouchEnd, { passive: true });
    }

    recalcBounds();
    return {
      snapTo,
      recalcBounds,
      setKeyboardFrozen: (f) => { keyboardFrozen = Boolean(f); },
      getSnap: () => currentSnap,
      isDragging: () => isDragging,
      getVisibleHeight: () => (currentSnap === 'closed' ? 0 : Math.max(0, Math.round(shellH * 0.84) - currentY))
    };
  }

  /* -----------------------------------------------------------------------
   * 3. Main Controller Instance (HawaiiMapModule)
   * ----------------------------------------------------------------------- */
  let _container = null;
  let _host = null;
  let _data = null;
  let _map = null;
  let _baseTile = null;
  let _markerGroup = null;
  let _routeGroup = null;
  let _ghostGroup = null;
  let _walkRingGroup = null;
  let _userPosGroup = null;
  let _physics = null;

  function renderUserPosMarker() {
    if (!_map || !global.L) return;
    if (!_userPosGroup) _userPosGroup = global.L.layerGroup().addTo(_map);
    _userPosGroup.clearLayers();
    if (!Store.userPos || !Number.isFinite(Store.userPos.lat)) return;
    const ll = [Store.userPos.lat, Store.userPos.lng];
    global.L.circleMarker(ll, {
      radius: 14, color: '#2563eb', weight: 1, opacity: 0.35,
      fillColor: '#3b82f6', fillOpacity: 0.18, interactive: false, className: 'amap-user-halo'
    }).addTo(_userPosGroup);
    global.L.circleMarker(ll, {
      radius: 7, color: '#ffffff', weight: 2.5, opacity: 1,
      fillColor: '#2563eb', fillOpacity: 1, interactive: false, className: 'amap-user-dot'
    }).addTo(_userPosGroup);
  }
  let _records = [];
  let _recordById = new Map();
  let _scheduleDays = [];
  let _placeToDays = new Map();
  let _visitedIds = new Set();
  let _routeReqSeq = 0;
  let _sosReqSeq = 0;
  let _searchBlurTimer = null;
  let _routeAbort = null;
  let _tileErrTimes = [];
  let _toastTimer = null;

  const Store = {
    mode: 'Explore', // 'Explore' | 'PlaceDetail' | 'RouteBuilder' | 'QuickDrawer'
    returnContext: null,
    returnTabLabel: '',
    filter: 'all',
    extraFiltersOpen: false,
    boundsOnly: false,
    forcedId: null,
    activePlaceId: null,
    travelMode: 'driving',
    tripMode: 'round',
    contextMode: 'plan',
    departMin: 540,
    customOrigin: null,
    stops: [],
    lastRoute: null,
    subTab: 'corridor',
    catFilter: 'all',
    radiusM: 2200,
    corridorSpots: [],
    nearbySpots: [],
    previewSpotId: null,
    drawerTab: 'schedule',
    activeDayKey: null,
    layerPopOpen: false,
    tileProvider: 'carto', // 'carto' | 'esri' | 'sat' | 'osm' | 'offline_idb'
    walkRingsOn: false,
    userPos: null,
    dateISO: '2026-12-14',
    listModeOpen: false
  };

  function eng() { return global.HawaiiRoadEngine || null; }
  function off() { return global.HawaiiOfflinePack || null; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function showToast(msg, undoFn, durationMs) {
    const el = _container && _container.querySelector('.amap-toast');
    if (!el) {
      if (_host && _host.showToast) _host.showToast(msg);
      return;
    }
    el.innerHTML = `<span>${esc(msg)}</span>${undoFn ? '<button type="button" class="amap-btn-sm" data-action="toast-undo" style="min-height:28px;padding:0 8px;">취소</button>' : ''}`;
    el.__undoFn = undoFn || null;
    el.classList.add('show');
    if (_toastTimer) clearTimeout(_toastTimer);
    const ms = Number(durationMs) > 0 ? Number(durationMs) : (undoFn ? 3000 : 1400);
    _toastTimer = setTimeout(() => { el.classList.remove('show'); el.__undoFn = null; }, ms);
  }

  /* -----------------------------------------------------------------------
   * 4. Data Record Builder (146곳 + 196별칭 + 7탭 찜 동기화)
   * ----------------------------------------------------------------------- */
  function buildRecords() {
    _records = [];
    _recordById.clear();
    const places = (_data && _data.places) || {};
    Object.keys(places).forEach((id) => {
      const p = places[id];
      if (!p || !Number.isFinite(p.lat) || !Number.isFinite(p.lng)) return;
      const rec = { id, ...p };
      _records.push(rec);
      _recordById.set(id, rec);
    });
    DIAG.placeCount = _records.length;
    DIAG.aliasCount = (_data && _data.aliases) ? Object.keys(_data.aliases).length : 0;
    enrichRecordsFromHostData();
    buildScheduleDays();
  }

  // index.html의 TIPS_DATA(탐험·맛집·해변·행사·쇼핑·운전·숙소)와 map-data.js 146곳을 자동 연결
  function enrichRecordsFromHostData() {
    if (!_host || typeof _host.getData !== 'function') return;
    const hostData = _host.getData() || {};
    const tips = hostData.tips || (typeof global !== 'undefined' && global.TIPS_DATA) || {};
    const pool = [];
    const pushArr = (arr, kind) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item) => {
        if (item && (item.title || item.name)) pool.push({ item, kind });
      });
    };
    pushArr(tips.familyCourses, 'explore');
    pushArr(tips.momKids, 'momKids');
    pushArr(tips.beaches, 'beach');
    pushArr(tips.events, 'event');
    pushArr(tips.restaurants, 'dining');
    pushArr(tips.drivingCards, 'driving');
    pushArr(tips.hotelInfo, 'hotel');
    if (tips.shopping && typeof tips.shopping === 'object') {
      Object.values(tips.shopping).forEach((v) => { if (Array.isArray(v)) pushArr(v, 'shopping'); });
    }
    if (!pool.length) return;

    const norm = (s) => String(s || '').toLowerCase()
      .replace(/\([^)]*\)/g, ' ')
      .replace(/[^a-z0-9가-힣]/g, '');
    const normFull = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
    const poolIdx = pool.map((p) => {
      const t = p.item.title || p.item.name || '';
      return { ...p, nShort: norm(t), nFull: normFull(t) };
    });

    const aliasesById = {};
    const rawAliases = (_data && _data.aliases) || {};
    Object.keys(rawAliases).forEach((ak) => {
      const pid = rawAliases[ak];
      if (!aliasesById[pid]) aliasesById[pid] = [];
      aliasesById[pid].push(normFull(ak));
    });

    _records.forEach((rec) => {
      const rnShort = norm(rec.name);
      const rnFull = normFull(rec.name);
      const alList = aliasesById[rec.id] || [];
      let best = null;
      let bestScore = 0;
      for (let i = 0; i < poolIdx.length; i++) {
        const cand = poolIdx[i];
        let score = 0;
        if (cand.nShort && rnShort && cand.nShort === rnShort) score = 100;
        else if (cand.nFull && rnFull && cand.nFull === rnFull) score = 95;
        else if (alList.some((a) => a.length >= 2 && (cand.nFull === a || cand.nShort === a))) score = 90;
        else if (rnShort.length >= 3 && cand.nShort.length >= 3 && (cand.nShort.includes(rnShort) || rnShort.includes(cand.nShort))) score = 75;
        else if (rnFull.length >= 4 && cand.nFull.length >= 4 && (cand.nFull.includes(rnFull) || rnFull.includes(cand.nFull))) score = 60;
        if (score > bestScore) { bestScore = score; best = cand.item; }
      }
      if (best && bestScore >= 60) {
        rec.richItem = best;
        rec.sources = [best];
      }
    });
  }

  function isRecFav(rec) {
    if (!rec || !_host || typeof _host.isFav !== 'function') return false;
    if (_host.isFav(rec.name)) return true;
    if (Array.isArray(rec.sources)) {
      return rec.sources.some((s) => s && s.title && _host.isFav(s.title));
    }
    return false;
  }

  function resolvePlaceByTitleOrId(q) {
    if (!q) return null;
    const key = String(q).trim();
    if (_recordById.has(key)) return _recordById.get(key);
    const aliases = (_data && _data.aliases) || {};
    if (aliases[key] && _recordById.has(aliases[key])) return _recordById.get(aliases[key]);
    const norm = key.replace(/\s+/g, '').toLowerCase();
    for (const r of _records) {
      const rn = (r.name || '').replace(/\s+/g, '').toLowerCase();
      if (rn === norm || rn.includes(norm) || norm.includes(rn)) return r;
    }
    return null;
  }

  const TRIP_FALLBACK_DAYS = [
    { dayNum: 1, key: '12/14', dateISO: '2026-12-14', weekday: '월', title: '도착 · 도심 드라이브 · 체크인 · 하와이카이 코스트코', kw: ['공항', 'Hertz', '도심', 'Aston', '하와이카이'] },
    { dayNum: 2, key: '12/15', dateISO: '2026-12-15', weekday: '화', title: '학회 1일차 · 와이키키 도보', kw: ['힐튼', '와이키키 비치', '동물원'] },
    { dayNum: 3, key: '12/16', dateISO: '2026-12-16', weekday: '수', title: '학회 2일차 · 아쿠아리움/공원', kw: ['힐튼', '아쿠아리움', '카피올라니'] },
    { dayNum: 4, key: '12/17', dateISO: '2026-12-17', weekday: '목', title: '학회 3일차 · 알라모아나', kw: ['힐튼', '알라모아나'] },
    { dayNum: 5, key: '12/18', dateISO: '2026-12-18', weekday: '금', title: '학회 4일차 · 힐튼 불꽃놀이', kw: ['힐튼', '와이키키'] },
    { dayNum: 6, key: '12/19', dateISO: '2026-12-19', weekday: '토', title: '오아후 가족 드라이브', kw: ['카일루아', '라니카이'] },
    { dayNum: 7, key: '12/20', dateISO: '2026-12-20', weekday: '일', title: '거북이 스노클링 · 선셋', kw: ['할레이바', '거북이', '노스쇼어'] },
    { dayNum: 8, key: '12/21', dateISO: '2026-12-21', weekday: '월', title: '다이아몬드 헤드 · 동부 해안', kw: ['다이아몬드', '카할라', '마카푸우'] },
    { dayNum: 9, key: '12/22', dateISO: '2026-12-22', weekday: '화', title: '폴리네시안 문화센터(PCC)', kw: ['폴리네시안', '트로피컬', '쿠알로아'] },
    { dayNum: 10, key: '12/23', dateISO: '2026-12-23', weekday: '수', title: '씨라이프 파크 돌핀 알로하', kw: ['씨라이프', '와이마날로', '마카푸우'] },
    { dayNum: 11, key: '12/24', dateISO: '2026-12-24', weekday: '목', title: '하나우마 베이 · 성탄 이브', kw: ['하나우마', '할로나', '코코마리나'] },
    { dayNum: 12, key: '12/25', dateISO: '2026-12-25', weekday: '금', title: '성탄절 와이키키 여유 일정', kw: ['로열 하와이안', '와이키키 비치', '인터내셔널'] },
    { dayNum: 13, key: '12/26', dateISO: '2026-12-26', weekday: '토', title: '서부 드라이브 · 아울렛/코올리나', kw: ['와이켈레', '코올리나', '진주만'] },
    { dayNum: 14, key: '12/27', dateISO: '2026-12-27', weekday: '일', title: '체크아웃 · KE052 귀국', kw: ['Hertz', '공항'] }
  ];

  const SCHED_KW_HINTS = [
    ['hnl', 'hnl_airport'], ['공항', 'hnl_airport'], ['렌터카', 'hertz_conrac'], ['hertz', 'hertz_conrac'],
    ['aston', 'aston_waikiki_sunset'], ['와이키키 선셋', 'aston_waikiki_sunset'], ['숙소', 'aston_waikiki_sunset'],
    ['힐튼', 'hilton_hawaiian_village'], ['학회', 'hilton_hawaiian_village'], ['불꽃놀이', 'hilton_hawaiian_village'],
    ['다이아몬드', 'fc_diamond_head'], ['하나우마', 'fc_hanauma_bay'], ['할로나', 'fc_halona_sandy'],
    ['마카푸우', 'fc_makapuu_lookout'], ['씨라이프', 'fc_sealife'], ['돌핀', 'fc_sealife'],
    ['와이마날로', 'fc_waimanalo_beach'], ['카일루아', 'fc_kailua_beach'], ['라니카이', 'fc_lanikai'],
    ['쿠알로아', 'fc_kualoa_ranch'], ['폴리네시안', 'fc_pcc'], ['pcc', 'fc_pcc'],
    ['트로피컬', 'fc_tropical_farms'], ['마카다미아', 'fc_tropical_farms'], ['호오말루히아', 'fc_hoomaluhia'],
    ['뵤도인', 'fc_byodoin'], ['돌 플랜테이션', 'fc_dole_plantation'], ['할레이바', 'fc_haleiwa_town'],
    ['와이메아', 'fc_waimea_valley'], ['카후쿠', 'fc_kahuku_sugar_mill'], ['거북이', 'fc_laniakea_turtle'],
    ['진주만', 'fc_pearl_harbor'], ['와이켈레', 'fc_waikele'], ['코올리나', 'fc_koolina'],
    ['알라모아나', 'mk_alamoana_magic'], ['동물원', 'mk_honolulu_zoo'], ['아쿠아리움', 'mk_waikiki_aquarium'],
    ['카피올라니', 'mk_kapiolani_park'], ['로열 하와이안', 'mk_royal_hawaiian'], ['돈키호테', 'mart_don_quijote']
  ];

  function normalizeDateKey(raw, idx) {
    const s = String(raw || '');
    const m1 = s.match(/12[\/\-\.](\d{1,2})/);
    if (m1) return `12/${m1[1].padStart(2, '0')}`;
    const m2 = s.match(/(\d{1,2})월\s*(\d{1,2})일/);
    if (m2) return `${m2[1]}/${m2[2].padStart(2, '0')}`;
    const fb = TRIP_FALLBACK_DAYS[idx];
    return fb ? fb.key : `Day ${idx + 1}`;
  }

  function matchEventToRecord(ev, schedIndexMap) {
    if (!ev) return null;
    if (typeof ev === 'string') return resolvePlaceByTitleOrId(ev);
    const directIds = [ev.placeId, ev.mapId, ev.place_id, ev.spotId];
    for (const did of directIds) {
      if (did && _recordById.has(did)) return _recordById.get(did);
    }
    if (schedIndexMap) {
      const mapped = (ev.id && schedIndexMap[ev.id]) || (ev.title && schedIndexMap[ev.title]) || (ev.name && schedIndexMap[ev.name]);
      if (mapped) {
        const mid = typeof mapped === 'string' ? mapped : (mapped.id || mapped.placeId);
        if (mid && _recordById.has(mid)) return _recordById.get(mid);
      }
    }
    const candidates = [ev.place, ev.location, ev.venue, ev.title, ev.name, ev.desc];
    for (const c of candidates) {
      if (!c) continue;
      const hit = resolvePlaceByTitleOrId(c);
      if (hit) return hit;
    }
    const blob = candidates.filter(Boolean).join(' ').toLowerCase();
    for (const [kw, pid] of SCHED_KW_HINTS) {
      if (blob.includes(kw)) {
        if (_recordById.has(pid)) return _recordById.get(pid);
        const byKw = resolvePlaceByTitleOrId(kw);
        if (byKw) return byKw;
      }
    }
    return null;
  }

  function buildScheduleDays() {
    _scheduleDays = [];
    _placeToDays.clear();
    const hostData = (_host && typeof _host.getData === 'function') ? (_host.getData() || {}) : {};
    const S = hostData.schedule || global.SCHEDULE_DATA || global.S || null;
    const rawRoutes = global.HAWAII_SCHEDULE_ROUTES || (_data && (_data.scheduleRoutes || _data.routes)) || {};
    const schedIndexMap = (_data && _data.indexMaps && _data.indexMaps.scheduleEvents) || null;
    const allEvents = Array.isArray(S && S.events) ? S.events : [];
    const rawDays = Array.isArray(S && S.days) ? S.days : [];
    const E = eng();

    const dayCount = rawDays.length ? rawDays.length : TRIP_FALLBACK_DAYS.length;
    for (let i = 0; i < dayCount; i++) {
      const d = rawDays[i] || {};
      const fb = TRIP_FALLBACK_DAYS[i] || { dayNum: i + 1, key: `12/${14 + i}`, dateISO: `2026-12-${14 + i}`, weekday: '', title: `Day ${i + 1}`, kw: [] };
      const key = normalizeDateKey(d.date || d.label || d.id || fb.key, i);
      const dayNum = Number(d.day || d.dayNum || (i + 1));
      const dateISO = d.dateISO || (key.startsWith('12/') ? `2026-12-${key.slice(3).padStart(2, '0')}` : fb.dateISO);
      const weekday = d.weekday || d.dow || fb.weekday;
      const title = d.title || d.theme || d.summary || d.sub || fb.title;
      const sub = d.sub || d.note || '';

      const dayEvents = Array.isArray(d.events) ? d.events
        : (Array.isArray(d.items) ? d.items
          : allEvents.filter((ev) => {
            if (!ev) return false;
            if (ev.day != null && Number(ev.day) === dayNum) return true;
            if (ev.dayIdx != null && Number(ev.dayIdx) === i) return true;
            if (ev.date && normalizeDateKey(ev.date, i) === key) return true;
            return false;
          }));

      const stops = [];
      const seenStop = new Set();
      const pushStop = (rec, evMeta) => {
        if (!rec || seenStop.has(rec.id)) return;
        seenStop.add(rec.id);
        stops.push({
          ...rec,
          schedTime: (evMeta && (evMeta.time || evMeta.startTime)) || '',
          schedTitle: (evMeta && (evMeta.title || evMeta.name)) || rec.name
        });
      };

      const rObj = rawRoutes[key] || rawRoutes[`Day ${dayNum}`] || rawRoutes[dateISO] || null;
      if (rObj) {
        const ids = Array.isArray(rObj.stops) ? rObj.stops : (Array.isArray(rObj.via) ? rObj.via : []);
        ids.forEach((k) => pushStop(resolvePlaceByTitleOrId(k)));
      }

      dayEvents.forEach((ev) => {
        const rec = matchEventToRecord(ev, schedIndexMap);
        if (rec) pushStop(rec, ev);
      });

      if (!stops.length && !rawDays.length && Array.isArray(fb.kw)) {
        fb.kw.forEach((kw) => {
          const rec = matchEventToRecord(kw, schedIndexMap);
          if (rec) pushStop(rec);
        });
      }

      const nonHome = stops.filter((s) => s.id !== 'aston_waikiki_sunset');
      const finalStops = nonHome.length ? nonHome : stops;

      const isConfDay = ['12/15', '12/16', '12/17', '12/18'].includes(key);
      const allWalkable = isConfDay && finalStops.length > 0 && E && finalStops.every((s) => E.haversineM(E.HOME_ANCHOR.lat, E.HOME_ANCHOR.lng, s.lat, s.lng) <= 2600);
      const recommendedMode = allWalkable ? 'walking' : 'driving';
      const tripMode = (dayNum === 1 || dayNum === 14) ? 'oneway' : 'round';

      const dayObj = {
        key, dayNum, dateISO, weekday, title, sub,
        eventCount: dayEvents.length,
        stops: finalStops,
        recommendedMode,
        tripMode,
        isXmas: key === '12/25',
        isConfDay
      };
      _scheduleDays.push(dayObj);
      finalStops.forEach((s) => {
        if (!_placeToDays.has(s.id)) _placeToDays.set(s.id, []);
        _placeToDays.get(s.id).push(dayObj);
      });
    }
    return _scheduleDays;
  }

  function renderDayStrip() {
    const strip = _container && _container.querySelector('.amap-day-strip');
    if (!strip) return;
    if (!_scheduleDays.length) buildScheduleDays();
    const todayISO = Store.dateISO;
    strip.innerHTML = _scheduleDays.map((d) => {
      const isActive = Store.activeDayKey === d.key;
      const isToday = d.dateISO === todayISO;
      const cls = [
        'amap-day-pill',
        isActive ? 'active' : '',
        isToday ? 'today' : '',
        !d.stops.length ? 'empty' : ''
      ].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-action="load-day" data-val="${esc(d.key)}">${esc(d.key)}(${esc(d.weekday)})${d.stops.length ? ` · ${d.stops.length}` : ''}</button>`;
    }).join('');
  }

  function getFilteredRecords() {
    const E = eng();
    return _records.filter((r) => {
      if (Store.forcedId && r.id === Store.forcedId) return true;
      if (Store.boundsOnly && _map && _map.getBounds) {
        try { if (!_map.getBounds().contains([r.lat, r.lng])) return false; } catch (_) {}
      }
      const f = Store.filter;
      if (f === 'all') return true;
      if (f === 'fav') return isRecFav(r);
      if (f === 'beach' || f === 'nature' || f === 'activity' || f === 'culture' || f === 'town') return r.sightGroup === f;
      if (f === 'explore') return Boolean(r.sightGroup) || ['explore', 'momkids', 'beach', 'family'].includes((r.cat || '').toLowerCase());
      if (f === 'food') return ['dining', 'food', 'cafe'].includes((r.cat || '').toLowerCase());
      if (f === 'indoor') return (r.cat || '').toLowerCase() === 'indoor' || (r.tags || []).includes('indoor');
      if (f === 'parking') return (r.cat || '').toLowerCase() === 'parking' || Boolean(r.parking) || Boolean(r.freeParking) || r.parkingTier === 'free';
      if (f === 'mart') return (r.cat || '').toLowerCase() === 'mart' || (r.cat || '').toLowerCase() === 'shopping';
      if (f === 'quick') return Boolean(r.quickStop) || (r.tags || []).includes('quickStop');
      if (f === 'restroom') return r.restroomGrade === 'A';
      if (f === 'schedule') return _placeToDays.has(r.id);
      if (f === 'events') return Boolean(r.holidayEvent) || ((r.cat || '').toLowerCase() === 'event' && r.id !== 'ev_xmas_summary');
      if (f === 'xmas') return r.xmasOpen === true;
      return true;
    });
  }

  /* -----------------------------------------------------------------------
   * 5. Tile Engine (CARTO Key + referrerPolicy='origin' + Offline IndexedDB Fallback)
   * ----------------------------------------------------------------------- */
  function getCartoKey() {
    try { return (global.localStorage && global.localStorage.getItem(CARTO_KEY_STORAGE)) || DEFAULT_CARTO_KEY; }
    catch (_) { return DEFAULT_CARTO_KEY; }
  }

  function applyBaseTile(provider) {
    if (!_map || !global.L) return;
    const L = global.L;
    Store.tileProvider = provider || Store.tileProvider || 'carto';
    if (_baseTile && _map.hasLayer(_baseTile)) _map.removeLayer(_baseTile);

    if (!provider && off() && off().isForceOffline && off().isForceOffline()) {
      Store.tileProvider = 'offline_idb';
    }
    if (Store.tileProvider === 'offline_idb' && off()) {
      const OfflineLayer = L.TileLayer.extend({
        createTile: function (coords, done) {
          const img = document.createElement('img');
          img.alt = '';
          const fetcher = off().getTileBlobWithParent
            ? off().getTileBlobWithParent(coords.z, coords.x, coords.y)
            : off().getTileBlob(`${coords.z}/${coords.x}/${coords.y}`).then((b) => (b ? { blob: b, scale: 1, dx: 0, dy: 0 } : null));
          fetcher.then((hit) => {
            if (!hit || !hit.blob) { img.src = MISSING_TILE_SVG; done(null, img); return; }
            const u = URL.createObjectURL(hit.blob);
            if (hit.scale === 1) {
              img.onload = () => { URL.revokeObjectURL(u); done(null, img); };
              img.onerror = () => { URL.revokeObjectURL(u); img.src = MISSING_TILE_SVG; done(null, img); };
              img.src = u;
            } else {
              const srcImg = new Image();
              srcImg.onload = () => {
                try {
                  const cv = document.createElement('canvas');
                  cv.width = 256; cv.height = 256;
                  const ctx = cv.getContext('2d');
                  const sw = srcImg.width / hit.scale;
                  const sh = srcImg.height / hit.scale;
                  ctx.drawImage(srcImg, hit.dx * sw, hit.dy * sh, sw, sh, 0, 0, 256, 256);
                  img.onload = () => done(null, img);
                  img.src = cv.toDataURL('image/jpeg', 0.86);
                } catch (_) { img.src = MISSING_TILE_SVG; done(null, img); }
                URL.revokeObjectURL(u);
              };
              srcImg.onerror = () => { URL.revokeObjectURL(u); img.src = MISSING_TILE_SVG; done(null, img); };
              srcImg.src = u;
            }
          }).catch(() => { img.src = MISSING_TILE_SVG; done(null, img); });
          return img;
        }
      });
      _baseTile = new OfflineLayer('', { maxZoom: 18, maxNativeZoom: 16, minZoom: 9 });
      DIAG.activeProvider = 'OFFLINE_IDB';
    } else if (Store.tileProvider === 'esri') {
      _baseTile = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Tiles © Esri' });
      DIAG.activeProvider = 'ESRI';
    } else if (Store.tileProvider === 'sat') {
      _baseTile = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Tiles © Esri' });
      DIAG.activeProvider = 'SATELLITE';
    } else if (Store.tileProvider === 'osm') {
      _baseTile = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OSM' });
      DIAG.activeProvider = 'OSM';
    } else {
      const isDark = typeof document !== 'undefined' && document.body.classList.contains('dark-mode');
      const style = isDark ? 'dark_all' : 'rastertiles/voyager';
      const key = getCartoKey();
      const CartoLayer = L.TileLayer.extend({
        createTile: function (coords, done) {
          const tile = document.createElement('img');
          tile.alt = '';
          tile.setAttribute('role', 'presentation');
          tile.referrerPolicy = 'origin'; // 반드시 src 설정 이전에 지정
          tile.onload = () => done(null, tile);
          tile.onerror = (ev) => done(ev, tile);
          tile.src = this.getTileUrl(coords);
          return tile;
        }
      });
      const cartoUrl = `https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}{r}.png?api_key=${encodeURIComponent(key)}`;
      _baseTile = new CartoLayer(cartoUrl, {
        subdomains: 'abcd', maxZoom: 19, attribution: '© OSM, © CARTO'
      });
      DIAG.activeProvider = 'CARTO';
      DIAG.cartoProbeState = 'probing';
      // CARTO API KEY REQUIRED 회색 워터마크 자동 감지 -> Esri 즉시 폴백
      if (typeof fetch === 'function' && typeof createImageBitmap === 'function' && typeof document !== 'undefined') {
        const probeUrl = `https://a.basemaps.cartocdn.com/${style}/12/250/1806.png?api_key=${encodeURIComponent(key)}`;
        fetch(probeUrl, { mode: 'cors', referrerPolicy: 'origin' }).then((r) => (r.ok ? r.blob() : null)).then(async (blob) => {
          if (!blob || Store.tileProvider !== 'carto') return;
          if (blob.size < 4500) {
            DIAG.cartoProbeState = 'watermark_small';
            DIAG.fallbackReason = 'carto_watermark_auto_esri';
            applyBaseTile('esri');
            return;
          }
          try {
            const bmp = await createImageBitmap(blob);
            const cv = document.createElement('canvas');
            cv.width = 64; cv.height = 64;
            const ctx = cv.getContext('2d');
            ctx.drawImage(bmp, 0, 0, 64, 64);
            const px = ctx.getImageData(0, 0, 64, 64).data;
            let chroma = 0;
            for (let i = 0; i < px.length; i += 4) {
              const mx = Math.max(px[i], px[i + 1], px[i + 2]);
              const mn = Math.min(px[i], px[i + 1], px[i + 2]);
              if (mx - mn > 18) chroma++;
            }
            const ratio = chroma / (64 * 64);
            DIAG.chromaticRatio = Number(ratio.toFixed(4));
            if (ratio < 0.015) {
              DIAG.cartoProbeState = 'watermark_mono';
              DIAG.fallbackReason = 'carto_watermark_auto_esri';
              applyBaseTile('esri');
            } else {
              DIAG.cartoProbeState = 'verified';
            }
          } catch (_) {}
        }).catch(() => {});
      }
    }

    if (Store.tileProvider !== 'offline_idb' && _baseTile.on) {
      _baseTile.on('tileerror', () => {
        const now = Date.now();
        _tileErrTimes = _tileErrTimes.filter((t) => now - t < 5000);
        _tileErrTimes.push(now);
        if (_tileErrTimes.length >= 4) {
          _tileErrTimes = [];
          if (off() && typeof off().countStoredTiles === 'function') {
            off().countStoredTiles().then((cnt) => {
              if (cnt > 0 && Store.tileProvider !== 'offline_idb') {
                DIAG.fallbackReason = 'tileerror_offline_idb';
                applyBaseTile('offline_idb');
                showToast(`✈️ 오프라인 저장 지도(${cnt}장)로 자동 전환`);
              } else if (Store.tileProvider === 'carto') {
                DIAG.fallbackReason = 'carto_tileerror_esri';
                applyBaseTile('esri');
              }
            });
          } else if (Store.tileProvider === 'carto') {
            DIAG.fallbackReason = 'carto_tileerror_esri';
            applyBaseTile('esri');
          }
        }
      });
    }
    _baseTile.addTo(_map);
  }

  /* -----------------------------------------------------------------------
   * 6. Map Markers, Route Overlay & Camera FitBounds (PC [420, pad] Preserved)
   * ----------------------------------------------------------------------- */
  function fitMapBounds(coords) {
    if (!_map || !global.L || !coords || !coords.length) return;
    try {
      const isPc = typeof document !== 'undefined' && document.body.classList.contains('pc-mode') && (global.innerWidth || 0) >= 1024;
      const bnd = global.L.latLngBounds(coords);
      const pad = 36;
      if (isPc) {
        _map.fitBounds(bnd, { paddingTopLeft: [420, pad], paddingBottomRight: [pad, pad], maxZoom: 15 });
      } else {
        const visH = _physics ? _physics.getVisibleHeight() : 280;
        const mapH = (_map.getSize && _map.getSize().y) || (global.innerHeight || 740);
        const topPad = Store.mode === 'Explore' ? 112 : 68;
        const botPad = Math.min(visH + 24, Math.max(40, mapH - topPad - 120));
        _map.fitBounds(bnd, { paddingTopLeft: [20, topPad], paddingBottomRight: [20, botPad], maxZoom: 15 });
      }
    } catch (_) {}
  }

  function getCategoryPinColor(rec) {
    if (!rec) return '#0b6e75';
    if (rec.id === 'aston_waikiki_sunset') return '#1e3a8a';
    const c = (rec.cat || '').toLowerCase();
    if (c === 'dining' || c === 'food' || c === 'cafe') return '#ea580c';
    if (c === 'mart' || c === 'shopping') return '#6366f1';
    if (c === 'parking' || c === 'transport' || c === 'driving' || c === 'amenity') return '#475569';
    return '#0b6e75';
  }

  function renderMarkers() {
    if (!_map || !global.L || !_markerGroup) return;
    const L = global.L;
    _markerGroup.clearLayers();
    const isRouteMode = Store.mode === 'RouteBuilder' && Store.stops.length > 0;
    const candIds = new Set();
    if (isRouteMode) {
      const activeCands = Store.subTab === 'corridor' ? Store.corridorSpots : Store.nearbySpots;
      (activeCands || []).forEach((sp) => { if (sp && sp.id) candIds.add(sp.id); });
    }
    const list = getFilteredRecords();
    list.forEach((rec) => {
      const isActive = Store.activePlaceId === rec.id || Store.previewSpotId === rec.id;
      const isStop = Store.stops.some((s) => s.id === rec.id);
      const isCand = isRouteMode && !isStop && candIds.has(rec.id);

      let bg, radius, opacity, weight;
      if (isActive) {
        bg = '#dc2626'; radius = 9.5; opacity = 1; weight = 2.5;
      } else if (isStop) {
        bg = '#0f6e6e'; radius = 8; opacity = 0.95; weight = 2;
      } else if (isCand) {
        bg = '#f59e0b'; radius = 8; opacity = 0.98; weight = 2.2;
      } else if (isRouteMode) {
        bg = getCategoryPinColor(rec); radius = 5; opacity = 0.28; weight = 1;
      } else {
        bg = getCategoryPinColor(rec); radius = rec.id === 'aston_waikiki_sunset' ? 8.5 : 7; opacity = 0.95; weight = 2;
      }

      const m = L.circleMarker([rec.lat, rec.lng], {
        radius, color: '#ffffff', weight, fillColor: bg, fillOpacity: opacity
      });
      if (isCand) {
        m.on('click', () => {
          Store.previewSpotId = rec.id;
          openPlaceDetail(rec.id, { snap: 'half', returnContext: { mode: 'RouteBuilder', snap: 'half' } });
        });
      } else {
        m.on('click', () => openPlaceDetail(rec.id));
      }
      m.addTo(_markerGroup);
    });
  }

  function renderRouteOverlay() {
    if (!_map || !global.L || !_routeGroup) return;
    const L = global.L;
    _routeGroup.clearLayers();
    if (!Store.lastRoute || !Store.lastRoute.coords || Store.lastRoute.coords.length < 2) return;
    const opts = { pane: ROUTE_PANE };
    L.polyline(Store.lastRoute.coords, { ...opts, color: '#ffffff', weight: 7, opacity: 0.9 }).addTo(_routeGroup);
    L.polyline(Store.lastRoute.coords, { ...opts, color: '#0f6e6e', weight: 4.5, opacity: 0.95 }).addTo(_routeGroup);
    if (Store.customOrigin && Store.customOrigin.lat && Store.customOrigin.lng) {
      L.marker([Store.customOrigin.lat, Store.customOrigin.lng], {
        pane: BADGE_PANE,
        icon: L.divIcon({
          className: '', iconSize: [28, 28],
          html: '<div style="width:28px;height:28px;border-radius:999px;background:#d94f30;color:#fff;border:2px solid #fff;font-size:13px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.28);">✈️</div>'
        })
      }).addTo(_routeGroup);
    }
    Store.stops.forEach((st, idx) => {
      L.marker([st.lat, st.lng], {
        pane: BADGE_PANE,
        icon: L.divIcon({
          className: '', iconSize: [24, 24],
          html: `<div style="width:24px;height:24px;border-radius:999px;background:#0f6e6e;color:#fff;border:2px solid #fff;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center;">${idx + 1}</div>`
        })
      }).addTo(_routeGroup);
    });
  }

  /* -----------------------------------------------------------------------
   * 7. Single State Machine Transitions & Slot Renderers (ZERO InnerHTML Nuke!)
   * ----------------------------------------------------------------------- */
  function isSearchDropOpen() {
    const drop = _container && _container.querySelector('.amap-search-drop');
    return Boolean(drop && drop.classList.contains('open'));
  }

  function isDayStripOpen() {
    const ds = _container && _container.querySelector('.amap-day-strip');
    return Boolean(ds && ds.classList.contains('open'));
  }

  function closeSearchDropdown() {
    if (_searchBlurTimer) { clearTimeout(_searchBlurTimer); _searchBlurTimer = null; }
    const drop = _container && _container.querySelector('.amap-search-drop');
    if (drop) drop.classList.remove('open');
    const inp = _container && _container.querySelector('.amap-search-inp');
    if (inp && typeof inp.blur === 'function') { try { inp.blur(); } catch (_) {} }
    if (_physics) {
      _physics.setKeyboardFrozen(false);
      _physics.recalcBounds();
    }
  }

  function computeOverlayStack() {
    const st = [];
    if (Store.mode === 'QuickDrawer') {
      st.push('drawer');
    } else if (Store.mode === 'RouteBuilder') {
      st.push('route');
      if (Store.previewSpotId) st.push('preview');
    } else if (Store.mode === 'PlaceDetail') {
      if (Store.returnContext && Store.returnContext.mode === 'RouteBuilder') {
        st.push('route', 'place');
      } else if (Store.returnContext && Store.returnContext.mode === 'FilterList') {
        st.push('list', 'place');
      } else {
        st.push('place');
      }
    } else {
      if (Store.listModeOpen) {
        st.push('list');
      } else {
        if (isDayStripOpen()) st.push('daystrip');
        if (Store.extraFiltersOpen) st.push('extra');
        if (isSearchDropOpen()) st.push('search');
      }
    }
    if (Store.layerPopOpen) st.push('layer');
    return st;
  }

  function syncHostHistory(reason) {
    if (_host && typeof _host.syncMapStack === 'function') {
      _host.syncMapStack(computeOverlayStack(), reason || 'user');
    }
  }

  function setMode(nextMode, opts) {
    Store.mode = nextMode;
    DIAG.mode = nextMode;
    const options = opts || {};

    const searchBar = _container.querySelector('.amap-search-bar');
    const chipsRow = _container.querySelector('.amap-chips-row');
    const extraBox = _container.querySelector('.amap-extra-filters');
    const slimBar = _container.querySelector('.amap-slim-bar');
    const drawer = _container.querySelector('#aloha-quick-drawer');
    const backdrop = _container.querySelector('.amap-backdrop');
    const layerPop = _container.querySelector('.amap-layer-pop');

    const isExplore = nextMode === 'Explore';
    if (!isExplore) {
      Store.layerPopOpen = false;
      Store.extraFiltersOpen = false;
      closeSearchDropdown();
      _container.querySelector('.amap-day-strip')?.classList.remove('open');
      _container.querySelector('.amap-rebounds-pill')?.classList.remove('show');
    }
    if (layerPop) layerPop.classList.toggle('open', Store.layerPopOpen);
    if (searchBar) searchBar.style.display = isExplore ? 'flex' : 'none';
    if (chipsRow) chipsRow.style.display = isExplore ? 'flex' : 'none';
    if (extraBox) extraBox.classList.toggle('open', isExplore && Store.extraFiltersOpen);
    if (slimBar) slimBar.classList.toggle('open', !isExplore && nextMode !== 'QuickDrawer');

    const isDrawer = nextMode === 'QuickDrawer';
    if (drawer) drawer.classList.toggle('open', isDrawer);
    if (backdrop) backdrop.classList.toggle('open', isDrawer);

    if (isExplore) {
      if (Store.listModeOpen) renderFilterListSheet();
      if (_physics) _physics.snapTo(Store.listModeOpen ? 'half' : 'closed', options.immediate);
      renderMiniPill();
    } else if (nextMode === 'PlaceDetail') {
      renderPlaceDetailSheet();
      if (_physics) _physics.snapTo(options.snap || 'half', options.immediate);
    } else if (nextMode === 'RouteBuilder') {
      renderRouteBuilderSlots();
      if (_physics) _physics.snapTo(options.snap || 'half', options.immediate);
    } else if (isDrawer) {
      renderQuickDrawer();
      if (_physics) _physics.snapTo('closed', true);
    }
    renderMarkers();
    if (options.restoreScrollTop != null) {
      const targetTop = options.restoreScrollTop;
      requestAnimationFrame(() => {
        const sc = _container && _container.querySelector('.amap-scroll');
        if (sc) sc.scrollTop = targetTop;
      });
    }
    if (!options.skipHistorySync) {
      syncHostHistory(options.fromPop ? 'pop' : 'user');
    }
  }

  function renderMiniPill() {
    const pill = _container && _container.querySelector('.amap-mini-pill');
    if (!pill) return;
    if (Store.mode !== 'Explore' || Store.listModeOpen) { pill.classList.remove('show'); return; }
    if (Store.stops.length > 0 && Store.lastRoute) {
      pill.textContent = `🚗 동선 ${Store.stops.length}곳 이어보기 ›`;
      pill.setAttribute('data-action', 'resume-route');
      pill.classList.add('show');
    } else if (Store.filter !== 'all') {
      const cnt = getFilteredRecords().length;
      const lbl = [...PRIMARY_FILTERS, ...EXTRA_FILTERS].find((f) => f.id === Store.filter)?.label || '필터';
      pill.textContent = `${lbl} ${cnt}곳 목록 보기 ▲`;
      pill.setAttribute('data-action', 'open-filter-list');
      pill.classList.add('show');
    } else {
      pill.classList.remove('show');
    }
  }

  function openPlaceDetail(placeId, opts) {
    const rec = _recordById.get(placeId);
    if (!rec) return;
    if (Store.mode === 'RouteBuilder' && !Store.returnContext) {
      const sc = _container.querySelector('.amap-scroll');
      Store.returnContext = {
        mode: 'RouteBuilder',
        scrollTop: sc ? sc.scrollTop : 0,
        snap: _physics ? _physics.getSnap() : 'half'
      };
    }
    Store.activePlaceId = rec.id;
    _visitedIds.add(rec.id);
    if (_map && _map.flyTo) {
      try { _map.flyTo([rec.lat, rec.lng], Math.max(_map.getZoom ? _map.getZoom() : 14, 14), { duration: 0.3 }); } catch (_) {}
    }
    setMode('PlaceDetail', { snap: (opts && opts.snap) || 'half' });
  }

  function renderPlaceDetailSheet() {
    const rec = _recordById.get(Store.activePlaceId);
    if (!rec) return;
    const E = eng();
    const isHome = rec.id === 'aston_waikiki_sunset';
    const isBreakIn = E && E.isBreakInSpot(rec.id, rec);
    const fav = isRecFav(rec);
    const inRoute = Store.stops.some((s) => E ? E.isSameStop(s, rec) : s.id === rec.id);
    const orig = (Store.contextMode === 'field' && Store.userPos && E && E.isInsideOahu(Store.userPos.lat, Store.userPos.lng))
      ? Store.userPos : (E ? E.HOME_ANCHOR : { lat: 21.2738, lng: -157.8229 });
    if (!rec.richItem) enrichRecordsFromHostData();
    const rich = rec.richItem || null;
    const distKmNum = E ? (E.haversineM(orig.lat, orig.lng, rec.lat, rec.lng) * 1.3) / 1000 : 0;
    const distKm = distKmNum.toFixed(1);
    const showWalk = Store.travelMode === 'walking' && distKmNum <= 5;
    const estMin = showWalk ? Math.max(1, Math.round(distKmNum * 18.75)) : Math.max(2, Math.round(distKmNum * 1.45));

    const slimTitle = _container.querySelector('.amap-slim-title');
    const slimBack = _container.querySelector('[data-slot="slim-left"]');
    const slimRight = _container.querySelector('[data-slot="slim-right"]');
    if (slimTitle) slimTitle.textContent = rec.name;
    if (slimBack) {
      slimBack.textContent = Store.returnContext ? (Store.returnContext.mode === 'FilterList' ? '← 목록으로' : '← 경로로') : (Store.returnTabLabel ? `← ${Store.returnTabLabel}` : '← 지도');
      slimBack.classList.remove('amap-btn-danger');
      slimBack.setAttribute('data-action', 'slim-back');
    }
    if (slimRight) slimRight.style.display = 'none';

    // 치명 경고 바 (Aston Sunset 6ft/$100 게이트카드 · 도난 주의 — Peek에서도 상시 노출!)
    const crit = _container.querySelector('.amap-critical-bar');
    if (crit) {
      if (isHome) {
        crit.textContent = `⚠️ ${E ? E.HOME_ANCHOR.criticalAlert : '6ft(183cm) 제한 · 프런트 게이트카드 $100 수령 후 진입'}`;
        crit.classList.add('show');
      } else if (isBreakIn) {
        crit.textContent = '⚠️ 도난 주의 구역 · 차내 짐/가방 노출 절대 금지';
        crit.classList.add('show');
      } else {
        crit.classList.remove('show');
      }
    }

    const head = _container.querySelector('[data-slot="header"]');
    if (head) {
      head.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div class="amap-sheet-title">${esc(rec.name)}</div>
          <div class="amap-sheet-sub">${Store.contextMode === 'field' ? '현위치' : '숙소'} 약 ${distKm}km · ${showWalk ? '도보' : '차량'} 약 ${estMin}분${rich && rich.hours ? ` · ${esc(rich.hours.slice(0, 26))}` : ''}</div>
        </div>
        <div class="amap-sheet-actions-top">
          <button type="button" class="amap-btn-sm" data-action="toggle-fav" data-id="${esc(rec.id)}">${fav ? '★' : '☆'}</button>
          <button type="button" class="amap-btn-sm" data-action="close-sheet">✕</button>
        </div>
      `;
    }

    const scroll = _container.querySelector('.amap-scroll');
    if (scroll) {
      const badges = [];
      if (rec.restroomGrade === 'A') badges.push('<span class="amap-badge">화장실 A</span>');
      if ((rec.tags || []).includes('indoor') || rec.shade === true) badges.push('<span class="amap-badge">실내·그늘</span>');
      const wazeUrl = `https://waze.com/ul?ll=${rec.lat},${rec.lng}&navigate=yes`;
      scroll.innerHTML = `
        ${(() => {
          const days = _placeToDays.get(rec.id) || [];
          if (!days.length) return '';
          const d0 = days[0];
          const label = days.map((d) => `Day ${d.dayNum}(${d.key})`).join(' · ');
          return `<div class="amap-sched-bar">
            <div style="min-width:0;">
              <div style="font-size:11.5px;font-weight:800;color:var(--am-teal);">📅 내 일정 포함 · ${esc(label)}</div>
              <div style="font-size:11px;color:var(--am-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d0.title)}</div>
            </div>
            <button type="button" class="amap-btn-sm" style="background:var(--am-teal);color:#fff;border-color:var(--am-teal);flex-shrink:0;" data-action="load-day" data-val="${esc(d0.key)}">이 날 경로 ›</button>
          </div>`;
        })()}
        ${(() => {
          const thumb = rich && (rich.img || (Array.isArray(rich.gallery) && rich.gallery[0] && (rich.gallery[0].src || rich.gallery[0][0])));
          const feeTxt = (rich && rich.fee) || rec.fee || '';
          const tipTxt = rec.tip || (rich && (rich.review || rich.desc || (Array.isArray(rich.bullets) && rich.bullets[0]))) || '';
          if (rec.parkingTier === 'free' || (rich && /무료/.test(rich.fee || ''))) badges.push('<span class="amap-badge">무료주차</span>');
          return `
            <div class="amap-badges" style="margin-bottom:8px;">${badges.slice(0, 3).join('')}</div>
            ${(thumb || tipTxt || feeTxt) ? `
              <div class="amap-place-hero">
                ${thumb ? `<img class="amap-place-thumb" src="${esc(thumb)}" alt="${esc(rec.name)}" loading="lazy" onerror="this.style.display='none'">` : ''}
                <div style="min-width:0;flex:1;">
                  ${feeTxt ? `<div style="font-size:11.5px;font-weight:800;color:var(--am-teal);margin-bottom:3px;">${esc(feeTxt)}</div>` : ''}
                  ${tipTxt ? `<div style="font-size:12.5px;line-height:1.45;color:var(--am-text);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${esc(tipTxt)}</div>` : ''}
                </div>
              </div>
            ` : ''}
          `;
        })()}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="amap-btn-sm" style="background:var(--am-teal);color:#fff;border-color:var(--am-teal);" data-action="open-host-detail" data-id="${esc(rec.id)}">📖 상세 가이드 보기 ›</button>
          <a class="amap-btn-sm" style="text-decoration:none;display:inline-flex;align-items:center;" href="${wazeUrl}" target="_blank" rel="noopener noreferrer">Waze ↗</a>
          <button type="button" class="amap-btn-sm" data-action="copy-place" data-id="${esc(rec.id)}">📋 공유복사</button>
        </div>
      `;
    }

    const footer = _container.querySelector('#aloha-sheet-footer');
    if (footer) {
      const gUrl = E ? E.buildGoogleMapsUrl([rec], { roundTrip: false, travelMode: Store.travelMode, contextMode: Store.contextMode }) : '#';
      footer.innerHTML = `
        <a class="amap-cta-primary" href="${gUrl}" target="_blank" rel="noopener noreferrer" data-action="launch-nav" data-home="${isHome ? '1' : '0'}">구글 길안내 ↗</a>
        <button type="button" class="amap-cta-sec" data-action="${Store.returnContext && Store.returnContext.mode === 'RouteBuilder' ? 'toggle-stop' : 'start-route'}" data-id="${esc(rec.id)}">${inRoute ? '✓ 담김' : '+ 경유'}</button>
      `;
    }
  }

  function renderFilterListSheet() {
    const list = getFilteredRecords();
    const head = _container.querySelector('[data-slot="header"]');
    const crit = _container.querySelector('.amap-critical-bar');
    if (crit) crit.classList.remove('show');
    if (head) {
      head.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div class="amap-sheet-title">필터 결과 (${list.length}곳)</div>
          <div class="amap-sheet-sub">항목을 눌러 상세 확인 · 확인한 곳은 흐리게 표시됩니다</div>
        </div>
        <button type="button" class="amap-btn-sm" data-action="close-sheet">✕</button>
      `;
    }
    const scroll = _container.querySelector('.amap-scroll');
    if (scroll) {
      scroll.innerHTML = list.slice(0, 60).map((r) => `
        <div class="amap-list-row ${_visitedIds.has(r.id) ? 'visited' : ''}" data-action="open-place" data-id="${esc(r.id)}">
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(r.name)}</div>
            <div style="font-size:11.5px;color:var(--am-muted);">${r.restroomGrade === 'A' ? '화장실 A · ' : ''}${esc(r.cat || '장소')}</div>
          </div>
          <span style="font-weight:800;color:var(--am-teal);">보기 ›</span>
        </div>
      `).join('');
    }
    const footer = _container.querySelector('#aloha-sheet-footer');
    if (footer) { footer.classList.remove('show'); footer.innerHTML = ''; }
  }

  /* -----------------------------------------------------------------------
   * 8. RouteBuilder: 0ms Optimistic + 경유 Toggle & Background OSRM Sequence Guard
   * ----------------------------------------------------------------------- */
  function getRouteOrigin(E) {
    return Store.customOrigin || (E ? E.HOME_ANCHOR : { id: 'aston_waikiki_sunset', name: '숙소', lat: 21.2738, lng: -157.8229 });
  }

  async function startRouteWithStops(stops, options) {
    Store.catFilter = 'all';
    Store.subTab = 'corridor';
    const E = eng();
    const opts = options || {};
    Store.customOrigin = opts.origin ? (E ? E.normalizeStop(opts.origin) : opts.origin) : null;
    Store.stops = (stops || []).map((s) => (E ? E.normalizeStop(s) : s)).filter(Boolean);
    if (!Store.stops.length) return;
    if (opts.travelMode) Store.travelMode = opts.travelMode;
    if (opts.tripMode) Store.tripMode = opts.tripMode;
    if (opts.departMin) Store.departMin = opts.departMin;
    if (opts.dayKey !== undefined) Store.activeDayKey = opts.dayKey;
    Store.lastRoute = null;
    Store.returnContext = null;
    Store.listModeOpen = false;
    Store.previewSpotId = null;
    persistActiveSession();
    setMode('RouteBuilder', { snap: 'half' });
    await recalculateRouteInBackground({ refit: true });
  }

  function persistActiveSession() {
    const E = eng();
    if (!E) return;
    if (!Store.stops.length) { E.clearActiveSession(); return; }
    E.saveActiveSession({
      customOrigin: Store.customOrigin,
      stops: Store.stops,
      travelMode: Store.travelMode,
      tripMode: Store.tripMode,
      departMin: Store.departMin,
      activeDayKey: Store.activeDayKey
    });
  }

  async function recalculateRouteInBackground(opts) {
    const E = eng();
    if (!E || !Store.stops.length) return;
    const mySeq = ++_routeReqSeq;
    if (_routeAbort) { try { _routeAbort.abort(); } catch (_) {} }
    _routeAbort = typeof AbortController !== 'undefined' ? new AbortController() : null;

    const isRound = Store.tripMode === 'round';
    const orig = getRouteOrigin(E);
    const fullStops = isRound ? [orig, ...Store.stops, orig] : [orig, ...Store.stops];

    // 1) 0ms 즉시 로컬 추정치로 먼저 렌더(백지화·무한로딩 0건!)
    if (!Store.lastRoute) {
      Store.lastRoute = E.estimateOfflineRoute(fullStops, Store.travelMode);
      recomputeCandidatesFromCache();
      renderRouteBuilderSlots();
      renderRouteOverlay();
    }

    // 2) 백그라운드 Cache-First + Lie-Fi 2.0초 OSRM
    const res = await E.resolveRealRoadRoute(fullStops, Store.travelMode, { signal: _routeAbort ? _routeAbort.signal : undefined });
    if (mySeq !== _routeReqSeq) return; // 오래된 응답 폐기
    Store.lastRoute = res;
    DIAG.osrmStats = E.getDiagnostics();
    recomputeCandidatesFromCache();
    if (Store.mode === 'RouteBuilder') renderRouteBuilderSlots();
    renderRouteOverlay();
    if (opts && opts.refit && res.coords && res.coords.length >= 2) fitMapBounds(res.coords);
  }

  function recomputeCandidatesFromCache() {
    const E = eng();
    if (!E || !Store.lastRoute) return;
    const isRound = Store.tripMode === 'round';
    const orig = getRouteOrigin(E);
    const fullStops = isRound ? [orig, ...Store.stops, orig] : [orig, ...Store.stops];
    // 중요: 현재 이미 담은 카드를 목록에서 증발시키지 않고 [✓ 담김] 토글 유지(excludeIds에는 출발 숙소만)
    const found = E.findSmartCandidates(Store.lastRoute, fullStops, {
      places: (_data && _data.places) || {},
      excludeIds: new Set([orig.id]),
      catFilter: Store.catFilter,
      isRound,
      travelMode: Store.travelMode,
      radiusM: Store.radiusM,
      dateISO: Store.dateISO
    });
    Store.corridorSpots = found.corridor;
    Store.nearbySpots = (found.nearby || []).filter((sp) => !Store.stops.some((s) => E.isSameStop(s, sp)));
    renderMarkers();
  }

  function toggleStopOptimistic(spotId) {
    const E = eng();
    if (!E) return;
    const rec = _recordById.get(spotId) || Store.corridorSpots.find((x) => x.id === spotId) || Store.nearbySpots.find((x) => x.id === spotId);
    if (!rec) return;
    const idx = Store.stops.findIndex((s) => E.isSameStop(s, rec));
    if (idx >= 0) {
      if (Store.stops.length <= 1) { showToast('최소 1곳의 목적지가 필요합니다'); return; }
      const removed = Store.stops.splice(idx, 1)[0];
      showToast(`− "${removed.name}" 경유 제외 (총 ${Store.stops.length}곳)`, () => {
        Store.stops.splice(idx, 0, removed);
        persistActiveSession();
        renderRouteBuilderSlots();
        recalculateRouteInBackground();
      });
    } else {
      const norm = E.normalizeStop(rec);
      Store.stops.push(norm);
      const isBreakIn = E.isBreakInSpot(norm.id, rec);
      showToast(
        isBreakIn ? `⚠️ "${norm.name}" 담김 (도난 주의 · 차내 짐 노출 금지)` : `+ "${norm.name}" 담김 (총 ${Store.stops.length}곳)`,
        () => {
          Store.stops = Store.stops.filter((s) => !E.isSameStop(s, norm));
          persistActiveSession();
          renderRouteBuilderSlots();
          recalculateRouteInBackground();
        }
      );
    }
    persistActiveSession();
    // 0ms 즉시 슬롯 패치 (카드 목록·스크롤 위치 유지!)
    if (Store.mode === 'RouteBuilder') renderRouteBuilderSlots({ keepCardsScroll: true });
    else if (Store.mode === 'PlaceDetail') renderPlaceDetailSheet();
    recalculateRouteInBackground();
  }

  function renderRouteBuilderSlots(opts) {
    const E = eng();
    if (!E || !Store.stops.length) return;
    const orig = getRouteOrigin(E);
    const route = Store.lastRoute || E.estimateOfflineRoute([orig, ...Store.stops], Store.travelMode);
    const isRound = Store.tripMode === 'round';
    const km = (route.totalDistM / 1000).toFixed(1);
    const durMin = Math.max(1, Math.round(route.totalDurSec / 60));
    const budget = E.evaluateTimeBudget(Store.departMin, route.legs, Store.stops.length, isRound, Store.travelMode);
    const gUrl = E.buildGoogleMapsUrl(Store.stops, { roundTrip: isRound, travelMode: Store.travelMode, contextMode: Store.contextMode, origin: Store.customOrigin });

    const depH = String(Math.floor(Store.departMin / 60)).padStart(2, '0');
    const depM = String(Store.departMin % 60).padStart(2, '0');
    const slimTitle = _container.querySelector('.amap-slim-title');
    const slimBack = _container.querySelector('[data-slot="slim-left"]');
    const slimRight = _container.querySelector('[data-slot="slim-right"]');
    if (slimBack) {
      slimBack.textContent = '경로 종료';
      slimBack.classList.add('amap-btn-danger');
      slimBack.setAttribute('data-action', 'clear-route');
    }
    if (slimTitle) slimTitle.textContent = `출발 ${depH}:${depM} · ${isRound ? '복귀' : '도착'} ${budget.returnText} (${budget.status.label})`;
    if (slimRight) {
      slimRight.style.display = 'inline-flex';
      slimRight.textContent = '접기 ▾';
      slimRight.setAttribute('data-action', 'close-sheet');
    }

    const crit = _container.querySelector('.amap-critical-bar');
    if (crit) crit.classList.remove('show');

    const head = _container.querySelector('[data-slot="header"]');
    if (head) {
      head.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div class="amap-sheet-title">${esc(Store.stops[0].name)}${Store.stops.length > 1 ? ` 외 ${Store.stops.length - 1}곳` : ''}</div>
          <div class="amap-sheet-sub">${km}km · 약 ${durMin}분 · ${route.roads && route.roads.length ? esc(route.roads.join(' → ')) : (route.source === 'fallback' ? '오프라인 추정' : '실제도로')}</div>
        </div>
        <div class="amap-sheet-actions-top">
          <div class="amap-seg" role="group" aria-label="이동 수단">
            <button type="button" class="${Store.travelMode !== 'walking' ? 'active' : ''}" data-action="set-travel" data-val="driving">🚗 차량</button>
            <button type="button" class="${Store.travelMode === 'walking' ? 'active' : ''}" data-action="set-travel" data-val="walking">🚶 도보</button>
          </div>
        </div>
      `;
    }

    const scroll = _container.querySelector('.amap-scroll');
    const prevCards = scroll && scroll.querySelector('.amap-cards');
    const prevSL = (opts && opts.keepCardsScroll && prevCards) ? prevCards.scrollLeft : 0;

    if (scroll) {
      const activeDayObj = Store.activeDayKey ? _scheduleDays.find((d) => d.key === Store.activeDayKey) : null;
      const dayIdx = activeDayObj ? _scheduleDays.indexOf(activeDayObj) : -1;
      const prevDay = dayIdx > 0 ? _scheduleDays[dayIdx - 1] : null;
      const nextDay = (dayIdx >= 0 && dayIdx < _scheduleDays.length - 1) ? _scheduleDays[dayIdx + 1] : null;
      const schedNavHtml = activeDayObj ? `
        <div class="amap-sched-nav">
          <button type="button" class="amap-btn-sm" ${prevDay ? `data-action="load-day" data-val="${esc(prevDay.key)}"` : 'disabled style="opacity:0.4;"'}>‹ 이전</button>
          <div style="flex:1;min-width:0;text-align:center;">
            <div style="font-size:12px;font-weight:800;color:var(--am-teal);">📅 Day ${activeDayObj.dayNum} · ${esc(activeDayObj.key)}(${esc(activeDayObj.weekday)})${activeDayObj.isXmas ? ' 🎄' : ''}</div>
            <div style="font-size:11px;color:var(--am-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(activeDayObj.title)}</div>
          </div>
          <button type="button" class="amap-btn-sm" ${nextDay ? `data-action="load-day" data-val="${esc(nextDay.key)}"` : 'disabled style="opacity:0.4;"'}>다음 ›</button>
        </div>
      ` : '';
      const stripHtml = [
        `<span class="amap-stop-chip home">${Store.customOrigin ? '✈️ ' + esc(Store.customOrigin.name) : '🏠 숙소'}</span>`,
        ...Store.stops.map((s, i) => `
          <span class="amap-stop-chip">${i + 1}. ${esc(s.name)} <button type="button" class="amap-stop-x" data-action="remove-stop" data-id="${esc(s.id)}" aria-label="삭제">×</button></span>
        `),
        ...(isRound ? [`<span class="amap-stop-chip" style="opacity:0.7;">↩ ${Store.customOrigin ? esc(Store.customOrigin.name) : '숙소'}</span>`] : [])
      ].join('');

      const activeList = Store.subTab === 'corridor' ? Store.corridorSpots : Store.nearbySpots;
      const radOpts = Store.travelMode === 'walking'
        ? [[150, '150m'], [300, '300m'], [600, '600m']]
        : [[300, '300m'], [1000, '1km'], [2000, '2km'], [2200, '자동']];

      const cardsHtml = activeList.length
        ? activeList.map((sp) => {
            const added = Store.stops.some((s) => E.isSameStop(s, sp));
            const isPrev = Store.previewSpotId === sp.id;
            return `
              <div class="amap-card ${isPrev ? 'previewing' : ''}" data-action="preview-card" data-id="${esc(sp.id)}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                    <div class="amap-card-t">${esc(sp.name)}</div>
                    <button type="button" class="amap-btn-sm" style="min-height:26px;min-width:26px;padding:0 5px;font-size:11px;" data-action="inspect-spot" data-id="${esc(sp.id)}">ⓘ</button>
                  </div>
                  <div class="amap-badges">${(sp.tags || []).slice(0, 2).map((t) => `<span class="amap-badge ${t.includes('주의') || t.includes('휴무') ? 'warn' : ''}">${esc(t)}</span>`).join('')}</div>
                  <div style="font-size:11.5px;color:var(--am-muted);margin-top:4px;">${Store.subTab === 'corridor' ? `우회 +${sp.extraMin}분 · ${esc(sp.turnLabel)}` : `${Store.travelMode === 'walking' ? '도보' : '차'} 약 ${sp.driveMin}분 · ${(sp.distM / 1000).toFixed(1)}km`}</div>
                </div>
                <button type="button" class="amap-add-btn ${added ? 'added' : ''}" data-action="toggle-stop" data-id="${esc(sp.id)}" aria-pressed="${added ? 'true' : 'false'}">${added ? '✓ 담김' : '+ 경유'}</button>
              </div>
            `;
          }).join('')
        : '<div style="padding:12px;font-size:12.5px;color:var(--am-muted);">조건에 맞는 경유지가 없습니다. [전체] 필터를 눌러보세요.</div>';

      scroll.innerHTML = `
        ${schedNavHtml}
        <div class="amap-strip-wrap">
          <div class="amap-strip">${stripHtml}</div>
          ${Store.stops.length >= 2 ? '<button type="button" class="amap-btn-sm" data-action="opt-order" title="2-opt 최적 순서">⇅</button>' : ''}
          <button type="button" class="amap-btn-sm" data-action="toggle-round">${isRound ? '⇄왕복' : '→편도'}</button>
        </div>
        <div class="amap-budget-bar ${budget.status.cls}">
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
            ${[[480, '08시'], [540, '09시'], [600, '10시'], [780, '13시'], [900, '15시']].map(([m, l]) => `<button type="button" class="amap-btn-sm" style="min-height:28px;padding:0 7px;${Store.departMin === m ? 'background:var(--am-teal);color:#fff;border-color:var(--am-teal);' : ''}" data-action="set-depart" data-val="${m}">${l}</button>`).join('')}
            <input type="time" class="amap-time-inp" data-action="set-depart-time" value="${depH}:${depM}" aria-label="출발 시각 직접 선택" />
          </div>
          <span>${isRound ? '복귀' : '도착'} ${budget.returnText}</span>
          ${(() => {
            if (!budget.needsRestroom) return '';
            const fullS = isRound ? [orig, ...Store.stops, orig] : [orig, ...Store.stops];
            const midPicks = E.findMidStretchRestroomStops(route, fullS, { places: (_data && _data.places) || {}, dateISO: Store.dateISO });
            if (!midPicks || !midPicks.candidates || !midPicks.candidates.length) return '';
            return `<button type="button" class="amap-rest-btn" data-action="insert-mid-restroom">⏱ ${budget.maxStretchMin}분 연속 · 중간 화장실 A(${esc(midPicks.candidates[0].name)}) 담기 ›</button>`;
          })()}
        </div>
        <div class="amap-subtabs">
          <button type="button" class="amap-subtab ${Store.subTab === 'corridor' ? 'active' : ''}" data-action="set-subtab" data-val="corridor">🛣️ 가는 길 (${Store.corridorSpots.length})</button>
          <button type="button" class="amap-subtab ${Store.subTab === 'nearby' ? 'active' : ''}" data-action="set-subtab" data-val="nearby">📍 근처 20분 (${Store.nearbySpots.length})</button>
        </div>
        <div class="amap-chips-row" style="margin-bottom:6px;">
          ${[['all', '전체'], ['food', '🍽️ 맛집·마트'], ['explore', '🌴 탐험'], ['indoor', '🏠 실내'], ['utility', '🚽 화장실·주차']].map(([k, l]) => `<button type="button" class="amap-chip ${Store.catFilter === k ? 'active' : ''}" style="min-height:32px;font-size:12px;" data-action="set-cat" data-val="${k}">${l}</button>`).join('')}
        </div>
        <div class="amap-legend-pill"><span class="amap-dot-gold"></span> 지도의 주황 원 = 선택 가능한 추천 경유지 (탭하여 추가)</div>
        ${Store.subTab === 'corridor' ? `<div class="amap-chips-row" style="margin-bottom:6px;"><span style="font-size:11.5px;font-weight:800;color:var(--am-muted);align-self:center;">반경</span>${radOpts.map(([r, l]) => `<button type="button" class="amap-chip ${Store.radiusM === r ? 'active' : ''}" style="min-height:28px;font-size:11.5px;padding:0 9px;" data-action="set-rad" data-val="${r}">${l}</button>`).join('')}</div>` : ''}
        <div class="amap-cards">${cardsHtml}</div>
      `;
      if (prevSL) {
        const nextCards = scroll.querySelector('.amap-cards');
        if (nextCards) nextCards.scrollLeft = prevSL;
      }
    }

    const footer = _container.querySelector('#aloha-sheet-footer');
    if (footer) {
      footer.innerHTML = `
        <a class="amap-cta-primary" href="${gUrl}" target="_blank" rel="noopener noreferrer">구글 길안내 · ${Store.stops.length}곳 ↗</a>
        <button type="button" class="amap-cta-sec" data-action="save-course">⭐ 저장</button>
        <button type="button" class="amap-cta-sec" data-action="copy-kakao">공유</button>
      `;
    }
  }

  function renderQuickDrawer() {
    const E = eng();
    const bodyEl = _container && _container.querySelector('[data-slot="drawer-body"]');
    if (!bodyEl) return;
    let html = `
      <div class="amap-subtabs" style="grid-template-columns:repeat(3,1fr);margin-bottom:10px;">
        <button type="button" class="amap-subtab ${Store.drawerTab === 'schedule' ? 'active' : ''}" data-action="drawer-tab" data-val="schedule">📅 14일</button>
        <button type="button" class="amap-subtab ${Store.drawerTab === 'drive' ? 'active' : ''}" data-action="drawer-tab" data-val="drive">🚗 7대코스</button>
        <button type="button" class="amap-subtab ${Store.drawerTab === 'saved' ? 'active' : ''}" data-action="drawer-tab" data-val="saved">⭐ 내동선</button>
      </div>
    `;
    if (Store.drawerTab === 'schedule') {
      buildScheduleDays();
      const todayISO = Store.dateISO;
      html += _scheduleDays.map((d) => {
        const preview = d.stops.length
          ? d.stops.slice(0, 3).map((s) => s.name).join(' → ') + (d.stops.length > 3 ? ` 외 ${d.stops.length - 3}` : '')
          : '숙소 주변 자유 일정 (핀으로 경로 추가 가능)';
        const badges = [];
        if (d.dateISO === todayISO) badges.push('<span class="amap-badge" style="background:rgba(217,79,48,0.14);color:var(--am-coral);">오늘</span>');
        if (d.isXmas) badges.push('<span class="amap-badge">🎄 성탄절</span>');
        if (d.recommendedMode === 'walking') badges.push('<span class="amap-badge">🚶 도보</span>');
        const activeStyle = Store.activeDayKey === d.key ? 'border-color:var(--am-teal);background:var(--am-teal-soft);' : '';
        return `
          <div class="amap-list-row" style="${activeStyle}" data-action="load-day" data-val="${esc(d.key)}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span style="font-size:13px;font-weight:800;">Day ${d.dayNum} · ${esc(d.key)}(${esc(d.weekday)})</span>
                ${badges.join('')}
              </div>
              <div style="font-size:12px;font-weight:700;color:var(--am-text);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.title)}</div>
              <div style="font-size:11px;color:var(--am-muted);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(preview)}</div>
            </div>
            <span style="font-weight:800;color:var(--am-teal);flex-shrink:0;">${d.stops.length ? `${d.stops.length}곳 ›` : '보기 ›'}</span>
          </div>
        `;
      }).join('');
    } else if (Store.drawerTab === 'drive' && E) {
      html += E.DRIVE_PRESETS.map((p) => `
        <div class="amap-list-row" data-action="load-preset" data-val="${esc(p.id)}">
          <div><div style="font-size:13.5px;font-weight:800;">${esc(p.title)}</div><div style="font-size:11.5px;color:var(--am-muted);">${esc(p.sub)} · ${p.stops.length}곳</div></div>
          <span style="font-weight:800;color:var(--am-teal);">실행 ›</span>
        </div>
      `).join('');
    } else if (E) {
      const saved = E.loadCourses();
      html += saved.length ? saved.map((c) => `
        <div class="amap-list-row" style="flex-direction:column;align-items:stretch;">
          <div style="font-size:13px;font-weight:800;">${esc(c.dateTag || '저장 동선')} · ${esc((c.stops || []).map((s) => s.name).join(' → '))}</div>
          <div style="display:flex;gap:6px;margin-top:6px;">
            <button type="button" class="amap-btn-sm" data-action="load-saved" data-id="${esc(c.id)}">지도 보기</button>
            <button type="button" class="amap-btn-sm" data-action="del-saved" data-id="${esc(c.id)}">삭제</button>
          </div>
        </div>
      `).join('') : '<div style="padding:14px;font-size:12.5px;color:var(--am-muted);">저장된 동선이 없습니다.</div>';
    }
    html += `
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--am-sand);display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12.5px;font-weight:800;">운행 기준 모드</span>
        <button type="button" class="amap-btn-sm" data-action="toggle-context">${Store.contextMode === 'field' ? '🌺 현지 GPS' : '🇰🇷 계획(숙소)'}</button>
      </div>
    `;
    bodyEl.innerHTML = html;
  }

  /* -----------------------------------------------------------------------
   * 9. Single Delegated Event Handler (ZERO Listener Leak)
   * ----------------------------------------------------------------------- */
  function handleActionClick(e) {
    const btn = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!btn) return;
    const act = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    const val = btn.getAttribute('data-val');
    const E = eng();

    if (act === 'toggle-stop') { e.stopPropagation(); toggleStopOptimistic(id); return; }
    if (act === 'inspect-spot') { e.stopPropagation(); openPlaceDetail(id); return; }
    if (act === 'remove-stop') {
      const prevStops = Store.stops.slice();
      const idx = Store.stops.findIndex((s) => s.id === id);
      if (idx === -1) return;
      const removed = Store.stops.splice(idx, 1)[0];
      if (!Store.stops.length) {
        Store.lastRoute = null;
        Store.activeDayKey = null;
        Store.corridorSpots = [];
        Store.nearbySpots = [];
        if (_routeGroup) _routeGroup.clearLayers();
        persistActiveSession();
        setMode('Explore');
        showToast('경로를 종료했습니다', null, 1100);
        return;
      }
      persistActiveSession();
      renderRouteBuilderSlots();
      recalculateRouteInBackground();
      showToast(`"${removed.name}" 경유지에서 제거됨`, () => {
        Store.stops = prevStops;
        persistActiveSession();
        renderRouteBuilderSlots();
        recalculateRouteInBackground();
      });
      return;
    }
    if (act === 'toast-undo') { const t = _container.querySelector('.amap-toast'); if (t && t.__undoFn) t.__undoFn(); if (t) t.classList.remove('show'); return; }
    if (act === 'open-drawer') { setMode('QuickDrawer'); return; }
    if (act === 'close-drawer') { setMode('Explore'); return; }
    if (act === 'drawer-tab') { Store.drawerTab = val; renderQuickDrawer(); return; }
    if (act === 'toggle-layer-pop') {
      Store.layerPopOpen = !Store.layerPopOpen;
      _container.querySelector('.amap-layer-pop')?.classList.toggle('open', Store.layerPopOpen);
      if (Store.layerPopOpen) {
        _container.querySelectorAll('.amap-style-grid [data-action="set-style"]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-val') === Store.tileProvider);
        });
      }
      syncHostHistory('user');
      return;
    }
    if (act === 'set-style') {
      applyBaseTile(val);
      _container.querySelectorAll('.amap-style-grid [data-action="set-style"]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-val') === val);
      });
      return;
    }
    if (act === 'jump-region') {
      const rg = REGIONS.find((r) => r.id === val);
      if (rg && _map && _map.flyTo) _map.flyTo([rg.lat, rg.lng], rg.zoom, { duration: 0.35 });
      Store.layerPopOpen = false;
      _container.querySelector('.amap-layer-pop')?.classList.remove('open');
      syncHostHistory('user');
      return;
    }
    if (act === 'toggle-sun') { if (_host && _host.toggleSunMode) _host.toggleSunMode(); return; }
    if (act === 'toggle-extra-filters') {
      Store.extraFiltersOpen = !Store.extraFiltersOpen;
      _container.querySelector('.amap-extra-filters')?.classList.toggle('open', Store.extraFiltersOpen);
      syncHostHistory('user');
      return;
    }
    if (act === 'set-filter') {
      if (val === 'drive') { Store.drawerTab = 'drive'; setMode('QuickDrawer'); return; }
      if (val === 'schedule') {
        buildScheduleDays();
        Store.filter = 'schedule';
        _container.querySelectorAll('[data-action="set-filter"]').forEach((c) => c.classList.toggle('active', c.getAttribute('data-val') === 'schedule'));
        renderDayStrip();
        _container.querySelector('.amap-day-strip')?.classList.add('open');
        renderMarkers();
        renderMiniPill();
        syncHostHistory('user');
        showToast('📅 날짜를 눌러 그날의 일정 경로를 바로 확인하세요');
        return;
      }
      _container.querySelector('.amap-day-strip')?.classList.remove('open');
      Store.filter = val;
      _container.querySelectorAll('[data-action="set-filter"]').forEach((c) => c.classList.toggle('active', c.getAttribute('data-val') === val));
      Store.extraFiltersOpen = false; _container.querySelector('.amap-extra-filters')?.classList.remove('open');
      renderMarkers();
      renderMiniPill();
      syncHostHistory('user');
      return;
    }
    if (act === 'rebounds-search') {
      Store.boundsOnly = true;
      _container.querySelector('.amap-rebounds-pill')?.classList.remove('show');
      renderMarkers();
      showToast('현재 지도 범위 내 장소만 표시합니다');
      return;
    }
    if (act === 'open-filter-list') { Store.listModeOpen = true; setMode('Explore'); return; }
    if (act === 'resume-route') { setMode('RouteBuilder', { snap: 'half' }); return; }
    if (act === 'open-place') {
      const fromList = Boolean(Store.listModeOpen && Store.mode === 'Explore');
      if (fromList) {
        const sc = _container.querySelector('.amap-scroll');
        Store.returnContext = { mode: 'FilterList', scrollTop: sc ? sc.scrollTop : 0, snap: 'half' };
      }
      Store.listModeOpen = false;
      const si = _container.querySelector('.amap-search-inp');
      if (si) si.value = '';
      closeSearchDropdown();
      openPlaceDetail(id);
      return;
    }
    if (act === 'toggle-fav') {
      const rec = _recordById.get(id);
      if (rec && _host && _host.toggleFav) { _host.toggleFav(rec.name); renderPlaceDetailSheet(); }
      return;
    }
    if (act === 'open-host-detail') {
      const rec = _recordById.get(id);
      if (rec && _host) {
        const openRich = (wasAsync) => {
          if (wasAsync && typeof _host.isSheetOpen === 'function' && !_host.isSheetOpen()) return;
          enrichRecordsFromHostData();
          const payload = rec.richItem
            ? { ...rec.richItem, title: rec.richItem.title || rec.name, mapUrl: rec.richItem.mapUrl || `https://www.google.com/maps/search/?api=1&query=${rec.lat},${rec.lng}` }
            : { ...rec, title: rec.name, review: rec.tip || '', mapUrl: `https://www.google.com/maps/search/?api=1&query=${rec.lat},${rec.lng}` };
          if (rec.cat === 'schedule' && _host.openEventModal) _host.openEventModal(payload);
          else if (_host.openInfoModal) _host.openInfoModal(payload, { fromMap: true });
        };
        if (!rec.richItem && typeof _host.ensureAllData === 'function') {
          if (typeof _host.openLoadingSheet === 'function') _host.openLoadingSheet(rec.name);
          _host.ensureAllData().then(() => openRich(true)).catch(() => openRich(true));
        } else {
          openRich(false);
        }
      }
      return;
    }
    if (act === 'copy-place') {
      const rec = _recordById.get(id);
      if (rec && navigator.clipboard) navigator.clipboard.writeText(`${rec.name} (${rec.lat}, ${rec.lng})`).catch(() => {});
      showToast('장소 정보를 복사했습니다');
      return;
    }
    if (act === 'start-route') {
      const rec = _recordById.get(id);
      if (rec) startRouteWithStops([rec], { tripMode: 'round' });
      return;
    }
    if (act === 'slim-back') {
      if (Store.mode === 'PlaceDetail' && Store.returnContext) {
        closePopup({ fromPop: false });
        return;
      }
      if (Store.returnTabLabel && _host && _host.returnToPrevTab) { Store.returnTabLabel = ''; _host.returnToPrevTab(); return; }
      closePopup({ fromPop: false });
      return;
    }
    if (act === 'close-sheet') { closePopup({ fromPop: false }); return; }
    if (act === 'clear-route') {
      const prevStops = Store.stops.slice();
      const prevDay = Store.activeDayKey;
      const prevMode = Store.travelMode;
      const prevTrip = Store.tripMode;
      Store.stops = [];
      Store.lastRoute = null;
      Store.activeDayKey = null;
      Store.corridorSpots = [];
      Store.nearbySpots = [];
      Store.previewSpotId = null;
      Store.returnContext = null;
      if (_routeGroup) _routeGroup.clearLayers();
      persistActiveSession();
      setMode('Explore');
      showToast('경로를 종료했습니다', null, 1100);
      return;
    }
    if (act === 'set-travel' || act === 'toggle-travel') {
      const nextMode = act === 'set-travel' ? (val === 'walking' ? 'walking' : 'driving') : (Store.travelMode === 'walking' ? 'driving' : 'walking');
      if (nextMode === Store.travelMode) return;
      if (nextMode === 'walking' && Store.lastRoute && Store.lastRoute.totalDistM > 8000) {
        showToast('⚠️ 8km 초과 장거리 경로입니다 · 차량 이동을 권장합니다');
      }
      Store.travelMode = nextMode;
      Store.radiusM = Store.travelMode === 'walking' ? 600 : 2200;
      persistActiveSession();
      recalculateRouteInBackground();
      return;
    }
    if (act === 'toggle-round') {
      Store.tripMode = Store.tripMode === 'round' ? 'oneway' : 'round';
      persistActiveSession();
      recalculateRouteInBackground();
      return;
    }
    if (act === 'opt-order' && E) {
      const res = E.optimizeStopOrder(Store.stops, { roundTrip: Store.tripMode === 'round', origin: getRouteOrigin(E) });
      if (!res.changed) { showToast('✓ 이미 최적 순서입니다'); return; }
      Store.stops = res.ordered;
      persistActiveSession();
      showToast(`⇅ 최적 순서 정렬 완료 (약 ${res.savedKm}km 단축)`);
      renderRouteBuilderSlots();
      recalculateRouteInBackground();
      return;
    }
    if (act === 'set-depart') { Store.departMin = Number(val) || 540; renderRouteBuilderSlots({ keepCardsScroll: true }); return; }
    if (act === 'set-subtab') { Store.subTab = val; renderRouteBuilderSlots(); renderMarkers(); return; }
    if (act === 'set-cat') { Store.catFilter = val; recomputeCandidatesFromCache(); renderRouteBuilderSlots(); return; }
    if (act === 'set-rad') { Store.radiusM = Number(val) || 2200; recomputeCandidatesFromCache(); renderRouteBuilderSlots(); return; }
    if (act === 'insert-mid-restroom' && E) {
      const orig = getRouteOrigin(E);
      const fullStops = Store.tripMode === 'round' ? [orig, ...Store.stops, orig] : [orig, ...Store.stops];
      const picks = E.findMidStretchRestroomStops(Store.lastRoute, fullStops, { places: (_data && _data.places) || {}, dateISO: Store.dateISO });
      if (picks.candidates.length) {
        const best = picks.candidates[0];
        const insIdx = Math.min(Store.stops.length, picks.longestLegIndex);
        Store.stops.splice(insIdx, 0, E.normalizeStop(best));
        persistActiveSession();
        showToast(`🚻 중간 휴식 "${best.name}" 자동 삽입 완료!`);
        renderRouteBuilderSlots();
        recalculateRouteInBackground();
      } else {
        showToast('경로 중간에 등록된 화장실 A 스팟이 없습니다');
      }
      return;
    }
    if (act === 'sos-restroom' && E) {
      const mySosSeq = ++_sosReqSeq;
      const runSos = (origin, label) => {
        if (mySosSeq !== _sosReqSeq) return;
        const top3 = E.findNearestRestroomA(origin, { places: (_data && _data.places) || {} });
        if (top3.length) {
          showToast(`🚻 가장 가까운 화장실 A (${label}): ${top3[0].name} (도보 ${top3[0].walkMin}분)`);
          openPlaceDetail(top3[0].id, { snap: 'half' });
        }
      };
      const fallbackSos = () => {
        if (mySosSeq !== _sosReqSeq) return;
        const c = (_map && _map.getCenter) ? _map.getCenter() : null;
        if (c && E.isInsideOahu(c.lat, c.lng) && E.haversineM(c.lat, c.lng, E.HOME_ANCHOR.lat, E.HOME_ANCHOR.lng) > 250) {
          runSos({ lat: c.lat, lng: c.lng }, '현재 지도 기준');
        } else {
          runSos(E.HOME_ANCHOR, '숙소 기준');
        }
      };
      if (Store.userPos && E.isInsideOahu(Store.userPos.lat, Store.userPos.lng)) {
        runSos(Store.userPos, '현위치');
      } else if (typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
          if (mySosSeq !== _sosReqSeq) return;
          const { latitude, longitude } = pos.coords;
          if (E.isInsideOahu(latitude, longitude)) {
            Store.userPos = { lat: latitude, lng: longitude };
            renderUserPosMarker();
            runSos(Store.userPos, '현위치 GPS');
          } else {
            fallbackSos();
          }
        }, () => fallbackSos(), { timeout: 2500, maximumAge: 60000 });
      } else {
        fallbackSos();
      }
      return;
    }
    if (act === 'fit-oahu') {
      if (Store.boundsOnly) {
        Store.boundsOnly = false;
        renderMarkers();
      }
      _container.querySelector('.amap-rebounds-pill')?.classList.remove('show');
      const bbox = (_data && _data.BBOX) || { minLat: 21.245, maxLat: 21.72, minLng: -158.29, maxLng: -157.64 };
      const oahuCoords = [[bbox.minLat, bbox.minLng], [bbox.maxLat, bbox.maxLng]];
      if (_map && global.L) {
        try {
          const isPc = typeof document !== 'undefined' && document.body.classList.contains('pc-mode') && (global.innerWidth || 0) >= 1024;
          const bnd = global.L.latLngBounds(oahuCoords);
          if (isPc) {
            _map.fitBounds(bnd, { paddingTopLeft: [420, 28], paddingBottomRight: [28, 28], animate: true });
          } else {
            const visH = _physics ? _physics.getVisibleHeight() : 0;
            const mapH = (_map.getSize && _map.getSize().y) || (global.innerHeight || 740);
            const topPad = Store.mode === 'Explore' ? 114 : 66;
            const botPad = visH > 20
              ? Math.min(visH + 18, Math.max(40, mapH - topPad - 130))
              : 68;
            _map.fitBounds(bnd, { paddingTopLeft: [16, topPad], paddingBottomRight: [56, botPad], animate: true });
          }
          setTimeout(() => {
            _container && _container.querySelector('.amap-rebounds-pill')?.classList.remove('show');
          }, 350);
        } catch (_) {}
      }
      showToast('🏝️ 오아후 전체 보기');
      return;
    }
    if (act === 'toggle-walk-rings') {
      Store.walkRingsOn = !Store.walkRingsOn;
      btn.classList.toggle('active', Store.walkRingsOn);
      if (_walkRingGroup && _map && global.L && E) {
        _walkRingGroup.clearLayers();
        if (Store.walkRingsOn) {
          [[400, '도보 5분'], [800, '도보 10분'], [1200, '도보 15분']].forEach(([r, lbl]) => {
            global.L.circle([E.HOME_ANCHOR.lat, E.HOME_ANCHOR.lng], { radius: r, color: '#0f6e6e', weight: 1.5, fillOpacity: 0.04 }).addTo(_walkRingGroup);
            const latOff = r / 111320;
            global.L.marker([E.HOME_ANCHOR.lat + latOff, E.HOME_ANCHOR.lng], {
              interactive: false,
              icon: global.L.divIcon({ className: '', iconSize: [64, 18], html: `<div style="background:rgba(15,110,110,0.88);color:#fff;font-size:10px;font-weight:800;padding:1px 6px;border-radius:999px;text-align:center;white-space:nowrap;">${lbl}</div>` })
            }).addTo(_walkRingGroup);
          });
          _map.flyTo([E.HOME_ANCHOR.lat, E.HOME_ANCHOR.lng], 15, { duration: 0.3 });
        }
      }
      return;
    }
    if (act === 'locate-gps' && E) {
      if (typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
          const { latitude, longitude } = pos.coords;
          if (!E.isInsideOahu(latitude, longitude)) {
            Store.userPos = null;
            renderUserPosMarker();
            showToast('현재 오아후 밖입니다 · 숙소 기준으로 표시합니다');
            if (_map && _map.flyTo) _map.flyTo([E.HOME_ANCHOR.lat, E.HOME_ANCHOR.lng], 14, { duration: 0.3 });
            return;
          }
          Store.userPos = { lat: latitude, lng: longitude };
          renderUserPosMarker();
          if (_map && _map.flyTo) _map.flyTo([latitude, longitude], 15, { duration: 0.3 });
        }, () => showToast('위치 권한을 확인할 수 없습니다'));
      }
      return;
    }
    if (act === 'load-preset' && E) {
      const p = E.DRIVE_PRESETS.find((x) => x.id === val);
      if (p) startRouteWithStops(p.stops, { dayKey: null, origin: p.origin || null, travelMode: p.mode, tripMode: p.tripMode || (p.mode === 'driving' ? 'round' : 'oneway'), departMin: p.departMin || undefined });
      return;
    }
    if (act === 'load-day') {
      if (!_scheduleDays.length) buildScheduleDays();
      const dayObj = _scheduleDays.find((d) => d.key === val);
      if (!dayObj) { showToast('해당 날짜 일정을 찾을 수 없습니다'); return; }
      Store.activeDayKey = dayObj.key;
      Store.dateISO = dayObj.dateISO || Store.dateISO;
      renderDayStrip();
      if (dayObj.stops && dayObj.stops.length) {
        startRouteWithStops(dayObj.stops, {
          dayKey: dayObj.key,
          travelMode: dayObj.recommendedMode || 'driving',
          tripMode: dayObj.tripMode || 'round'
        });
      } else {
        setMode('Explore');
        if (_map && E) _map.flyTo([E.HOME_ANCHOR.lat, E.HOME_ANCHOR.lng], 15, { duration: 0.35 });
        showToast(`📅 ${dayObj.key}(${dayObj.weekday})은 숙소 주변 자유 일정입니다 · 핀을 눌러 + 경유로 경로를 만들어 보세요`);
      }
      return;
    }
    if (act === 'save-course' && E) {
      const route = Store.lastRoute || { totalDistM: 0, totalDurSec: 0, legs: [] };
      const budget = E.evaluateTimeBudget(Store.departMin, route.legs, Store.stops.length, Store.tripMode === 'round', Store.travelMode);
      E.saveCourse({
        dateTag: Store.activeDayKey || Store.dateISO,
        origin: Store.customOrigin,
        stops: Store.stops,
        roundTrip: Store.tripMode === 'round',
        travelMode: Store.travelMode,
        distKm: (route.totalDistM / 1000).toFixed(1),
        driveMin: Math.max(1, Math.round(route.totalDurSec / 60)),
        returnText: budget.returnText,
        statusLabel: budget.status.label
      });
      showToast('⭐ 내 동선에 저장되었습니다');
      return;
    }
    if (act === 'load-saved' && E) {
      const c = E.loadCourses().find((x) => x.id === id);
      if (c && c.stops) startRouteWithStops(c.stops, { origin: c.origin || null, travelMode: c.travelMode || 'driving', tripMode: c.roundTrip === false ? 'oneway' : 'round' });
      return;
    }
    if (act === 'del-saved' && E) { E.deleteCourse(id); renderQuickDrawer(); return; }
    if (act === 'copy-kakao' && E) {
      const route = Store.lastRoute || { totalDistM: 0, totalDurSec: 0, legs: [] };
      const budget = E.evaluateTimeBudget(Store.departMin, route.legs, Store.stops.length, Store.tripMode === 'round', Store.travelMode);
      const txt = E.buildKakaoCourseText({
        dateTag: Store.activeDayKey || '하와이',
        origin: Store.customOrigin,
        stops: Store.stops,
        roundTrip: Store.tripMode === 'round',
        travelMode: Store.travelMode,
        distKm: (route.totalDistM / 1000).toFixed(1),
        driveMin: Math.max(1, Math.round(route.totalDurSec / 60)),
        returnText: budget.returnText,
        statusLabel: budget.status.label,
        gmapsUrl: E.buildGoogleMapsUrl(Store.stops, { roundTrip: Store.tripMode === 'round', travelMode: Store.travelMode, contextMode: Store.contextMode, origin: Store.customOrigin })
      });
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      showToast('💬 카톡 공유용 코스를 복사했습니다');
      return;
    }
    if (act === 'offline-dl-toggle' && off()) {
      const P = off();
      if (P.getStatus().state === 'downloading') P.abortDownload();
      else P.downloadFullPack();
      renderQuickDrawer();
      return;
    }
    if (act === 'toggle-force-offline' && off()) {
      const P = off();
      const next = P.setForceOffline(!P.isForceOffline());
      applyBaseTile(next ? 'offline_idb' : 'carto');
      showToast(next ? '✈️ 오프라인 저장 지도로 전환했습니다 (비행기 모드 테스트)' : '🌐 온라인 지도로 복귀했습니다');
      renderQuickDrawer();
      return;
    }
    if (act === 'toggle-context' && E) {
      Store.contextMode = E.setContextMode(Store.contextMode === 'field' ? 'plan' : 'field');
      renderQuickDrawer();
      showToast(Store.contextMode === 'field' ? '🌺 현지 GPS 모드로 전환' : '🇰🇷 계획(숙소 출발) 모드로 전환');
      return;
    }
    if (act === 'preview-card') {
      Store.previewSpotId = Store.previewSpotId === id ? null : id;
      renderRouteBuilderSlots({ keepCardsScroll: true });
      renderMarkers();
      syncHostHistory('user');
      return;
    }
  }

  /* -----------------------------------------------------------------------
   * 10. Public HawaiiMapModule Lifecycle (CONTRACT_VERSION: 1)
   * ----------------------------------------------------------------------- */
  function ensureLeafletLoaded() {
    if (global.L && typeof global.L.map === 'function') return Promise.resolve(global.L);
    if (typeof document === 'undefined' || !document.head) return Promise.resolve(null);
    if (!document.querySelector || !document.querySelector('link[href*="leaflet"]')) {
      const cssUrls = [
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css',
        'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'
      ];
      let cssIdx = 0;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.onerror = () => { if (++cssIdx < cssUrls.length) link.href = cssUrls[cssIdx]; };
      link.href = cssUrls[0];
      document.head.appendChild(link);
    }
    const loadJs = (src) => new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src; s.async = true;
      const t = setTimeout(() => resolve(null), 4000);
      s.onload = () => { clearTimeout(t); resolve(global.L || null); };
      s.onerror = () => { clearTimeout(t); resolve(null); };
      document.head.appendChild(s);
    });
    return loadJs('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js')
      .then((L) => (L && typeof L.map === 'function') ? L : loadJs('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'))
      .then((L) => (L && typeof L.map === 'function') ? L : loadJs('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'));
  }

  async function init(containerEl, hostApi, dataObj) {
    try {
      _container = containerEl;
      _host = hostApi || {};
      _data = dataObj || global.HAWAII_MAP_DATA || { places: {}, aliases: {} };
      const E = eng();
      if (E) {
        Store.contextMode = E.getContextMode();
        Store.dateISO = E.getHonoluluDateISO();
      }
      injectScopedStyles();
      buildRecords();
      if (_host && typeof _host.ensureAllData === 'function') { _host.ensureAllData().then(() => { enrichRecordsFromHostData(); if (Store.mode === 'PlaceDetail') renderPlaceDetailSheet(); }).catch(() => {}); }

      _container.innerHTML = `
        <div class="amap-root">
          <div class="amap-canvas" id="amap-leaflet-canvas"></div>
          <div class="amap-top">
            <div class="amap-search-bar">
              <button type="button" class="amap-icon-btn" data-action="open-drawer" aria-label="메뉴"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg></button>
              <input type="search" class="amap-search-inp" placeholder="어디로 갈까요? (장소·주차·화장실)" autocomplete="off" />
              <button type="button" class="amap-icon-btn" data-action="toggle-layer-pop" aria-label="지도 스타일">🗺️</button>
            </div>
            <div class="amap-search-drop"></div>
            <div class="amap-chips-row">
              ${PRIMARY_FILTERS.map((f) => `<button type="button" class="amap-chip ${f.id === 'all' ? 'active' : ''}" data-action="set-filter" data-val="${f.id}">${f.label}</button>`).join('')}
              <button type="button" class="amap-chip" data-action="toggle-extra-filters">필터 ▾</button>
            </div>
            <div class="amap-extra-filters">
              ${EXTRA_FILTERS.map((f) => `<button type="button" class="amap-chip" data-action="set-filter" data-val="${f.id}">${f.label}</button>`).join('')}
            </div>
            <div class="amap-day-strip" role="tablist" aria-label="14일 일정 동선"></div>
            <button type="button" class="amap-rebounds-pill" data-action="rebounds-search">↻ 이 지역에서 검색</button>
            <div class="amap-slim-bar">
              <button type="button" class="amap-btn-sm" data-slot="slim-left" data-action="slim-back">← 지도</button>
              <div class="amap-slim-title"></div>
              <button type="button" class="amap-btn-sm" data-slot="slim-right" data-action="close-sheet">접기</button>
            </div>
          </div>

          <div class="amap-fabs">
            <button type="button" class="amap-fab sos" data-action="sos-restroom" title="가까운 화장실 A">🚻A</button>
            <button type="button" class="amap-fab" data-action="fit-oahu" title="오아후 전체보기" aria-label="오아후 전체보기">🏝️</button>
            <button type="button" class="amap-fab" data-action="locate-gps" title="현위치">🎯</button>
          </div>

          <button type="button" class="amap-mini-pill" data-action="open-filter-list"></button>

          <div id="aloha-sheet-root" data-snap="closed">
            <div class="amap-handle-zone"><div class="amap-handle-bar"></div></div>
            <div class="amap-critical-bar"></div>
            <div class="amap-sheet-head" data-slot="header"></div>
            <div class="amap-scroll"></div>
          </div>
          <div id="aloha-sheet-footer"></div>

          <div class="amap-backdrop" data-action="close-drawer"></div>
          <aside id="aloha-quick-drawer">
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border-bottom:1px solid var(--am-sand);">
              <strong style="font-size:15px;">Aloha 2026 지도 메뉴</strong>
              <button type="button" class="amap-btn-sm" data-action="close-drawer">✕</button>
            </div>
            <div data-slot="drawer-body" style="flex:1;overflow-y:auto;padding:12px;"></div>
          </aside>

          <div class="amap-layer-pop">
            <strong style="font-size:12.5px;">지도 스타일</strong>
            <div class="amap-style-grid">
              <button type="button" class="amap-btn-sm" data-action="set-style" data-val="carto">기본 CARTO</button>
              <button type="button" class="amap-btn-sm" data-action="set-style" data-val="esri">도로 Esri</button>
              <button type="button" class="amap-btn-sm" data-action="set-style" data-val="sat">위성</button>
              <button type="button" class="amap-btn-sm" data-action="set-style" data-val="osm">OSM</button>
            </div>
            <strong style="font-size:12.5px;">권역 빠른 이동</strong>
            <div class="amap-style-grid">
              ${REGIONS.map((r) => `<button type="button" class="amap-btn-sm" data-action="jump-region" data-val="${r.id}">${r.label}</button>`).join('')}
            </div>
            <button type="button" class="amap-btn-sm" data-action="toggle-sun">☀️ 야외 고대비 전환</button>
          </div>

          <div class="amap-toast"></div>
        </div>
      `;

      const rootEl = _container.querySelector('.amap-root');
      const sheetEl = _container.querySelector('#aloha-sheet-root');
      const footerEl = _container.querySelector('#aloha-sheet-footer');
      const fabsEl = _container.querySelector('.amap-fabs');
      rootEl.addEventListener('click', handleActionClick);
      rootEl.addEventListener('change', (ev) => {
        const t = ev.target;
        if (t && t.getAttribute && t.getAttribute('data-action') === 'set-depart-time' && t.value) {
          const parts = t.value.split(':');
          const mins = (Number(parts[0]) || 0) * 60 + (Number(parts[1]) || 0);
          if (Number.isFinite(mins)) { Store.departMin = mins; renderRouteBuilderSlots({ keepCardsScroll: true }); }
        }
      });

      // 검색 자동완성
      const inp = _container.querySelector('.amap-search-inp');
      const drop = _container.querySelector('.amap-search-drop');
      if (inp && drop) {
        inp.addEventListener('input', () => {
          const q = inp.value.trim().toLowerCase();
          if (!q) { drop.classList.remove('open'); drop.innerHTML = ''; syncHostHistory('user'); return; }
          const hits = _records.filter((r) => (r.name || '').toLowerCase().includes(q) || (r.en || '').toLowerCase().includes(q)).slice(0, 8);
          drop.innerHTML = hits.map((r) => `<button type="button" class="amap-search-row-item" data-action="open-place" data-id="${esc(r.id)}"><span>${esc(r.name)}</span><span style="font-size:11px;color:var(--am-muted);">${esc(r.cat || '')}</span></button>`).join('');
          drop.classList.toggle('open', hits.length > 0);
          syncHostHistory('user');
        });
        inp.addEventListener('focus', () => {
          if (_searchBlurTimer) { clearTimeout(_searchBlurTimer); _searchBlurTimer = null; }
          if (_physics) _physics.setKeyboardFrozen(true);
        });
        inp.addEventListener('blur', () => {
          if (_physics) _physics.setKeyboardFrozen(false);
          if (_searchBlurTimer) clearTimeout(_searchBlurTimer);
          _searchBlurTimer = setTimeout(() => {
            _searchBlurTimer = null;
            if (drop.classList.contains('open')) {
              drop.classList.remove('open');
              syncHostHistory('user');
            }
          }, 180);
        });
      }

      _physics = createSheetPhysics(rootEl, sheetEl, footerEl, fabsEl);

      // Leaflet 동적 로드 (index.html에 미포함된 경우 자동 로드)
      await ensureLeafletLoaded();
      if (global.L && typeof global.L.map === 'function') {
        const L = global.L;
        const canvas = _container.querySelector('#amap-leaflet-canvas');
        _map = L.map(canvas, { center: [21.38, -157.88], zoom: 11, zoomControl: false, attributionControl: true });
        const rp = _map.createPane(ROUTE_PANE); rp.style.zIndex = '430';
        const bp = _map.createPane(BADGE_PANE); bp.style.zIndex = '615';
        _markerGroup = L.layerGroup().addTo(_map);
        _routeGroup = L.layerGroup().addTo(_map);
        _ghostGroup = L.layerGroup().addTo(_map);
        _walkRingGroup = L.layerGroup().addTo(_map);

        if (L.DomEvent) {
          L.DomEvent.disableClickPropagation(sheetEl);
          L.DomEvent.disableScrollPropagation(sheetEl);
          L.DomEvent.disableClickPropagation(footerEl);
        }

        // 지도 드래그 >= 24px 시 Half/Full -> Peek 자동 축소 + 이 지역에서 검색 노출
        let dragStartPt = null;
        _map.on('dragstart', () => { dragStartPt = _map.getCenter ? _map.getCenter() : null; });
        _map.on('dragend', () => {
          if (Store.mode === 'Explore') {
            _container.querySelector('.amap-rebounds-pill')?.classList.add('show');
          } else if (dragStartPt && _map.getCenter && (Store.mode === 'PlaceDetail' || Store.mode === 'RouteBuilder')) {
            const c2 = _map.getCenter();
            const movedM = E ? E.haversineM(dragStartPt.lat, dragStartPt.lng, c2.lat, c2.lng) : 0;
            if (movedM > 80 && _physics && (_physics.getSnap() === 'half' || _physics.getSnap() === 'full') && (global.innerWidth || 0) < 1024) {
              _physics.snapTo('peek');
            }
          }
        });

        const initOff = (typeof navigator !== 'undefined' && navigator.onLine === false) || (off() && off().isForceOffline && off().isForceOffline());
        applyBaseTile(initOff ? 'offline_idb' : 'carto');
        if (off() && typeof off().subscribe === 'function') {
          off().subscribe(() => {
            if (Store.mode === 'QuickDrawer') renderQuickDrawer();
          });
        }
        if (typeof global.addEventListener === 'function') {
          // destroy() 시 해제할 수 있도록 전역 네트워크/강제오프라인 핸들러 참조 보관
          if (!_globalHandlersBound) {
            _onGlobalOffline = () => {
              if (off() && _map) off().countStoredTiles().then((cnt) => { if (cnt > 0) { applyBaseTile('offline_idb'); showToast(`✈️ 오프라인 지도(${cnt}장)로 자동 전환`); } });
            };
            _onGlobalOnline = () => {
              if (_map && Store.tileProvider === 'offline_idb' && !(off() && off().isForceOffline && off().isForceOffline())) {
                applyBaseTile('carto');
              }
            };
            _onGlobalForceOffline = (ev) => {
              const on = Boolean(ev && ev.detail && ev.detail.enabled);
              if (_map) applyBaseTile(on ? 'offline_idb' : 'carto');
            };
            global.addEventListener('offline', _onGlobalOffline);
            global.addEventListener('online', _onGlobalOnline);
            global.addEventListener('aloha-force-offline-changed', _onGlobalForceOffline);
            _globalHandlersBound = true;
          }
        }
        renderMarkers();
        const getIsPcNow = () => typeof document !== 'undefined' && document.body.classList.contains('pc-mode') && (global.innerWidth || 0) >= 1024;
        _lastIsPc = getIsPcNow();
        const syncMapViewport = () => {
          const applySync = () => {
            if (_physics) _physics.recalcBounds();
            if (_map && _map.invalidateSize) _map.invalidateSize({ animate: false, pan: false });
            const nowIsPc = getIsPcNow();
            if (nowIsPc !== _lastIsPc) {
              _lastIsPc = nowIsPc;
              if (Store.mode === 'RouteBuilder' && Store.lastRoute && Array.isArray(Store.lastRoute.coords) && Store.lastRoute.coords.length >= 2) {
                fitMapBounds(Store.lastRoute.coords);
              }
            }
          };
          if (typeof global.requestAnimationFrame === 'function') global.requestAnimationFrame(applySync);
          else applySync();
          if (_resizeFollowTimer) clearTimeout(_resizeFollowTimer);
          _resizeFollowTimer = setTimeout(applySync, 300);
        };
        if (_resizeObserver) { try { _resizeObserver.disconnect(); } catch (_) {} _resizeObserver = null; }
        if (typeof global.ResizeObserver === 'function' && rootEl) {
          _resizeObserver = new global.ResizeObserver(() => syncMapViewport());
          _resizeObserver.observe(rootEl);
        }
        if (_onOrientationChange && typeof global.removeEventListener === 'function') {
          global.removeEventListener('orientationchange', _onOrientationChange);
        }
        _onOrientationChange = () => syncMapViewport();
        if (typeof global.addEventListener === 'function') {
          global.addEventListener('orientationchange', _onOrientationChange);
        }
        setTimeout(() => { if (_map && _map.invalidateSize) _map.invalidateSize({ animate: false, pan: false }); }, 120);
        setTimeout(() => { if (_map && _map.invalidateSize) _map.invalidateSize({ animate: false, pan: false }); }, 450);
      } else {
        DIAG.fallbackReason = 'leaflet_cdn_failed';
        showToast('⚠️ 지도 엔진(Leaflet) 로드 지연 — 네트워크 확인 후 새로고침해 주세요');
      }
    } catch (err) {
      DIAG.fallbackReason = String(err && err.message ? err.message : err);
      showToast('⚠️ 지도 초기화 오류: ' + DIAG.fallbackReason);
      if (_host && _host.reportError) _host.reportError(err, 'map_init_v83');
    }
  }

  function mount(params) {
    try {
      if (params && params.returnTabLabel) Store.returnTabLabel = params.returnTabLabel;
      buildRecords();
      if (_physics) _physics.recalcBounds();
      if (_map && _map.invalidateSize) _map.invalidateSize();
      renderMarkers();
      // 외부 앱 전환 후 복귀 시 저장된 활성 경로 자동 복원
      const E = eng();
      if (E && !Store.stops.length && Store.mode === 'Explore') {
        const prev = E.loadActiveSession();
        if (prev && Array.isArray(prev.stops) && prev.stops.length) {
          Store.customOrigin = prev.customOrigin || null;
          Store.stops = prev.stops;
          Store.travelMode = prev.travelMode || 'driving';
          Store.tripMode = prev.tripMode || 'round';
          renderMiniPill();
        }
      }
    } catch (err) {
      if (_host && _host.reportError) _host.reportError(err, 'map_mount_v82');
    }
  }

  function unmount() {
    try {
      _sosReqSeq++;
      if (_routeAbort) { try { _routeAbort.abort(); } catch (_) {} _routeAbort = null; }
      Store.layerPopOpen = false;
      Store.extraFiltersOpen = false;
      Store.listModeOpen = false;
      Store.returnContext = null;
      Store.previewSpotId = null;
      Store.activePlaceId = null;
      Store.forcedId = null;
      closeSearchDropdown();
      _container?.querySelector('.amap-layer-pop')?.classList.remove('open');
      _container?.querySelector('.amap-extra-filters')?.classList.remove('open');
      _container?.querySelector('.amap-day-strip')?.classList.remove('open');
      if (Store.mode !== 'Explore') setMode('Explore', { immediate: true, skipHistorySync: true });
    } catch (_) {}
  }

  function focusItem(titleOrId, opts) {
    try {
      const rec = resolvePlaceByTitleOrId(titleOrId);
      if (!rec) return false;
      if (opts && opts.returnTabLabel) Store.returnTabLabel = opts.returnTabLabel;
      Store.forcedId = rec.id;
      Store.returnContext = null;
      Store.listModeOpen = false;
      openPlaceDetail(rec.id, { snap: 'half' });
      return true;
    } catch (_) { return false; }
  }

  function hasOpenPopup() {
    return computeOverlayStack().length > 0;
  }

  function closePopup(optsOrFromPop) {
    try {
      _sosReqSeq++;
      const isObj = optsOrFromPop && typeof optsOrFromPop === 'object';
      const fromPop = isObj ? Boolean(optsOrFromPop.fromPop) : Boolean(optsOrFromPop);
      const closeAll = isObj ? Boolean(optsOrFromPop.closeAll) : false;

      if (closeAll) {
        Store.layerPopOpen = false;
        Store.extraFiltersOpen = false;
        Store.listModeOpen = false;
        Store.returnContext = null;
        Store.previewSpotId = null;
        Store.activePlaceId = null;
        Store.forcedId = null;
        Store.returnTabLabel = '';
        closeSearchDropdown();
        _container?.querySelector('.amap-layer-pop')?.classList.remove('open');
        _container?.querySelector('.amap-extra-filters')?.classList.remove('open');
        _container?.querySelector('.amap-day-strip')?.classList.remove('open');
        setMode('Explore', { immediate: true, fromPop, skipHistorySync: true });
        return;
      }

      if (Store.layerPopOpen) {
        Store.layerPopOpen = false;
        _container?.querySelector('.amap-layer-pop')?.classList.remove('open');
        syncHostHistory(fromPop ? 'pop' : 'user');
        return;
      }
      if (Store.mode === 'QuickDrawer') {
        setMode('Explore', { fromPop });
        return;
      }
      if (Store.mode === 'PlaceDetail') {
        if (Store.returnContext && Store.returnContext.mode === 'RouteBuilder') {
          const ctx = Store.returnContext;
          Store.returnContext = null;
          Store.activePlaceId = null;
          Store.previewSpotId = null;
          setMode('RouteBuilder', { snap: ctx.snap || 'half', fromPop, restoreScrollTop: ctx.scrollTop || 0 });
          return;
        }
        if (Store.returnContext && Store.returnContext.mode === 'FilterList') {
          const ctx = Store.returnContext;
          Store.returnContext = null;
          Store.activePlaceId = null;
          Store.forcedId = null;
          Store.listModeOpen = true;
          setMode('Explore', { fromPop, restoreScrollTop: ctx.scrollTop || 0 });
          return;
        }
        Store.activePlaceId = null;
        Store.forcedId = null;
        Store.returnTabLabel = '';
        setMode('Explore', { fromPop });
        return;
      }
      if (Store.mode === 'RouteBuilder') {
        if (Store.previewSpotId) {
          Store.previewSpotId = null;
          renderRouteBuilderSlots({ keepCardsScroll: true });
          renderMarkers();
          syncHostHistory(fromPop ? 'pop' : 'user');
          return;
        }
        setMode('Explore', { fromPop });
        return;
      }
      if (Store.listModeOpen) {
        Store.listModeOpen = false;
        setMode('Explore', { fromPop });
        return;
      }
      if (isSearchDropOpen()) {
        closeSearchDropdown();
        syncHostHistory(fromPop ? 'pop' : 'user');
        return;
      }
      if (Store.extraFiltersOpen) {
        Store.extraFiltersOpen = false;
        _container?.querySelector('.amap-extra-filters')?.classList.remove('open');
        syncHostHistory(fromPop ? 'pop' : 'user');
        return;
      }
      if (isDayStripOpen()) {
        _container?.querySelector('.amap-day-strip')?.classList.remove('open');
        Store.filter = 'all';
        _container?.querySelectorAll('[data-action="set-filter"]').forEach((c) => c.classList.toggle('active', c.getAttribute('data-val') === 'all'));
        renderMarkers();
        renderMiniPill();
        syncHostHistory(fromPop ? 'pop' : 'user');
      }
    } catch (_) {}
  }

  function destroy() {
    try {
      unmount();
      if (_resizeObserver) { try { _resizeObserver.disconnect(); } catch (_) {} _resizeObserver = null; }
      if (_resizeFollowTimer) { clearTimeout(_resizeFollowTimer); _resizeFollowTimer = null; }
      if (_onOrientationChange && typeof global.removeEventListener === 'function') {
        global.removeEventListener('orientationchange', _onOrientationChange);
        _onOrientationChange = null;
      }
      if (_globalHandlersBound && typeof global.removeEventListener === 'function') {
        if (_onGlobalOffline) global.removeEventListener('offline', _onGlobalOffline);
        if (_onGlobalOnline) global.removeEventListener('online', _onGlobalOnline);
        if (_onGlobalForceOffline) global.removeEventListener('aloha-force-offline-changed', _onGlobalForceOffline);
        _globalHandlersBound = false;
      }
      if (_map && _map.remove) _map.remove();
      _userPosGroup = null;
      _map = null;
      if (_container) _container.innerHTML = '';
    } catch (_) {}
  }

  global.HawaiiMapModule = Object.freeze({
    CONTRACT_VERSION: 1,
    VERSION: VER,
    init,
    mount,
    unmount,
    focusItem,
    hasOpenPopup,
    closePopup,
    getOverlayStack: () => computeOverlayStack(),
    destroy,
    // 테스트 및 진단용 읽기 전용 상태 접근자
    getState: () => ({ ...Store, sheetSnap: _physics ? _physics.getSnap() : 'closed' })
  });
})(typeof window !== 'undefined' ? window : globalThis);
