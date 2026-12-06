/**
 * Hawaii 2026 PWA — map-routing.js (VER: v72.1)
 * Zero-Build Vanilla ES6+ / Leaflet 1.9.4 / Offline-First
 *
 * 핵심 기능:
 * 1. 기존 map-core.js(CARTO 키, referrerPolicy, __MAP_DIAG__, PC [420, pad]) 무손상 연동
 * 2. 핀 중심 1-Tap 동선 & 경유지 탐색기:
 *    - 바텀 시트(장소 상세)에 [🛣️ 가는 길 + 주변 스팟] 버튼 자동 주입
 *    - 한국 등 오아후 외 지역(150km 초과) 접속 시 숙소(Aston Sunset) 기준 거리·시간 자동 보정
 *    - 실제 OSRM 도로 경로 렌더링 + localStorage 영구 오프라인 캐시
 *    - [가는 길 경유지(경로 1km)] / [근처 유명 스팟(목적지 5km)] 2탭 + 카테고리 필터(탐험/맛집·마트/화장실·주차)
 *    - [+ 경유 추가] 원탭 시 순서 자동 삽입 + 도로 재계산 + 12월 일몰(17:55) & 40분 연속 주행 체크
 *    - [⭐ 조합 저장]으로 12/19 등 날짜별 후보 코스 저장·불러오기
 *    - 다중 경유지 포함 Google Maps 1-Tap 길안내 딥링크
 * 3. 기존 직선 L.polyline(드라이브/일정동선) 자동 실제 도로 업그레이드 훅
 */
(function (global) {
  'use strict';

  const VER = 'v72.1';
  const CACHE_PREFIX = 'hawaii_road_v72_';
  const COMBO_STORAGE_KEY = 'hawaii_v72_saved_combos';
  const CACHE_MAX = 80;
  const OSRM_BASE = 'https://router.project-osrm.org/route/v1';
  const OSRM_TIMEOUT_MS = 4200;

  // 숙소 기준 좌표 (Aston Waikiki Sunset 2510호)
  const HOME_ANCHOR = Object.freeze({
    id: 'aston_waikiki_sunset',
    name: '숙소(Aston Sunset)',
    lat: 21.274359,
    lng: -157.820539
  });

  // 오아후 국소 평면 투영 상수 (중심 위도 21.45° 기준, 오차 < 0.1%)
  const OAHU_REF_LAT = 21.45;
  const OAHU_REF_LNG = -157.95;
  const M_PER_LAT = 110740;
  const M_PER_LNG = 111320 * Math.cos((OAHU_REF_LAT * Math.PI) / 180);

  // 2026년 12월 오아후 일몰 (17:55 = 1075분, 골든아워 17:15 = 1035분)
  const DEC_SUNSET_MIN = 17 * 60 + 55;
  const DEC_GOLDEN_MIN = 17 * 60 + 15;

  /* -----------------------------------------------------------------------
   * 1. 경량 스타일 주입 (기존 Aloha 2026 틸/화이트 톤 + 다크/선모드 대응)
   * ----------------------------------------------------------------------- */
  function injectStyles() {
    if (document.getElementById('hmap-v72-style')) return;
    const style = document.createElement('style');
    style.id = 'hmap-v72-style';
    style.textContent = `
      .hmap-v72-trigger {
        width: 100%; margin-top: 8px; padding: 10px 12px; border-radius: 12px;
        border: 1.5px solid #0d7377; background: #f0fdfa; color: #0f5257;
        font-size: 13px; font-weight: 700; cursor: pointer;
        display: flex; align-items: center; justify-content: center; gap: 6px;
        transition: all 0.16s ease;
      }
      .hmap-v72-trigger.active { background: #0d7377; color: #ffffff; }
      .hmap-v72-panel {
        margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(148,163,184,0.3);
        display: flex; flex-direction: column; gap: 8px; font-size: 12px;
      }
      .hmap-v72-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
      .hmap-v72-tabs { display: flex; gap: 6px; }
      .hmap-v72-tab {
        flex: 1; padding: 7px 8px; border-radius: 10px; border: 1px solid rgba(148,163,184,0.35);
        background: rgba(148,163,184,0.1); color: inherit; font-size: 12px; font-weight: 700; cursor: pointer;
      }
      .hmap-v72-tab.active { background: #0d7377; color: #fff; border-color: #0d7377; }
      .hmap-v72-chips { display: flex; gap: 5px; overflow-x: auto; padding-bottom: 2px; scrollbar-width: none; }
      .hmap-v72-chips::-webkit-scrollbar { display: none; }
      .hmap-v72-chip {
        padding: 4px 9px; border-radius: 999px; border: 1px solid rgba(148,163,184,0.4);
        background: transparent; color: inherit; font-size: 11px; font-weight: 600;
        white-space: nowrap; cursor: pointer;
      }
      .hmap-v72-chip.active { background: #1e293b; color: #fff; border-color: #1e293b; }
      .hmap-v72-cards {
        display: flex; gap: 8px; overflow-x: auto; padding: 2px 0 4px;
        scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;
      }
      .hmap-v72-card {
        min-width: 172px; max-width: 196px; flex: 0 0 auto; scroll-snap-align: start;
        padding: 9px 10px; border-radius: 12px; border: 1px solid rgba(148,163,184,0.35);
        background: rgba(255,255,255,0.85); color: #0f172a;
        display: flex; flex-direction: column; justify-content: space-between; gap: 6px;
      }
      .hmap-v72-card-title { font-size: 12px; font-weight: 700; line-height: 1.3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .hmap-v72-card-meta { font-size: 11px; color: #475569; line-height: 1.35; }
      .hmap-v72-add-btn {
        width: 100%; padding: 6px 8px; border-radius: 8px; border: 1px solid #0d7377;
        background: #ffffff; color: #0d7377; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .hmap-v72-add-btn.added { background: #0d7377; color: #ffffff; }
      .hmap-v72-alert {
        padding: 6px 9px; border-radius: 9px; font-size: 11px; font-weight: 600; line-height: 1.35;
      }
      .hmap-v72-alert.safe { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
      .hmap-v72-alert.warn { background: #fffbeb; color: #92400e; border: 1px solid #fde68a; }
      .hmap-v72-alert.alert { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
      .hmap-v72-mini-btn {
        padding: 5px 9px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.45);
        background: transparent; color: inherit; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .hmap-v72-pin-badge {
        display: flex; align-items: center; justify-content: center;
        width: 24px; height: 24px; border-radius: 999px;
        font-size: 11px; font-weight: 800; color: #fff;
        border: 2px solid #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.32);
      }
      [data-theme="dark"] .hmap-v72-trigger { background: #134e4a; color: #ccfbf1; border-color: #2dd4bf; }
      [data-theme="dark"] .hmap-v72-trigger.active { background: #14b8a6; color: #042f2e; }
      [data-theme="dark"] .hmap-v72-card { background: #1e293b; color: #f8fafc; border-color: #334155; }
      [data-theme="dark"] .hmap-v72-card-meta { color: #cbd5e1; }
      [data-theme="dark"] .hmap-v72-add-btn { background: #0f172a; color: #5eead4; border-color: #2dd4bf; }
      [data-theme="dark"] .hmap-v72-add-btn.added { background: #14b8a6; color: #042f2e; }
      [data-theme="dark"] .hmap-v72-chip.active { background: #38bdf8; color: #0f172a; border-color: #38bdf8; }
    `;
    document.head.appendChild(style);
  }

  /* -----------------------------------------------------------------------
   * 2. Encoded Polyline 디코더 + OSRM 3-Tier 라우팅 + 오프라인 캐시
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
    const sig = stops.map((s) => `${Number(s.lat).toFixed(4)},${Number(s.lng).toFixed(4)}`).join('|');
    return `${CACHE_PREFIX}${mode}_${sig}`;
  }

  function readCache(key) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return obj && obj.encodedPath ? obj : null;
    } catch (_) { return null; }
  }

  function writeCache(key, payload) {
    try {
      const keys = Object.keys(global.localStorage).filter((k) => k.startsWith(CACHE_PREFIX));
      if (keys.length >= CACHE_MAX) {
        keys.sort();
        global.localStorage.removeItem(keys[0]);
      }
      global.localStorage.setItem(key, JSON.stringify({ ...payload, savedAt: Date.now() }));
    } catch (_) {}
  }

  async function resolveRealRoadRoute(stops, mode) {
    const travelMode = mode === 'walking' ? 'walking' : 'driving';
    if (!Array.isArray(stops) || stops.length < 2) {
      return { coords: [], legs: [], roads: [], totalDistM: 0, totalDurSec: 0, source: 'empty', isRealRoad: false };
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
        source: 'cached_osrm',
        isRealRoad: true
      };
    }

    if (typeof navigator === 'undefined' || navigator.onLine !== false) {
      const profile = travelMode === 'walking' ? 'foot' : 'driving';
      const coordStr = stops.map((s) => `${s.lng},${s.lat}`).join(';');
      const url = `${OSRM_BASE}/${profile}/${coordStr}?overview=simplified&geometries=polyline&steps=true`;
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), OSRM_TIMEOUT_MS) : null;

      try {
        const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
        if (timer) clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (data && data.code === 'Ok' && data.routes && data.routes[0]) {
            const r = data.routes[0];
            const allRoads = [];
            const legs = (r.legs || []).map((leg, idx) => {
              const rList = [];
              (leg.steps || []).forEach((st) => {
                const nm = (st.ref || st.name || '').trim();
                if (nm && nm !== '-' && rList[rList.length - 1] !== nm) {
                  rList.push(nm);
                  if (!allRoads.includes(nm) && allRoads.length < 6) allRoads.push(nm);
                }
              });
              return {
                index: idx,
                from: stops[idx] ? stops[idx].name : `#${idx + 1}`,
                to: stops[idx + 1] ? stops[idx + 1].name : `#${idx + 2}`,
                distanceM: Math.round(leg.distance),
                durationMin: Math.max(1, Math.round(leg.duration / 60)),
                roads: rList.slice(0, 3)
              };
            });
            const payload = {
              encodedPath: r.geometry,
              legs,
              roads: allRoads,
              totalDistM: Math.round(r.distance),
              totalDurSec: Math.round(r.duration)
            };
            writeCache(cacheKey, payload);
            return { coords: decodePolyline(r.geometry, 5), ...payload, source: 'live_osrm', isRealRoad: true };
          }
        }
      } catch (_) {
        if (timer) clearTimeout(timer);
      }
    }

    // 오프라인 폴백: 직선 거리 × 1.35 추정
    let estDistM = 0;
    for (let i = 0; i < stops.length - 1; i++) {
      estDistM += haversineM(stops[i].lat, stops[i].lng, stops[i + 1].lat, stops[i + 1].lng) * 1.35;
    }
    return {
      coords: stops.map((s) => [s.lat, s.lng]),
      legs: [],
      roads: [],
      totalDistM: Math.round(estDistM),
      totalDurSec: Math.round((estDistM / 1000) * 90),
      source: 'offline_fallback_geodesic',
      isRealRoad: false
    };
  }

  /* -----------------------------------------------------------------------
   * 3. 공간 연산: 오아후 평면 투영 + 경로 주변(Corridor) + 목적지 근처 스팟 탐색
   * ----------------------------------------------------------------------- */
  function haversineM(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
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

  function matchesCategoryFilter(pl, catFilter) {
    if (!catFilter || catFilter === 'all') return true;
    const c = pl.cat || '';
    if (catFilter === 'explore') return ['explore', 'quickStop', 'momKids', 'event'].includes(c);
    if (catFilter === 'food') return ['dining', 'mart'].includes(c);
    if (catFilter === 'utility') return c === 'parking' || ['S', 'A'].includes(pl.restroomGrade) || Boolean(pl.shower);
    return true;
  }

  function findCorridorAndNearbySpots(routeCoords, destPlace, excludeIds, catFilter) {
    const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
    if (!placesObj || !routeCoords || routeCoords.length < 2) return { corridor: [], nearby: [] };

    const idx = buildRouteIndex(routeCoords);
    const CORRIDOR_RADIUS_M = 1200;
    const NEARBY_RADIUS_M = 5000;
    const corridor = [];
    const nearby = [];

    Object.keys(placesObj).forEach((id) => {
      if (excludeIds.has(id)) return;
      const pl = placesObj[id];
      if (!pl || typeof pl.lat !== 'number' || typeof pl.lng !== 'number') return;
      if (!matchesCategoryFilter(pl, catFilter)) return;

      const distToDestM = haversineM(pl.lat, pl.lng, destPlace.lat, destPlace.lng);
      const p = projectOahu(pl.lat, pl.lng);

      // 1) 목적지 근처 스팟 (반경 5km 이내)
      if (distToDestM <= NEARBY_RADIUS_M) {
        nearby.push({
          id,
          name: pl.name || id,
          lat: pl.lat,
          lng: pl.lng,
          cat: pl.cat || 'explore',
          distM: Math.round(distToDestM),
          driveMin: Math.max(1, Math.round((distToDestM * 1.3) / 650)),
          restroomGrade: pl.restroomGrade || '',
          shower: Boolean(pl.shower),
          alongRouteM: idx.totalDistM
        });
      }

      // 2) 가는 길 경유지 (실제 도로선 양옆 1.2km 이내, 출발·도착 700m 초근접 중복 제외)
      if (p.x < idx.bbox.minX - CORRIDOR_RADIUS_M || p.x > idx.bbox.maxX + CORRIDOR_RADIUS_M ||
          p.y < idx.bbox.minY - CORRIDOR_RADIUS_M || p.y > idx.bbox.maxY + CORRIDOR_RADIUS_M) {
        return;
      }

      let bestSq = CORRIDOR_RADIUS_M * CORRIDOR_RADIUS_M;
      let bestAlong = 0;
      let bestCross = 0;
      let found = false;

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

      if (found && bestAlong > 600 && bestAlong < Math.max(800, idx.totalDistM - 600)) {
        const minDistM = Math.round(Math.sqrt(bestSq));
        const side = bestCross < 0 ? 'right' : 'left';
        const extraDistM = Math.round((minDistM * 2 * (side === 'left' ? 1.45 : 1.25)) / 50) * 50;
        const extraMin = Math.max(1, Math.round(extraDistM / 583 + (side === 'left' ? 3.0 : 1.5)));
        corridor.push({
          id,
          name: pl.name || id,
          lat: pl.lat,
          lng: pl.lng,
          cat: pl.cat || 'explore',
          distM: minDistM,
          side,
          extraDistM,
          extraMin,
          alongRouteM: Math.round(bestAlong),
          restroomGrade: pl.restroomGrade || '',
          shower: Boolean(pl.shower)
        });
      }
    });

    corridor.sort((a, b) => a.alongRouteM - b.alongRouteM);
    nearby.sort((a, b) => a.distM - b.distM);

    return { corridor: corridor.slice(0, 14), nearby: nearby.slice(0, 12) };
  }

  /* -----------------------------------------------------------------------
   * 4. Google Maps 다중 경유지 딥링크 + 조합 저장 + 일몰 안전 평가
   * ----------------------------------------------------------------------- */
  function buildGoogleMapsLinks(stops, mode) {
    const travelmode = mode === 'walking' ? 'walking' : 'driving';
    if (!Array.isArray(stops) || stops.length < 2) return [];
    const fmt = (s) => `${Number(s.lat).toFixed(6)},${Number(s.lng).toFixed(6)}`;
    const MAX_CHUNK = 11;
    const chunks = [];
    for (let i = 0; i < stops.length - 1; i += MAX_CHUNK - 1) {
      const sl = stops.slice(i, Math.min(i + MAX_CHUNK, stops.length));
      if (sl.length >= 2) chunks.push(sl);
      if (i + MAX_CHUNK >= stops.length) break;
    }
    return chunks.map((ch, idx) => {
      const p = new URLSearchParams({ api: '1', travelmode });
      p.set('origin', fmt(ch[0]));
      p.set('destination', fmt(ch[ch.length - 1]));
      if (ch.length > 2) p.set('waypoints', ch.slice(1, -1).map(fmt).join('|'));
      return {
        label: chunks.length > 1 ? `Google 다중 길안내 (${idx + 1}/${chunks.length})` : `Google 길안내 (${stops.length}곳 연결)`,
        url: `https://www.google.com/maps/dir/?${p.toString()}`
      };
    });
  }

  function evaluateDriveSafety(totalDurMin, stopCount) {
    // 09:00 출발 + 경유지당 평균 45분 체류 + 왕복 주행 가정
    const stayMin = Math.max(0, (stopCount - 1) * 45);
    const estReturnMin = 9 * 60 + totalDurMin * 2 + stayMin;
    const hh = String(Math.floor(estReturnMin / 60) % 24).padStart(2, '0');
    const mm = String(estReturnMin % 60).padStart(2, '0');
    const needsBreak = totalDurMin >= 40;

    if (estReturnMin > DEC_SUNSET_MIN) {
      return {
        cls: 'alert',
        text: `🌅 09:00 출발 기준 왕복 귀가 약 ${hh}:${mm} (12월 일몰 17:55 초과)${needsBreak ? ' · 🚻 40분+ 연속주행 중간 화장실 권장' : ''}`
      };
    }
    if (estReturnMin > DEC_GOLDEN_MIN || needsBreak) {
      return {
        cls: 'warn',
        text: `${needsBreak ? '🚻 편도 40분+ 연속주행(유아 화장실 체크 권장) · ' : ''}🌅 예상 복귀 약 ${hh}:${mm} (일몰 17:55 전)`
      };
    }
    return {
      cls: 'safe',
      text: `☀️ 여유 일정 (09:00 출발 시 예상 복귀 약 ${hh}:${mm} · 일몰 17:55 전 안전)`
    };
  }

  function loadSavedCombos() {
    try { return JSON.parse(global.localStorage.getItem(COMBO_STORAGE_KEY) || '[]') || []; }
    catch (_) { return []; }
  }

  function saveCombo(destName, stops) {
    const list = loadSavedCombos();
    const label = `${destName}${stops.length > 2 ? ` 외 ${stops.length - 2}곳` : ''}`;
    list.unshift({
      id: 'c_' + Date.now(),
      label,
      stops: stops.map((s) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng })),
      savedAt: new Date().toLocaleDateString('ko-KR')
    });
    try { global.localStorage.setItem(COMBO_STORAGE_KEY, JSON.stringify(list.slice(0, 12))); } catch (_) {}
    return list;
  }

  function deleteCombo(comboId) {
    const next = loadSavedCombos().filter((c) => c.id !== comboId);
    try { global.localStorage.setItem(COMBO_STORAGE_KEY, JSON.stringify(next)); } catch (_) {}
    return next;
  }

  /* -----------------------------------------------------------------------
   * 5. Leaflet 맵 인스턴스 캡처 + 직선 폴리라인 자동 실제 도로 업그레이드 훅
   * ----------------------------------------------------------------------- */
  let _leafletMap = null;
  let _overlayGroup = null;
  let _hookInstalled = false;

  // 현재 활성 핀 탐색 상태
  const state = {
    active: false,
    destPlace: null,
    waypoints: [],
    activeTab: 'corridor',
    catFilter: 'explore',
    lastRoute: null,
    corridorSpots: [],
    nearbySpots: []
  };

  function clearV72Overlay() {
    if (_overlayGroup) {
      try { _overlayGroup.clearLayers(); } catch (_) {}
    }
    state.active = false;
    state.waypoints = [];
  }

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function drawV72OverlayOnMap(stops, routeRes, highlightSpots) {
    if (!_leafletMap || !global.L) return;
    if (!_overlayGroup) {
      _overlayGroup = global.L.layerGroup().addTo(_leafletMap);
    }
    _overlayGroup.clearLayers();

    const L = global.L;
    const isDark = getTheme() === 'dark';
    const isReal = routeRes && routeRes.isRealRoad;
    const coords = (routeRes && routeRes.coords) || stops.map((s) => [s.lat, s.lng]);

    // 1) 이중 스트로크 실제 도로 폴리라인
    L.polyline(coords, {
      color: isDark ? '#0f172a' : '#ffffff',
      weight: 8,
      opacity: 0.92,
      lineCap: 'round',
      lineJoin: 'round',
      _v72Upgraded: true
    }).addTo(_overlayGroup);

    const inner = L.polyline(coords, {
      color: isReal ? (isDark ? '#38bdf8' : '#0d7377') : '#64748b',
      weight: 5,
      opacity: 0.96,
      dashArray: isReal ? null : '6, 8',
      lineCap: 'round',
      lineJoin: 'round',
      _v72Upgraded: true
    }).addTo(_overlayGroup);

    // 2) 출발·경유·도착 번호 배지 마커
    stops.forEach((st, idx) => {
      const isStart = idx === 0;
      const isEnd = idx === stops.length - 1;
      const bg = isStart ? '#0f172a' : (isEnd ? '#dc2626' : '#0d7377');
      const txt = isStart ? '🏠' : (isEnd ? '🏁' : String(idx));
      const icon = L.divIcon({
        className: '',
        html: `<div class="hmap-v72-pin-badge" style="background:${bg}">${txt}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      L.marker([st.lat, st.lng], { icon, interactive: true })
        .bindTooltip(st.name, { direction: 'top', offset: [0, -10] })
        .addTo(_overlayGroup);
    });

    // 3) 가는 길 경유지(주황) / 근처 유명 스팟(보라) 강조 핀
    (highlightSpots || []).slice(0, 8).forEach((sp) => {
      const color = state.activeTab === 'corridor' ? '#f59e0b' : '#7c3aed';
      const icon = L.divIcon({
        className: '',
        html: `<div class="hmap-v72-pin-badge" style="background:${color};width:18px;height:18px;font-size:10px;">★</div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      L.marker([sp.lat, sp.lng], { icon })
        .bindTooltip(`${sp.name} (${sp.extraMin ? `+${sp.extraMin}분` : `차 ${sp.driveMin}분`})`, { direction: 'top', offset: [0, -8] })
        .addTo(_overlayGroup);
    });

    // PC 사이드바(420px) 패딩 유지하며 경로 전체 fitBounds
    try {
      const isPc = global.innerWidth >= 900;
      _leafletMap.fitBounds(inner.getBounds(), {
        paddingTopLeft: isPc ? [420, 48] : [32, 64],
        paddingBottomRight: [32, isPc ? 48 : 260],
        maxZoom: 14
      });
    } catch (_) {}
  }

  function installLeafletHooks() {
    if (_hookInstalled || !global.L) return false;
    const L = global.L;

    // 1) Leaflet map 인스턴스 자동 캡처
    if (typeof L.map === 'function') {
      const origMap = L.map;
      L.map = function () {
        const m = origMap.apply(this, arguments);
        _leafletMap = m;
        return m;
      };
    }

    // 2) 기존 map-core.js 직선 경로(2–25개 경유지) 자동 실제 도로 업그레이드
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
                if (res && res.isRealRoad && res.coords && res.coords.length > stops.length) {
                  poly.setLatLngs(res.coords);
                }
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
   * 6. 바텀 시트(openPreviewCard) 자동 감지 & v72 UI 주입
   * ----------------------------------------------------------------------- */
  function matchPlaceByTitle(titleText) {
    const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
    if (!placesObj || !titleText) return null;
    const norm = titleText.replace(/\s+/g, '').toLowerCase();
    for (const id of Object.keys(placesObj)) {
      const pl = placesObj[id];
      if (!pl || !pl.name) continue;
      const pNorm = pl.name.replace(/\s+/g, '').toLowerCase();
      if (norm.includes(pNorm) || pNorm.includes(norm)) {
        return { id, ...pl };
      }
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
        const km = (dM / 1000).toFixed(1);
        const min = Math.max(2, Math.round((dM / 1000) * 1.45));
        el.textContent = `🏠 숙소(Aston Sunset) 기준 약 ${km}km · 차량 약 ${min}분`;
        break;
      }
    }
  }

  function buildOrderedStops() {
    if (!state.destPlace) return [];
    const mid = [...state.waypoints].sort((a, b) => (a.alongRouteM || 0) - (b.alongRouteM || 0));
    return [HOME_ANCHOR, ...mid, state.destPlace];
  }

  async function refreshV72Panel(panelEl) {
    if (!panelEl || !state.destPlace) return;
    const stops = buildOrderedStops();
    panelEl.innerHTML = `<div style="padding:10px;text-align:center;opacity:0.75;">🛣️ 실제 도로 경로 및 주변 스팟 계산 중...</div>`;

    const routeRes = await resolveRealRoadRoute(stops, 'driving');
    state.lastRoute = routeRes;

    const excludeIds = new Set(stops.map((s) => s.id));
    const found = findCorridorAndNearbySpots(routeRes.coords, state.destPlace, excludeIds, state.catFilter);
    state.corridorSpots = found.corridor;
    state.nearbySpots = found.nearby;

    const activeList = state.activeTab === 'corridor' ? found.corridor : found.nearby;
    drawV72OverlayOnMap(stops, routeRes, activeList);

    const km = (routeRes.totalDistM / 1000).toFixed(1);
    const durMin = Math.max(1, Math.round(routeRes.totalDurSec / 60));
    const links = buildGoogleMapsLinks(stops, 'driving');
    const safety = evaluateDriveSafety(durMin, stops.length);
    const savedCombos = loadSavedCombos();

    const roadPillsHtml = (routeRes.roads || []).slice(0, 4)
      .map((r) => `<span class="hmap-road-pill">${r}</span>`)
      .join('');

    const pathStr = stops.map((s, i) => `${i === 0 ? '🏠' : (i === stops.length - 1 ? '🏁' : i)}${s.name}`).join(' → ');

    const cardsHtml = activeList.length
      ? activeList.map((sp) => {
          const isAdded = state.waypoints.some((w) => w.id === sp.id);
          const metaLine = state.activeTab === 'corridor'
            ? `우회 약 +${sp.extraMin}분 (+${sp.extraDistM}m) · ${sp.side === 'right' ? '오른쪽 진입' : '반대편 차선'}`
            : `목적지에서 차 약 ${sp.driveMin}분 (${(sp.distM / 1000).toFixed(1)}km)`;
          const tags = [
            sp.restroomGrade ? `🚽${sp.restroomGrade}` : '',
            sp.shower ? '🚿샤워' : ''
          ].filter(Boolean).join(' ');

          return `
            <div class="hmap-v72-card">
              <div>
                <div class="hmap-v72-card-title" title="${sp.name}">${sp.name}</div>
                <div class="hmap-v72-card-meta">${metaLine}${tags ? `<br>${tags}` : ''}</div>
              </div>
              <button type="button" class="hmap-v72-add-btn ${isAdded ? 'added' : ''}" data-wp-id="${sp.id}">
                ${isAdded ? '✓ 경유지 포함됨 (해제)' : '+ 경유 추가'}
              </button>
            </div>
          `;
        }).join('')
      : `<div style="padding:10px;opacity:0.7;font-size:11px;">현재 필터 조건에 맞는 스팟이 없습니다. 위 필터를 [전체]로 바꿔보세요.</div>`;

    panelEl.innerHTML = `
      <div class="hmap-gmaps-box">
        <div class="hmap-gmaps-top">
          <span class="hmap-gmaps-lbl">${routeRes.isRealRoad ? '실제 도로 경로' : '오프라인 추정 경로'} · ${stops.length}곳</span>
          <div>${roadPillsHtml}</div>
        </div>
        <div class="hmap-gmaps-path">${pathStr}</div>
        <div class="hmap-gmaps-meta">편도 약 ${km}km · 순수 주행 약 ${durMin}분</div>
        <div class="hmap-v72-row" style="margin-top:6px;">
          <a class="hmap-gmaps-btn" style="flex:1;text-align:center;" href="${links[0] ? links[0].url : '#'}" target="_blank" rel="noopener noreferrer">
            ${links[0] ? links[0].label : 'Google 길안내'} ↗
          </a>
          <button type="button" class="hmap-v72-mini-btn" id="hmap-v72-save-combo">⭐ 조합 저장</button>
        </div>
      </div>

      <div class="hmap-v72-alert ${safety.cls}">${safety.text}</div>

      <div class="hmap-v72-tabs">
        <button type="button" class="hmap-v72-tab ${state.activeTab === 'corridor' ? 'active' : ''}" data-v72-tab="corridor">
          🛣️ 가는 길 경유지 (${found.corridor.length})
        </button>
        <button type="button" class="hmap-v72-tab ${state.activeTab === 'nearby' ? 'active' : ''}" data-v72-tab="nearby">
          📍 근처 유명 스팟 (${found.nearby.length})
        </button>
      </div>

      <div class="hmap-v72-chips">
        ${[
          ['explore', '🌴 탐험·들르기'],
          ['food', '🍽️ 맛집·마트'],
          ['utility', '🚽 화장실·주차'],
          ['all', '전체']
        ].map(([k, lbl]) => `<button type="button" class="hmap-v72-chip ${state.catFilter === k ? 'active' : ''}" data-v72-cat="${k}">${lbl}</button>`).join('')}
      </div>

      <div class="hmap-v72-cards">${cardsHtml}</div>

      ${savedCombos.length ? `
        <div class="hmap-v72-chips" style="padding-top:2px;">
          <span style="font-size:11px;font-weight:700;opacity:0.75;align-self:center;">저장됨:</span>
          ${savedCombos.slice(0, 4).map((c) => `
            <button type="button" class="hmap-v72-chip" data-load-combo="${c.id}">⭐ ${c.label}</button>
          `).join('')}
        </div>
      ` : ''}
    `;

    // 이벤트 바인딩
    panelEl.querySelectorAll('[data-v72-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        state.activeTab = b.getAttribute('data-v72-tab');
        refreshV72Panel(panelEl);
      });
    });

    panelEl.querySelectorAll('[data-v72-cat]').forEach((b) => {
      b.addEventListener('click', () => {
        state.catFilter = b.getAttribute('data-v72-cat');
        refreshV72Panel(panelEl);
      });
    });

    panelEl.querySelectorAll('[data-wp-id]').forEach((b) => {
      b.addEventListener('click', () => {
        const wpId = b.getAttribute('data-wp-id');
        const existsIdx = state.waypoints.findIndex((w) => w.id === wpId);
        if (existsIdx >= 0) {
          state.waypoints.splice(existsIdx, 1);
        } else {
          const allCandidates = [...state.corridorSpots, ...state.nearbySpots];
          const picked = allCandidates.find((x) => x.id === wpId);
          if (picked) state.waypoints.push(picked);
        }
        refreshV72Panel(panelEl);
      });
    });

    const saveBtn = panelEl.querySelector('#hmap-v72-save-combo');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        saveCombo(state.destPlace.name, buildOrderedStops());
        saveBtn.textContent = '✓ 저장 완료!';
        setTimeout(() => refreshV72Panel(panelEl), 600);
      });
    }

    panelEl.querySelectorAll('[data-load-combo]').forEach((b) => {
      b.addEventListener('click', () => {
        const cid = b.getAttribute('data-load-combo');
        const foundCombo = loadSavedCombos().find((c) => c.id === cid);
        if (foundCombo && foundCombo.stops && foundCombo.stops.length >= 2) {
          state.destPlace = foundCombo.stops[foundCombo.stops.length - 1];
          state.waypoints = foundCombo.stops.slice(1, -1);
          refreshV72Panel(panelEl);
        }
      });
    });
  }

  function enhanceBottomSheetIfPresent() {
    // 기존 map-core.js 바텀 시트(공유복사 / Google 길안내 버튼이 들어 있는 컨테이너) 탐색
    const buttons = Array.from(document.querySelectorAll('button, a'));
    const shareBtn = buttons.find((el) => /공유복사/.test(el.textContent || ''));
    if (!shareBtn) {
      if (state.active) clearV72Overlay();
      return;
    }

    const sheetEl = shareBtn.closest('[class*="sheet"], [class*="card"], [id*="sheet"], [id*="card"]') || shareBtn.parentElement.parentElement;
    if (!sheetEl) return;

    // 장소 제목 추출
    const heading = sheetEl.querySelector('h2, h3, h4, [class*="title"], strong');
    const titleText = heading ? (heading.textContent || '').trim() : '';
    const place = matchPlaceByTitle(titleText);
    if (!place) return;

    // 한국 등 150km 밖 접속 시 거리 자동 보정
    fixKoreaDistanceText(sheetEl, place);

    // 다른 핀으로 바뀌었으면 기존 오버레이 초기화
    if (state.destPlace && state.destPlace.id !== place.id) {
      clearV72Overlay();
    }

    if (sheetEl.querySelector('#hmap-v72-trigger')) return;

    injectStyles();
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'hmap-v72-trigger';
    trigger.className = 'hmap-v72-trigger';
    trigger.innerHTML = '<span>🛣️</span><span>가는 길 실제도로 + 주변 스팟 보기</span>';

    const panel = document.createElement('div');
    panel.id = 'hmap-v72-panel';
    panel.className = 'hmap-v72-panel';
    panel.style.display = 'none';

    shareBtn.insertAdjacentElement('afterend', trigger);
    trigger.insertAdjacentElement('afterend', panel);

    trigger.addEventListener('click', () => {
      if (state.active) {
        clearV72Overlay();
        trigger.classList.remove('active');
        trigger.innerHTML = '<span>🛣️</span><span>가는 길 실제도로 + 주변 스팟 보기</span>';
        panel.style.display = 'none';
      } else {
        state.active = true;
        state.destPlace = place;
        state.waypoints = [];
        trigger.classList.add('active');
        trigger.innerHTML = '<span>✕</span><span>가는 길 · 주변 스팟 닫기</span>';
        panel.style.display = 'flex';
        refreshV72Panel(panel);
      }
    });
  }

  // Leaflet 로드 감시 + 바텀 시트 DOM 감시 시작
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
    const startObs = () => {
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startObs);
    } else {
      startObs();
    }
  }

  global.HawaiiRoadEngine = Object.freeze({
    VERSION: VER,
    HOME_ANCHOR,
    decodePolyline,
    resolveRealRoadRoute,
    buildGoogleMapsLinks,
    findCorridorAndNearbySpots,
    evaluateDriveSafety,
    loadSavedCombos,
    saveCombo,
    deleteCombo,
    clearOverlay: clearV72Overlay
  });
})(window);
