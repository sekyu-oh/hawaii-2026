/**
 * Hawaii 2026 PWA — map-routing.js (VER: v75)
 * Zero-Build Vanilla ES6+ / Leaflet 1.9.4 / Offline-First
 *
 * v75 모바일 여행계획 UX 전면 혁신 (10대 개선 통합):
 * 1. Map-First 50/50 레이아웃: 플래너 모드 시 상단 중복 버튼 4겹 자동 숨김 → 지도 50% 시원하게 노출
 * 2. 핵심 간선도로 필터: 동네 골목(Kāneloa 등) 제외, H-1·HI-63·HI-83 등 핵심 도로 2–3개만 주행순 표기
 * 3. 코올라우·와이아나에 산맥 능선 차단 + 12km(차 18분) 확장 탐색: 뵤도인 근처 호오말루히아·쿠알로아·카일루아 정상 노출
 * 4. 4인 가족 실용 스코어링 정렬: 우회 패널티 + 우측 진입(+14) + 화장실A+ + 보완 카테고리 + 와이키키 2.5km 제외
 * 5. 1줄 경유지 스트립: [🏠]→[①×]→[②×] 가로 칩 + [⇅] 최적 순서 정렬 + [⇄ 왕복/편도] 토글 + 목적지 이후 연장 지원
 * 6. 지도 핀 ↔ 하단 카드 양방향 동기화: 카드 탭 시 상단 가시 지도 중앙 panTo + 펄스 강조 / 핀 탭 시 카드 스크롤 + 퀵 토글
 * 7. 모바일 1줄 시간 예산 바: [08:00|09:00|10:00] 1탭 전환 + 12월 일몰(17:55) 판정 + 40분+ 연속주행 🚻 경고
 * 8. 원탭 날짜별 저장(12/14–12/27, 후보) + [💬 카톡 복사] 배우자 공유 요약 텍스트 + 구글맵 다중 경유지 링크
 * 9. 원탭 추천 묶음(✨ 같이 가면 좋은 조합): 동선 축 상위 2곳 1탭 일괄 담기
 * 10. 바텀 시트 좌우 스와이프 지점이동 완전 차단 + AbortController 경합 방어 + 360px 오버플로우 제로 + PC [420, pad] 유지
 */
(function (global) {
  'use strict';

  const VER = 'v75';
  const CACHE_PREFIX = 'hawaii_road_v75_';
  const COURSE_STORAGE_KEY = 'aloha2026_courses_v75';
  const CACHE_MAX = 80;
  const OSRM_BASE = 'https://router.project-osrm.org/route/v1';
  const OSRM_TIMEOUT_MS = 4200;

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

  const SUNSET_MIN = 17 * 60 + 55; // 12월 오아후 일몰 17:55

  // 오아후 산맥 능선 장벽 폴리라인 (직선 12km 확장 시 산 너머 오탐 차단)
  const BARRIER_RIDGES = {
    koolau: [
      [21.311, -157.651],
      [21.345, -157.735],
      [21.367, -157.793],
      [21.405, -157.845],
      [21.520, -157.915],
      [21.655, -158.020]
    ],
    waianae: [
      [21.575, -158.282],
      [21.508, -158.143],
      [21.477, -158.117],
      [21.375, -158.095]
    ]
  };

  /* -----------------------------------------------------------------------
   * 1. v75 Map-First 50/50 스타일 주입 (360px 오버플로우 제로 + 라이트/다크/선모드)
   * ----------------------------------------------------------------------- */
  function injectStyles() {
    const old = document.getElementById('hmap-v72-style');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'hmap-v72-style';
    style.textContent = `
      :root {
        --mr-accent: #0d7377;
        --mr-accent-soft: #f0fdfa;
        --mr-surface: #ffffff;
        --mr-subtle: #f8fafc;
        --mr-border: rgba(148,163,184,0.35);
        --mr-text: #0f172a;
        --mr-muted: #475569;
      }
      [data-theme="dark"] {
        --mr-accent: #14b8a6;
        --mr-accent-soft: #134e4a;
        --mr-surface: #1e293b;
        --mr-subtle: #0f172a;
        --mr-border: #334155;
        --mr-text: #f8fafc;
        --mr-muted: #cbd5e1;
      }
      [data-theme="sun"] {
        --mr-accent: #0b5c5f;
        --mr-accent-soft: #e6fffa;
        --mr-surface: #ffffff;
        --mr-subtle: #f1f5f9;
        --mr-border: #0f172a;
        --mr-text: #000000;
        --mr-muted: #1e293b;
      }

      /* 플래너 모드 시 바텀 시트를 하단 48dvh 콤팩트 도크로 고정 → 상단 50% 지도 시원하게 개방 */
      .hmap-v75-sheet-planner {
        max-height: 50dvh !important;
        overflow-y: auto !important;
        overflow-x: clip !important;
        -webkit-overflow-scrolling: touch;
        box-sizing: border-box !important;
        padding-top: 8px !important;
        padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
      }
      @media (min-width: 900px) {
        .hmap-v75-sheet-planner {
          max-height: 76vh !important;
        }
      }
      .hmap-v75-hidden { display: none !important; }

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

      /* 1) 콤팩트 플래너 헤더 (목적지 + 핵심 간선도로 + 닫기) */
      .mr-head {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        width: 100%; min-width: 0;
      }
      .mr-head-left { min-width: 0; flex: 1; }
      .mr-head-title {
        font-size: 13.5px; font-weight: 800; line-height: 1.25;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .mr-head-roads {
        display: flex; align-items: center; gap: 4px; flex-wrap: wrap; margin-top: 2px;
        font-size: 10.5px; color: var(--mr-muted);
      }
      .mr-road-tag {
        padding: 1px 6px; border-radius: 999px; background: var(--mr-subtle);
        border: 1px solid var(--mr-border); font-weight: 700; font-size: 10px;
      }
      .mr-close-btn {
        flex: 0 0 auto; padding: 5px 9px; border-radius: 999px;
        border: 1px solid var(--mr-border); background: var(--mr-subtle);
        color: var(--mr-text); font-size: 11px; font-weight: 700; cursor: pointer;
      }

      /* 2) 1줄 경유지 스트립 + 우측 고정 최적화/왕복 독 */
      .mr-strip-wrap {
        display: flex; align-items: center; gap: 4px; width: 100%; min-width: 0;
        background: var(--mr-subtle); border: 1px solid var(--mr-border);
        border-radius: 10px; padding: 4px 5px;
      }
      .mr-strip-track {
        display: flex; align-items: center; gap: 3px; flex: 1 1 auto; min-width: 0;
        overflow-x: auto; scrollbar-width: none; touch-action: pan-x;
      }
      .mr-strip-track::-webkit-scrollbar { display: none; }
      .mr-stop-chip {
        flex: 0 0 auto; display: inline-flex; align-items: center; gap: 3px;
        height: 26px; padding: 0 7px; border-radius: 999px;
        background: var(--mr-surface); border: 1px solid var(--mr-border);
        font-size: 11px; font-weight: 700; color: var(--mr-text); white-space: nowrap;
      }
      .mr-stop-chip.home { background: #0f172a; color: #fff; border-color: #0f172a; }
      .mr-stop-name { max-width: 74px; overflow: hidden; text-overflow: ellipsis; }
      .mr-stop-x {
        border: none; background: transparent; color: #ef4444;
        font-size: 12px; font-weight: 800; padding: 0 2px; cursor: pointer; line-height: 1;
      }
      .mr-arrow { font-size: 10px; opacity: 0.55; flex: 0 0 auto; }
      .mr-strip-dock {
        flex: 0 0 auto; display: flex; align-items: center; gap: 3px;
        padding-left: 4px; border-left: 1px solid var(--mr-border);
      }
      .mr-dock-btn {
        height: 26px; padding: 0 7px; border-radius: 8px;
        border: 1px solid var(--mr-border); background: var(--mr-surface);
        color: var(--mr-text); font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap;
      }
      .mr-dock-btn.on { background: var(--mr-accent); color: #fff; border-color: var(--mr-accent); }

      /* 3) 1줄 시간 예산 바 (출발칩 + 복귀 + 일몰 + 🚻 + 하단 3px 게이지) */
      .mr-budget {
        position: relative; overflow: hidden;
        display: flex; align-items: center; justify-content: space-between; gap: 4px;
        width: 100%; min-width: 0; padding: 6px 8px 9px; border-radius: 10px;
        border: 1px solid var(--mr-border); font-size: 11px; font-weight: 700;
      }
      .mr-budget.safe { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
      .mr-budget.tight { background: #fffbeb; color: #92400e; border-color: #fde68a; }
      .mr-budget.over { background: #fef2f2; color: #991b1b; border-color: #fecaca; }
      .mr-depart-seg { display: inline-flex; gap: 2px; flex-shrink: 0; }
      .mr-dep-btn {
        padding: 2px 5px; border-radius: 6px; border: 1px solid rgba(15,23,42,0.18);
        background: rgba(255,255,255,0.8); color: #0f172a; font-size: 10.5px; font-weight: 700; cursor: pointer;
      }
      .mr-dep-btn.active { background: #0f766e; color: #fff; border-color: #0f766e; }
      .mr-budget-mid { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
      .mr-rest-pill {
        flex-shrink: 0; padding: 2px 5px; border-radius: 6px;
        background: #f59e0b; color: #fff; font-size: 10px; font-weight: 800;
      }
      .mr-gauge-bg {
        position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(15,23,42,0.1);
        display: flex;
      }
      .mr-gauge-drv { height: 100%; background: #2563eb; }
      .mr-gauge-stay { height: 100%; background: #0d9488; }

      /* 4) 탭 + 필터 칩 + 원탭 추천 묶음 */
      .mr-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; width: 100%; }
      .mr-tab {
        width: 100%; min-width: 0; padding: 6px 6px; border-radius: 9px;
        border: 1px solid var(--mr-border); background: var(--mr-subtle); color: var(--mr-text);
        font-size: 11.5px; font-weight: 700; cursor: pointer;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .mr-tab.active { background: var(--mr-accent); color: #fff; border-color: var(--mr-accent); }
      .mr-chips {
        display: flex; gap: 5px; width: 100%; overflow-x: auto; scrollbar-width: none; touch-action: pan-x;
      }
      .mr-chips::-webkit-scrollbar { display: none; }
      .mr-chip {
        flex: 0 0 auto; padding: 4px 8px; border-radius: 999px;
        border: 1px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text);
        font-size: 11px; font-weight: 600; white-space: nowrap; cursor: pointer;
      }
      .mr-chip.active { background: #1e293b; color: #fff; border-color: #1e293b; }
      .mr-chip.bundle { background: #fef3c7; color: #92400e; border-color: #fcd34d; font-weight: 700; }

      /* 5) 경유지/근처 스팟 가로 카드 (탭=지도 포커스, 버튼=+경유 추가) */
      .mr-cards {
        display: flex; gap: 7px; width: 100%; overflow-x: auto; padding: 2px 0 4px;
        scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; touch-action: pan-x;
      }
      .mr-card {
        width: 174px; min-width: 174px; max-width: 174px; flex: 0 0 auto;
        scroll-snap-align: start; padding: 8px 9px; border-radius: 11px;
        border: 1.5px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text);
        display: flex; flex-direction: column; justify-content: space-between; gap: 5px; cursor: pointer;
      }
      .mr-card.focused { border-color: var(--mr-accent); box-shadow: 0 2px 10px rgba(13,115,119,0.2); }
      .mr-card-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
      .mr-card-title { font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mr-card-badges { display: flex; gap: 3px; flex-wrap: wrap; }
      .mr-tag {
        padding: 1px 5px; border-radius: 5px; font-size: 9.5px; font-weight: 700;
        background: var(--mr-accent-soft); color: var(--mr-accent);
      }
      .mr-card-meta { font-size: 10.5px; color: var(--mr-muted); line-height: 1.3; white-space: normal; word-break: keep-all; }
      .mr-add-btn {
        width: 100%; padding: 5px 6px; border-radius: 7px; border: 1px solid var(--mr-accent);
        background: var(--mr-surface); color: var(--mr-accent); font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .mr-add-btn.added { background: var(--mr-accent); color: #fff; }

      /* 6) 하단 단일 CTA 바 (Google 길안내 + 날짜 저장 + 카톡 복사) */
      .mr-footer { display: flex; align-items: center; gap: 5px; width: 100%; min-width: 0; }
      .mr-nav-btn {
        flex: 1 1 auto; min-width: 0; padding: 9px 8px; border-radius: 10px;
        background: #1a73e8; color: #fff !important; text-decoration: none;
        font-size: 12px; font-weight: 700; text-align: center;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .mr-act-btn {
        flex: 0 0 auto; padding: 9px 9px; border-radius: 10px;
        border: 1px solid var(--mr-border); background: var(--mr-surface); color: var(--mr-text);
        font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap;
      }
      .mr-act-btn.kakao { background: #fee500; color: #191919; border-color: #facc15; }

      /* 지도 핀 + 펄스 하이라이트 */
      .mr-pin {
        position: relative; width: 24px; height: 24px; border-radius: 999px;
        display: flex; align-items: center; justify-content: center;
        font-size: 11px; font-weight: 800; color: #fff;
        border: 2px solid #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.32);
      }
      .mr-pin.pulse::after {
        content: ''; position: absolute; inset: -6px; border-radius: 999px;
        border: 3px solid #f59e0b; animation: mrPulse 1.2s ease-out infinite;
      }
      @keyframes mrPulse {
        0% { transform: scale(0.8); opacity: 0.9; }
        100% { transform: scale(1.7); opacity: 0; }
      }
      .mr-toast {
        position: fixed; left: 50%; bottom: 72px; transform: translateX(-50%);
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
   * 2. 바텀 시트 좌우 스와이프 지점이동 완전 차단 (캡처링 단계)
   * ----------------------------------------------------------------------- */
  function attachSwipeBlockGuard(sheetEl) {
    if (!sheetEl || sheetEl.dataset.v75SwipeBlocked === '1') return;
    sheetEl.dataset.v75SwipeBlocked = '1';

    let sx = 0, sy = 0, horiz = false;
    sheetEl.addEventListener('touchstart', (e) => {
      if (!e.touches || !e.touches.length) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      horiz = false;
      if (e.target && e.target.closest && e.target.closest('#hmap-v72-panel')) e.stopPropagation();
    }, { capture: true, passive: true });

    sheetEl.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches.length) return;
      const dx = Math.abs(e.touches[0].clientX - sx);
      const dy = Math.abs(e.touches[0].clientY - sy);
      if (dx > 10 && dx > dy) horiz = true;
      if (horiz || (e.target && e.target.closest && e.target.closest('#hmap-v72-panel'))) e.stopPropagation();
    }, { capture: true, passive: true });

    sheetEl.addEventListener('touchend', (e) => {
      if (horiz || (e.target && e.target.closest && e.target.closest('#hmap-v72-panel'))) e.stopPropagation();
      horiz = false;
    }, { capture: true, passive: true });
  }

  /* -----------------------------------------------------------------------
   * 3. 오아후 핵심 간선도로 추출기 (와이키키 동네 골목 제외, 주행순 2–3개)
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
    const NAME_FALLBACK = [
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
    const ARTERIALS = [
      { re: /\bala moana\b/i, key: 'ART-AM', label: 'Ala Moana Blvd' },
      { re: /\bdiamond head\b/i, key: 'ART-DH', label: 'Diamond Head Rd' },
      { re: /\bkapiolani\b/i, key: 'ART-KP', label: 'Kapiʻolani Blvd' },
      { re: /\bkalakaua\b/i, key: 'ART-KK', label: 'Kalākaua Ave' }
    ];
    const WAIKIKI_EXCLUDE = /\b(kaneloa|paoakalani|paokalani|ala wai|mccully|kuhio|ohua|liliuokalani|uluniu|nahua|lewers|seaside|kapahulu|lemon|date)\b/i;
    const norm = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ʻ‘’'`]/g, '').trim();

    const roadMap = new Map();
    let totalDist = 0, stepIdx = 0;

    legs.forEach((leg) => {
      (leg && leg.steps ? leg.steps : []).forEach((st) => {
        const dist = Number(st.distance) || 0;
        totalDist += dist;
        stepIdx += 1;
        if (dist <= 0) return;

        const rawRef = st.ref || '';
        const normName = norm(st.name || '');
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
          for (const rule of NAME_FALLBACK) {
            if (rule.re.test(normName)) {
              info = { key: rule.key, label: (rule.tier === 1 ? INTERSTATES[rule.key] : STATE_HWYS[rule.key]) || rule.key, tier: rule.tier };
              break;
            }
          }
        }
        if (!info && normName && !WAIKIKI_EXCLUDE.test(normName)) {
          for (const art of ARTERIALS) {
            if (art.re.test(normName)) { info = { key: art.key, label: art.label, tier: 3 }; break; }
          }
        }
        if (!info) return;

        const e = roadMap.get(info.key) || { ...info, distance: 0, wPos: 0, kahekili: 0, kam: 0 };
        e.distance += dist;
        e.wPos += stepIdx * dist;
        if (info.key === 'HI-83') {
          if (/kahekili/i.test(normName)) e.kahekili += dist;
          else if (/kamehameha/i.test(normName)) e.kam += dist;
        }
        roadMap.set(info.key, e);
      });
    });

    if (roadMap.has('HI-83')) {
      const h83 = roadMap.get('HI-83');
      if (h83.kahekili > 0 || h83.kam > 0) {
        h83.label = h83.kahekili >= h83.kam ? 'HI-83 Kahekili' : 'HI-83 Kamehameha';
      }
    }

    const W = { 1: 3.0, 2: 2.5, 3: 1.0 };
    const minD = Math.min(350, totalDist * 0.04);
    const cands = Array.from(roadMap.values())
      .filter((x) => x.distance >= minD)
      .map((x) => ({ ...x, score: x.distance * (W[x.tier] || 1), avgPos: x.wPos / x.distance }));

    const hwys = cands.filter((x) => x.tier <= 2).sort((a, b) => b.score - a.score);
    const chosen = (hwys.length ? hwys : cands.sort((a, b) => b.score - a.score)).slice(0, limit);
    return chosen.sort((a, b) => a.avgPos - b.avgPos).map((x) => x.label);
  }

  /* -----------------------------------------------------------------------
   * 4. Polyline 디코더 + OSRM 라우팅 (AbortController 경합 방어 + 캐시)
   * ----------------------------------------------------------------------- */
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
    try {
      const obj = JSON.parse(global.localStorage.getItem(key) || 'null');
      return obj && obj.encodedPath ? obj : null;
    } catch (_) { return null; }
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
        legs: cached.legs || [],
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
      if (externalSignal && ctrl) {
        externalSignal.addEventListener('abort', () => ctrl.abort(), { once: true });
      }

      try {
        const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
        if (timer) clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (data && data.code === 'Ok' && data.routes && data.routes[0]) {
            const r = data.routes[0];
            const roads = extractMajorOahuRoads(r.legs, 3);
            const legs = (r.legs || []).map((leg, i) => ({
              index: i,
              from: stops[i] ? stops[i].name : `#${i + 1}`,
              to: stops[i + 1] ? stops[i + 1].name : `#${i + 2}`,
              distanceM: Math.round(leg.distance),
              driveMin: Math.max(1, Math.round(leg.duration / 60))
            }));
            const payload = {
              encodedPath: r.geometry,
              legs,
              roads,
              totalDistM: Math.round(r.distance),
              totalDurSec: Math.round(r.duration)
            };
            writeCache(cacheKey, payload);
            return { coords: decodePolyline(r.geometry, 5), ...payload, isRealRoad: true };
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
      estLegs.push({ index: i, from: stops[i].name, to: stops[i + 1].name, distanceM: Math.round(d), driveMin: Math.max(2, Math.round((d / 1000) * 1.45)) });
    }
    return {
      coords: stops.map((s) => [s.lat, s.lng]),
      legs: estLegs,
      roads: [],
      totalDistM: Math.round(estDistM),
      totalDurSec: Math.round((estDistM / 1000) * 88),
      isRealRoad: false
    };
  }

  /* -----------------------------------------------------------------------
   * 5. 공간 연산: 산맥 능선 교차 차단(12km 확장) + 4인 가족 추천 스코어링 + 순서 최적화
   * ----------------------------------------------------------------------- */
  function haversineM(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function ccw(A, B, C) {
    return (C[1] - A[1]) * (B[0] - A[0]) > (B[1] - A[1]) * (C[0] - A[0]);
  }
  function segIntersect(A, B, C, D) {
    return ccw(A, C, D) !== ccw(B, C, D) && ccw(A, B, C) !== ccw(A, B, D);
  }
  function crossesMountainBarrier(pA, pB) {
    for (const ridge of Object.values(BARRIER_RIDGES)) {
      for (let i = 0; i < ridge.length - 1; i++) {
        if (segIntersect(pA, pB, ridge[i], ridge[i + 1])) return true;
      }
    }
    return false;
  }

  function projectOahu(lat, lng) {
    return { x: (lng - OAHU_REF_LNG) * M_PER_LNG, y: (lat - OAHU_REF_LAT) * M_PER_LAT };
  }

  function buildRouteIndex(routeCoords) {
    const pts = routeCoords.map(([lat, lng]) => projectOahu(lat, lng));
    const cumDist = new Float64Array(pts.length);
    const segLen = new Float64Array(Math.max(0, pts.length - 1));
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < pts.length; i++) {
      const { x, y } = pts[i];
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (i > 0) {
        segLen[i - 1] = Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y);
        cumDist[i] = cumDist[i - 1] + segLen[i - 1];
      }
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
    // 비선형 우회/이동 패널티
    const m1 = Math.min(mins, 3), m2 = Math.max(0, Math.min(mins - 3, 5)), m3 = Math.max(0, mins - 8);
    score -= (mode === 'corridor' ? (m1 * 2 + m2 * 4 + m3 * 7) : (m1 * 1.5 + m2 * 3 + m3 * 5));

    if (mode === 'corridor') {
      if (sp.side === 'right') { score += 14; tags.push('우회전'); }
      else score -= 10;
    }

    const catBase = { explore: 14, dining: 15, quickStop: 13, mart: 10, momKids: 14, parking: 8 };
    score += catBase[sp.cat] || 6;

    if (['S', 'A'].includes(sp.restroomGrade)) { score += 14; tags.push(`화장실 ${sp.restroomGrade}`); }
    if (sp.shower) { score += 5; tags.push('샤워'); }

    if (selectedCats.has(sp.cat)) {
      score -= 8;
    } else if (['dining', 'mart', 'quickStop'].includes(sp.cat)) {
      score += 15;
      tags.push('일정 보완');
    }

    return { ...sp, score: Math.max(0, Math.min(100, Math.round(score))), tags: tags.slice(0, 2) };
  }

  function findSmartCandidates(routeCoords, tailPlace, excludeIds, catFilter, selectedCats) {
    const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
    if (!placesObj || !routeCoords || routeCoords.length < 2) return { corridor: [], nearby: [] };

    const idx = buildRouteIndex(routeCoords);
    const CORRIDOR_R = 1400;
    const NEARBY_R = 12000; // 5km → 12km(차 약 18분 이내) 확장 + 코올라우/와이아나에 산맥 교차 차단
    const startCutoffM = idx.totalDistM > 6000 ? 2500 : 800;
    const corridor = [];
    const nearby = [];

    Object.keys(placesObj).forEach((id) => {
      if (excludeIds.has(id)) return;
      const pl = placesObj[id];
      if (!pl || typeof pl.lat !== 'number' || typeof pl.lng !== 'number') return;
      if (!matchesCat(pl, catFilter)) return;

      const distFromHome = haversineM(HOME_ANCHOR.lat, HOME_ANCHOR.lng, pl.lat, pl.lng);
      if (distFromHome <= startCutoffM) return; // 숙소 인근 2.5km 중복 제외

      // 1) 목적지/마지막 지점 기준 12km 확장 근처 스팟 (산맥 너머 오탐 차단)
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

      // 2) 가는 길 경유지 (실제 도로선 양옆 1.4km 이내)
      const p = projectOahu(pl.lat, pl.lng);
      if (p.x < idx.bbox.minX - CORRIDOR_R || p.x > idx.bbox.maxX + CORRIDOR_R ||
          p.y < idx.bbox.minY - CORRIDOR_R || p.y > idx.bbox.maxY + CORRIDOR_R) return;

      let bestSq = CORRIDOR_R * CORRIDOR_R, bestAlong = 0, bestCross = 0, found = false;
      for (let i = 0; i < idx.pts.length - 1; i++) {
        const a = idx.pts[i], b = idx.pts[i + 1];
        const abx = b.x - a.x, aby = b.y - a.y;
        const lenSq = abx * abx + aby * aby;
        let t = lenSq > 1e-6 ? ((p.x - a.x) * abx + (p.y - a.y) * aby) / lenSq : 0;
        if (t < 0) t = 0; else if (t > 1) t = 1;
        const dx = p.x - (a.x + t * abx), dy = p.y - (a.y + t * aby);
        const dSq = dx * dx + dy * dy;
        if (dSq <= bestSq) {
          bestSq = dSq;
          bestAlong = idx.cumDist[i] + t * idx.segLen[i];
          bestCross = abx * (p.y - a.y) - aby * (p.x - a.x);
          found = true;
        }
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

  // 경유지 최적 순서 정렬 (출발지 고정 Nearest-Neighbor)
  function optimizeStopOrder(stops) {
    if (stops.length <= 2) return stops;
    const rem = [...stops];
    const ordered = [];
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
   * 6. 1줄 시간 예산 바 계산 + 카톡 공유 텍스트 + 날짜별 코스 저장소
   * ----------------------------------------------------------------------- */
  function evaluateTimeBudget(departMin, legs, stopCount, isRoundTrip) {
    const legMins = (legs && legs.length) ? legs.map((l) => l.driveMin || 15) : [30];
    const oneWayDrive = legMins.reduce((a, b) => a + b, 0);
    const totalDrive = isRoundTrip ? oneWayDrive : oneWayDrive * 2; // 일몰 체크는 항상 귀가 기준
    const maxStretchMin = Math.max(...legMins);
    const dwellMin = stopCount * 55; // 스팟당 평균 55분 체류
    const bufferMin = stopCount * 10; // 주차·카시트 버퍼
    const totalMin = totalDrive + dwellMin + bufferMin;
    const retMin = departMin + totalMin;
    const margin = SUNSET_MIN - retMin;
    const avail = Math.max(60, SUNSET_MIN - departMin);

    const hh = String(Math.floor(retMin / 60) % 24).padStart(2, '0');
    const mm = String(retMin % 60).padStart(2, '0');

    let status = { cls: 'safe', label: '여유 ☀️' };
    if (margin < 0) status = { cls: 'over', label: '초과 🌅' };
    else if (margin < 60) status = { cls: 'tight', label: '빠듯 ⚠️' };

    return {
      returnText: `${hh}:${mm}`,
      totalDrive,
      dwellMin,
      status,
      driveRatio: Math.min(100, Math.round((totalDrive / avail) * 100)),
      stayRatio: Math.min(100, Math.round(((dwellMin + bufferMin) / avail) * 100)),
      maxStretchMin,
      needsRestroom: maxStretchMin >= 40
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
    const lines = [
      `🌴 [Aloha 2026] ${course.dateTag || '후보'} 드라이브 코스`,
      `📍 ${course.stops.map((s) => s.name).join(' → ')}`,
      '',
      '🗺️ 이동 순서',
      `  출발. 🏠 숙소(Aston Sunset)`,
      ...course.stops.map((s, i) => `  ${i + 1}. ${s.name}`),
      ...(course.roundTrip ? ['  복귀. 🏠 숙소(Aston Sunset)'] : []),
      '',
      `🚗 ${course.roundTrip ? '왕복' : '편도'} 주행: 약 ${fmtMin(course.driveMin)} · ${course.distKm}km`,
      `🌅 ${course.departText} 출발 → 복귀 약 ${course.returnText} (${course.statusLabel})`,
      '',
      '🧭 구글맵 전체 경로 열기',
      course.gmapsUrl
    ];
    return lines.join('\n');
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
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
   * 7. Leaflet 맵 캡처 + 양방향 핀/카드 동기화 + Map-First 패닝
   * ----------------------------------------------------------------------- */
  let _leafletMap = null;
  let _overlayGroup = null;
  let _hookInstalled = false;
  let _fetchCtrl = null;
  let _spotMarkers = new Map();

  const state = {
    active: false,
    stops: [],            // 사용자가 조립한 목적지/경유지 배열 (숙소 제외, 최소 1개)
    tripMode: 'round',    // 'round' | 'oneway'
    departMin: 540,       // 480(08:00) | 540(09:00) | 600(10:00)
    activeTab: 'corridor',
    catFilter: 'explore',
    focusedSpotId: null,
    showDateTray: false,
    corridorSpots: [],
    nearbySpots: [],
    lastRoute: null,
    sheetEl: null,
    hiddenNodes: []
  };

  function panToVisibleTopHalf(latlng) {
    if (!_leafletMap || !global.L) return;
    const isPc = global.innerWidth >= 900;
    const z = Math.max(_leafletMap.getZoom(), 13);
    if (isPc) {
      _leafletMap.panTo(latlng, { animate: true });
      return;
    }
    const sz = _leafletMap.getSize();
    const dockH = state.sheetEl ? state.sheetEl.getBoundingClientRect().height : global.innerHeight * 0.48;
    const topInset = 100;
    const visibleCenterY = topInset + Math.max(60, (sz.y - topInset - dockH) / 2);
    const offsetY = (sz.y / 2) - visibleCenterY;
    const pt = _leafletMap.project(latlng, z);
    _leafletMap.setView(_leafletMap.unproject(global.L.point(pt.x, pt.y + offsetY), z), z, { animate: true, duration: 0.38 });
  }

  function clearV75Overlay() {
    if (_fetchCtrl) { try { _fetchCtrl.abort(); } catch (_) {} _fetchCtrl = null; }
    if (_overlayGroup) { try { _overlayGroup.clearLayers(); } catch (_) {} }
    _spotMarkers.clear();
    // 숨겼던 기존 시트 요소 복원
    state.hiddenNodes.forEach((el) => el.classList.remove('hmap-v75-hidden'));
    state.hiddenNodes = [];
    if (state.sheetEl) state.sheetEl.classList.remove('hmap-v75-sheet-planner');
    state.active = false;
    state.focusedSpotId = null;
    state.showDateTray = false;
  }

  function drawOverlayOnMap(fullStops, routeRes, highlightSpots, panelEl) {
    if (!_leafletMap || !global.L) return;
    if (!_overlayGroup) _overlayGroup = global.L.layerGroup().addTo(_leafletMap);
    _overlayGroup.clearLayers();
    _spotMarkers.clear();

    const L = global.L;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const isReal = routeRes && routeRes.isRealRoad;
    const coords = (routeRes && routeRes.coords) || fullStops.map((s) => [s.lat, s.lng]);

    L.polyline(coords, {
      color: isDark ? '#0f172a' : '#ffffff', weight: 8, opacity: 0.92, lineCap: 'round', lineJoin: 'round', _v72Upgraded: true
    }).addTo(_overlayGroup);

    const inner = L.polyline(coords, {
      color: isReal ? (isDark ? '#38bdf8' : '#0d7377') : '#64748b',
      weight: 5, opacity: 0.96, dashArray: isReal ? null : '6, 8', lineCap: 'round', lineJoin: 'round', _v72Upgraded: true
    }).addTo(_overlayGroup);

    // 숙소 + 조립된 경유지 마커
    const uniqueStops = [HOME_ANCHOR, ...state.stops];
    uniqueStops.forEach((st, idx) => {
      const isHome = idx === 0;
      const bg = isHome ? '#0f172a' : (idx === uniqueStops.length - 1 ? '#dc2626' : '#0d7377');
      const icon = L.divIcon({
        className: '',
        html: `<div class="mr-pin" style="background:${bg}">${isHome ? '🏠' : idx}</div>`,
        iconSize: [24, 24], iconAnchor: [12, 12]
      });
      L.marker([st.lat, st.lng], { icon, zIndexOffset: 500 })
        .bindTooltip(st.name, { direction: 'top', offset: [0, -10] })
        .addTo(_overlayGroup);
    });

    // 가는 길(주황) / 근처(보라) 스팟 양방향 인터랙션 핀
    (highlightSpots || []).slice(0, 10).forEach((sp) => {
      const isFocused = state.focusedSpotId === sp.id;
      const color = state.activeTab === 'corridor' ? '#f59e0b' : '#7c3aed';
      const icon = L.divIcon({
        className: '',
        html: `<div class="mr-pin ${isFocused ? 'pulse' : ''}" style="background:${color};width:20px;height:20px;font-size:10px;">★</div>`,
        iconSize: [20, 20], iconAnchor: [10, 10]
      });
      const mk = L.marker([sp.lat, sp.lng], { icon, zIndexOffset: isFocused ? 900 : 200 }).addTo(_overlayGroup);
      mk.bindTooltip(`${sp.name} (${sp.extraMin ? `+${sp.extraMin}분` : `차 ${sp.driveMin}분`})`, { direction: 'top', offset: [0, -8] });
      mk.on('click', (ev) => {
        L.DomEvent.stopPropagation(ev);
        state.focusedSpotId = sp.id;
        panToVisibleTopHalf([sp.lat, sp.lng]);
        const card = panelEl && panelEl.querySelector(`[data-card-id="${sp.id}"]`);
        if (card) {
          panelEl.querySelectorAll('.mr-card.focused').forEach((c) => c.classList.remove('focused'));
          card.classList.add('focused');
          card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
      _spotMarkers.set(sp.id, mk);
    });

    // Map-First 상단 50% 가시 영역에 경로 전체 자동 정렬
    if (!state.focusedSpotId) {
      try {
        const isPc = global.innerWidth >= 900;
        const dockH = state.sheetEl ? Math.round(state.sheetEl.getBoundingClientRect().height) : Math.round(global.innerHeight * 0.48);
        _leafletMap.fitBounds(inner.getBounds(), {
          paddingTopLeft: isPc ? [420, 48] : [24, 68],
          paddingBottomRight: [24, isPc ? 48 : dockH + 20],
          maxZoom: 14
        });
      } catch (_) {}
    }
  }

  function installLeafletHooks() {
    if (_hookInstalled || !global.L) return false;
    const L = global.L;

    if (typeof L.map === 'function') {
      const origMap = L.map;
      L.map = function () {
        const m = origMap.apply(this, arguments);
        _leafletMap = m;
        return m;
      };
    }

    if (typeof L.polyline === 'function') {
      const origPoly = L.polyline;
      L.polyline = function (latlngs, options) {
        const poly = origPoly.call(this, latlngs, options);
        try {
          const opts = options || {};
          if (!opts._v72Upgraded && Array.isArray(latlngs) && latlngs.length >= 2 && latlngs.length <= 25) {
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
    }

    _hookInstalled = true;
    return true;
  }

  /* -----------------------------------------------------------------------
   * 8. Map-First 플래너 도크 렌더링 & 인터랙션
   * ----------------------------------------------------------------------- */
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
    const nodes = sheetEl.querySelectorAll('div, p, span');
    for (const el of nodes) {
      if (el.children.length > 0) continue;
      const txt = (el.textContent || '').trim();
      const m = txt.match(/내\s*위치\s*([\d.,]+)\s*km/);
      if (m && parseFloat(m[1].replace(/,/g, '')) > 150) {
        const dM = haversineM(HOME_ANCHOR.lat, HOME_ANCHOR.lng, place.lat, place.lng) * 1.28;
        el.textContent = `🏠 숙소 기준 약 ${(dM / 1000).toFixed(1)}km · 차량 약 ${Math.max(2, Math.round((dM / 1000) * 1.45))}분`;
        break;
      }
    }
  }

  async function renderPlannerDock(panelEl, triggerEl) {
    if (!panelEl || !state.stops.length) return;
    if (_fetchCtrl) { try { _fetchCtrl.abort(); } catch (_) {} }
    _fetchCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;

    const isRound = state.tripMode === 'round';
    const fullStops = isRound ? [HOME_ANCHOR, ...state.stops, HOME_ANCHOR] : [HOME_ANCHOR, ...state.stops];

    panelEl.innerHTML = `<div style="padding:14px;text-align:center;opacity:0.7;">🛣️ 실제 도로 · 핵심 간선 · 주변 스팟 계산 중...</div>`;

    const routeRes = await resolveRealRoadRoute(fullStops, 'driving', _fetchCtrl ? _fetchCtrl.signal : undefined);
    if (_fetchCtrl && _fetchCtrl.signal.aborted) return;
    state.lastRoute = routeRes;

    const excludeIds = new Set([HOME_ANCHOR.id, ...state.stops.map((s) => s.id)]);
    const selectedCats = new Set(state.stops.map((s) => s.cat || 'explore'));
    const tailStop = state.stops[state.stops.length - 1];
    const found = findSmartCandidates(routeRes.coords, tailStop, excludeIds, state.catFilter, selectedCats);
    state.corridorSpots = found.corridor;
    state.nearbySpots = found.nearby;

    const activeList = state.activeTab === 'corridor' ? found.corridor : found.nearby;
    drawOverlayOnMap(fullStops, routeRes, activeList, panelEl);

    const km = (routeRes.totalDistM / 1000).toFixed(1);
    const durMin = Math.max(1, Math.round(routeRes.totalDurSec / 60));
    const budget = evaluateTimeBudget(state.departMin, routeRes.legs, state.stops.length, isRound);
    const gmapsUrl = buildGoogleMapsUrl(state.stops, isRound);
    const savedList = loadCourses();

    // 원탭 추천 묶음 후보 (현재 스팟 1개일 때 상위 추천 2곳 자동 제안)
    const bundlePicks = [...found.nearby, ...found.corridor].filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i).slice(0, 2);

    const roadsHtml = (routeRes.roads && routeRes.roads.length)
      ? routeRes.roads.map((r) => `<span class="mr-road-tag">${r}</span>`).join('<span class="mr-arrow">→</span>')
      : `<span class="mr-road-tag">${isRound ? '왕복' : '편도'} ${km}km</span>`;

    const stripChipsHtml = [
      `<span class="mr-stop-chip home">🏠 숙소</span>`,
      ...state.stops.map((s, i) => `
        <span class="mr-arrow">→</span>
        <span class="mr-stop-chip" data-focus-stop="${s.id}">
          <span>${i + 1}.</span><span class="mr-stop-name" title="${s.name}">${s.name}</span>
          ${state.stops.length > 1 ? `<button type="button" class="mr-stop-x" data-rm-stop="${s.id}" aria-label="제거">×</button>` : ''}
        </span>
      `),
      ...(isRound ? [`<span class="mr-arrow">→</span><span class="mr-stop-chip" style="opacity:0.65;">↩숙소</span>`] : [])
    ].join('');

    const cardsHtml = activeList.length
      ? activeList.map((sp) => {
          const isFocused = state.focusedSpotId === sp.id;
          const meta = state.activeTab === 'corridor'
            ? `우회 +${sp.extraMin}분 · ${sp.side === 'right' ? '우측 진입' : '반대 차선'}`
            : `차 약 ${sp.driveMin}분 · ${(sp.distM / 1000).toFixed(1)}km`;
          return `
            <div class="mr-card ${isFocused ? 'focused' : ''}" data-card-id="${sp.id}">
              <div>
                <div class="mr-card-title" title="${sp.name}">${sp.name}</div>
                <div class="mr-card-badges" style="margin-top:3px;">
                  ${(sp.tags || []).map((t) => `<span class="mr-tag">${t}</span>`).join('')}
                </div>
                <div class="mr-card-meta" style="margin-top:3px;">${meta}</div>
              </div>
              <button type="button" class="mr-add-btn" data-add-stop="${sp.id}">+ 경유 담기</button>
            </div>
          `;
        }).join('')
      : `<div style="padding:10px;opacity:0.7;font-size:11px;">조건에 맞는 스팟이 없습니다. [전체] 필터를 눌러보세요.</div>`;

    panelEl.innerHTML = `
      <!-- 1. 콤팩트 헤더 -->
      <div class="mr-head">
        <div class="mr-head-left">
          <div class="mr-head-title">${state.stops[0].name}${state.stops.length > 1 ? ` 외 ${state.stops.length - 1}곳` : ''} · ${km}km (${durMin}분)</div>
          <div class="mr-head-roads">${roadsHtml}</div>
        </div>
        <button type="button" class="mr-close-btn" id="mr-close-planner">✕ 닫기</button>
      </div>

      <!-- 2. 1줄 경유지 스트립 + 순서 최적화 / 왕복 토글 -->
      <div class="mr-strip-wrap">
        <div class="mr-strip-track">${stripChipsHtml}</div>
        <div class="mr-strip-dock">
          ${state.stops.length >= 2 ? `<button type="button" class="mr-dock-btn" id="mr-opt-order" title="최적 순서 정렬">⇅</button>` : ''}
          <button type="button" class="mr-dock-btn ${isRound ? 'on' : ''}" id="mr-toggle-round">${isRound ? '⇄왕복' : '→편도'}</button>
        </div>
      </div>

      <!-- 3. 1줄 시간 예산 바 -->
      <div class="mr-budget ${budget.status.cls}">
        <div class="mr-depart-seg">
          ${[[480, '08시'], [540, '09시'], [600, '10시']].map(([m, lbl]) => `
            <button type="button" class="mr-dep-btn ${state.departMin === m ? 'active' : ''}" data-dep="${m}">${lbl}</button>
          `).join('')}
        </div>
        <div class="mr-budget-mid">복귀 <strong>${budget.returnText}</strong> · ${budget.status.label}</div>
        ${budget.needsRestroom ? `<span class="mr-rest-pill" title="40분 이상 연속주행 유아 화장실 체크">🚻${budget.maxStretchMin}m</span>` : ''}
        <div class="mr-gauge-bg">
          <div class="mr-gauge-drv" style="width:${budget.driveRatio}%"></div>
          <div class="mr-gauge-stay" style="width:${Math.min(100 - budget.driveRatio, budget.stayRatio)}%"></div>
        </div>
      </div>

      <!-- 4. 탭 + 카테고리 필터 + 원탭 추천 묶음 -->
      <div class="mr-tabs">
        <button type="button" class="mr-tab ${state.activeTab === 'corridor' ? 'active' : ''}" data-tab="corridor">🛣️ 가는 길 (${found.corridor.length})</button>
        <button type="button" class="mr-tab ${state.activeTab === 'nearby' ? 'active' : ''}" data-tab="nearby">📍 근처 20분 (${found.nearby.length})</button>
      </div>

      <div class="mr-chips">
        ${bundlePicks.length >= 1 && state.stops.length === 1 ? `
          <button type="button" class="mr-chip bundle" id="mr-apply-bundle">✨ 추천 묶음 (+${bundlePicks.length}곳)</button>
        ` : ''}
        ${[['explore', '🌴 탐험'], ['food', '🍽️ 맛집·마트'], ['utility', '🚽 화장실·주차'], ['all', '전체']].map(([k, lbl]) => `
          <button type="button" class="mr-chip ${state.catFilter === k ? 'active' : ''}" data-cat="${k}">${lbl}</button>
        `).join('')}
      </div>

      <!-- 5. 추천 스팟 가로 카드 -->
      <div class="mr-cards">${cardsHtml}</div>

      <!-- 6. 날짜 선택 트레이 (저장 버튼 누를 때만 1줄 표시) -->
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

      <!-- 7. 하단 단일 CTA 바 -->
      <div class="mr-footer">
        <a class="mr-nav-btn" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">Google 길안내 (${state.stops.length + 1}곳) ↗</a>
        <button type="button" class="mr-act-btn" id="mr-toggle-save">⭐ 저장</button>
        <button type="button" class="mr-act-btn kakao" id="mr-copy-kakao">💬 카톡</button>
      </div>
    `;

    // 이벤트 바인딩
    panelEl.querySelector('#mr-close-planner')?.addEventListener('click', () => {
      clearV75Overlay();
      panelEl.style.display = 'none';
      if (triggerEl) triggerEl.style.display = 'flex';
    });

    panelEl.querySelector('#mr-toggle-round')?.addEventListener('click', () => {
      state.tripMode = state.tripMode === 'round' ? 'oneway' : 'round';
      renderPlannerDock(panelEl, triggerEl);
    });

    panelEl.querySelector('#mr-opt-order')?.addEventListener('click', () => {
      state.stops = optimizeStopOrder(state.stops);
      showMiniToast('⇅ 숙소 기준 최적 순서로 정렬했습니다');
      renderPlannerDock(panelEl, triggerEl);
    });

    panelEl.querySelectorAll('[data-dep]').forEach((b) => {
      b.addEventListener('click', () => {
        state.departMin = Number(b.getAttribute('data-dep'));
        renderPlannerDock(panelEl, triggerEl);
      });
    });

    panelEl.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        state.activeTab = b.getAttribute('data-tab');
        state.focusedSpotId = null;
        renderPlannerDock(panelEl, triggerEl);
      });
    });

    panelEl.querySelectorAll('[data-cat]').forEach((b) => {
      b.addEventListener('click', () => {
        state.catFilter = b.getAttribute('data-cat');
        renderPlannerDock(panelEl, triggerEl);
      });
    });

    panelEl.querySelector('#mr-apply-bundle')?.addEventListener('click', () => {
      bundlePicks.forEach((p) => {
        if (!state.stops.some((s) => s.id === p.id)) state.stops.push(p);
      });
      state.stops = optimizeStopOrder(state.stops);
      showMiniToast(`✨ 추천 묶음 ${bundlePicks.length}곳을 추가했습니다`);
      renderPlannerDock(panelEl, triggerEl);
    });

    // 경유지 칩 삭제 / 포커스
    panelEl.querySelectorAll('[data-rm-stop]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = b.getAttribute('data-rm-stop');
        if (state.stops.length <= 1) return;
        state.stops = state.stops.filter((s) => s.id !== id);
        renderPlannerDock(panelEl, triggerEl);
      });
    });

    panelEl.querySelectorAll('[data-focus-stop]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-focus-stop');
        const st = state.stops.find((s) => s.id === id);
        if (st) panToVisibleTopHalf([st.lat, st.lng]);
      });
    });

    // 카드 본체 탭 → 지도 포커스 & 펄스 / [+ 경유 담기] → 즉시 추가
    panelEl.querySelectorAll('[data-card-id]').forEach((card) => {
      card.addEventListener('click', (e) => {
        const id = card.getAttribute('data-card-id');
        const addBtn = e.target.closest('[data-add-stop]');
        const sp = activeList.find((x) => x.id === id);
        if (!sp) return;

        if (addBtn) {
          e.stopPropagation();
          if (!state.stops.some((s) => s.id === sp.id)) {
            state.stops.push(sp);
            state.focusedSpotId = null;
            showMiniToast(`+ "${sp.name}" 경유지에 담았습니다`);
            renderPlannerDock(panelEl, triggerEl);
          }
          return;
        }

        // 카드 본체 탭 → 지도를 해당 핀으로 이동 + 펄스 강조
        state.focusedSpotId = sp.id;
        panelEl.querySelectorAll('.mr-card.focused').forEach((c) => c.classList.remove('focused'));
        card.classList.add('focused');
        drawOverlayOnMap(fullStops, routeRes, activeList, panelEl);
        panToVisibleTopHalf([sp.lat, sp.lng]);
      });
    });

    panelEl.querySelector('#mr-toggle-save')?.addEventListener('click', () => {
      state.showDateTray = !state.showDateTray;
      renderPlannerDock(panelEl, triggerEl);
    });

    panelEl.querySelectorAll('[data-save-date]').forEach((b) => {
      b.addEventListener('click', () => {
        const dateTag = b.getAttribute('data-save-date');
        saveCourse({
          dateTag,
          stops: state.stops.map((s) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, cat: s.cat })),
          roundTrip: isRound,
          driveMin: durMin,
          distKm: km,
          departText: `${String(Math.floor(state.departMin / 60)).padStart(2, '0')}:00`,
          returnText: budget.returnText,
          statusLabel: budget.status.label,
          gmapsUrl
        });
        state.showDateTray = false;
        showMiniToast(`⭐ ${dateTag} 코스로 저장되었습니다`);
        renderPlannerDock(panelEl, triggerEl);
      });
    });

    panelEl.querySelectorAll('[data-load-course]').forEach((b) => {
      b.addEventListener('click', () => {
        const cid = b.getAttribute('data-load-course');
        const foundC = loadCourses().find((c) => c.id === cid);
        if (foundC && foundC.stops && foundC.stops.length) {
          state.stops = foundC.stops;
          state.tripMode = foundC.roundTrip === false ? 'oneway' : 'round';
          showMiniToast(`⭐ ${foundC.dateTag} 저장 코스를 불러왔습니다`);
          renderPlannerDock(panelEl, triggerEl);
        }
      });
    });

    panelEl.querySelector('#mr-copy-kakao')?.addEventListener('click', () => {
      const txt = buildKakaoCourseText({
        dateTag: '하와이',
        stops: state.stops,
        roundTrip: isRound,
        driveMin: durMin,
        distKm: km,
        departText: `${String(Math.floor(state.departMin / 60)).padStart(2, '0')}:00`,
        returnText: budget.returnText,
        statusLabel: budget.status.label,
        gmapsUrl
      });
      copyToClipboard(txt).then(() => showMiniToast('💬 카톡 공유용 코스 텍스트 복사 완료!'));
    });
  }

  function enhanceBottomSheetIfPresent() {
    const buttons = Array.from(document.querySelectorAll('button, a'));
    const shareBtn = buttons.find((el) => /공유복사/.test(el.textContent || ''));
    if (!shareBtn) {
      if (state.active) clearV75Overlay();
      return;
    }

    const sheetEl = shareBtn.closest('[class*="sheet"], [class*="card"], [id*="sheet"], [id*="card"]') || shareBtn.parentElement.parentElement;
    if (!sheetEl) return;

    injectStyles();
    attachSwipeBlockGuard(sheetEl);

    const heading = sheetEl.querySelector('h2, h3, h4, [class*="title"], strong');
    const titleText = heading ? (heading.textContent || '').trim() : '';
    const place = matchPlaceByTitle(titleText);
    if (!place) return;

    fixKoreaDistanceText(sheetEl, place);

    if (state.active && state.stops[0] && state.stops[0].id !== place.id && !sheetEl.querySelector('#hmap-v72-panel')) {
      clearV75Overlay();
    }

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
      state.sheetEl = sheetEl;
      state.stops = [place];
      state.focusedSpotId = null;
      state.showDateTray = false;

      // Map-First 50/50 모드: 기존 중복 UI(제목·Google/Waze/공유복사 등) 일시 숨김 → 220px 확보!
      state.hiddenNodes = [];
      Array.from(sheetEl.children).forEach((child) => {
        if (child !== panel && !child.contains(panel)) {
          child.classList.add('hmap-v75-hidden');
          state.hiddenNodes.push(child);
        }
      });
      sheetEl.classList.add('hmap-v75-sheet-planner');
      trigger.style.display = 'none';
      panel.style.display = 'flex';
      renderPlannerDock(panel, trigger);
    });
  }

  const _leafletWatch = setInterval(() => {
    if (installLeafletHooks()) clearInterval(_leafletWatch);
  }, 350);
  setTimeout(() => clearInterval(_leafletWatch), 30000);

  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    let _raf = null;
    const obs = new MutationObserver(() => {
      if (_raf) return;
      _raf = requestAnimationFrame(() => {
        _raf = null;
        enhanceBottomSheetIfPresent();
      });
    });
    const startObs = () => { if (document.body) obs.observe(document.body, { childList: true, subtree: true }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startObs);
    else startObs();
  }

  global.HawaiiRoadEngine = Object.freeze({
    VERSION: VER,
    HOME_ANCHOR,
    extractMajorOahuRoads,
    decodePolyline,
    resolveRealRoadRoute,
    crossesMountainBarrier,
    findSmartCandidates,
    optimizeStopOrder,
    evaluateTimeBudget,
    buildGoogleMapsUrl,
    buildKakaoCourseText,
    loadCourses,
    saveCourse,
    clearOverlay: clearV75Overlay
  });
})(window);
