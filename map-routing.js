/**
 * Hawaii 2026 PWA — map-routing.js (VER: v72)
 * Zero-Build Vanilla ES6+ / Leaflet 1.9.4 / Offline-First 실제 도로 경로 엔진
 *
 * 특징:
 * 1. 기존 map-core.js(CARTO 키, referrerPolicy, __MAP_DIAG__, PC [420, pad]) 무손상 호환
 * 2. Leaflet L.polyline 자동 업그레이드 훅: 직선 경로(2–25개 경유지)를 OSRM 실제 도로 폴리라인으로 자동 변환
 * 3. localStorage 영구 오프라인 캐시 + Wi-Fi 일괄 사전 저장
 * 4. v71 .hmap-gmaps-box 연동 + 1-tap Google Maps 다중 경유지 딥링크(9개 초과 자동 분할)
 * 5. 경로 주변 탐색(300m/1km/2km: 화장실·마트·주차·실내) + 12월 일몰(17:55) ETA·40분 휴식 체크
 */
(function (global) {
  'use strict';

  const VER = 'v72';
  const CACHE_PREFIX = 'hawaii_road_v72_';
  const CACHE_MAX = 60;
  const OSRM_BASE = 'https://router.project-osrm.org/route/v1';
  const OSRM_TIMEOUT_MS = 4000;

  // 오아후 국소 평면 투영 상수 (중심 위도 21.45° 기준, 오차 < 0.1%)
  const OAHU_REF_LAT = 21.45;
  const OAHU_REF_LNG = -157.95;
  const M_PER_LAT = 110740;
  const M_PER_LNG = 111320 * Math.cos((OAHU_REF_LAT * Math.PI) / 180);

  // 2026년 12월 오아후 일몰 (17:55 = 1075분, 골든아워 17:15 = 1035분)
  const DEC_SUNSET_MIN = 17 * 60 + 55;
  const DEC_GOLDEN_MIN = 17 * 60 + 15;

  /* -----------------------------------------------------------------------
   * 1. 구글맵 실측 검증 완료 핵심 코스 메타데이터
   * ----------------------------------------------------------------------- */
  const VERIFIED_ROUTES = Object.freeze({
    east_oahu: {
      id: 'east_oahu',
      name: '동부 해안 6스팟 핵심 드라이브',
      travelMode: 'driving',
      roads: ['Kūhiō Ave', 'Diamond Head Rd', 'HI-72', 'Kailua Rd', 'HI-61 S', 'HI-83 N'],
      oneWayDistMi: 43.1,
      oneWayDurMin: 88,
      returnDurMin: 37,
      returnNote: '복귀 추천: HI-63 S Likelike (37분 최단) / 유아 멀미 최소 I-H-3 W (41분)',
      stops: [
        { id: 'aston_waikiki_sunset', name: '숙소(Aston Sunset)', lat: 21.274359, lng: -157.820539, stayMin: 0, legDurMin: 0 },
        { id: 'diamond_head', name: '다이아몬드헤드', lat: 21.263798, lng: -157.804094, stayMin: 90, legDurMin: 8, road: 'Diamond Head Rd' },
        { id: 'hanauma_bay', name: '하나우마베이', lat: 21.271301, lng: -157.694901, stayMin: 120, legDurMin: 16, road: 'HI-72' },
        { id: 'kailua_beach', name: '카일루아 비치', lat: 21.397396, lng: -157.727218, stayMin: 90, legDurMin: 30, road: 'HI-72 → Keolu Dr' },
        { id: 'hoomaluhia', name: '호오말루히아 식물원', lat: 21.387168, lng: -157.803824, stayMin: 60, legDurMin: 15, road: 'HI-61 S → HI-83 N' },
        { id: 'kualoa_ranch', name: '쿠알로아 랜치', lat: 21.518663, lng: -157.853346, stayMin: 120, legDurMin: 18, road: 'HI-83 W' }
      ],
      alerts: [
        '12/13(일) 호놀룰루 마라톤 HI-72 통제 — 동부 일정 금지',
        '하나우마베이 월·화 휴무 / 주차 현금 $3 전용',
        '호오말루히아 15:30 최종 진입 / 16:00 폐장',
        '숙소 귀가: Kūhiō Ave → Paoakalani Ave 일방통행 · 6ft(183cm) 제한 · 전면주차 필수'
      ]
    },
    north_shore: {
      id: 'north_shore',
      name: '노스쇼어 일주 드라이브 (12월 빅스웰)',
      travelMode: 'driving',
      roads: ['I-H-1 W', 'I-H-2 N', 'HI-99 N', 'HI-83 E', 'HI-63 S'],
      oneWayDistMi: 49.1,
      oneWayDurMin: 78,
      returnDurMin: 66,
      returnNote: '주간(16:30 전) 동부 HI-83+HI-63 추천(66분) / 일몰 후는 H-2 복귀(65분) 안전',
      stops: [
        { id: 'aston_waikiki_sunset', name: '숙소(Aston Sunset)', lat: 21.274359, lng: -157.820539, stayMin: 0, legDurMin: 0 },
        { id: 'dole_plantation', name: '돌 플랜테이션', lat: 21.526052, lng: -158.037648, stayMin: 60, legDurMin: 36, road: 'H-1 W → H-2 N' },
        { id: 'haleiwa_town', name: '할레이바 타운', lat: 21.592800, lng: -158.103400, stayMin: 75, legDurMin: 11, road: 'HI-99 N' },
        { id: 'laniakea_beach', name: '라니아케아(거북이)', lat: 21.617205, lng: -158.087341, stayMin: 25, legDurMin: 4, road: 'HI-83 E' },
        { id: 'waimea_bay', name: '와이메아 베이', lat: 21.639827, lng: -158.063359, stayMin: 30, legDurMin: 5, road: 'HI-83 E' },
        { id: 'sharks_cove', name: '샤크스 코브', lat: 21.649978, lng: -158.062823, stayMin: 20, legDurMin: 7, road: 'HI-83 E' },
        { id: 'kahuku_shrimp', name: '카후쿠 지오바니', lat: 21.677350, lng: -157.948704, stayMin: 60, legDurMin: 16, road: 'HI-83 E' }
      ],
      alerts: [
        '12월 와이메아·샤크스 코브 10–30ft 빅스웰: 입수 금지, 해변 관람 전용',
        '라니아케아 상습 병목(도로 이설 2028년 연기) — 만차 시 무정차 통과',
        '할레이바·샤크스 코브·라니아케아 차량 내 빈 가방 포함 귀중품 완전 제거'
      ]
    },
    west_central: {
      id: 'west_central',
      name: '서부·중부 (진주만·아울렛·카폴레이·코올리나)',
      travelMode: 'driving',
      roads: ['I-H-1 W', 'I-H-201 W', 'HI-99', 'HI-93 W', 'I-H-1 E'],
      oneWayDistMi: 31.6,
      oneWayDurMin: 53,
      returnDurMin: 38,
      returnNote: '코올리나 복귀: 평일 16:30 피크(45–75분) 회피 → 19:00 이후 출발 시 38분',
      stops: [
        { id: 'aston_waikiki_sunset', name: '숙소(Aston Sunset)', lat: 21.274359, lng: -157.820539, stayMin: 0, legDurMin: 0 },
        { id: 'pearl_harbor', name: '진주만 기념관', lat: 21.367599, lng: -157.938858, stayMin: 120, legDurMin: 21, road: 'H-1 W → H-201 W' },
        { id: 'waikele_outlets', name: '와이켈레 아울렛', lat: 21.402280, lng: -158.006757, stayMin: 120, legDurMin: 13, road: 'HI-99 W → H-1 W' },
        { id: 'costco_kapolei', name: '카폴레이 코스트코', lat: 21.326744, lng: -158.087603, stayMin: 60, legDurMin: 11, road: 'H-1 W Exit 1' },
        { id: 'koolina_aulani', name: '코올리나 라군', lat: 21.339328, lng: -158.123529, stayMin: 120, legDurMin: 8, road: 'HI-93 W' }
      ],
      alerts: [
        '평일 15:00–18:30 H-1 서행 극심 정체 — 서쪽 이동은 14:30 전 완료 권장',
        '4인 가족은 H-1 2인+ HOV 차로 이용 가능'
      ]
    },
    mom_kids_walk: {
      id: 'mom_kids_walk',
      name: '엄마+아이 동부 도보·유모차 (핀 최적화)',
      travelMode: 'walking',
      roads: ['Paoakalani Ave', 'Kalākaua Ave', 'Kapahulu Ave'],
      oneWayDistMi: 1.0,
      oneWayDurMin: 32,
      returnDurMin: 20,
      returnNote: '유아 동반(×1.45배) 기준 31–33분 · Waikiki Wall 핀 보정으로 480m 단축',
      stops: [
        { id: 'aston_waikiki_sunset', name: '숙소(Aston Sunset)', lat: 21.274359, lng: -157.820539, stayMin: 0, legDurMin: 0 },
        { id: 'waikiki_wall', name: '쿠히오 방파제(Waikiki Wall)', lat: 21.271388, lng: -157.823012, stayMin: 60, legDurMin: 11, road: 'Paoakalani Ave' },
        { id: 'honolulu_zoo', name: '호놀룰루 동물원', lat: 21.271090, lng: -157.821478, stayMin: 120, legDurMin: 4, road: 'Kapahulu Ave' },
        { id: 'waikiki_aquarium', name: '와이키키 아쿠아리움', lat: 21.265812, lng: -157.821645, stayMin: 60, legDurMin: 17, road: 'Kalākaua Ave' }
      ],
      alerts: [
        '전 구간 평지 포장도로 — 유모차 이동 쾌적',
        '서부(힐튼 방면) 이동 시 Fort DeRussy 보드워크 경유 및 로열하와이안 B동 2층 기저귀 교환대 활용'
      ]
    }
  });

  /* -----------------------------------------------------------------------
   * 2. Google Encoded Polyline 디코더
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

  /* -----------------------------------------------------------------------
   * 3. 3-Tier 하이브리드 라우팅 + localStorage LRU 오프라인 캐시
   * ----------------------------------------------------------------------- */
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

  async function resolveRealRoadRoute(stops, mode, opts) {
    const travelMode = mode === 'walking' ? 'walking' : 'driving';
    if (!Array.isArray(stops) || stops.length < 2) {
      return { coords: [], legs: [], source: 'empty', isRealRoad: false };
    }

    if (opts && opts.prebakedEncoded) {
      return {
        coords: decodePolyline(opts.prebakedEncoded, 5),
        encodedPath: opts.prebakedEncoded,
        legs: opts.prebakedLegs || [],
        source: 'prebaked_offline',
        isRealRoad: true
      };
    }

    const cacheKey = makeCacheKey(stops, travelMode);
    const cached = readCache(cacheKey);
    if (cached) {
      return {
        coords: decodePolyline(cached.encodedPath, 5),
        encodedPath: cached.encodedPath,
        legs: cached.legs || [],
        totalDistM: cached.totalDistM,
        totalDurSec: cached.totalDurSec,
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
            const legs = (r.legs || []).map((leg, idx) => {
              const roads = [];
              (leg.steps || []).forEach((st) => {
                const nm = (st.ref || st.name || '').trim();
                if (nm && roads[roads.length - 1] !== nm) roads.push(nm);
              });
              return {
                index: idx,
                from: stops[idx] ? stops[idx].name : `#${idx + 1}`,
                to: stops[idx + 1] ? stops[idx + 1].name : `#${idx + 2}`,
                distanceM: Math.round(leg.distance),
                durationMin: Math.max(1, Math.round(leg.duration / 60)),
                roads: roads.slice(0, 4)
              };
            });
            const payload = {
              encodedPath: r.geometry,
              legs,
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

    return {
      coords: stops.map((s) => [s.lat, s.lng]),
      legs: [],
      source: 'offline_fallback_geodesic',
      isRealRoad: false
    };
  }

  /* -----------------------------------------------------------------------
   * 4. Google Maps 다중 경유지 내비게이션 딥링크 (9개 초과 자동 분할)
   * ----------------------------------------------------------------------- */
  function buildGoogleMapsLinks(stops, mode, useGpsOrigin) {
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
      if (!(idx === 0 && useGpsOrigin)) p.set('origin', fmt(ch[0]));
      p.set('destination', fmt(ch[ch.length - 1]));
      if (ch.length > 2) p.set('waypoints', ch.slice(1, -1).map(fmt).join('|'));
      return {
        label: chunks.length > 1 ? `Google 지도 내비 (${idx + 1}/${chunks.length})` : 'Google 지도 추천 경로 열기',
        url: `https://www.google.com/maps/dir/?${p.toString()}`
      };
    });
  }

  /* -----------------------------------------------------------------------
   * 5. 경로 주변 탐색(Corridor) + 일몰(17:55) ETA 계산기
   * ----------------------------------------------------------------------- */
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
    return { pts, cumDist, segLen, bbox: { minX, maxX, minY, maxY } };
  }

  function searchCorridorPlaces(routeCoords, maxRadiusM, preset) {
    const placesObj = global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places;
    if (!placesObj || !routeCoords || routeCoords.length < 2) return [];
    const idx = buildRouteIndex(routeCoords);
    const rMax = maxRadiusM || 1000;
    const out = [];

    Object.keys(placesObj).forEach((id) => {
      const pl = placesObj[id];
      if (!pl || typeof pl.lat !== 'number' || typeof pl.lng !== 'number') return;
      if (preset === 'restroom' && !(['S', 'A'].includes(pl.restroomGrade) || pl.shower)) return;
      if (preset === 'food' && !['dining', 'mart', 'quickStop'].includes(pl.cat)) return;
      if (preset === 'parking' && pl.cat !== 'parking') return;
      if (preset === 'indoor' && !(Array.isArray(pl.tags) && pl.tags.some((t) => /indoor|실내|mall|마트/i.test(t)))) return;

      const p = projectOahu(pl.lat, pl.lng);
      if (p.x < idx.bbox.minX - rMax || p.x > idx.bbox.maxX + rMax || p.y < idx.bbox.minY - rMax || p.y > idx.bbox.maxY + rMax) return;

      let bestSq = rMax * rMax, bestCross = 0, found = false;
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
          bestCross = abx * (p.y - a.y) - aby * (p.x - a.x);
          found = true;
        }
      }
      if (!found) return;
      const distM = Math.round(Math.sqrt(bestSq));
      const side = bestCross < 0 ? 'right' : 'left';
      const extraDistM = Math.round((distM * 2 * (side === 'left' ? 1.45 : 1.25)) / 50) * 50;
      const extraMin = Math.max(1, Math.round(extraDistM / 583 + (side === 'left' ? 3.0 : 1.5)));
      out.push({ id, name: pl.name || id, cat: pl.cat, distM, side, extraDistM, extraMin, restroomGrade: pl.restroomGrade, shower: pl.shower });
    });

    return out.sort((a, b) => a.distM - b.distM).slice(0, 12);
  }

  function computeTimeline(stops, startHHMM, returnDurMin) {
    const [hh, mm] = String(startHHMM || '08:00').split(':').map(Number);
    let cur = (hh || 8) * 60 + (mm || 0);
    const fmt = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const items = stops.map((s, i) => {
      const drv = i === 0 ? 0 : (s.legDurMin || 15);
      cur += drv;
      const arrive = fmt(cur);
      const stay = s.stayMin || 0;
      cur += stay;
      return { order: i + 1, name: s.name, drv, arrive, stay, depart: fmt(cur), breakWarn: drv >= 40 };
    });
    const retMin = cur + (returnDurMin || 0);
    let status = 'SAFE';
    let label = `일몰(17:55) 전 여유 복귀 (${fmt(retMin)})`;
    if (retMin > DEC_SUNSET_MIN) {
      status = 'ALERT';
      label = `일몰 초과 +${retMin - DEC_SUNSET_MIN}분 (${fmt(retMin)}) — 체류 단축 권장`;
    } else if (retMin > DEC_GOLDEN_MIN) {
      status = 'WARN';
      label = `골든아워 복귀 (${fmt(retMin)}) — 해안도로 서행 권장`;
    }
    return { items, returnTime: fmt(retMin), status, label };
  }

  /* -----------------------------------------------------------------------
   * 6. Leaflet L.polyline 자동 실제 도로 업그레이드 훅 (map-core.js 무수정 연동)
   * ----------------------------------------------------------------------- */
  let _hookInstalled = false;
  let _lastUpgradedCoords = [];

  function installLeafletAutoUpgrade() {
    if (_hookInstalled || !global.L || typeof global.L.polyline !== 'function') return false;
    const origPolyline = global.L.polyline;

    global.L.polyline = function (latlngs, options) {
      const poly = origPolyline.call(this, latlngs, options);
      try {
        const opts = options || {};
        if (!opts._v72Upgraded && Array.isArray(latlngs) && latlngs.length >= 2 && latlngs.length <= 25) {
          const stops = latlngs.map((pt) => {
            if (Array.isArray(pt)) return { lat: Number(pt[0]), lng: Number(pt[1]) };
            if (pt && typeof pt.lat === 'number') return { lat: pt.lat, lng: pt.lng };
            return null;
          }).filter((p) => p && !isNaN(p.lat) && !isNaN(p.lng));

          // 오아후 범위 내 2개 이상 경유지 직선 경로만 실제 도로로 업그레이드
          if (stops.length >= 2 && stops[0].lat > 21.1 && stops[0].lat < 21.8) {
            const isWalk = Boolean(opts.dashArray) && stops.length <= 8;
            resolveRealRoadRoute(stops, isWalk ? 'walking' : 'driving').then((res) => {
              if (res && res.isRealRoad && res.coords && res.coords.length > stops.length) {
                poly.setLatLngs(res.coords);
                _lastUpgradedCoords = res.coords;
              }
            }).catch(() => {});
          }
        }
      } catch (_) {}
      return poly;
    };

    _hookInstalled = true;
    return true;
  }

  /* -----------------------------------------------------------------------
   * 7. Wi-Fi 사전 일괄 저장 (오프라인 대비)
   * ----------------------------------------------------------------------- */
  async function prefetchAllVerifiedRoutes() {
    const list = Object.values(VERIFIED_ROUTES);
    let ok = 0;
    for (const r of list) {
      const res = await resolveRealRoadRoute(r.stops, r.travelMode);
      if (res && res.isRealRoad) ok++;
      await new Promise((done) => setTimeout(done, 350));
    }
    return { total: list.length, cached: ok };
  }

  // Leaflet 동적 로드 감시 (map-core.js가 CDN에서 Leaflet 로드 완료 시 즉시 훅 연결)
  const _watchTimer = setInterval(() => {
    if (installLeafletAutoUpgrade()) clearInterval(_watchTimer);
  }, 400);
  setTimeout(() => clearInterval(_watchTimer), 30000);

  global.HawaiiRoadEngine = Object.freeze({
    VERSION: VER,
    VERIFIED_ROUTES,
    decodePolyline,
    resolveRealRoadRoute,
    buildGoogleMapsLinks,
    searchCorridorPlaces,
    computeTimeline,
    prefetchAllVerifiedRoutes,
    getLastRoadCoords: () => _lastUpgradedCoords
  });
})(window);
