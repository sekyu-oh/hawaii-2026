/**
 * Hawaii 2026 PWA — map-routing.js (VER: v94 · Clean-Slate Headless Engine)
 * Zero-Build Vanilla ES6+ / Zero Leaflet Monkey-Patch / Zero MutationObserver / Offline-First
 *
 * 책임 경계 (Single Source of Truth):
 * - window.HawaiiRoadEngine : 순수 연산·경로·중반 핵심 경유지·2-opt 최적화·12/25 휴무·도난가드·시간예산·세션 CRUD (DOM 접근 0줄)
 * - window.HawaiiOfflinePack: 비행기 모드 오아후 전 섬 초고화질(z10–z16, 2,654장) 타일·14일 일정·사진 체크포인트 이어받기 풀팩 엔진
 * [목차] 1. 상수·스토리지 키 / 2. 5대 드라이브 프리셋 / 3. OSRM·오프라인 경로 엔진 / 4. 중반 핵심 경유지·2-opt·휴식 추천 / 5. 오프라인 풀팩·IndexedDB 타일 엔진
 */
(function (global) {
  'use strict';

  const VER = 'v94';
  const ROAD_CACHE_PREFIX = 'hawaii_road_v82_';
  const FULLPACK_CACHE = 'aloha-offline-fullpack-v1';
  const TILE_DB_NAME = 'AlohaOfflineTilesV78';
  const TILE_STORE = 'tiles';
  const OFFLINE_META_KEY = 'aloha_v78_offline_meta';
  const FORCE_OFFLINE_KEY = 'aloha_force_offline_v86';
  const COURSE_STORAGE_KEY = 'aloha2026_courses_v75';
  const SESSION_STORAGE_KEY = 'aloha_map_active_session_v82';
  const CONTEXT_MODE_KEY = 'aloha_map_context_mode';
  const CACHE_MAX = 96;

  const OSRM_BASE = 'https://router.project-osrm.org/route/v1';
  const OSRM_LIEFI_TIMEOUT_MS = 2000; // Lie-Fi 2.0초 하드 컷
  const ESRI_TILE_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
  const SUNSET_MIN = 17 * 60 + 55; // 12월 오아후 일몰 17:55

  const HOME_ANCHOR = Object.freeze({
    id: 'aston_waikiki_sunset',
    name: '숙소',
    fullName: 'Aston Waikiki Sunset (2510호)',
    lat: 21.2738,
    lng: -157.8229,
    cat: 'anchor',
    heightLimitFt: 6,
    criticalAlert: '6ft(183cm) 제한 · 바로 주차 진입 금지(로비 정차 → 프런트 게이트카드 $100 수령 후 진입)'
  });

  const HNL_ANCHOR = Object.freeze({
    id: 'hertz_conrac',
    name: 'HNL 공항(렌터카)',
    fullName: 'HNL 렌터카 센터(CONRAC)',
    lat: 21.3318,
    lng: -157.9195,
    cat: 'transport'
  });

  // map-data.js 실제 ID 기반 7대 검증 코스 (v123 Day 1 공항→4대 번화가 도심 드라이브 최상단 추가)
  const DRIVE_PRESETS = Object.freeze([
    {
      id: 'day1_downtown_drive',
      title: 'Day 1 공항 → 호놀룰루 4대 번화가 도심 드라이브',
      sub: 'HNL → 다운타운·카카아코·알라모아나·와이키키 → 숙소 (편도)',
      mode: 'driving',
      origin: HNL_ANCHOR,
      tripMode: 'oneway',
      departMin: 810,
      stops: [
        { id: 'fc_aloha_tower', name: '차이나타운·알로하타워·비숍St', lat: 21.3071, lng: -157.8658, cat: 'explore' },
        { id: 'fc_downtown_iolani', name: '다운타운(이올라니·주청사)', lat: 21.3069, lng: -157.8588, cat: 'explore' },
        { id: 'fc_kakaako_salt', name: '카카아코 벽화·SALT', lat: 21.2981, lng: -157.8606, cat: 'explore' },
        { id: 'mart_whole_foods_queen', name: '워드 빌리지(신흥 번화가)', lat: 21.2935, lng: -157.8517, cat: 'mart' },
        { id: 'mart_target_alamoana', name: '알라모아나·케아우모쿠 번화가', lat: 21.2923, lng: -157.8439, cat: 'mart' },
        { id: 'mk_royal_hawaiian', name: '와이키키 중심가(칼라카우아)', lat: 21.2781, lng: -157.8286, cat: 'momKids' },
        { id: 'aston_waikiki_sunset', name: '애스턴 와이키키 선셋(체크인)', lat: 21.2738, lng: -157.8229, cat: 'anchor' }
      ]
    },
    {
      id: 'honolulu_city_loop',
      title: '호놀룰루 도심 핵심 루프 (체험·야경·장보기)',
      sub: 'Ala Moana · 다운타운 · 탄탈루스 · 순수 45분',
      mode: 'driving',
      stops: [
        { id: 'mk_alamoana_magic', name: '알라모아나·매직아일랜드', lat: 21.291, lng: -157.8435, cat: 'momKids' },
        { id: 'fc_discovery_center', name: '칠드런스 디스커버리 센터', lat: 21.2943, lng: -157.8628, cat: 'explore' },
        { id: 'fc_kakaako_salt', name: '카카아코 벽화·SALT', lat: 21.2981, lng: -157.8606, cat: 'explore' },
        { id: 'fc_downtown_iolani', name: '이올라니 궁전·시티라이츠', lat: 21.3069, lng: -157.8588, cat: 'explore' },
        { id: 'fc_bishop_museum', name: '비숍 박물관 (화산·천문관)', lat: 21.3328, lng: -157.8706, cat: 'explore' },
        { id: 'fc_tantalus_pali', name: '탄탈루스 전망대', lat: 21.3149, lng: -157.8219, cat: 'explore' }
      ]
    },
    {
      id: 'east_oahu',
      title: '동부 해안 6스팟',
      sub: 'HI-72 · HI-83 · 순수 88분',
      mode: 'driving',
      stops: [
        { id: 'fc_diamond_head', name: '다이아몬드헤드', lat: 21.263798, lng: -157.804094, cat: 'explore' },
        { id: 'fc_hanauma_bay', name: '하나우마베이', lat: 21.271301, lng: -157.694901, cat: 'explore' },
        { id: 'fc_halona_sandy', name: '할로나·샌디비치', lat: 21.28561, lng: -157.67432, cat: 'explore' },
        { id: 'fc_makapuu_lookout', name: '마카푸우 전망대', lat: 21.31062, lng: -157.64981, cat: 'explore' },
        { id: 'fc_kailua_beach', name: '카일루아 비치', lat: 21.397396, lng: -157.727218, cat: 'explore' },
        { id: 'fc_kualoa_ranch', name: '쿠알로아 랜치', lat: 21.518663, lng: -157.853346, cat: 'explore' }
      ]
    },
    {
      id: 'windward_family',
      title: '동북부 힐링 (호오말루히아·뵤도인·쿠알로아)',
      sub: 'HI-63 · HI-83 · 유아 추천',
      mode: 'driving',
      stops: [
        { id: 'fc_hoomaluhia', name: '호오말루히아 식물원', lat: 21.387168, lng: -157.803824, cat: 'explore' },
        { id: 'fc_byodo_in', name: '뵤도인 사원', lat: 21.4309, lng: -157.8318, cat: 'explore' },
        { id: 'fc_kualoa_ranch', name: '쿠알로아 랜치', lat: 21.518663, lng: -157.853346, cat: 'explore' }
      ]
    },
    {
      id: 'north_shore',
      title: '노스쇼어 일주 (12월 빅스웰)',
      sub: 'H-2 · HI-83 · 입수금지/관람',
      mode: 'driving',
      stops: [
        { id: 'fc_dole_plantation', name: '돌 플랜테이션', lat: 21.526052, lng: -158.037648, cat: 'explore' },
        { id: 'fc_haleiwa_town', name: '할레이바 타운', lat: 21.5928, lng: -158.1034, cat: 'dining' },
        { id: 'fc_waimea_valley', name: '와이메아 밸리', lat: 21.639827, lng: -158.063359, cat: 'explore' },
        { id: 'fc_kahuku_sugar_mill', name: '카후쿠 새우트럭', lat: 21.67735, lng: -157.948704, cat: 'dining' }
      ]
    },
    {
      id: 'west_koolina',
      title: '서부 (진주만·와이켈레·코올리나)',
      sub: 'H-1 서행 · 토요일 쾌적',
      mode: 'driving',
      stops: [
        { id: 'fc_pearl_harbor', name: '진주만 기념관', lat: 21.367599, lng: -157.938858, cat: 'explore' },
        { id: 'fc_waikele', name: '와이켈레 아울렛', lat: 21.40228, lng: -158.006757, cat: 'mart' },
        { id: 'fc_koolina', name: '코올리나 라군', lat: 21.339328, lng: -158.123529, cat: 'explore' }
      ]
    },
    {
      id: 'mom_kids_walk',
      title: '엄마+아이 동부 도보·유모차',
      sub: '12/15–18 학회 기간 · 평지 32분',
      mode: 'walking',
      stops: [
        { id: 'kuhio_beach_wall', name: '쿠히오 방파제(Waikiki Wall)', lat: 21.271388, lng: -157.823012, cat: 'momKids' },
        { id: 'fc_honolulu_zoo', name: '호놀룰루 동물원', lat: 21.27109, lng: -157.821478, cat: 'momKids' },
        { id: 'fc_waikiki_aquarium', name: '와이키키 아쿠아리움', lat: 21.265812, lng: -157.821645, cat: 'momKids' }
      ]
    }
  ]);

  const BREAK_IN_IDS = new Set([
    'fc_makapuu_trail', 'fc_makapuu_lookout', 'fc_waimanalo_beach',
    'fc_tantalus_pali', 'fc_pali_lookout', 'fc_halona_sandy'
  ]);

  const KOOLAU_RIDGE = [
    [21.312, -157.690],
    [21.340, -157.745],
    [21.367, -157.793],
    [21.392, -157.822],
    [21.430, -157.848],
    [21.485, -157.878],
    [21.560, -157.920]
  ];

  const OAHU_ROAD_RULES = [
    [/\bH-?1\b|Interstate H-?1|Lunalilo/i, 'H-1'],
    [/\bH-?2\b|Veterans Memorial/i, 'H-2'],
    [/\bH-?3\b|John A\. Burns/i, 'H-3'],
    [/Kalaniana|HI-?72|\b72\b/i, 'HI-72 해안도로'],
    [/Pali\s*Hwy|HI-?61/i, 'HI-61 Pali'],
    [/Likelike|HI-?63/i, 'HI-63 Likelike'],
    [/Kahekili|HI-?83.*Kahekili/i, 'HI-83 Kahekili'],
    [/Kamehameha|HI-?83|HI-?99/i, 'HI-83 Kamehameha'],
    [/Farrington|HI-?93/i, 'HI-93 Farrington'],
    [/Kalakaua/i, 'Kalākaua Ave'],
    [/Kuhio/i, 'Kūhiō Ave'],
    [/Ala\s*Moana/i, 'Ala Moana Blvd']
  ];

  const _diagStats = { hits: 0, misses: 0, fallbacks: 0, lastError: null };

  /* -----------------------------------------------------------------------
   * 1. Pure Utility Functions (Timezone, Geo, Projection, Barrier, Storage)
   * ----------------------------------------------------------------------- */
  function getHonoluluDateISO(dateObj) {
    try {
      const d = dateObj instanceof Date ? dateObj : new Date();
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Pacific/Honolulu',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(d);
    } catch (_) {
      return '2026-12-14';
    }
  }

  function isInsideOahu(lat, lng) {
    return (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= 21.20 && lat <= 21.75 &&
      lng >= -158.35 && lng <= -157.60
    );
  }

  function haversineM(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function projectOahu(lat, lng) {
    const cosLat = Math.cos((21.43 * Math.PI) / 180);
    return { x: (lng + 157.95) * cosLat * 111320, y: (lat - 21.43) * 111320 };
  }

  function ccw(A, B, C) {
    return (C[1] - A[1]) * (B[0] - A[0]) > (B[1] - A[1]) * (C[0] - A[0]);
  }

  function segIntersect(A, B, C, D) {
    return ccw(A, C, D) !== ccw(B, C, D) && ccw(A, B, C) !== ccw(A, B, D);
  }

  function crossesMountainBarrier(pA, pB) {
    if (!pA || !pB) return false;
    for (let i = 0; i < KOOLAU_RIDGE.length - 1; i++) {
      if (segIntersect(pA, pB, KOOLAU_RIDGE[i], KOOLAU_RIDGE[i + 1])) return true;
    }
    return false;
  }

  function normalizeStop(raw) {
    if (!raw || !Number.isFinite(Number(raw.lat)) || !Number.isFinite(Number(raw.lng))) return null;
    return {
      id: String(raw.id || `stop_${Number(raw.lat).toFixed(4)}_${Number(raw.lng).toFixed(4)}`),
      name: String(raw.name || raw.title || '장소'),
      lat: Number(raw.lat),
      lng: Number(raw.lng),
      cat: String(raw.cat || 'explore'),
      restroomGrade: raw.restroomGrade || '',
      tags: Array.isArray(raw.tags) ? raw.tags.slice() : []
    };
  }

  function isSameStop(a, b) {
    if (!a || !b) return false;
    if (a.id && b.id && a.id === b.id) return true;
    if (Number.isFinite(a.lat) && Number.isFinite(b.lat)) {
      return haversineM(a.lat, a.lng, b.lat, b.lng) <= 50;
    }
    return false;
  }

  function isBreakInSpot(id, pl) {
    if (BREAK_IN_IDS.has(id)) return true;
    if (!pl) return false;
    const text = `${pl.name || ''} ${pl.tip || ''} ${pl.note || ''} ${(pl.tags || []).join(' ')}`;
    return /도난|털이|트렁크|차털이|break-in/i.test(text);
  }

  function isOpenOnChristmas(pl) {
    if (!pl) return true;
    if (pl.xmasOpen === true) return true;
    if (pl.xmasOpen === false) return false;
    const tags = Array.isArray(pl.tags) ? pl.tags : [];
    if (tags.includes('xmas_open')) return true;
    if (tags.includes('xmas_closed')) return false;
    const name = `${pl.name || ''} ${pl.en || ''}`;
    if (/비치|해변|공원|beach|park|lookout|전망대|와이키키|로열\s*하와이안|인터내셔널\s*마켓/i.test(name)) return true;
    if (/코스트코|타깃|월마트|다이아몬드\s*헤드|하나우마|폴리네시안|쿠알로아|돌\s*플랜테이션|동물원|아쿠아리움|알라모아나|박물관|식물원|사원|진주만/i.test(name)) return false;
    return true;
  }

  function decodePolyline(str, precision) {
    if (!str) return [];
    let idx = 0, lat = 0, lng = 0;
    const coords = [];
    const factor = Math.pow(10, precision || 5);
    while (idx < str.length) {
      let b, shift = 0, result = 0;
      do { b = str.charCodeAt(idx++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lat += (result & 1) ? ~(result >> 1) : (result >> 1);
      shift = 0; result = 0;
      do { b = str.charCodeAt(idx++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lng += (result & 1) ? ~(result >> 1) : (result >> 1);
      coords.push([lat / factor, lng / factor]);
    }
    return coords;
  }

  function extractMajorOahuRoads(legs) {
    const out = [];
    const seen = new Set();
    if (!Array.isArray(legs)) return out;
    legs.forEach((leg) => {
      (leg.steps || []).forEach((st) => {
        const raw = `${st.ref || ''} ${st.name || ''}`.trim();
        if (!raw) return;
        for (const [re, label] of OAHU_ROAD_RULES) {
          if (re.test(raw) && !seen.has(label)) {
            seen.add(label);
            out.push(label);
            break;
          }
        }
      });
    });
    return out.slice(0, 4);
  }

  /* -----------------------------------------------------------------------
   * 2. LocalStorage Safe Cache & Course / Session CRUD
   * ----------------------------------------------------------------------- */
  function safeStorageGet(key) {
    try { return global.localStorage ? global.localStorage.getItem(key) : null; } catch (_) { return null; }
  }
  function safeStorageSet(key, val) {
    try { if (global.localStorage) global.localStorage.setItem(key, val); } catch (_) {}
  }
  function safeStorageRemove(key) {
    try { if (global.localStorage) global.localStorage.removeItem(key); } catch (_) {}
  }

  function makeRouteCacheKey(stops, mode) {
    return ROAD_CACHE_PREFIX + mode + '_' + stops.map((s) => `${s.lat.toFixed(4)},${s.lng.toFixed(4)}`).join('|');
  }

  function readRouteCache(key) {
    try {
      const raw = safeStorageGet(key);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return obj && obj.data ? obj.data : null;
    } catch (_) { return null; }
  }

  function writeRouteCache(key, data) {
    try {
      if (!global.localStorage) return;
      const keys = [];
      for (let i = 0; i < global.localStorage.length; i++) {
        const k = global.localStorage.key(i);
        if (k && k.startsWith(ROAD_CACHE_PREFIX)) keys.push(k);
      }
      if (keys.length >= CACHE_MAX) safeStorageRemove(keys[0]);
      safeStorageSet(key, JSON.stringify({ t: Date.now(), data }));
    } catch (_) {}
  }

  function loadCourses() {
    try {
      const parsed = JSON.parse(safeStorageGet(COURSE_STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }

  function saveCourse(course) {
    const list = loadCourses();
    const item = { id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, savedAt: Date.now(), ...course };
    list.unshift(item);
    safeStorageSet(COURSE_STORAGE_KEY, JSON.stringify(list.slice(0, 24)));
    return item;
  }

  function deleteCourse(id) {
    const next = loadCourses().filter((c) => c.id !== id);
    safeStorageSet(COURSE_STORAGE_KEY, JSON.stringify(next));
    return next;
  }

  function saveActiveSession(sessionObj) {
    safeStorageSet(SESSION_STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), ...sessionObj }));
  }

  function loadActiveSession() {
    try {
      const raw = safeStorageGet(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      // 18시간 이내 활성 세션만 복원
      if (!s || (Date.now() - (s.savedAt || 0)) > 18 * 3600 * 1000) return null;
      return s;
    } catch (_) { return null; }
  }

  function clearActiveSession() {
    safeStorageRemove(SESSION_STORAGE_KEY);
  }

  function getContextMode() {
    return safeStorageGet(CONTEXT_MODE_KEY) === 'field' ? 'field' : 'plan';
  }

  function setContextMode(mode) {
    const next = mode === 'field' ? 'field' : 'plan';
    safeStorageSet(CONTEXT_MODE_KEY, next);
    return next;
  }

  /* -----------------------------------------------------------------------
   * 3. Pure Route Engine: Cache-First + Lie-Fi 2.0s Hard Cut + Local Fallback
   * ----------------------------------------------------------------------- */
  function estimateOfflineRoute(stops, travelMode) {
    const isWalk = travelMode === 'walking';
    // 차량: 굴곡계수 1.32, 평균 ~41km/h (1.45분/km); 유모차 도보: 굴곡계수 1.18, 평균 3.2km/h (18.75분/km)
    const factor = isWalk ? 1.18 : 1.32;
    const minPerKm = isWalk ? 18.75 : 1.45;
    let totalDistM = 0;
    let totalDurSec = 0;
    const legs = [];

    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i], b = stops[i + 1];
      const dM = Math.max(50, haversineM(a.lat, a.lng, b.lat, b.lng) * factor);
      const durMin = Math.max(isWalk ? 1 : 2, Math.round((dM / 1000) * minPerKm));
      totalDistM += dM;
      totalDurSec += durMin * 60;
      legs.push({
        index: i,
        from: a.name,
        to: b.name,
        distanceM: Math.round(dM),
        driveMin: durMin,
        coords: [[a.lat, a.lng], [b.lat, b.lng]]
      });
    }

    return {
      coords: stops.map((s) => [s.lat, s.lng]),
      legs,
      roads: [],
      totalDistM: Math.round(totalDistM),
      totalDurSec: Math.round(totalDurSec),
      isRealRoad: false,
      source: 'fallback'
    };
  }

  // OSRM 실제 도로 경로 조회(Cache-First + 2초 Lie-Fi 타임아웃) 후 실패 시 오프라인 도로계수 폴백
  async function resolveRealRoadRoute(stops, travelMode, options) {
    const mode = travelMode === 'walking' ? 'walking' : 'driving';
    const opts = options || {};
    const validStops = (stops || []).map(normalizeStop).filter(Boolean);
    if (validStops.length < 2) {
      return { coords: [], legs: [], roads: [], totalDistM: 0, totalDurSec: 0, isRealRoad: false, source: 'fallback' };
    }

    // 1) Cache-First (0ms)
    const cacheKey = makeRouteCacheKey(validStops, mode);
    const cached = readRouteCache(cacheKey);
    if (cached && cached.encodedPath) {
      _diagStats.hits++;
      return {
        coords: decodePolyline(cached.encodedPath, 5),
        legs: cached.legs || [],
        roads: cached.roads || [],
        totalDistM: cached.totalDistM,
        totalDurSec: cached.totalDurSec,
        isRealRoad: true,
        source: 'cache'
      };
    }

    // 2) 강제 오프라인 또는 네트워크 오프라인 시 즉시 로컬 폴백
    const forceOffline = Boolean(opts.forceOffline) || isForceOffline() || (typeof navigator !== 'undefined' && navigator.onLine === false);
    if (!forceOffline && typeof fetch === 'function') {
      _diagStats.misses++;
      const profile = mode === 'walking' ? 'foot' : 'driving';
      const coordStr = validStops.map((s) => `${s.lng.toFixed(5)},${s.lat.toFixed(5)}`).join(';');
      const url = `${OSRM_BASE}/${profile}/${coordStr}?overview=full&geometries=polyline&steps=true`;
      const timeoutMs = Number(opts.timeoutMs) > 0 ? Number(opts.timeoutMs) : OSRM_LIEFI_TIMEOUT_MS;

      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const extSig = opts.signal;
      const onExtAbort = () => { if (ctrl) ctrl.abort(); };
      if (extSig) {
        if (extSig.aborted) { if (ctrl) ctrl.abort(); }
        else extSig.addEventListener('abort', onExtAbort, { once: true });
      }
      const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;

      try {
        const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
        if (timer) clearTimeout(timer);
        if (extSig) extSig.removeEventListener('abort', onExtAbort);
        if (res && res.ok) {
          const json = await res.json();
          if (json && json.routes && json.routes[0]) {
            const r = json.routes[0];
            const roads = extractMajorOahuRoads(r.legs || []);
            const legs = (r.legs || []).map((leg, i) => {
              const legCoords = [];
              (leg.steps || []).forEach((st) => {
                if (st.geometry) decodePolyline(st.geometry, 5).forEach((pt) => legCoords.push(pt));
              });
              const fallbackPts = [[validStops[i].lat, validStops[i].lng], [validStops[i + 1].lat, validStops[i + 1].lng]];
              const finalCoords = legCoords.length >= 2 ? legCoords : fallbackPts;
              return {
                index: i,
                from: validStops[i] ? validStops[i].name : `#${i + 1}`,
                to: validStops[i + 1] ? validStops[i + 1].name : `#${i + 2}`,
                distanceM: Math.round(leg.distance),
                driveMin: Math.max(1, Math.round(leg.duration / 60)),
                coords: finalCoords
              };
            });

            const cachePayload = {
              encodedPath: r.geometry,
              legs: legs.map((l) => ({
                index: l.index, from: l.from, to: l.to, distanceM: l.distanceM, driveMin: l.driveMin,
                coords: l.coords.filter((_, idx) => idx === 0 || idx === l.coords.length - 1 || idx % 3 === 0)
              })),
              roads,
              totalDistM: Math.round(r.distance),
              totalDurSec: Math.round(r.duration)
            };
            writeRouteCache(cacheKey, cachePayload);

            return {
              coords: decodePolyline(r.geometry, 5),
              legs,
              roads,
              totalDistM: cachePayload.totalDistM,
              totalDurSec: cachePayload.totalDurSec,
              isRealRoad: true,
              source: 'osrm'
            };
          }
        }
      } catch (err) {
        if (timer) clearTimeout(timer);
        if (extSig) extSig.removeEventListener('abort', onExtAbort);
        _diagStats.lastError = String(err && err.message ? err.message : err);
      }
    }

    _diagStats.fallbacks++;
    return estimateOfflineRoute(validStops, mode);
  }

  /* -----------------------------------------------------------------------
   * 4. 2-opt Stop Order Optimizer (Nearest Neighbor + 2-opt Swap)
   * ----------------------------------------------------------------------- */
  function calcSequenceDistM(seq, origin, roundTrip) {
    if (!seq.length) return 0;
    const start = origin || HOME_ANCHOR;
    let total = haversineM(start.lat, start.lng, seq[0].lat, seq[0].lng);
    for (let i = 0; i < seq.length - 1; i++) {
      total += haversineM(seq[i].lat, seq[i].lng, seq[i + 1].lat, seq[i + 1].lng);
    }
    if (roundTrip) {
      total += haversineM(seq[seq.length - 1].lat, seq[seq.length - 1].lng, start.lat, start.lng);
    }
    return total;
  }

  function optimizeStopOrder(stops, options) {
    const list = (stops || []).map(normalizeStop).filter(Boolean);
    if (list.length <= 1) return { ordered: list, savedKm: 0, changed: false };
    const opts = options || {};
    const origin = opts.origin || HOME_ANCHOR;
    const roundTrip = opts.roundTrip !== false;

    const origDist = calcSequenceDistM(list, origin, roundTrip);
    if (list.length === 2 && roundTrip) {
      // 2곳 왕복은 대칭이므로 첫 방문이 출발지에 더 가까운 쪽 선택
      const alt = [list[1], list[0]];
      const d0 = haversineM(origin.lat, origin.lng, list[0].lat, list[0].lng);
      const d1 = haversineM(origin.lat, origin.lng, list[1].lat, list[1].lng);
      const best = d1 + 150 < d0 ? alt : list;
      return { ordered: best, savedKm: 0, changed: best !== list };
    }

    // 1) Nearest Neighbor 초기해
    const rem = list.slice();
    const curSeq = [];
    let cur = origin;
    while (rem.length) {
      let bestI = 0, bestD = Infinity;
      for (let i = 0; i < rem.length; i++) {
        const d = haversineM(cur.lat, cur.lng, rem[i].lat, rem[i].lng);
        if (d < bestD) { bestD = d; bestI = i; }
      }
      cur = rem.splice(bestI, 1)[0];
      curSeq.push(cur);
    }

    // 2) 2-opt 개선 루프 (N <= 9 이므로 < 1ms)
    let improved = true;
    while (improved) {
      improved = false;
      const curD = calcSequenceDistM(curSeq, origin, roundTrip);
      for (let i = 0; i < curSeq.length - 1; i++) {
        for (let k = i + 1; k < curSeq.length; k++) {
          const cand = [
            ...curSeq.slice(0, i),
            ...curSeq.slice(i, k + 1).reverse(),
            ...curSeq.slice(k + 1)
          ];
          if (calcSequenceDistM(cand, origin, roundTrip) + 50 < curD) {
            curSeq.splice(0, curSeq.length, ...cand);
            improved = true;
          }
        }
      }
    }

    const optDist = calcSequenceDistM(curSeq, origin, roundTrip);
    const savedM = Math.max(0, origDist - optDist);
    const changed = curSeq.some((s, idx) => s.id !== list[idx].id);
    if (!changed || savedM < 150) {
      return { ordered: list, savedKm: 0, changed: false };
    }
    return { ordered: curSeq, savedKm: Number((savedM / 1000).toFixed(1)), changed: true };
  }

  /* -----------------------------------------------------------------------
   * 5. Balanced En-Route Corridor Engine (Outbound/Return Split + 12/25 + Safety)
   * ----------------------------------------------------------------------- */
  function buildRouteIndex(routeCoords) {
    if (!Array.isArray(routeCoords) || routeCoords.length < 2) return null;
    const pts = routeCoords.map(([lat, lng]) => projectOahu(lat, lng));
    const cumDist = new Float64Array(pts.length);
    const segLen = new Float64Array(pts.length - 1);
    for (let i = 1; i < pts.length; i++) {
      segLen[i - 1] = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      cumDist[i] = cumDist[i - 1] + segLen[i - 1];
    }
    return { pts, cumDist, segLen, totalDistM: cumDist[pts.length - 1] || 0 };
  }

  function projectToIndex(idx, routeCoords, lat, lng) {
    if (!idx || !idx.pts || idx.pts.length < 2) return null;
    const { x: px, y: py } = projectOahu(lat, lng);
    let bestSq = Infinity, bestAlong = 0, bestCross = 0, bestPt = routeCoords[0];
    for (let i = 0; i < idx.pts.length - 1; i++) {
      const ax = idx.pts[i].x, ay = idx.pts[i].y;
      const bx = idx.pts[i + 1].x, by = idx.pts[i + 1].y;
      const dx = bx - ax, dy = by - ay, lenSq = dx * dx + dy * dy;
      let t = lenSq > 0 ? ((px - ax) * dx + (py - ay) * dy) / lenSq : 0;
      t = t < 0 ? 0 : (t > 1 ? 1 : t);
      const cx = ax + t * dx, cy = ay + t * dy;
      const dSq = (px - cx) * (px - cx) + (py - cy) * (py - cy);
      // 엄격 부등호(<): 복귀/후반 세그먼트 하이재킹 방지
      if (dSq < bestSq) {
        bestSq = dSq;
        bestAlong = idx.cumDist[i] + idx.segLen[i] * t;
        bestCross = dx * (py - ay) - dy * (px - ax);
        const cA = routeCoords[i], cB = routeCoords[i + 1];
        bestPt = [cA[0] + (cB[0] - cA[0]) * t, cA[1] + (cB[1] - cA[1]) * t];
      }
    }
    return { minDistM: Math.sqrt(bestSq), alongRouteM: bestAlong, cross: bestCross, closestLatLng: bestPt };
  }

  function matchesCategory(pl, catFilter) {
    if (!pl) return false;
    if (!catFilter || catFilter === 'all') return true;
    const c = (pl.cat || '').toLowerCase();
    const tags = Array.isArray(pl.tags) ? pl.tags : [];
    if (catFilter === 'indoor') return c === 'indoor' || tags.includes('indoor') || pl.shade === true || Boolean(pl.indoor);
    if (catFilter === 'explore') return ['explore', 'momkids', 'beach', 'culture', 'view'].includes(c);
    if (catFilter === 'food') return ['dining', 'food', 'mart', 'shopping', 'cafe'].includes(c);
    if (catFilter === 'utility') return ['parking', 'mart', 'anchor'].includes(c) || pl.restroomGrade === 'A';
    return true;
  }

  function scoreCandidate(cand, catFilter, existingCats, isMidRoute) {
    const m = cand.extraMin;
    const detourPen = Math.min(m, 3) * 1.5 + Math.max(0, Math.min(m - 3, 5)) * 2.5 + Math.max(0, m - 8) * 4.5;
    const turnBonus = cand.turnType === 'out_right' ? 6 : (cand.turnType === 'ret_right' ? 2 : -4);
    let progBonus = 0;
    if (isMidRoute && typeof cand.progress === 'number') {
      const p = cand.progress;
      progBonus = 16 * Math.exp(-Math.pow(p - 0.56, 2) / (2 * 0.22 * 0.22)) - 12 * Math.max(0, 1 - p / 0.28);
    }
    const c = (cand.cat || '').toLowerCase();
    const catBonus = ['explore', 'momkids'].includes(c) ? 8 : (['dining', 'food'].includes(c) ? 6 : 2);
    const rrBonus = cand.restroomGrade === 'A' ? (catFilter === 'utility' ? 14 : 5) : 0;
    const compBonus = existingCats.has(c) ? -4 : (cand.place && cand.place.quickStop ? 6 : 3);
    const xmasPen = cand.xmasClosed ? -40 : 0;
    return Math.round(50 - detourPen + turnBonus + progBonus + catBonus + rrBonus + compBonus + xmasPen);
  }

  function buildPriorityBadges(pl, opts) {
    // 카드당 최대 2개 배지 상한: 1순위 안전·제약 → 2순위 운전/동선 편의
    const list = [];
    if (opts.xmasClosed) list.push('🎄 12/25 휴무');
    if (opts.breakInWarning) list.push('⚠️ 도난 주의');
    if (pl.restroomGrade === 'A') list.push('화장실 A');
    if (opts.turnLabel && opts.turnLabel !== '근처 스팟') list.push(opts.turnLabel);
    if (opts.zone === 'mid') list.push('중반 핵심');
    else if (opts.zone === 'early') list.push('출발 초반');
    if ((pl.tags || []).includes('indoor') || pl.shade === true) list.push('실내');
    return list.slice(0, 2);
  }

  // 가는 길/오는 길 분리 + 코올라우 산맥 장벽 필터 + 중반 핵심(30–78%) 우선 3구간 균형 추천
  function findSmartCandidates(routeRes, fullStops, options) {
    const opts = options || {};
    const placesObj = opts.places || (global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places) || {};
    const excludeIds = opts.excludeIds instanceof Set ? opts.excludeIds : new Set();
    const catFilter = opts.catFilter || 'explore';
    const isRound = opts.isRound !== false;
    const isWalk = opts.travelMode === 'walking';
    const radiusM = Number(opts.radiusM) > 0 ? Number(opts.radiusM) : (isWalk ? 600 : 2200);
    const dateISO = opts.dateISO || getHonoluluDateISO();
    const isChristmas = dateISO.endsWith('-12-25');
    const includeClosed = Boolean(opts.includeClosed);

    const legs = (routeRes && Array.isArray(routeRes.legs) && routeRes.legs.length) ? routeRes.legs : null;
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

    const NEARBY_R = isWalk ? 1200 : 12000;
    const startCutM = isWalk ? 200 : Math.max(2500, Math.min(5500, oneWayM * 0.16));
    const endCutM = isWalk ? 150 : Math.min(2000, oneWayM * 0.07);

    const validStops = (fullStops || []).map(normalizeStop).filter(Boolean);
    const existingCats = new Set(validStops.map((s) => (s.cat || '').toLowerCase()));
    const tailPlace = validStops.length >= 2
      ? (isRound && validStops.length >= 3 ? validStops[validStops.length - 2] : validStops[validStops.length - 1])
      : validStops[0];

    const rawCorridor = [];
    const nearby = [];

    Object.keys(placesObj).forEach((id) => {
      if (excludeIds.has(id) || id === HOME_ANCHOR.id) return;
      const pl = placesObj[id];
      if (!pl || !Number.isFinite(pl.lat) || !Number.isFinite(pl.lng)) return;
      if (!matchesCategory(pl, catFilter)) return;

      const xmasClosed = isChristmas && !isOpenOnChristmas(pl);
      if (xmasClosed && !includeClosed) return;
      const breakInWarning = isBreakInSpot(id, pl);
      const dHome = haversineM(HOME_ANCHOR.lat, HOME_ANCHOR.lng, pl.lat, pl.lng);

      // 1) 목적지 근처 20분
      if (tailPlace && (isWalk || dHome > 2500)) {
        const dTail = haversineM(tailPlace.lat, tailPlace.lng, pl.lat, pl.lng);
        if (dTail <= NEARBY_R && !crossesMountainBarrier([tailPlace.lat, tailPlace.lng], [pl.lat, pl.lng])) {
          const driveMin = isWalk
            ? Math.max(1, Math.round((dTail * 1.18) / 53.3))
            : Math.max(2, Math.round((dTail * 1.32) / 680));
          if (driveMin <= 20) {
            const cand = {
              id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
              restroomGrade: pl.restroomGrade || '', place: pl, kind: 'nearby',
              driveMin, extraMin: driveMin, distM: Math.round(dTail),
              rightSide: true, side: 'right', turnType: 'out_right', turnLabel: '근처 스팟',
              zone: 'near', progress: 1, breakInWarning, xmasClosed,
              tags: buildPriorityBadges(pl, { breakInWarning, xmasClosed, turnLabel: '근처 스팟', zone: 'near' }),
              score: 0
            };
            cand.score = scoreCandidate(cand, catFilter, existingCats, false);
            nearby.push(cand);
          }
        }
      }

      // 2) 가는 길 경유지 (편도 폴리라인 분리 + 코올라우 산맥 필터 + 3구간 균형)
      if (outIdx && oneWayM > (isWalk ? 400 : 3000) && dHome > startCutM) {
        const outHit = projectToIndex(outIdx, outCoords, pl.lat, pl.lng);
        if (!outHit || outHit.minDistM > radiusM) return;
        if (outHit.alongRouteM < startCutM || outHit.alongRouteM > oneWayM - endCutM) return;
        if (tailPlace && haversineM(tailPlace.lat, tailPlace.lng, pl.lat, pl.lng) <= endCutM) return;
        if (crossesMountainBarrier(outHit.closestLatLng, [pl.lat, pl.lng])) return;

        const outRight = outHit.cross < 0;
        let turnType = outRight ? 'out_right' : 'left';
        let turnLabel = isWalk ? '가는길 인접' : (outRight ? '가는길 우회전' : '좌회전 진입');
        if (!isWalk && !outRight && retIdx) {
          const retHit = projectToIndex(retIdx, retCoords, pl.lat, pl.lng);
          if (retHit && retHit.minDistM <= radiusM && retHit.cross < 0) {
            turnType = 'ret_right';
            turnLabel = '복귀길 우회전';
          }
        }

        const isEasy = turnType !== 'left';
        const extraDistM = outHit.minDistM * 2 * (isWalk ? 1.15 : (isEasy ? 1.25 : 1.45));
        const extraMin = isWalk
          ? Math.max(1, Math.round(extraDistM / 53.3))
          : Math.max(2, Math.round(extraDistM / 560 + (isEasy ? 1.5 : 3.0)));
        if (extraMin > 16) return;

        const progress = Math.max(0, Math.min(1, outHit.alongRouteM / oneWayM));
        const zone = progress < 0.30 ? 'early' : (progress < 0.78 ? 'mid' : 'late');
        const cand = {
          id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
          restroomGrade: pl.restroomGrade || '', place: pl, kind: 'corridor',
          driveMin: extraMin, extraMin, distM: Math.round(outHit.minDistM),
          alongRouteM: Math.round(outHit.alongRouteM), progress, zone,
          rightSide: isEasy, side: isEasy ? 'right' : 'left', turnType, turnLabel,
          breakInWarning, xmasClosed,
          tags: buildPriorityBadges(pl, { breakInWarning, xmasClosed, turnLabel, zone }),
          score: 0
        };
        cand.score = scoreCandidate(cand, catFilter, existingCats, true);
        rawCorridor.push(cand);
      }
    });

    // 3구간 균형 슬롯: 중반 핵심(1–3 최우선, 최대 6) → 도착지 접근(최대 4) → 출발 초반(최대 2)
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

  // 40분+ 연속 주행 구간 분할용: 해당 구간 35–65% 지점의 화장실 A + 무료주차 후보 추천
  function findMidStretchRestroomStops(routeRes, fullStops, options) {
    const opts = options || {};
    const legs = (routeRes && routeRes.legs) || [];
    if (!legs.length) return { longestLegIndex: 0, candidates: [] };
    let longestIdx = 0, maxMin = -1;
    legs.forEach((l, i) => {
      if ((l.driveMin || 0) > maxMin) { maxMin = l.driveMin || 0; longestIdx = i; }
    });
    const leg = legs[longestIdx];
    const legCoords = (leg && leg.coords) || [];
    const idx = buildRouteIndex(legCoords);
    if (!idx || idx.totalDistM < 2000) return { longestLegIndex: longestIdx, candidates: [] };

    const placesObj = opts.places || (global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places) || {};
    const excludeIds = new Set((fullStops || []).map((s) => s.id));
    const dateISO = opts.dateISO || getHonoluluDateISO();
    const isChristmas = dateISO.endsWith('-12-25');
    const picks = [];

    Object.keys(placesObj).forEach((id) => {
      if (excludeIds.has(id) || id === HOME_ANCHOR.id) return;
      const pl = placesObj[id];
      if (!pl || pl.restroomGrade !== 'A' || !Number.isFinite(pl.lat)) return;
      if (isChristmas && !isOpenOnChristmas(pl)) return;
      const hit = projectToIndex(idx, legCoords, pl.lat, pl.lng);
      if (!hit || hit.minDistM > 3200) return;
      if (crossesMountainBarrier(hit.closestLatLng, [pl.lat, pl.lng])) return;
      const p = hit.alongRouteM / idx.totalDistM;
      if (p < 0.25 || p > 0.78) return;
      const centerBonus = 1 - Math.abs(p - 0.5) * 2;
      const rightBonus = hit.cross < 0 ? 10 : 0;
      const score = Math.round(60 + centerBonus * 25 + rightBonus - hit.minDistM / 200);
      picks.push({
        id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
        restroomGrade: 'A', distM: Math.round(hit.minDistM), progress: p,
        insertIndex: longestIdx, score,
        tags: ['화장실 A', hit.cross < 0 ? '가는길 우회전' : '중간 휴식']
      });
    });

    picks.sort((a, b) => b.score - a.score);
    return { longestLegIndex: longestIdx, longestMin: maxMin, candidates: picks.slice(0, 3) };
  }

  // 만 2세·5세 긴급 화장실 A 1탭 SOS Top 3
  function findNearestRestroomA(originLatLng, options) {
    const opts = options || {};
    const placesObj = opts.places || (global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places) || {};
    const orig = (originLatLng && isInsideOahu(originLatLng.lat, originLatLng.lng)) ? originLatLng : HOME_ANCHOR;
    const indoorOnly = Boolean(opts.indoorOnly);
    const limit = opts.limit || 3;
    const list = [];

    Object.keys(placesObj).forEach((id) => {
      const pl = placesObj[id];
      if (!pl || pl.restroomGrade !== 'A' || !Number.isFinite(pl.lat)) return;
      const isIndoor = (pl.tags || []).includes('indoor') || pl.shade === true || pl.cat === 'indoor';
      if (indoorOnly && !isIndoor) return;
      if (crossesMountainBarrier(orig.lat, orig.lng, pl.lat, pl.lng)) return;
      const dM = haversineM(orig.lat, orig.lng, pl.lat, pl.lng);
      if (id === 'aston_waikiki_sunset' && dM < 25) return;
      const walkMin = Math.max(1, Math.round((dM * 1.18) / 53.3));
      const driveMin = Math.max(1, Math.round((dM * 1.32) / 680));
      list.push({
        id, name: pl.name || id, lat: pl.lat, lng: pl.lng, cat: pl.cat || 'explore',
        restroomGrade: 'A', isIndoor, distM: Math.round(dM), walkMin, driveMin,
        walkUrl: `https://www.google.com/maps/dir/?api=1&destination=${pl.lat},${pl.lng}&travelmode=walking`,
        driveUrl: `https://www.google.com/maps/dir/?api=1&destination=${pl.lat},${pl.lng}&travelmode=driving`
      });
    });

    list.sort((a, b) => a.distM - b.distM);
    return list.slice(0, limit);
  }

  /* -----------------------------------------------------------------------
   * 6. Time Budget & Deep Links (Coordinate-First + Field Mode GPS Origin)
   * ----------------------------------------------------------------------- */
  function evaluateTimeBudget(departMin, legs, stopCount, isRoundTrip, travelMode) {
    const legMins = (Array.isArray(legs) && legs.length) ? legs.map((l) => l.driveMin || 10) : [25];
    const totalDrive = legMins.reduce((a, b) => a + b, 0);
    let maxStretchMin = 0, longestLegIndex = 0;
    legMins.forEach((m, i) => { if (m > maxStretchMin) { maxStretchMin = m; longestLegIndex = i; } });
    const dwellPerStop = travelMode === 'walking' ? 35 : 55;
    const dwellMin = Math.max(1, stopCount) * dwellPerStop;
    const bufferMin = Math.max(1, stopCount) * 10;
    const retMin = departMin + totalDrive + dwellMin + bufferMin;
    const margin = SUNSET_MIN - retMin;
    const avail = Math.max(60, SUNSET_MIN - departMin);
    const hh = String(Math.floor(retMin / 60) % 24).padStart(2, '0');
    const mm = String(retMin % 60).padStart(2, '0');

    let status = { cls: 'safe', label: '여유 ☀️' };
    if (margin < 0) status = { cls: 'over', label: '일몰 초과 🌅' };
    else if (margin < 60) status = { cls: 'tight', label: '빠듯 ⚠️' };

    return {
      returnText: `${hh}:${mm}`,
      totalDrive,
      dwellMin,
      status,
      driveRatio: Math.min(100, Math.round((totalDrive / avail) * 100)),
      stayRatio: Math.min(100, Math.round(((dwellMin + bufferMin) / avail) * 100)),
      maxStretchMin,
      longestLegIndex,
      needsRestroom: travelMode !== 'walking' && maxStretchMin >= 40,
      isRoundTrip: Boolean(isRoundTrip)
    };
  }

  function buildGoogleMapsUrl(stops, options) {
    const opts = options || {};
    const valid = (stops || []).map(normalizeStop).filter(Boolean);
    if (!valid.length) return `https://www.google.com/maps/dir/?api=1&destination=${HOME_ANCHOR.lat},${HOME_ANCHOR.lng}&travelmode=driving`;
    const isRound = opts.roundTrip !== false;
    const mode = opts.travelMode === 'walking' ? 'walking' : 'driving';
    const isField = opts.contextMode === 'field';

    // 오프라인 Google Maps 호환을 위해 수치 좌표(lat,lng) 우선 전달
    const originStop = normalizeStop(opts.origin) || HOME_ANCHOR;
    const originParam = isField ? '' : `&origin=${originStop.lat},${originStop.lng}`;
    const destStop = isRound ? originStop : valid[valid.length - 1];
    const wayStops = (isRound ? valid : valid.slice(0, -1)).slice(0, 9);
    const waypointsParam = wayStops.length
      ? `&waypoints=${wayStops.map((s) => `${s.lat},${s.lng}`).join('|')}`
      : '';
    return `https://www.google.com/maps/dir/?api=1${originParam}&destination=${destStop.lat},${destStop.lng}${waypointsParam}&travelmode=${mode}`;
  }

  function buildKakaoCourseText(course) {
    const stops = (course && course.stops) || [];
    const isWalk = course && course.travelMode === 'walking';
    const isRound = course && course.roundTrip !== false;
    const origLabel = (course && course.origin && course.origin.id !== HOME_ANCHOR.id) ? `✈️ ${course.origin.name}` : '🏠 숙소';
    const routeLine = [origLabel, ...stops.map((s, i) => `${i + 1}. ${s.name}`), ...(isRound ? [origLabel] : [])].join(' → ');
    return [
      `🌴 [Aloha 2026 · ${course.dateTag || '오아후 동선'}]`,
      `📍 ${routeLine}`,
      `${isWalk ? '🚶 유모차 도보' : '🚗 차량'} ${course.distKm || '?'}km · 약 ${course.driveMin || '?'}분 (${isRound ? '복귀' : '도착'} ${course.returnText || ''} ${course.statusLabel || ''})`,
      course.gmapsUrl ? `🗺️ 구글맵 바로 열기:\n${course.gmapsUrl}` : ''
    ].filter(Boolean).join('\n');
  }

  /* -----------------------------------------------------------------------
   * 7. Offline Fullpack Engine (IndexedDB Tiles + Checkpoint Resume + WakeLock)
   * ----------------------------------------------------------------------- */
  let _tileDbPromise = null;
  let _isDownloading = false;
  let _downloadAbort = false;
  let _dlRunSeq = 0;
  let _dlStatus = { state: 'idle', pct: 0, step: 0, text: '', metrics: {} };
  const _subscribers = new Set();

  function notifyOfflineListeners() {
    const snap = getOfflineStatusSync();
    _subscribers.forEach((fn) => { try { fn(snap); } catch (_) {} });
  }

  function lngLatToTile(lng, lat, z) {
    const n = Math.pow(2, z);
    const x = Math.floor(((lng + 180) / 360) * n);
    const latRad = (lat * Math.PI) / 180;
    const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
    return { x, y };
  }

  // 오아후 전 섬 z10–z16 타일 좌표 목록은 고정 상수이므로 최초 1회 계산 후 메모이제이션
  let _cachedFullpackTiles = null;
  function buildOahuFullpackTileList() {
    if (_cachedFullpackTiles) return _cachedFullpackTiles;
    const regions = [
      // 1) 오아후 전 섬 빈틈 0% z10–z14 (1,000장)
      { minLat: 21.245, maxLat: 21.715, minLng: -158.285, maxLng: -157.645, zooms: [10, 11, 12, 13, 14] },
      // 2) 호놀룰루·와이키키·공항·진주만·다이아몬드헤드·하나우마베이 고화질 z15
      { minLat: 21.255, maxLat: 21.385, minLng: -157.965, maxLng: -157.685, zooms: [15] },
      // 3) 동부 해안·카일루아·카네오헤·쿠알로아·PCC 고화질 z15
      { minLat: 21.365, maxLat: 21.655, minLng: -157.935, maxLng: -157.695, zooms: [15] },
      // 4) 노스쇼어(할레이바·와이메아·거북이·카후쿠·돌플랜테이션) 고화질 z15
      { minLat: 21.500, maxLat: 21.705, minLng: -158.130, maxLng: -157.915, zooms: [15] },
      // 5) 서부(와이켈레·카폴레이·코올리나) 고화질 z15
      { minLat: 21.315, maxLat: 21.415, minLng: -158.145, maxLng: -157.990, zooms: [15] },
      // 6) 와이키키·알라모아나·힐튼·숙소·다이아몬드헤드 유모차 도보 초고화질 z16
      { minLat: 21.258, maxLat: 21.302, minLng: -157.858, maxLng: -157.800, zooms: [16] }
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
            if (!seen.has(key)) { seen.add(key); tiles.push({ z, x, y, key }); }
          }
        }
      });
    });
    _cachedFullpackTiles = tiles;
    return tiles;
  }

  function openTileDB() {
    if (_tileDbPromise) return _tileDbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    _tileDbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(TILE_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(TILE_STORE)) db.createObjectStore(TILE_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => { _tileDbPromise = null; resolve(null); };
        req.onblocked = () => { _tileDbPromise = null; resolve(null); };
      } catch (_) { _tileDbPromise = null; resolve(null); }
    });
    return _tileDbPromise;
  }

  async function getTileBlob(key) {
    const db = await openTileDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(TILE_STORE, 'readonly');
        const req = tx.objectStore(TILE_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
        tx.onabort = () => resolve(null);
      } catch (_) { resolve(null); }
    });
  }

  async function getTileBlobWithParent(z, x, y) {
    const exact = await getTileBlob(`${z}/${x}/${y}`);
    if (exact && exact.size > 500) return { blob: exact, scale: 1, dx: 0, dy: 0 };
    for (let dz = 1; dz <= 3; dz++) {
      const pz = z - dz;
      if (pz < 10) break;
      const factor = 1 << dz;
      const px = Math.floor(x / factor);
      const py = Math.floor(y / factor);
      const pBlob = await getTileBlob(`${pz}/${px}/${py}`);
      if (pBlob && pBlob.size > 500) {
        return { blob: pBlob, scale: factor, dx: x - px * factor, dy: y - py * factor };
      }
    }
    return null;
  }

  function isForceOffline() {
    return safeStorageGet(FORCE_OFFLINE_KEY) === '1';
  }

  function setForceOffline(flag) {
    if (flag) safeStorageSet(FORCE_OFFLINE_KEY, '1');
    else safeStorageRemove(FORCE_OFFLINE_KEY);
    notifyOfflineListeners();
    return isForceOffline();
  }

  async function saveTileBlob(key, blob) {
    const db = await openTileDB();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(TILE_STORE, 'readwrite');
        tx.objectStore(TILE_STORE).put(blob, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_) { resolve(false); }
    });
  }

  async function countStoredTiles() {
    const db = await openTileDB();
    if (!db) return 0;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(TILE_STORE, 'readonly');
        const req = tx.objectStore(TILE_STORE).count();
        req.onsuccess = () => resolve(req.result || 0);
        req.onerror = () => resolve(0);
      } catch (_) { resolve(0); }
    });
  }

  async function getAllStoredTileKeys() {
    const db = await openTileDB();
    if (!db) return new Set();
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(TILE_STORE, 'readonly');
        const store = tx.objectStore(TILE_STORE);
        if (typeof store.getAllKeys === 'function') {
          const req = store.getAllKeys();
          req.onsuccess = () => resolve(new Set(req.result || []));
          req.onerror = () => resolve(new Set());
        } else {
          resolve(new Set());
        }
      } catch (_) { resolve(new Set()); }
    });
  }

  function readOfflineMeta() {
    try { return JSON.parse(safeStorageGet(OFFLINE_META_KEY) || 'null'); } catch (_) { return null; }
  }

  function getOfflineStatusSync() {
    const meta = readOfflineMeta();
    if (_isDownloading) return { ..._dlStatus, state: 'downloading', meta };
    if (_dlStatus.state === 'paused') return { ..._dlStatus, meta };
    if (meta) return { state: meta.partial ? 'partial' : 'ready', pct: meta.partial ? 80 : 100, step: 4, text: `마지막 저장: ${meta.savedAt}`, metrics: meta, meta };
    return { state: 'idle', pct: 0, step: 0, text: '인천공항 T2 또는 집 Wi-Fi에서 1회 받아두세요.', metrics: {}, meta: null };
  }

  function toWikiThumbUrl(u, w) {
    if (!u || !u.includes('commons.wikimedia.org/wiki/Special:FilePath/')) return u;
    return u.includes('width=') ? u.replace(/width=\d+/, `width=${w}`) : `${u}${u.includes('?') ? '&' : '?'}width=${w}`;
  }

  function collectAllAppImageUrls(extraUrls) {
    const urls = new Set();
    const visited = new WeakSet();
    const imgRe = /^https:\/\/.+\.(jpg|jpeg|png|webp)(\?.*)?$/i;
    function addImg(u) {
      if (!u || typeof u !== 'string') return;
      if (u.includes('commons.wikimedia.org/wiki/Special:FilePath/')) {
        // sw.js ignoreSearch 폴백과 연동해 고화질 800px 1종만 저장 (중복 4배 제거 · 속도 3배 향상)
        urls.add(toWikiThumbUrl(u, 800));
      } else if (imgRe.test(u) || u.includes('upload.wikimedia.org/')) {
        urls.add(u);
      }
    }
    function scan(obj, depth) {
      if (!obj || depth > 6) return;
      if (typeof obj === 'string') { addImg(obj); return; }
      if (typeof obj !== 'object' || visited.has(obj)) return;
      visited.add(obj);
      if (Array.isArray(obj)) { for (let i = 0; i < obj.length; i++) scan(obj[i], depth + 1); }
      else { Object.keys(obj).forEach((k) => scan(obj[k], depth + 1)); }
    }
    [
      global.HAWAII_MAP_DATA, global.T, global.TIPS_DATA, global.EXPLORE_DATA,
      global.DINING_DATA, global.SHOPPING_DATA, global.GUIDEBOOK_DATA,
      global.SCHEDULE_DATA, global.S, global.PHRASES_DB
    ].forEach((r) => scan(r, 0));
    if (Array.isArray(extraUrls)) extraUrls.forEach(addImg);
    // 앱 전체 1,087개 고유 사진(Wikimedia 다중 해상도 포함 2,423개 URL)이 뒤쪽 탭까지 1장도 누락되지 않도록 상한 해제
    return Array.from(urls);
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
      if (db) {
        await new Promise((resolve) => {
          const tx = db.transaction(TILE_STORE, 'readwrite');
          tx.objectStore(TILE_STORE).clear();
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        });
      }
    } catch (_) {}
    safeStorageRemove(OFFLINE_META_KEY);
    _dlStatus = { state: 'idle', pct: 0, step: 0, text: '초기화 완료', metrics: {} };
    notifyOfflineListeners();
    return true;
  }

  async function runOfflineFullpackDownload(options) {
    if (_isDownloading) return { ok: false, aborted: false };
    const opts = options || {};
    const onProgress = typeof opts.onProgress === 'function' ? opts.onProgress : null;
    const tileFetcher = typeof opts.tileFetcher === 'function' ? opts.tileFetcher : null;
    const myRun = ++_dlRunSeq;
    const isCancelled = () => _downloadAbort || myRun !== _dlRunSeq;
    _isDownloading = true;
    _downloadAbort = false;
    let wakeLock = null;
    let persisted = false;

    const prevMeta = readOfflineMeta() || {};
    const savePartialMeta = (extra) => {
      const m = {
        savedAt: new Date().toLocaleString('ko-KR'),
        routesSaved: prevMeta.routesSaved || 0,
        imgsSaved: prevMeta.imgsSaved || 0,
        tilesSaved: prevMeta.tilesSaved || 0,
        totalTiles: (opts.tilesOverride || buildOahuFullpackTileList()).length,
        tilesSkipped: 0,
        estMB: prevMeta.estMB || '',
        persisted,
        partial: true,
        ...(_dlStatus.metrics || {}),
        ...(extra || {})
      };
      safeStorageSet(OFFLINE_META_KEY, JSON.stringify(m));
      return m;
    };
    const report = (pct, text, step, metrics) => {
      _dlStatus = { state: 'downloading', pct, step, text, metrics: { ..._dlStatus.metrics, ...(metrics || {}) } };
      if (onProgress) onProgress(pct, text, step, _dlStatus.metrics);
      notifyOfflineListeners();
    };

    try {
      if (typeof navigator !== 'undefined' && navigator.wakeLock && navigator.wakeLock.request) {
        try { wakeLock = await navigator.wakeLock.request('screen'); } catch (_) {}
      }
      if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) {
        try { persisted = await navigator.storage.persist(); } catch (_) {}
      }

      const dataVer = global.DATA_VER || VER;
      report(4, '1/4 앱 본체 · 14일 일정 · 영어 · Leaflet 엔진 저장 중...', 1);
      const coreUrls = [
        './', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
        `./schedule-data.js?v=${dataVer}`, `./explore-data.js?v=${dataVer}`,
        `./dining-tips-data.js?v=${dataVer}`, `./shopping-data.js?v=${dataVer}`,
        `./guidebook-data.js?v=${dataVer}`, `./phrases-data.js?v=${dataVer}`,
        `./map-data.js?v=${dataVer}`, `./map-routing.js?v=${dataVer}`, `./map-core.js?v=${dataVer}`,
        './schedule-data.js', './explore-data.js', './dining-tips-data.js',
        './shopping-data.js', './guidebook-data.js', './phrases-data.js',
        './map-data.js', './map-routing.js', './map-core.js',
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js',
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css',
        'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
        'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      ];
      if (typeof caches !== 'undefined' && typeof fetch === 'function') {
        const cache = await caches.open(FULLPACK_CACHE);
        await Promise.allSettled(coreUrls.map(async (u) => {
          const isExternal = /^https?:\/\//.test(u);
          // 외부 CDN(Leaflet)은 체크포인트 스킵, 동일 출처 앱 본체/스크립트는 최신 버전으로 항상 갱신
          if (isExternal) {
            const hit = await cache.match(u);
            if (hit) return;
          }
          const r = await fetch(u, isExternal ? { mode: 'cors' } : { cache: 'reload' }).catch(() => null);
          if (r && r.ok) await cache.put(u, r);
        }));
      }
      if (_downloadAbort) { _isDownloading = false; savePartialMeta({}); _dlStatus.state = 'paused'; _dlStatus.text = '일시 중단됨 · 이어받기 가능'; notifyOfflineListeners(); return { ok: false, aborted: true }; }

      // 2) 5대 코스 + 14일 일정(Object) OSRM 프리캐시
      // 지도 탭 미진입 상태에서 풀팩 실행 시에도 SCHEDULE_DATA + HAWAII_MAP_DATA로 14일 경로를 직접 매핑
      const rawSched = global.HAWAII_SCHEDULE_ROUTES;
      let schedRoutes = Array.isArray(rawSched)
        ? rawSched
        : (rawSched && typeof rawSched === 'object' ? Object.values(rawSched) : []);
      if (!schedRoutes.length && global.SCHEDULE_DATA && Array.isArray(global.SCHEDULE_DATA.events) && global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places) {
        const mdPlaces = global.HAWAII_MAP_DATA.places;
        const mdAliases = global.HAWAII_MAP_DATA.aliases || {};
        const normKey = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
        const byNorm = {};
        Object.keys(mdPlaces).forEach((pid) => { byNorm[normKey(mdPlaces[pid].name)] = pid; });
        Object.keys(mdAliases).forEach((al) => { byNorm[normKey(al)] = mdAliases[al]; });
        const byDate = {};
        global.SCHEDULE_DATA.events.forEach((ev) => {
          if (!ev || !ev.date) return;
          const tNorm = normKey(ev.title || ev.place || '');
          let matchedId = byNorm[tNorm];
          if (!matchedId && tNorm.length >= 2) {
            const hitKey = Object.keys(byNorm).find((k) => k.length >= 2 && (tNorm.includes(k) || k.includes(tNorm)));
            if (hitKey) matchedId = byNorm[hitKey];
          }
          if (matchedId && mdPlaces[matchedId]) {
            if (!byDate[ev.date]) byDate[ev.date] = [];
            if (byDate[ev.date][byDate[ev.date].length - 1] !== matchedId) byDate[ev.date].push(matchedId);
          }
        });
        schedRoutes = Object.keys(byDate).sort().map((d) => ({ date: d, stops: byDate[d] })).filter((r) => r.stops.length >= 2);
      }
      const totalRouteJobs = DRIVE_PRESETS.length + Math.min(schedRoutes.length, 14);
      let routesSaved = 0;
      for (let i = 0; i < DRIVE_PRESETS.length; i++) {
        if (_downloadAbort) { _isDownloading = false; savePartialMeta({}); _dlStatus.state = 'paused'; _dlStatus.text = '일시 중단됨 · 이어받기 가능'; notifyOfflineListeners(); return { ok: false, aborted: true }; }
        const p = DRIVE_PRESETS[i];
        const pOrigin = p.origin || HOME_ANCHOR;
        const pIsRound = p.tripMode ? p.tripMode === 'round' : (p.mode === 'driving');
        const stops = pIsRound ? [pOrigin, ...p.stops, pOrigin] : [pOrigin, ...p.stops];
        const res = await resolveRealRoadRoute(stops, p.mode, { timeoutMs: 3500 });
        if (res && res.isRealRoad) routesSaved++;
        report(14 + Math.round(((i + 1) / Math.max(1, totalRouteJobs)) * 11), `2/4 실제 도로 경로 (${routesSaved}/${DRIVE_PRESETS.length}코스)...`, 2, { routesSaved });
      }
      const placesObj = (global.HAWAII_MAP_DATA && global.HAWAII_MAP_DATA.places) || {};
      for (let i = 0; i < Math.min(schedRoutes.length, 14); i++) {
        if (_downloadAbort) { _isDownloading = false; savePartialMeta({}); _dlStatus.state = 'paused'; _dlStatus.text = '일시 중단됨 · 이어받기 가능'; notifyOfflineListeners(); return { ok: false, aborted: true }; }
        const sr = schedRoutes[i];
        let pts = [];
        if (sr && Array.isArray(sr.stops)) pts = sr.stops.map((id) => placesObj[id]).filter(Boolean);
        else if (sr && Array.isArray(sr.via)) pts = sr.via.map((id) => placesObj[id]).filter(Boolean);
        else if (sr && Array.isArray(sr.coords)) pts = sr.coords.map((c, idx) => ({ id: `sr_${i}_${idx}`, name: `일정${idx + 1}`, lat: c[0], lng: c[1] }));
        if (pts.length >= 2) await resolveRealRoadRoute(pts, 'driving', { timeoutMs: 3000 });
      }

      // 공항(HNL) ↔ 숙소(2510호) 핵심 경로도 함께 프리캐시
      if (!_downloadAbort) {
        const hnlRes = await resolveRealRoadRoute([HNL_ANCHOR, HOME_ANCHOR], 'driving', { timeoutMs: 3000 });
        if (hnlRes && hnlRes.isRealRoad) routesSaved++;
      }

      // 3) 여행 사진 고화질 프리캐시 — 기존 캐시 사전 스캔으로 중단 지점부터 즉시 이어받기
      const imgUrls = collectAllAppImageUrls(opts.extraImageUrls);
      let imgsSaved = 0, opaqueUsed = 0;
      if (imgUrls.length && typeof caches !== 'undefined' && typeof fetch === 'function') {
        const imgCache = await caches.open(FULLPACK_CACHE);
        const cachedKeys = await imgCache.keys().catch(() => []);
        const exactSet = new Set();
        const wikiBaseSet = new Set();
        cachedKeys.forEach((req) => {
          const ru = req && req.url;
          if (!ru) return;
          exactSet.add(ru);
          if (ru.includes('commons.wikimedia.org/wiki/Special:FilePath/')) {
            wikiBaseSet.add(ru.split('?')[0]);
          }
        });
        const pendingImgs = [];
        for (let k = 0; k < imgUrls.length; k++) {
          const u = imgUrls[k];
          const isHit = exactSet.has(u) || (u.includes('commons.wikimedia.org/wiki/Special:FilePath/') && wikiBaseSet.has(u.split('?')[0]));
          if (isHit) imgsSaved++;
          else pendingImgs.push(u);
        }
        const totalImgs = imgUrls.length;
        report(25 + Math.round((imgsSaved / Math.max(1, totalImgs)) * 20), `3/4 여행 사진 고화질 저장 (${imgsSaved}/${totalImgs}장)...`, 3, { routesSaved, imgsSaved, totalImgs });
        for (let i = 0; i < pendingImgs.length; i += 8) {
          if (isCancelled()) {
            if (myRun === _dlRunSeq) {
              _isDownloading = false;
              savePartialMeta({ routesSaved, imgsSaved, totalImgs });
              _dlStatus.state = 'paused';
              _dlStatus.text = `일시 중단됨 (사진 ${imgsSaved}/${totalImgs}장 · 이어받기 가능)`;
              notifyOfflineListeners();
            }
            return { ok: false, aborted: true };
          }
          const batch = pendingImgs.slice(i, i + 8);
          await Promise.allSettled(batch.map(async (u) => {
            if (isCancelled()) return;
            try {
              const res = await fetch(u, { mode: 'cors' });
              const ct = (res && res.headers && res.headers.get('content-type')) || '';
              if (res && res.ok && (!ct || ct.startsWith('image/'))) { await imgCache.put(u, res); imgsSaved++; }
            } catch (_) {
              if (opaqueUsed < 600) {
                try {
                  const r2 = await fetch(u, { mode: 'no-cors' });
                  if (r2 && r2.type === 'opaque') { opaqueUsed++; await imgCache.put(u, r2); imgsSaved++; }
                } catch (__) {}
              }
            }
          }));
          if (isCancelled()) {
            if (myRun === _dlRunSeq) {
              _isDownloading = false;
              savePartialMeta({ routesSaved, imgsSaved, totalImgs });
              _dlStatus.state = 'paused';
              _dlStatus.text = `일시 중단됨 (사진 ${imgsSaved}/${totalImgs}장 · 이어받기 가능)`;
              notifyOfflineListeners();
            }
            return { ok: false, aborted: true };
          }
          const doneCnt = Math.min(totalImgs, imgsSaved + (i + batch.length - Math.min(batch.length, imgsSaved)));
          report(25 + Math.round((Math.min(totalImgs, totalImgs - pendingImgs.length + i + batch.length) / Math.max(1, totalImgs)) * 20), `3/4 여행 사진 고화질 저장 (${imgsSaved}/${totalImgs}장)...`, 3, { routesSaved, imgsSaved, totalImgs });
          if (i % 48 === 0) savePartialMeta({ routesSaved, imgsSaved, totalImgs });
        }
      }

      // 4) 오아후 전 섬 초고화질 z10–z16 지도 타일 2,654장 — IndexedDB 키 사전 스캔으로 중단 지점부터 즉시 이어받기
      const tiles = opts.tilesOverride || buildOahuFullpackTileList();
      const storedTileKeys = await getAllStoredTileKeys();
      const pendingTiles = [];
      let tilesSaved = 0, tilesSkipped = 0, tilesFailed = 0;
      for (let k = 0; k < tiles.length; k++) {
        if (storedTileKeys.has(tiles[k].key)) { tilesSaved++; tilesSkipped++; }
        else pendingTiles.push(tiles[k]);
      }
      report(45 + Math.round((tilesSaved / Math.max(1, tiles.length)) * 53), `4/4 오아후 초고화질 지도 (${tilesSaved}/${tiles.length}장)...`, 4, { routesSaved, imgsSaved, tilesSaved, tilesFailed, totalTiles: tiles.length });
      for (let i = 0; i < pendingTiles.length; i += 10) {
        if (isCancelled()) {
          if (myRun === _dlRunSeq) {
            _isDownloading = false;
            savePartialMeta({ routesSaved, imgsSaved, tilesSaved, tilesSkipped, tilesFailed, totalTiles: tiles.length });
            _dlStatus.state = 'paused';
            _dlStatus.text = `일시 중단됨 (타일 ${tilesSaved}/${tiles.length}장 · 이어받기 가능)`;
            notifyOfflineListeners();
          }
          return { ok: false, aborted: true, tilesSaved, tilesSkipped };
        }
        const batch = pendingTiles.slice(i, i + 10);
        await Promise.allSettled(batch.map(async (t) => {
          if (isCancelled()) return;
          const url = ESRI_TILE_URL.replace('{z}', t.z).replace('{y}', t.y).replace('{x}', t.x);
          for (let attempt = 0; attempt < 2; attempt++) {
            if (isCancelled()) return;
            const tCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const tTimer = tCtrl ? setTimeout(() => { try { tCtrl.abort(); } catch (_) {} }, 8000) : null;
            try {
              const res = tileFetcher ? await tileFetcher(url, t) : await fetch(url, { mode: 'cors', signal: tCtrl ? tCtrl.signal : undefined });
              if (tTimer) clearTimeout(tTimer);
              const ct = (res && res.headers && res.headers.get('content-type')) || '';
              if (res && res.ok && ct.startsWith('image/')) {
                const blob = await res.blob();
                if (blob && blob.size > 500) { await saveTileBlob(t.key, blob); tilesSaved++; return; }
              }
            } catch (_) { if (tTimer) clearTimeout(tTimer); }
            if (attempt === 0) await new Promise((r) => setTimeout(r, 250));
          }
          tilesFailed++;
        }));
        if (isCancelled()) {
          if (myRun === _dlRunSeq) {
            _isDownloading = false;
            savePartialMeta({ routesSaved, imgsSaved, tilesSaved, tilesSkipped, tilesFailed, totalTiles: tiles.length });
            _dlStatus.state = 'paused';
            _dlStatus.text = `일시 중단됨 (타일 ${tilesSaved}/${tiles.length}장 · 이어받기 가능)`;
            notifyOfflineListeners();
          }
          return { ok: false, aborted: true, tilesSaved, tilesSkipped };
        }
        report(45 + Math.round((Math.min(tiles.length, tilesSkipped + i + batch.length) / Math.max(1, tiles.length)) * 53), `4/4 오아후 초고화질 지도 (${tilesSaved}/${tiles.length}장)...`, 4, { routesSaved, imgsSaved, tilesSaved, tilesFailed, totalTiles: tiles.length });
        if (i % 50 === 0) savePartialMeta({ routesSaved, imgsSaved, tilesSaved, tilesSkipped, tilesFailed, totalTiles: tiles.length });
      }

      let estMB = '';
      if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.estimate) {
        try {
          const est = await navigator.storage.estimate();
          if (est && est.usage) estMB = `${(est.usage / (1024 * 1024)).toFixed(1)} MB`;
        } catch (_) {}
      }

      const meta = {
        savedAt: new Date().toLocaleString('ko-KR'),
        routesSaved, imgsSaved, tilesSaved, totalTiles: tiles.length, tilesSkipped, estMB, persisted,
        partial: tilesSaved < Math.round(tiles.length * 0.85)
      };
      safeStorageSet(OFFLINE_META_KEY, JSON.stringify(meta));
      _dlStatus = { state: meta.partial ? 'partial' : 'ready', pct: 100, step: 4, text: `완료 (타일 ${tilesSaved}장)`, metrics: meta };
      notifyOfflineListeners();
      return { ok: true, aborted: false, meta };
    } finally {
      if (myRun === _dlRunSeq) _isDownloading = false;
      if (wakeLock) { try { await wakeLock.release(); } catch (_) {} }
    }
  }

  function abortOfflineDownload() {
    if (_isDownloading || _dlStatus.state === 'downloading') {
      _downloadAbort = true;
      _isDownloading = false;
      _dlStatus = { ..._dlStatus, state: 'paused', text: '일시 중단됨 · 이어받기 가능' };
      notifyOfflineListeners();
    }
  }

  /* -----------------------------------------------------------------------
   * 8. Public Global Exports (Clean-Slate API Contract)
   * ----------------------------------------------------------------------- */
  global.HawaiiRoadEngine = Object.freeze({
    VERSION: VER,
    HOME_ANCHOR,
    HNL_ANCHOR,
    DRIVE_PRESETS,
    getHonoluluDateISO,
    isInsideOahu,
    haversineM,
    crossesMountainBarrier,
    normalizeStop,
    isSameStop,
    isBreakInSpot,
    isOpenOnChristmas,
    decodePolyline,
    extractMajorOahuRoads,
    estimateOfflineRoute,
    resolveRealRoadRoute,
    optimizeStopOrder,
    findSmartCandidates,
    findMidStretchRestroomStops,
    findNearestRestroomA,
    evaluateTimeBudget,
    buildGoogleMapsUrl,
    buildKakaoCourseText,
    loadCourses,
    saveCourse,
    deleteCourse,
    saveActiveSession,
    loadActiveSession,
    clearActiveSession,
    getContextMode,
    setContextMode,
    getDiagnostics: () => ({ ..._diagStats })
  });

  global.HawaiiOfflinePack = Object.freeze({
    VERSION: VER,
    FULLPACK_CACHE,
    TILE_DB_NAME,
    buildOahuFullpackTileList,
    getTileBlob,
    getTileBlobWithParent,
    saveTileBlob,
    isForceOffline,
    setForceOffline,
    countStoredTiles,
    readOfflineMeta,
    getStatus: getOfflineStatusSync,
    downloadFullPack: runOfflineFullpackDownload,
    abortDownload: abortOfflineDownload,
    clearPack: clearOfflineFullpack,
    subscribe(fn) {
      if (typeof fn !== 'function') return () => {};
      _subscribers.add(fn);
      return () => _subscribers.delete(fn);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
