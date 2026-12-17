/* FILE: map-data.js | VER: v52 */
(function () {
  window.HAWAII_MAP_DATA = Object.freeze({
  "SCHEMA_VERSION": 1,
  "BBOX": {
    "minLat": 21.245,
    "maxLat": 21.72,
    "minLng": -158.29,
    "maxLng": -157.64
  },
  "anchors": {
    "home": "aston_waikiki_sunset",
    "conference": "hilton_hawaiian_village"
  },
  "places": {
    "aston_waikiki_sunset": {
      "name": "Aston Waikiki Sunset (숙소 2510호)",
      "lat": 21.2738,
      "lng": -157.8229,
      "cat": "anchor",
      "area": "와이키키·시내",
      "precision": "entrance",
      "tags": [
        "anchor",
        "parking",
        "restroom",
        "shower",
        "indoor"
      ],
      "restroomGrade": "A",
      "restroomNote": "숙소 객실·로비 화장실 + 6층 수영장 야외 샤워기",
      "shower": true,
      "shade": true,
      "parkingTier": "free",
      "fee": "투숙객 무료 (1–5층 셀프)",
      "tip": "주차장 높이 제한 6ft(183cm) — 대형 SUV 업그레이드 거절 필수. 귀환 시 Kuhio Ave(양방향) → Paoakalani Ave 진입",
      "alert": "차고 높이 6ft(183cm) 제한 · 일방통행 주의"
    },
    "hilton_hawaiian_village": {
      "name": "힐튼 하와이안 빌리지 (IEEE CDC 학회장)",
      "lat": 21.2836,
      "lng": -157.8371,
      "cat": "anchor",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "sharedComplexId": "hilton_village",
      "tags": [
        "anchor",
        "event",
        "restroom",
        "indoor",
        "shower"
      ],
      "restroomGrade": "A",
      "restroomNote": "타파 타워·알리이 타워 1층 로비 쾌적 실내 화장실",
      "shower": true,
      "shade": true,
      "parkingTier": "paid",
      "fee": "셀프 $72.25/일 (학회·불꽃놀이 시 도보/우버 권장)",
      "tip": "12/15–18 IEEE CDC 학회(08:30–17:30) · 12/18 & 12/25 19:45 금요 불꽃놀이(18:30 이후 Kalia Rd 차량 정체)"
    },
    "hnl_airport": {
      "name": "호놀룰루 국제공항 (HNL)",
      "lat": 21.3245,
      "lng": -157.9251,
      "cat": "transport",
      "area": "중부·서부",
      "precision": "rooftop",
      "tags": [
        "schedule",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "터미널 전 구역 공용 화장실",
      "tip": "KE051 도착(12/14) · KE052 귀국(12/27)"
    },
    "hertz_conrac": {
      "name": "Hertz 렌터카 (HNL CONRAC)",
      "lat": 21.3302,
      "lng": -157.9209,
      "cat": "transport",
      "area": "중부·서부",
      "precision": "entrance",
      "tags": [
        "schedule",
        "driving",
        "indoor"
      ],
      "tip": "300 Rodgers Blvd · Midsize SUV 픽업/반납 (숙소 6ft 제한으로 대형 SUV 업그레이드 거절!)"
    },
    "texaco_airport": {
      "name": "공항 인근 주유소 (Texaco / 반납 전 주유)",
      "lat": 21.3348,
      "lng": -157.9165,
      "cat": "driving",
      "area": "중부·서부",
      "precision": "entrance",
      "tags": [
        "driving",
        "gas"
      ],
      "tip": "렌터카 반납 직전 최종 주유 거점 (HNL CONRAC 차량 3분)"
    },
    "fc_turtle_snorkel": {
      "name": "거북이 스노클링 (12/20 확정)",
      "lat": 21.2738,
      "lng": -157.8229,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "entrance",
      "tags": [
        "explore",
        "schedule",
        "confirmed"
      ],
      "tip": "12/20 07:25–12:00 숙소 앞 도로변 픽업"
    },
    "fc_diamond_head": {
      "name": "다이아몬드 헤드 (12/21 확정)",
      "lat": 21.2617,
      "lng": -157.8056,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "explore",
        "schedule",
        "confirmed",
        "parking"
      ],
      "restroomGrade": "B",
      "restroomNote": "분화구 주차장 입구 공중화장실",
      "parkingTier": "paid",
      "fee": "주차 $10/대 + 입장 $5/인 (사전예약 필수)",
      "tip": "1차선 터널 교행 병목 — 예약 20분 전 터널 앞 도착 필수 (30분 경과 시 입장 거부)",
      "alert": "예약 시간 30분 컷오프 · 아기띠 필수"
    },
    "fc_pcc": {
      "name": "폴리네시안 문화센터 + HĀ 쇼 (12/22 확정)",
      "lat": 21.6391,
      "lng": -157.9212,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "schedule",
        "confirmed",
        "parking",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "센터 내 다수 쾌적 화장실 완비",
      "parkingTier": "free",
      "fee": "전용 무료 주차",
      "tip": "12/22 서핑대회 정체 회피: H-3 → 동부 해안(83번 북상) 추천 · 20:45 HĀ 쇼 종료 후 야간 2차선 주의",
      "alert": "H-3 → 동부 해안 경로 권장 · 야간 운전 주의"
    },
    "fc_sea_life_park": {
      "name": "씨라이프 파크 (12/23 확정)",
      "lat": 21.3143,
      "lng": -157.6626,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "schedule",
        "confirmed",
        "parking",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "파크 내부 가족 화장실",
      "parkingTier": "paid",
      "fee": "주차 $18+세금 (카드 전용)",
      "tip": "12/23 09:15–14:15 · 오후 복귀 동선에서 성탄 장보기 완료 필수"
    },
    "fc_discovery_center": {
      "name": "하와이 칠드런스 디스커버리 센터",
      "lat": 21.2943,
      "lng": -157.8628,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "explore",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "실내 냉방 + 유아 친화 화장실",
      "shade": true
    },
    "fc_bishop_museum": {
      "name": "비숍 박물관 (Bishop Museum)",
      "lat": 21.3328,
      "lng": -157.8706,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "explore",
        "indoor",
        "restroom",
        "parking",
        "schedule"
      ],
      "restroomGrade": "A",
      "restroomNote": "박물관 본관 실내 쾌적 화장실",
      "shade": true,
      "parkingTier": "paid",
      "fee": "주차 $10/일 (QR 결제) · 숙소 키 제시 시 성인1+자녀 전원 무료!"
    },
    "fc_waikiki_aquarium": {
      "name": "와이키키 아쿠아리움",
      "lat": 21.2658,
      "lng": -157.8217,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "explore",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "실내 냉방·유아 집중도 최적(숙소 도보 12–15분)",
      "shade": true
    },
    "fc_foster_botanical": {
      "name": "포스터 식물원 (Foster Botanical)",
      "lat": 21.3168,
      "lng": -157.8588,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "entrance",
      "tags": [
        "explore"
      ],
      "shade": true
    },
    "fc_honolulu_zoo": {
      "name": "호놀룰루 동물원 (Honolulu Zoo)",
      "lat": 21.2708,
      "lng": -157.8213,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "entrance",
      "tags": [
        "explore",
        "parking",
        "restroom"
      ],
      "restroomGrade": "B",
      "restroomNote": "동물원 내부 공중화장실",
      "parkingTier": "budget",
      "fee": "주차 $1.50/시간 (최대 4시간 · 숙소 도보 7분 추천)"
    },
    "fc_hoomaluhia": {
      "name": "호오말루히아 식물원",
      "lat": 21.3872,
      "lng": -157.8069,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "entrance",
      "tags": [
        "explore",
        "schedule"
      ],
      "parkingTier": "free",
      "fee": "입장·주차 무료"
    },
    "fc_kualoa_ranch": {
      "name": "쿠알로아 랜치 (Movie Sites)",
      "lat": 21.5213,
      "lng": -157.8373,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "schedule",
        "parking",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "비지터 센터 쾌적 화장실",
      "parkingTier": "free",
      "fee": "무료 주차 (체크인 45분 전 도착 권장)"
    },
    "fc_hanauma_bay": {
      "name": "하나우마 베이 스노클링",
      "lat": 21.2725,
      "lng": -157.6949,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "schedule",
        "parking",
        "shower"
      ],
      "restroomGrade": "B",
      "restroomNote": "상단·하단 비치 공용 화장실 & 샤워기",
      "shower": true,
      "parkingTier": "budget",
      "fee": "주차 $3 현금(선착순 300면) · 입장 $25(이틀 전 07:00 예약)",
      "tip": "입장권은 주차를 보장하지 않음! 만차 회차 시 코코 마리나 센터 대기 (최종 입장 13:30)",
      "alert": "주차 선착순(현금 $3) · 만차 시 코코 마리나 대기"
    },
    "fc_dole_plantation": {
      "name": "돌 플랜테이션 (파인애플 기차)",
      "lat": 21.526,
      "lng": -158.0376,
      "cat": "explore",
      "area": "중부·서부",
      "precision": "parking",
      "tags": [
        "explore",
        "schedule",
        "parking",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "스토어 옆 공용 화장실",
      "parkingTier": "free",
      "fee": "무료 주차 (09:30 개장 직후 여유)"
    },
    "fc_waimea_valley": {
      "name": "와이메아 밸리 (식물원+폭포)",
      "lat": 21.6363,
      "lng": -158.0545,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "schedule",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "입구·폭포 인근 화장실",
      "parkingTier": "free",
      "shade": true
    },
    "fc_byodo_in": {
      "name": "뵤도인 사원 (Byodo-In)",
      "lat": 21.4309,
      "lng": -157.8318,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "parking"
      ],
      "parkingTier": "budget",
      "fee": "주차 $6/대 (카드 전용)"
    },
    "fc_kailua_beach": {
      "name": "카일루아 비치 파크",
      "lat": 21.3976,
      "lng": -157.727,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "parking",
        "shower"
      ],
      "restroomGrade": "B",
      "restroomNote": "비치 파크 화장실·야외 샤워 완비",
      "shower": true,
      "parkingTier": "free",
      "fee": "무료 주차"
    },
    "fc_makapuu_trail": {
      "name": "마카푸우 등대 트레일",
      "lat": 21.3099,
      "lng": -157.6562,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore"
      ],
      "parkingTier": "free",
      "alert": "주차장 차량 털이 주의(트렁크 포함 귀중품 완전 비우기) · 그늘·화장실 없음"
    },
    "fc_pearl_harbor": {
      "name": "진주만 국립 기념관",
      "lat": 21.3679,
      "lng": -157.9383,
      "cat": "explore",
      "area": "중부·서부",
      "precision": "parking",
      "tags": [
        "explore",
        "parking",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "비지터 센터 화장실 (가방 반입 금지)",
      "parkingTier": "budget",
      "fee": "주차 $7/일 (현장 QR 결제)"
    },
    "fc_homa": {
      "name": "호놀룰루 미술관 (Honolulu Museum of Art)",
      "lat": 21.3037,
      "lng": -157.8487,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "explore",
        "indoor",
        "restroom",
        "parking"
      ],
      "restroomGrade": "A",
      "restroomNote": "실내 냉방·쾌적 화장실 · 숙소 키 제시 시 성인1+자녀 전원 무료",
      "shade": true,
      "parkingTier": "budget",
      "fee": "1111 Victoria St 주차 $3/시간 (최대 $8)"
    },
    "fc_haleiwa_town": {
      "name": "할레이바 타운 (Haleiwa Town)",
      "lat": 21.5924,
      "lng": -158.1032,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "sharedComplexId": "haleiwa_lots",
      "tags": [
        "explore",
        "schedule",
        "parking",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "할레이바 스토어 랏(마츠모토 뒤편) A급 화장실 — 라니아케아 전 필수 정차",
      "parkingTier": "free",
      "fee": "상가·공영 무료 주차"
    },
    "fc_koolina": {
      "name": "코올리나 라군 4곳 & 아울라니 산책 (Ko Olina)",
      "lat": 21.3396,
      "lng": -158.1235,
      "cat": "explore",
      "area": "중부·서부",
      "precision": "parking",
      "tags": [
        "explore",
        "shower"
      ],
      "shower": true,
      "restroomGrade": "A",
      "restroomNote": "라군 1–4 공용 화장실·샤워"
    },
    "fc_halona_sandy": {
      "name": "72번 동부 해안 전망대 (할로나 블로우홀 · 샌디 비치)",
      "lat": 21.2817,
      "lng": -157.6773,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free",
      "alert": "전망대 주차장 차량 털이 주의 · 샌디 비치 파도 강함(입수 주의)"
    },
    "fc_hawaii_kai_lookout": {
      "name": "한국지도마을 전망대 (하와이 카이 룩아웃)",
      "lat": 21.2704,
      "lng": -157.7042,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "fc_dh_beach_kahala": {
      "name": "다이아몬드 헤드 비치 전망대 & 카할라 호텔 돌고래 라군",
      "lat": 21.2724,
      "lng": -157.7755,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "explore",
        "quickStop",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "카할라 리조트 로비 A급 화장실"
    },
    "fc_downtown_iolani": {
      "name": "호놀룰루 다운타운 역사 지구 (이올라니 궁전 · 카메하메하)",
      "lat": 21.3069,
      "lng": -157.8588,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "explore",
        "quickStop"
      ]
    },
    "fc_aloha_tower": {
      "name": "알로하 타워 10층 전망대 & 차이나타운",
      "lat": 21.3071,
      "lng": -157.8658,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "explore",
        "quickStop"
      ]
    },
    "fc_kakaako_salt": {
      "name": "카카아코 벽화거리 & SALT 앳 아워 카카아코",
      "lat": 21.2981,
      "lng": -157.8606,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "sharedComplexId": "salt_kakaako",
      "tags": [
        "explore",
        "quickStop",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "SALT 2층 쾌적 공용 화장실"
    },
    "fc_kualoa_regional": {
      "name": "쿠알로아 리저널 파크 & 중국인 모자섬 (Mokoliʻi)",
      "lat": 21.5112,
      "lng": -157.8359,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free",
      "restroomGrade": "B"
    },
    "fc_tropical_farms": {
      "name": "트로피컬 팜스 마카다미아 넛 농장 (Tropical Farms)",
      "lat": 21.5008,
      "lng": -157.8442,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "fc_lanikai_beach": {
      "name": "라니카이 비치 (Lanikai Beach)",
      "lat": 21.3926,
      "lng": -157.7155,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "area",
      "tags": [
        "explore",
        "quickStop"
      ],
      "restroomGrade": "none",
      "shower": false,
      "alert": "주차·화장실·샤워 전무! 카일루아 비치 파크 주차 후 도보 이동 권장"
    },
    "fc_waimanalo_beach": {
      "name": "와이마날로 비치 파크 (Waimanalo Beach Park)",
      "lat": 21.3379,
      "lng": -157.6947,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free",
      "alert": "주차장 차량 털이 주의(귀중품 완전 비우기)"
    },
    "fc_laniakea_turtle": {
      "name": "라니아케아 거북이 비치 & 노스쇼어 겨울 빅웨이브",
      "lat": 21.6186,
      "lng": -158.0853,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "restroomGrade": "none",
      "shower": false,
      "shade": false,
      "tip": "12/20 서핑대회 정체·화장실/샤워/그늘 전무! 플랜B: 할레이바 알리이 비치 파크 · 사전 화장실: 할레이바 스토어 랏",
      "alert": "화장실·샤워·그늘 없음 · 고속도로 횡단 주의 · 플랜B 할레이바 알리이"
    },
    "fc_tantalus_pali": {
      "name": "탄탈루스 전망대 & 누우아누 팔리 전망대",
      "lat": 21.3149,
      "lng": -157.8219,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "alert": "팔리 룩아웃 차량 털이 다발 구역(귀중품 절대 방치 금지)"
    },
    "fc_manoa_falls": {
      "name": "마노아 폭포 트레일 & 리온 수목원 (Manoa Falls)",
      "lat": 21.3329,
      "lng": -157.8005,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "explore"
      ],
      "shade": true
    },
    "fc_koko_marina": {
      "name": "코코 마리나 센터 (Koko Marina Center)",
      "lat": 21.2812,
      "lng": -157.7118,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "sharedComplexId": "koko_marina",
      "tags": [
        "explore",
        "quickStop",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "동부 72번 드라이브 A급 화장실 & 지붕 회랑 스콜 대피처",
      "shade": true,
      "parkingTier": "free",
      "tip": "하나우마 베이 만차 회차 시 최적 대기 거점(차량 5분)"
    },
    "fc_waikele": {
      "name": "와이켈레 프리미엄 아울렛 (Waikele Premium Outlets)",
      "lat": 21.4024,
      "lng": -158.0056,
      "cat": "explore",
      "area": "중부·서부",
      "precision": "parking",
      "tags": [
        "explore",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free"
    },
    "fc_punchbowl": {
      "name": "펀치볼 태평양 국립묘지 (Punchbowl Crater)",
      "lat": 21.3133,
      "lng": -157.8467,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "fc_star_of_honolulu": {
      "name": "스타 오브 호놀룰루 선셋 디너 크루즈 (Star of Honolulu)",
      "lat": 21.3065,
      "lng": -157.8655,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "entrance",
      "tags": [
        "explore"
      ]
    },
    "fc_china_walls": {
      "name": "차이나 월스 & 스피팅 케이브 (포트락 절벽 다이빙)",
      "lat": 21.2618,
      "lng": -157.7097,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "area",
      "tags": [
        "explore",
        "quickStop"
      ]
    },
    "fc_laie_point": {
      "name": "라이에 포인트 주립 전망대 (Lāʻie Point)",
      "lat": 21.6487,
      "lng": -157.9125,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "fc_makapuu_lookout": {
      "name": "마카푸우 포인트 도로변 전망대 (Makapuʻu Lookout)",
      "lat": 21.3125,
      "lng": -157.6584,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "fc_waialae_beach": {
      "name": "와이알라에 비치 파크 (카할라 무료 주차 거점)",
      "lat": 21.2703,
      "lng": -157.7779,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop",
        "shower"
      ],
      "parkingTier": "free",
      "shower": true,
      "restroomGrade": "B"
    },
    "fc_puuomahuka": {
      "name": "푸우 오 마후카 헤이아우 (와이메아 베이 조망 언덕)",
      "lat": 21.6424,
      "lng": -158.0593,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "fc_green_world_coffee": {
      "name": "그린 월드 커피 팜 (Green World Coffee Farm)",
      "lat": 21.5197,
      "lng": -158.0332,
      "cat": "explore",
      "area": "중부·서부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free"
    },
    "fc_waialua_sugar_mill": {
      "name": "올드 와이알루아 슈가 밀 (커피·수제비누 공장)",
      "lat": 21.5762,
      "lng": -158.1292,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "fc_h3_highway": {
      "name": "H-3 고속도로 절경 드라이브 (코올라우 협곡)",
      "lat": 21.391,
      "lng": -157.826,
      "cat": "explore",
      "area": "동부·카일루아",
      "precision": "area",
      "tags": [
        "explore",
        "quickStop",
        "driving"
      ],
      "tip": "카네오헤 → 호놀룰루(남서행) 방향이 코올라우 협곡 정면 절경! 터널 구간 통신 음영 주의"
    },
    "fc_kawaiahao_church": {
      "name": "카와이아하오 교회 (산호초 석조 교회)",
      "lat": 21.3042,
      "lng": -157.8576,
      "cat": "explore",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "explore",
        "quickStop"
      ]
    },
    "fc_kahuku_sugar_mill": {
      "name": "카후쿠 슈가 밀 & 노스쇼어 과일 가판대",
      "lat": 21.6787,
      "lng": -157.951,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop"
      ],
      "parkingTier": "free"
    },
    "mk_kuhio_beach": {
      "name": "쿠히오 비치 방파제 (Kuhio Beach)",
      "lat": 21.2747,
      "lng": -157.8245,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "area",
      "tags": [
        "momKids",
        "shower"
      ],
      "shower": true,
      "tip": "오전 10시 이전 방문 권장(천연 그늘 없음) · 훌라 마운드 샤워기 한산 · 화장실은 길 건너 메리어트 1–2층 추천"
    },
    "mk_hilton_lagoon": {
      "name": "힐튼 듀크 카하나모쿠 라군",
      "lat": 21.2816,
      "lng": -157.8384,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "area",
      "sharedComplexId": "hilton_village",
      "tags": [
        "momKids",
        "shower"
      ],
      "shower": true
    },
    "mk_kapiolani_park": {
      "name": "카피올라니 공원 & 와이키키 센터",
      "lat": 21.2665,
      "lng": -157.8195,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "area",
      "tags": [
        "momKids"
      ],
      "shade": true,
      "tip": "대형 반얀트리 그늘·파빌리온 스콜 대피 가능"
    },
    "mk_alohilani_oceanarium": {
      "name": "알로힐라니 리조트 오셔나리움 (Alohilani Oceanarium)",
      "lat": 21.2745,
      "lng": -157.8235,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "momKids",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "숙소 도보 2–3분 · 28만 갤런 무료 수족관 + 실내 냉방",
      "shade": true
    },
    "mk_waikiki_library": {
      "name": "와이키키-카파훌루 공공 도서관 (Waikiki-Kapahulu Library)",
      "lat": 21.2725,
      "lng": -157.8169,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "momKids",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "무료 실내 냉방·어린이 그림책·화장실",
      "shade": true
    },
    "mk_royal_hawaiian": {
      "name": "로열 하와이안 센터 · 쉐라톤 모래조각 · 핑크 팰리스 산책",
      "lat": 21.2781,
      "lng": -157.8286,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "sharedComplexId": "royal_hawaiian",
      "tags": [
        "momKids",
        "indoor",
        "restroom",
        "parking",
        "xmasOpen"
      ],
      "restroomGrade": "A",
      "restroomNote": "B동 2층 쾌적 실내 화장실 (12/25 성탄절 정상 개방!)",
      "shade": true,
      "parkingTier": "budget",
      "fee": "$25 구매 밸리데이션 시 1시간 무료 + 2·3시간째 각 $3"
    },
    "mk_army_museum": {
      "name": "하와이 미 육군 박물관 & 포트 드루시 비치 공원",
      "lat": 21.2797,
      "lng": -157.8347,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "momKids",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "무료 실내 냉방(스콜 대피 최적) + 포트 드루시 나무 그늘",
      "shade": true
    },
    "mk_hyatt_regency": {
      "name": "하얏트 리젠시 와이키키 파머스 마켓 & 폭포 아트리움",
      "lat": 21.2764,
      "lng": -157.8253,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "momKids",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "shade": true
    },
    "mk_sans_souci": {
      "name": "산스 수시 / 카이마나 비치 (Sans Souci Beach)",
      "lat": 21.2634,
      "lng": -157.8211,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "area",
      "tags": [
        "momKids",
        "shower"
      ],
      "shower": true,
      "restroomGrade": "B"
    },
    "mk_alamoana_magic": {
      "name": "알라모아나 센터 무료 훌라 쇼 & 매직 아일랜드 라군",
      "lat": 21.291,
      "lng": -157.8435,
      "cat": "momKids",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "sharedComplexId": "ala_moana",
      "tags": [
        "momKids",
        "indoor",
        "restroom",
        "parking",
        "mart",
        "schedule"
      ],
      "restroomGrade": "A",
      "restroomNote": "2–3층 백화점(노드스트롬·니만마커스) 오아후 최상급 화장실",
      "shade": true,
      "shower": true,
      "parkingTier": "free",
      "fee": "11,000면 이상 대형 무료 주차 (매직 아일랜드 22시 이후 견인 주의)"
    },
    "mk_intl_marketplace": {
      "name": "인터내셔널 마켓 플레이스 (무료 훌라 & 반얀트리)",
      "lat": 21.2779,
      "lng": -157.8266,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "sharedComplexId": "intl_market",
      "tags": [
        "momKids",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "2–3층 화장실 쾌적·대기 짧음 (숙소 도보 10분)",
      "shade": true
    },
    "mk_waikiki_beach_walk": {
      "name": "와이키키 비치 워크 무료 훌라 (Kū Haʻaheo)",
      "lat": 21.2797,
      "lng": -157.8313,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "momKids",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "shade": true
    },
    "mk_kahala_mall": {
      "name": "카할라 몰 (Kahala Mall · 실내 우천 대피소)",
      "lat": 21.2775,
      "lng": -157.7867,
      "cat": "momKids",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "momKids",
        "indoor",
        "restroom",
        "parking"
      ],
      "restroomGrade": "A",
      "restroomNote": "완전 실내 냉방 몰 + 무료 주차 + 홀푸드 인접",
      "shade": true,
      "parkingTier": "free"
    },
    "ev_city_lights": {
      "name": "Honolulu City Lights (호놀룰루 시청)",
      "lat": 21.3049,
      "lng": -157.8576,
      "cat": "event",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "event",
        "schedule",
        "parking"
      ],
      "tip": "18:00 점등 · 무료 Frank F. Fasi 주차장은 Beretania St(서행 일방통행) 좌측 차선(Alapaʻi St 직후)으로만 진입!",
      "alert": "17:30 이후 다운타운 주차 혼잡 · Beretania St 좌측 진입 주의"
    },
    "ev_hilton_fireworks": {
      "name": "힐튼 금요일 밤 불꽃놀이 (12/18 · 12/25)",
      "lat": 21.2814,
      "lng": -157.8388,
      "cat": "event",
      "area": "와이키키·시내",
      "precision": "area",
      "sharedComplexId": "hilton_village",
      "tags": [
        "event",
        "schedule",
        "xmasOpen"
      ],
      "tip": "매주 금 19:45 (12/18·12/25 정상) · 18:30 이후 차량 진입 금지, 19:00 숙소 도보 출발 권장"
    },
    "ev_alamoana_santa": {
      "name": "알라모아나 센터 산타 포토 & 홀리데이 쇼",
      "lat": 21.2912,
      "lng": -157.8438,
      "cat": "event",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "sharedComplexId": "ala_moana",
      "tags": [
        "event",
        "indoor"
      ]
    },
    "ev_xmas_summary": {
      "name": "12/24–25 크리스마스 마트·명소 휴무 총정리",
      "lat": 21.2781,
      "lng": -157.8286,
      "cat": "event",
      "area": "와이키키·시내",
      "precision": "area",
      "tags": [
        "event",
        "xmasOpen"
      ],
      "tip": "12/25 정상: 해변·돈키호테(08–22)·로열 하와이안·힐튼 불꽃놀이 / 칼라카우아 공원변 미터기 및 미터 주차장은 성탄절에도 유료 단속!"
    },
    "ev_kcc_market": {
      "name": "KCC 파머스 마켓 (토요일 오전 한정 · 12/19 · 12/26)",
      "lat": 21.2673,
      "lng": -157.8012,
      "cat": "event",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "event"
      ],
      "parkingTier": "free",
      "tip": "토 07:30–11:00 · 다이아몬드 헤드 도보 대안 주차 거점"
    },
    "rs_marugame": {
      "name": "마루가메 우동 와이키키",
      "lat": 21.2794,
      "lng": -157.826,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_steak_shack": {
      "name": "스테이크 섁 (Steak Shack)",
      "lat": 21.2788,
      "lng": -157.8323,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_rainbow_drivein": {
      "name": "레인보우 드라이브인",
      "lat": 21.2757,
      "lng": -157.8143,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_tsurutontan": {
      "name": "츠루톤탄 와이키키",
      "lat": 21.2783,
      "lng": -157.8284,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "sharedComplexId": "royal_hawaiian",
      "tags": [
        "dining",
        "indoor"
      ]
    },
    "rs_leonards": {
      "name": "레오나즈 베이커리 본점",
      "lat": 21.2848,
      "lng": -157.8135,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_dukes": {
      "name": "듀크스 와이키키 (Duke's)",
      "lat": 21.2768,
      "lng": -157.8277,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_island_vintage": {
      "name": "아일랜드 빈티지 커피",
      "lat": 21.2782,
      "lng": -157.8287,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "sharedComplexId": "royal_hawaiian",
      "tags": [
        "dining"
      ]
    },
    "rs_liliha_alamoana": {
      "name": "릴리하 베이커리 알라모아나",
      "lat": 21.2906,
      "lng": -157.8442,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "sharedComplexId": "ala_moana",
      "tags": [
        "dining",
        "indoor"
      ]
    },
    "rs_giovannis_kakaako": {
      "name": "지오바니 새우트럭 카카아코",
      "lat": 21.2962,
      "lng": -157.8551,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_makai_market": {
      "name": "알라모아나 마카이 마켓 푸드코트",
      "lat": 21.2909,
      "lng": -157.8434,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "sharedComplexId": "ala_moana",
      "tags": [
        "dining",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "shade": true
    },
    "rs_highway_inn": {
      "name": "하이웨이 인 카카아코",
      "lat": 21.298,
      "lng": -157.8604,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "sharedComplexId": "salt_kakaako",
      "tags": [
        "dining",
        "indoor"
      ]
    },
    "rs_nicos_pier38": {
      "name": "니코스 피어 38 (Nico's)",
      "lat": 21.3189,
      "lng": -157.878,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_pioneer_saloon": {
      "name": "파이오니어 살룬 몬사라트",
      "lat": 21.2704,
      "lng": -157.8109,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_dh_market": {
      "name": "다이아몬드 헤드 마켓 & 그릴",
      "lat": 21.2707,
      "lng": -157.8087,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_boots_kimos": {
      "name": "부츠 앤 키모스 (카일루아)",
      "lat": 21.3944,
      "lng": -157.7445,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_kalapawai": {
      "name": "칼라파와이 마켓 (카일루아/와이마날로)",
      "lat": 21.3982,
      "lng": -157.731,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_giovannis_north": {
      "name": "지오바니 새우트럭 (카후쿠/할레이바)",
      "lat": 21.6788,
      "lng": -157.9508,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_matsumoto": {
      "name": "마츠모토 쉐이브 아이스",
      "lat": 21.5926,
      "lng": -158.1031,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "rooftop",
      "sharedComplexId": "haleiwa_lots",
      "tags": [
        "dining"
      ]
    },
    "rs_teds_bakery": {
      "name": "테즈 베이커리 (Ted's Bakery)",
      "lat": 21.6746,
      "lng": -158.0419,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_kua_aina": {
      "name": "쿠아 아이나 버거 (할레이바)",
      "lat": 21.592,
      "lng": -158.103,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_iyasume": {
      "name": "무수비 카페 이야스메 (Musubi Cafe IYASUME)",
      "lat": 21.2756,
      "lng": -157.8239,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_ono_seafood": {
      "name": "오노 씨푸드 (Ono Seafood)",
      "lat": 21.2818,
      "lng": -157.8141,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_paia_fish": {
      "name": "파야 피시 마켓 와이키키 (Paia Fish Market)",
      "lat": 21.2784,
      "lng": -157.8256,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_wolfgangs": {
      "name": "울프강 스테이크하우스 와이키키 (해피아워 · W Lanai)",
      "lat": 21.278,
      "lng": -157.8289,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "sharedComplexId": "royal_hawaiian",
      "tags": [
        "dining",
        "indoor"
      ]
    },
    "rs_eggs_n_things": {
      "name": "에그슨 띵스 와이키키 (Eggs 'n Things)",
      "lat": 21.2747,
      "lng": -157.8239,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_monkeypod": {
      "name": "몽키포드 키친 와이키키 (Monkeypod Kitchen)",
      "lat": 21.2777,
      "lng": -157.8318,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_arancino": {
      "name": "아란치노 디 마레 (Arancino di Mare)",
      "lat": 21.2736,
      "lng": -157.8235,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_konos": {
      "name": "코노스 와이키키 (Kono's Northshore)",
      "lat": 21.2758,
      "lng": -157.8229,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_tropics_bar": {
      "name": "트로픽스 바 앤 그릴 (힐튼 하와이안 빌리지)",
      "lat": 21.2819,
      "lng": -157.8376,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "sharedComplexId": "hilton_village",
      "tags": [
        "dining"
      ]
    },
    "rs_waiola": {
      "name": "와이올라 쉐이브 아이스 (Waiola Shave Ice)",
      "lat": 21.2923,
      "lng": -157.8266,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_house_without_key": {
      "name": "하우스 위드아웃 어 키 (할레쿨라니 선셋·훌라)",
      "lat": 21.2782,
      "lng": -157.8317,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_heavenly": {
      "name": "헤븐리 아일랜드 라이프스타일 (Heavenly)",
      "lat": 21.2791,
      "lng": -157.8273,
      "cat": "dining",
      "area": "와이키키·카파훌루",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_side_street": {
      "name": "사이드 스트리트 인 (Side Street Inn)",
      "lat": 21.2932,
      "lng": -157.8407,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_zippys": {
      "name": "지피스 (Zippy's · 맥컬리 / 카파훌루)",
      "lat": 21.2804,
      "lng": -157.8139,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_moku_kitchen": {
      "name": "모쿠 키친 (Moku Kitchen · SALT 카카아코)",
      "lat": 21.2983,
      "lng": -157.8608,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "sharedComplexId": "salt_kakaako",
      "tags": [
        "dining",
        "indoor"
      ]
    },
    "rs_helenas": {
      "name": "헬레나스 하와이안 푸드 (Helena's Hawaiian Food)",
      "lat": 21.3312,
      "lng": -157.8655,
      "cat": "dining",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_kona_brewing": {
      "name": "코나 브루잉 컴퍼니 펍 (코코 마리나)",
      "lat": 21.2815,
      "lng": -157.7114,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "rooftop",
      "sharedComplexId": "koko_marina",
      "tags": [
        "dining"
      ]
    },
    "rs_bogarts": {
      "name": "보가츠 카페 (Bogart's Cafe · 몬사라트)",
      "lat": 21.2706,
      "lng": -157.8106,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_koko_head_cafe": {
      "name": "코코 헤드 카페 (Koko Head Cafe · 카이무키)",
      "lat": 21.2826,
      "lng": -157.8005,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_over_easy": {
      "name": "오버 이지 카일루아 (Over Easy)",
      "lat": 21.3941,
      "lng": -157.7418,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_island_snow": {
      "name": "아일랜드 스노우 카일루아 (Island Snow)",
      "lat": 21.3965,
      "lng": -157.7351,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_hau_tree": {
      "name": "하우 트리 (Hau Tree · 카이마나 비치)",
      "lat": 21.2631,
      "lng": -157.8213,
      "cat": "dining",
      "area": "다이아몬드헤드·동부",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_seven_brothers": {
      "name": "세븐 브라더스 버거 (Seven Brothers · 라이에/카후쿠)",
      "lat": 21.6461,
      "lng": -157.9219,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_kahuku_farms": {
      "name": "카후쿠 팜스 (Kahuku Farms)",
      "lat": 21.6889,
      "lng": -157.9718,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_romys": {
      "name": "로미스 카후쿠 새우 (Romy's Kahuku Prawns)",
      "lat": 21.682,
      "lng": -157.9532,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_haleiwa_bowls": {
      "name": "할레이바 볼스 (Haleiwa Bowls)",
      "lat": 21.5944,
      "lng": -158.1038,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "rooftop",
      "tags": [
        "dining"
      ]
    },
    "rs_roys_beach": {
      "name": "로이스 비치 하우스 (Roy's Beach House · 터틀베이)",
      "lat": 21.7056,
      "lng": -158.0005,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "rs_haleiwa_joes_haiku": {
      "name": "할레이바 조스 하이쿠 가든스 (Haleiwa Joe's · 카네오헤)",
      "lat": 21.4163,
      "lng": -157.8075,
      "cat": "dining",
      "area": "노스쇼어·PCC 방면",
      "precision": "parking",
      "tags": [
        "dining"
      ]
    },
    "pk_waikiki_shell": {
      "name": "와이키키 셸 무료 주차장 (카피올라니 공원)",
      "lat": 21.2683,
      "lng": -157.8165,
      "cat": "parking",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "parking"
      ],
      "parkingTier": "free",
      "fee": "무료",
      "tip": "Monsarrat Ave 맞은편 · 공원·동물원·카이마나 비치 이용 시 유용"
    },
    "pk_fasi_municipal": {
      "name": "Frank F. Fasi 공영주차장 (호놀룰루 시청)",
      "lat": 21.3056,
      "lng": -157.8555,
      "cat": "parking",
      "area": "와이키키·시내",
      "precision": "parking",
      "tags": [
        "parking"
      ],
      "parkingTier": "free",
      "fee": "무료 (야간 공영)",
      "tip": "일방통행 Beretania St(서행) 좌측 차선(Alapaʻi St 직후)으로만 진입 가능!",
      "alert": "Beretania St 서행 좌측 차선 진입 필수"
    },
    "mart_costco_iwilei": {
      "name": "코스트코 이윌레이 (Costco Iwilei · 주유/장보기)",
      "lat": 21.3186,
      "lng": -157.8693,
      "cat": "mart",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "tags": [
        "mart",
        "gas",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "tip": "와이키키 최인접(차 15–20분) · 주차 매우 혼잡(평일 오전 추천). 주유소 있음(평일 04:30–22:30, 주말 04:30–20:30). 매장 평일 10–20:30 / 토 9:30–19 / 일 10–19 (12/24 17시 마감 · 12/25 휴무 · Visa/현금)"
    },
    "mart_costco_hawaii_kai": {
      "name": "코스트코 하와이카이 (Costco Hawaii Kai · 동부 장보기)",
      "lat": 21.2821,
      "lng": -157.7119,
      "cat": "mart",
      "area": "다이아몬드헤드·동부",
      "precision": "parking",
      "tags": [
        "mart",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "tip": "하나우마베이·씨라이프·카할라 동부 동선 최적 · 이윌레이보다 훨씬 쾌적. ⚠️ 주유소 없음 · 매장 평일 10–20:30 / 토 9:30–19 / 일 10–18 (12/24 17시 마감 · 12/25 휴무 · Visa/현금)"
    },
    "mart_costco_kapolei": {
      "name": "코스트코 카폴레이 (Costco Kapolei · 서부 주유/장보기)",
      "lat": 21.3273,
      "lng": -158.0881,
      "cat": "mart",
      "area": "중부·서부",
      "precision": "parking",
      "tags": [
        "mart",
        "gas",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "tip": "코올리나·아울라니 서부 동선 최적 · 주차 여유 + 저가 주유소 있음(평일 05–22, 토 05–20:30, 일 05–19:30). 매장 평일 10–20:30 / 토 9:30–19 / 일 10–18 (12/24 17시 마감 · 12/25 휴무 · Visa/현금)"
    },
    "mart_costco_waipio": {
      "name": "코스트코 와이피오 (Costco Waipio · 중부 주유/장보기)",
      "lat": 21.4189,
      "lng": -158.0064,
      "cat": "mart",
      "area": "중부·서부",
      "precision": "parking",
      "tags": [
        "mart",
        "gas",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "tip": "와이켈레 아울렛·돌 플랜테이션·노스쇼어 방면(H-2 초입) 동선 최적 + 저가 주유소 있음(평일 05–22, 토 05–20, 일 05–19:30). 매장 평일 10–20:30 / 토 9:30–19 / 일 10–18 (12/24 17시 마감 · 12/25 휴무 · Visa/현금)"
    },
    "mart_target_alamoana": {
      "name": "타깃 알라모아나 (Target Ala Moana)",
      "lat": 21.2923,
      "lng": -157.8439,
      "cat": "mart",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "sharedComplexId": "ala_moana",
      "tags": [
        "mart",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "shade": true,
      "tip": "유아용품·간식·기념품 최적 (12/25 휴무)"
    },
    "mart_don_quijote": {
      "name": "돈키호테 카헤카점 (Don Quijote · 12/25 정상)",
      "lat": 21.2943,
      "lng": -157.84,
      "cat": "mart",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "tags": [
        "mart",
        "indoor",
        "restroom",
        "xmasOpen"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "shade": true,
      "tip": "12/25 성탄절 08–22시 정상 영업! 12/23–25 지상 만차 시 별관·옥상 주차장 이용"
    },
    "mart_walmart_keeamoku": {
      "name": "월마트 호놀룰루 (Walmart Keeaumoku)",
      "lat": 21.2939,
      "lng": -157.8424,
      "cat": "mart",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "tags": [
        "mart",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "shade": true,
      "tip": "기념품·과자·생필품 최저가 (12/25 휴무)"
    },
    "mart_foodland_alamoana": {
      "name": "푸드랜드 팜스 알라모아나 (포케 성지)",
      "lat": 21.2913,
      "lng": -157.8425,
      "cat": "mart",
      "area": "알라모아나·카카아코",
      "precision": "rooftop",
      "sharedComplexId": "ala_moana",
      "tags": [
        "mart",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "tip": "하와이 최고 가성비 포케·무수비·과일 (12/25 휴무)"
    },
    "mart_foodland_pupukea": {
      "name": "푸드랜드 푸푸케아 (노스쇼어 보급·A급 화장실)",
      "lat": 21.6512,
      "lng": -158.0623,
      "cat": "mart",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "mart",
        "restroom"
      ],
      "restroomGrade": "A",
      "restroomNote": "노스쇼어 드라이브 중 포케·간식·화장실 필수 정차",
      "parkingTier": "free"
    },
    "mart_whole_foods_queen": {
      "name": "홀푸드 마켓 퀸 (Whole Foods Queen · 카카아코)",
      "lat": 21.2935,
      "lng": -157.8517,
      "cat": "mart",
      "area": "알라모아나·카카아코",
      "precision": "parking",
      "tags": [
        "mart",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "shade": true
    },
    "mart_whole_foods_kailua": {
      "name": "홀푸드 마켓 카일루아 (윈드워드 A급 화장실)",
      "lat": 21.3949,
      "lng": -157.7435,
      "cat": "mart",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "mart",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "shade": true
    },
    "mart_abc_waikiki": {
      "name": "ABC 스토어 와이키키 (숙소 도보 2분)",
      "lat": 21.2742,
      "lng": -157.8237,
      "cat": "mart",
      "area": "와이키키·시내",
      "precision": "rooftop",
      "tags": [
        "mart",
        "xmasOpen"
      ],
      "tip": "물·과일·무수비·비치용품 즉시 보급 (12/25 정상)"
    },
    "mart_safeway_kapahulu": {
      "name": "세이프웨이 카파훌루 (Safeway Kapahulu)",
      "lat": 21.2839,
      "lng": -157.8136,
      "cat": "mart",
      "area": "와이키키·카파훌루",
      "precision": "parking",
      "tags": [
        "mart",
        "indoor",
        "restroom"
      ],
      "restroomGrade": "A",
      "parkingTier": "free",
      "shade": true
    },
    "spot_marriott_restroom": {
      "name": "와이키키 비치 메리어트 로비 (A급 화장실·스콜 대피)",
      "lat": 21.2733,
      "lng": -157.8235,
      "cat": "amenity",
      "area": "와이키키·시내",
      "precision": "entrance",
      "tags": [
        "indoor",
        "restroom",
        "xmasOpen"
      ],
      "restroomGrade": "A",
      "restroomNote": "숙소·쿠히오 비치 도보 3분 · 1–2층 쾌적 실내 화장실 & 1층 아케이드 스콜 대피",
      "shade": true
    },
    "spot_haleiwa_alii_beach": {
      "name": "할레이바 알리이 비치 파크 (거북이 플랜B · 샤워/화장실)",
      "lat": 21.5949,
      "lng": -158.1066,
      "cat": "explore",
      "area": "노스쇼어·북부",
      "precision": "parking",
      "tags": [
        "explore",
        "quickStop",
        "shower"
      ],
      "restroomGrade": "B",
      "restroomNote": "라니아케아 정체·만차 시 유아 동반 안전 대안(주차·화장실·샤워 완비)",
      "shower": true,
      "parkingTier": "free"
    },
    "spot_windward_mall": {
      "name": "윈드워드 몰 (동부/H-3 우천 실내 키즈·A급 화장실)",
      "lat": 21.4214,
      "lng": -157.8047,
      "cat": "amenity",
      "area": "동부·카일루아",
      "precision": "parking",
      "tags": [
        "indoor",
        "restroom",
        "mart"
      ],
      "restroomGrade": "A",
      "restroomNote": "실내 키즈 플레이존 + 냉방 + A급 화장실 + 무료 주차",
      "shade": true,
      "parkingTier": "free"
    }
  },
  "indexMaps": {
    "familyCourses": [
      "fc_turtle_snorkel",
      "fc_diamond_head",
      "fc_pcc",
      "fc_sea_life_park",
      "fc_discovery_center",
      "fc_bishop_museum",
      "fc_waikiki_aquarium",
      "fc_foster_botanical",
      "fc_honolulu_zoo",
      "fc_hoomaluhia",
      "fc_kualoa_ranch",
      "fc_hanauma_bay",
      "fc_dole_plantation",
      "fc_waimea_valley",
      "fc_byodo_in",
      "fc_kailua_beach",
      "fc_makapuu_trail",
      "fc_pearl_harbor",
      "fc_homa",
      "fc_haleiwa_town",
      "fc_koolina",
      "fc_halona_sandy",
      "fc_hawaii_kai_lookout",
      "fc_dh_beach_kahala",
      "fc_downtown_iolani",
      "fc_aloha_tower",
      "fc_kakaako_salt",
      "fc_kualoa_regional",
      "fc_tropical_farms",
      "fc_lanikai_beach",
      "fc_waimanalo_beach",
      "fc_laniakea_turtle",
      "fc_tantalus_pali",
      "fc_manoa_falls",
      "fc_koko_marina",
      "fc_waikele",
      "fc_punchbowl",
      "fc_star_of_honolulu",
      "fc_china_walls",
      "fc_laie_point",
      "fc_makapuu_lookout",
      "fc_waialae_beach",
      "fc_puuomahuka",
      "fc_green_world_coffee",
      "fc_waialua_sugar_mill",
      "fc_h3_highway",
      "fc_kawaiahao_church",
      "fc_kahuku_sugar_mill"
    ],
    "momKids": [
      "mk_kuhio_beach",
      "mk_hilton_lagoon",
      "mk_kapiolani_park",
      "mk_alohilani_oceanarium",
      "mk_waikiki_library",
      "mk_royal_hawaiian",
      "mk_army_museum",
      "mk_hyatt_regency",
      "mk_sans_souci",
      "mk_alamoana_magic",
      "mk_intl_marketplace",
      "mk_waikiki_beach_walk",
      "mk_kahala_mall"
    ],
    "events": [
      "ev_city_lights",
      "ev_hilton_fireworks",
      "ev_alamoana_santa",
      "ev_xmas_summary",
      "ev_kcc_market"
    ],
    "restaurants": [
      "rs_marugame",
      "rs_steak_shack",
      "rs_rainbow_drivein",
      "rs_tsurutontan",
      "rs_leonards",
      "rs_dukes",
      "rs_island_vintage",
      "rs_liliha_alamoana",
      "rs_giovannis_kakaako",
      "rs_makai_market",
      "rs_highway_inn",
      "rs_nicos_pier38",
      "rs_pioneer_saloon",
      "rs_dh_market",
      "rs_boots_kimos",
      "rs_kalapawai",
      "rs_giovannis_north",
      "rs_matsumoto",
      "rs_teds_bakery",
      "rs_kua_aina",
      "rs_iyasume",
      "rs_ono_seafood",
      "rs_paia_fish",
      "rs_wolfgangs",
      "rs_eggs_n_things",
      "rs_monkeypod",
      "rs_arancino",
      "rs_konos",
      "rs_tropics_bar",
      "rs_waiola",
      "rs_house_without_key",
      "rs_heavenly",
      "rs_side_street",
      "rs_zippys",
      "rs_moku_kitchen",
      "rs_helenas",
      "rs_kona_brewing",
      "rs_bogarts",
      "rs_koko_head_cafe",
      "rs_over_easy",
      "rs_island_snow",
      "rs_hau_tree",
      "rs_seven_brothers",
      "rs_kahuku_farms",
      "rs_romys",
      "rs_haleiwa_bowls",
      "rs_roys_beach",
      "rs_haleiwa_joes_haiku"
    ],
    "parkingTable": [
      "aston_waikiki_sunset",
      "mk_alamoana_magic",
      "fc_honolulu_zoo",
      "pk_waikiki_shell",
      "fc_bishop_museum",
      "fc_homa",
      "mk_royal_hawaiian",
      "hilton_hawaiian_village",
      "fc_hanauma_bay",
      "fc_pearl_harbor",
      "fc_sea_life_park",
      "fc_byodo_in",
      "fc_diamond_head",
      "fc_kualoa_ranch",
      "fc_pcc",
      "fc_dole_plantation",
      "fc_haleiwa_town",
      "fc_kailua_beach",
      "pk_fasi_municipal"
    ],
    "scheduleEvents": {
      "d14-1": "hnl_airport",
      "d14-2": "hertz_conrac",
      "d14-3": "aston_waikiki_sunset",
      "d14-4": "aston_waikiki_sunset",
      "12/15-dad": "hilton_hawaiian_village",
      "12/15-mom": "aston_waikiki_sunset",
      "12/15-eve": "aston_waikiki_sunset",
      "12/16-dad": "hilton_hawaiian_village",
      "12/16-mom": "aston_waikiki_sunset",
      "12/16-eve": "aston_waikiki_sunset",
      "12/17-dad": "hilton_hawaiian_village",
      "12/17-mom": "aston_waikiki_sunset",
      "12/17-eve": "aston_waikiki_sunset",
      "12/18-dad": "hilton_hawaiian_village",
      "12/18-mom": "aston_waikiki_sunset",
      "d18-fw": "hilton_hawaiian_village",
      "d19-1": "fc_dole_plantation",
      "d19-2": "fc_waimea_valley",
      "d19-3": "fc_haleiwa_town",
      "d20-1": "fc_turtle_snorkel",
      "d20-2": "aston_waikiki_sunset",
      "d21-1": "fc_diamond_head",
      "d21-2": "rs_pioneer_saloon",
      "d21-3": "mk_alamoana_magic",
      "d22-0": "aston_waikiki_sunset",
      "d22-1": "aston_waikiki_sunset",
      "d22-2": "fc_pcc",
      "d22-3": "fc_pcc",
      "d23-1": "fc_sea_life_park",
      "d23-2": "mart_costco_iwilei",
      "d24-1": "fc_hanauma_bay",
      "d24-3": "ev_city_lights",
      "d25-1": "aston_waikiki_sunset",
      "d25-2": "aston_waikiki_sunset",
      "d25-fw": "hilton_hawaiian_village",
      "d26-1": "fc_kualoa_ranch",
      "d26-2": "fc_hoomaluhia",
      "d26-3": "fc_bishop_museum",
      "d26-4": "aston_waikiki_sunset",
      "d27-1": "hertz_conrac",
      "d27-2": "hnl_airport"
    }
  },
  "aliases": {
    "거북이 스노클링 (12/20 확정)": "fc_turtle_snorkel",
    "다이아몬드 헤드 (12/21 확정)": "fc_diamond_head",
    "폴리네시안 문화센터 + HĀ 쇼 (12/22 확정)": "fc_pcc",
    "씨라이프 파크 (12/23 확정)": "fc_sea_life_park",
    "하와이 칠드런스 디스커버리 센터": "fc_discovery_center",
    "비숍 박물관 (Bishop Museum)": "fc_bishop_museum",
    "와이키키 아쿠아리움": "fc_waikiki_aquarium",
    "포스터 식물원 (Foster Botanical)": "fc_foster_botanical",
    "호놀룰루 동물원 (Honolulu Zoo)": "fc_honolulu_zoo",
    "호오말루히아 식물원": "fc_hoomaluhia",
    "쿠알로아 랜치 (Movie Sites)": "fc_kualoa_ranch",
    "하나우마 베이 스노클링": "fc_hanauma_bay",
    "돌 플랜테이션 (파인애플 기차)": "fc_dole_plantation",
    "와이메아 밸리 (식물원+폭포)": "fc_waimea_valley",
    "뵤도인 사원 (Byodo-In)": "fc_byodo_in",
    "카일루아 비치 파크": "fc_kailua_beach",
    "마카푸우 등대 트레일": "fc_makapuu_trail",
    "진주만 국립 기념관": "fc_pearl_harbor",
    "호놀룰루 미술관 (Honolulu Museum of Art)": "fc_homa",
    "할레이바 타운 (Haleiwa Town)": "fc_haleiwa_town",
    "코올리나 라군 4곳 & 아울라니 산책 (Ko Olina)": "fc_koolina",
    "72번 동부 해안 전망대 (할로나 블로우홀 · 샌디 비치)": "fc_halona_sandy",
    "한국지도마을 전망대 (하와이 카이 룩아웃)": "fc_hawaii_kai_lookout",
    "다이아몬드 헤드 비치 전망대 & 카할라 호텔 돌고래 라군": "fc_dh_beach_kahala",
    "호놀룰루 다운타운 역사 지구 (이올라니 궁전 · 카메하메하)": "fc_downtown_iolani",
    "알로하 타워 10층 전망대 & 차이나타운": "fc_aloha_tower",
    "카카아코 벽화거리 & SALT 앳 아워 카카아코": "fc_kakaako_salt",
    "쿠알로아 리저널 파크 & 중국인 모자섬 (Mokoliʻi)": "fc_kualoa_regional",
    "트로피컬 팜스 마카다미아 넛 농장 (Tropical Farms)": "fc_tropical_farms",
    "라니카이 비치 (Lanikai Beach)": "fc_lanikai_beach",
    "와이마날로 비치 파크 (Waimanalo Beach Park)": "fc_waimanalo_beach",
    "라니아케아 거북이 비치 & 노스쇼어 겨울 빅웨이브": "fc_laniakea_turtle",
    "탄탈루스 전망대 & 누우아누 팔리 전망대": "fc_tantalus_pali",
    "마노아 폭포 트레일 & 리온 수목원 (Manoa Falls)": "fc_manoa_falls",
    "코코 마리나 센터 (Koko Marina Center)": "fc_koko_marina",
    "와이켈레 프리미엄 아울렛 (Waikele Premium Outlets)": "fc_waikele",
    "펀치볼 태평양 국립묘지 (Punchbowl Crater)": "fc_punchbowl",
    "스타 오브 호놀룰루 선셋 디너 크루즈 (Star of Honolulu)": "fc_star_of_honolulu",
    "차이나 월스 & 스피팅 케이브 (포트락 절벽 다이빙)": "fc_china_walls",
    "라이에 포인트 주립 전망대 (Lāʻie Point)": "fc_laie_point",
    "마카푸우 포인트 도로변 전망대 (Makapuʻu Lookout)": "fc_makapuu_lookout",
    "와이알라에 비치 파크 (카할라 무료 주차 거점)": "fc_waialae_beach",
    "푸우 오 마후카 헤이아우 (와이메아 베이 조망 언덕)": "fc_puuomahuka",
    "그린 월드 커피 팜 (Green World Coffee Farm)": "fc_green_world_coffee",
    "올드 와이알루아 슈가 밀 (커피·수제비누 공장)": "fc_waialua_sugar_mill",
    "H-3 고속도로 절경 드라이브 (코올라우 협곡)": "fc_h3_highway",
    "카와이아하오 교회 (산호초 석조 교회)": "fc_kawaiahao_church",
    "카후쿠 슈가 밀 & 노스쇼어 과일 가판대": "fc_kahuku_sugar_mill",
    "쿠히오 비치 방파제 (Kuhio Beach)": "mk_kuhio_beach",
    "힐튼 듀크 카하나모쿠 라군": "mk_hilton_lagoon",
    "카피올라니 공원 & 와이키키 센터": "mk_kapiolani_park",
    "알로힐라니 리조트 오셔나리움 (Alohilani Oceanarium)": "mk_alohilani_oceanarium",
    "와이키키-카파훌루 공공 도서관 (Waikiki-Kapahulu Library)": "mk_waikiki_library",
    "로열 하와이안 센터 · 쉐라톤 모래조각 · 핑크 팰리스 산책": "mk_royal_hawaiian",
    "하와이 미 육군 박물관 & 포트 드루시 비치 공원": "mk_army_museum",
    "하얏트 리젠시 와이키키 파머스 마켓 & 폭포 아트리움": "mk_hyatt_regency",
    "산스 수시 / 카이마나 비치 (Sans Souci Beach)": "mk_sans_souci",
    "알라모아나 센터 무료 훌라 쇼 & 매직 아일랜드 라군": "mk_alamoana_magic",
    "인터내셔널 마켓 플레이스 (무료 훌라 & 반얀트리)": "mk_intl_marketplace",
    "와이키키 비치 워크 무료 훌라 (Kū Haʻaheo)": "mk_waikiki_beach_walk",
    "카할라 몰 (Kahala Mall · 실내 우천 대피소)": "mk_kahala_mall",
    "Honolulu City Lights (호놀룰루 시청)": "ev_city_lights",
    "힐튼 금요일 밤 불꽃놀이 (12/18 · 12/25)": "ev_hilton_fireworks",
    "알라모아나 센터 산타 포토 & 홀리데이 쇼": "ev_alamoana_santa",
    "12/24–25 크리스마스 마트·명소 휴무 총정리": "ev_xmas_summary",
    "KCC 파머스 마켓 (토요일 오전 한정 · 12/19 · 12/26)": "ev_kcc_market",
    "마루가메 우동 와이키키": "rs_marugame",
    "스테이크 섁 (Steak Shack)": "rs_steak_shack",
    "레인보우 드라이브인": "rs_rainbow_drivein",
    "츠루톤탄 와이키키": "rs_tsurutontan",
    "레오나즈 베이커리 본점": "rs_leonards",
    "듀크스 와이키키 (Duke's)": "rs_dukes",
    "아일랜드 빈티지 커피": "rs_island_vintage",
    "릴리하 베이커리 알라모아나": "rs_liliha_alamoana",
    "지오바니 새우트럭 카카아코": "rs_giovannis_kakaako",
    "알라모아나 마카이 마켓 푸드코트": "rs_makai_market",
    "하이웨이 인 카카아코": "rs_highway_inn",
    "니코스 피어 38 (Nico's)": "rs_nicos_pier38",
    "파이오니어 살룬 몬사라트": "rs_pioneer_saloon",
    "다이아몬드 헤드 마켓 & 그릴": "rs_dh_market",
    "부츠 앤 키모스 (카일루아)": "rs_boots_kimos",
    "칼라파와이 마켓 (카일루아/와이마날로)": "rs_kalapawai",
    "지오바니 새우트럭 (카후쿠/할레이바)": "rs_giovannis_north",
    "마츠모토 쉐이브 아이스": "rs_matsumoto",
    "테즈 베이커리 (Ted's Bakery)": "rs_teds_bakery",
    "쿠아 아이나 버거 (할레이바)": "rs_kua_aina",
    "무수비 카페 이야스메 (Musubi Cafe IYASUME)": "rs_iyasume",
    "오노 씨푸드 (Ono Seafood)": "rs_ono_seafood",
    "파야 피시 마켓 와이키키 (Paia Fish Market)": "rs_paia_fish",
    "울프강 스테이크하우스 와이키키 (해피아워 · W Lanai)": "rs_wolfgangs",
    "에그슨 띵스 와이키키 (Eggs 'n Things)": "rs_eggs_n_things",
    "몽키포드 키친 와이키키 (Monkeypod Kitchen)": "rs_monkeypod",
    "아란치노 디 마레 (Arancino di Mare)": "rs_arancino",
    "코노스 와이키키 (Kono's Northshore)": "rs_konos",
    "트로픽스 바 앤 그릴 (힐튼 하와이안 빌리지)": "rs_tropics_bar",
    "와이올라 쉐이브 아이스 (Waiola Shave Ice)": "rs_waiola",
    "하우스 위드아웃 어 키 (할레쿨라니 선셋·훌라)": "rs_house_without_key",
    "헤븐리 아일랜드 라이프스타일 (Heavenly)": "rs_heavenly",
    "사이드 스트리트 인 (Side Street Inn)": "rs_side_street",
    "지피스 (Zippy's · 맥컬리 / 카파훌루)": "rs_zippys",
    "모쿠 키친 (Moku Kitchen · SALT 카카아코)": "rs_moku_kitchen",
    "헬레나스 하와이안 푸드 (Helena's Hawaiian Food)": "rs_helenas",
    "코나 브루잉 컴퍼니 펍 (코코 마리나)": "rs_kona_brewing",
    "보가츠 카페 (Bogart's Cafe · 몬사라트)": "rs_bogarts",
    "코코 헤드 카페 (Koko Head Cafe · 카이무키)": "rs_koko_head_cafe",
    "오버 이지 카일루아 (Over Easy)": "rs_over_easy",
    "아일랜드 스노우 카일루아 (Island Snow)": "rs_island_snow",
    "하우 트리 (Hau Tree · 카이마나 비치)": "rs_hau_tree",
    "세븐 브라더스 버거 (Seven Brothers · 라이에/카후쿠)": "rs_seven_brothers",
    "카후쿠 팜스 (Kahuku Farms)": "rs_kahuku_farms",
    "로미스 카후쿠 새우 (Romy's Kahuku Prawns)": "rs_romys",
    "할레이바 볼스 (Haleiwa Bowls)": "rs_haleiwa_bowls",
    "로이스 비치 하우스 (Roy's Beach House · 터틀베이)": "rs_roys_beach",
    "할레이바 조스 하이쿠 가든스 (Haleiwa Joe's · 카네오헤)": "rs_haleiwa_joes_haiku",
    "Aston Waikiki Sunset (숙소)": "aston_waikiki_sunset",
    "알라모아나 센터 & 매직 아일랜드": "mk_alamoana_magic",
    "호놀룰루 동물원 / 쿠히오 비치": "fc_honolulu_zoo",
    "와이키키 셸 (카피올라니 공원)": "pk_waikiki_shell",
    "호놀룰루 미술관 (HoMA)": "fc_homa",
    "로열 하와이안 센터": "mk_royal_hawaiian",
    "힐튼 하와이안 빌리지": "hilton_hawaiian_village",
    "하나우마 베이 자연보호구역": "fc_hanauma_bay",
    "쿠알로아 랜치 (12/26 예정)": "fc_kualoa_ranch",
    "폴리네시안 문화센터 (12/22 확정)": "fc_pcc",
    "돌 플랜테이션 (12/19 예정)": "fc_dole_plantation",
    "할레이바 타운 (12/19 경유)": "fc_haleiwa_town",
    "카일루아 비치 파크 (12/25 선택)": "fc_kailua_beach",
    "Honolulu City Lights (시청)": "pk_fasi_municipal",
    "🏨 2510호 체크인 · 층별 구조(1–6층) · 엘리베이터 키카드": "aston_waikiki_sunset",
    "🅿️ 무료 셀프 주차장(1–5층) 진입 · 주차 · 출차 초보 매뉴얼": "aston_waikiki_sunset",
    "🍳 2510호 풀키친 취사도구 · 가전 · 생활(3중 교차검증)": "aston_waikiki_sunset",
    "🎟️ 어메니티 피($35+세금) 무료 입장 혜택 (비숍·HoMA)": "aston_waikiki_sunset",
    "🧺 각 층 세탁실(25층) · WASH 앱 & 동전 버튼별 설명서": "aston_waikiki_sunset",
    "🏖️ 비치타월 대여(1F/4F 확인) & 5층 Sunset Mini Mart": "aston_waikiki_sunset",
    "🔥 6층 무료 가스 BBQ 그릴 1→7단계 안전 점화·굽기 매뉴얼": "aston_waikiki_sunset",
    "🏊 6층 온수 수영장 · 피트니스 · 라운지 (+ 12월 공사 필독)": "aston_waikiki_sunset",
    "🚗 Hertz HNL CONRAC 픽업·반납 완벽 가이드": "hertz_conrac",
    "⛽ 하와이 주유 방법 & Costco Iwilei 주유소 팁": "aston_waikiki_sunset",
    "👶 카시트 법규(HRS §291-11.5) & 필수 교통법규": "aston_waikiki_sunset",
    "🔒 렌터카 차량 털이 예방 & 해변 주차 수칙": "hertz_conrac",
    "KE051 호놀룰루 도착": "hnl_airport",
    "Hertz 픽업·장보기": "hertz_conrac",
    "Aston Sunset 체크인": "aston_waikiki_sunset",
    "첫날 저녁·휴식": "aston_waikiki_sunset",
    "아빠: IEEE CDC": "hilton_hawaiian_village",
    "엄마+아이 휴양·쇼핑": "aston_waikiki_sunset",
    "가족 저녁·산책": "aston_waikiki_sunset",
    "힐튼 불꽃놀이": "hilton_hawaiian_village",
    "돌 플랜테이션": "fc_dole_plantation",
    "와이메아 밸리 (경유)": "fc_waimea_valley",
    "할레이바 타운 (경유)": "fc_haleiwa_town",
    "거북이 스노클링": "fc_turtle_snorkel",
    "낮잠 휴식·카파훌루 맛집": "aston_waikiki_sunset",
    "다이아몬드 헤드": "fc_diamond_head",
    "몬사라트 브런치 (경유)": "rs_pioneer_saloon",
    "알라모아나 센터 쇼핑": "mk_alamoana_magic",
    "하나우마 베이 예약": "aston_waikiki_sunset",
    "아침·PCC 출발 준비": "aston_waikiki_sunset",
    "폴리네시안 문화센터": "fc_pcc",
    "뷔페 + HĀ 저녁 쇼": "fc_pcc",
    "씨라이프 파크": "fc_sea_life_park",
    "성탄 장보기 (필수)": "mart_costco_iwilei",
    "하나우마 베이": "fc_hanauma_bay",
    "이브 저녁·City Lights": "ev_city_lights",
    "늦잠·수영장·해변 휴식": "aston_waikiki_sunset",
    "Aston 6층 성탄 BBQ": "aston_waikiki_sunset",
    "성탄 힐튼 불꽃놀이": "hilton_hawaiian_village",
    "쿠알로아 랜치": "fc_kualoa_ranch",
    "호오말루히아 (경유)": "fc_hoomaluhia",
    "비숍 박물관": "fc_bishop_museum",
    "숙소 복귀·귀국 짐 정리": "aston_waikiki_sunset",
    "체크아웃·주유·반납": "hertz_conrac",
    "KE052 귀국 출발": "hnl_airport"
  },
  "oahuOutline": {
    "coast": [
      [
        21.258,
        -157.81
      ],
      [
        21.265,
        -157.823
      ],
      [
        21.28,
        -157.838
      ],
      [
        21.292,
        -157.855
      ],
      [
        21.307,
        -157.868
      ],
      [
        21.318,
        -157.905
      ],
      [
        21.312,
        -157.958
      ],
      [
        21.31,
        -158.02
      ],
      [
        21.301,
        -158.105
      ],
      [
        21.338,
        -158.128
      ],
      [
        21.398,
        -158.158
      ],
      [
        21.46,
        -158.202
      ],
      [
        21.535,
        -158.232
      ],
      [
        21.576,
        -158.28
      ],
      [
        21.586,
        -158.235
      ],
      [
        21.584,
        -158.165
      ],
      [
        21.594,
        -158.105
      ],
      [
        21.622,
        -158.082
      ],
      [
        21.645,
        -158.062
      ],
      [
        21.676,
        -158.04
      ],
      [
        21.708,
        -158
      ],
      [
        21.702,
        -157.968
      ],
      [
        21.675,
        -157.942
      ],
      [
        21.648,
        -157.912
      ],
      [
        21.608,
        -157.906
      ],
      [
        21.562,
        -157.872
      ],
      [
        21.515,
        -157.836
      ],
      [
        21.462,
        -157.84
      ],
      [
        21.43,
        -157.808
      ],
      [
        21.448,
        -157.748
      ],
      [
        21.402,
        -157.724
      ],
      [
        21.385,
        -157.71
      ],
      [
        21.345,
        -157.698
      ],
      [
        21.312,
        -157.652
      ],
      [
        21.282,
        -157.674
      ],
      [
        21.27,
        -157.694
      ],
      [
        21.262,
        -157.712
      ],
      [
        21.275,
        -157.748
      ],
      [
        21.268,
        -157.782
      ],
      [
        21.258,
        -157.81
      ]
    ],
    "roads": [
      [
        [
          21.275,
          -157.812
        ],
        [
          21.298,
          -157.838
        ],
        [
          21.314,
          -157.865
        ],
        [
          21.338,
          -157.91
        ],
        [
          21.375,
          -157.955
        ],
        [
          21.388,
          -158.008
        ],
        [
          21.342,
          -158.12
        ]
      ],
      [
        [
          21.388,
          -157.988
        ],
        [
          21.455,
          -158.015
        ],
        [
          21.526,
          -158.037
        ],
        [
          21.592,
          -158.103
        ]
      ],
      [
        [
          21.368,
          -157.915
        ],
        [
          21.388,
          -157.855
        ],
        [
          21.396,
          -157.815
        ],
        [
          21.422,
          -157.782
        ]
      ],
      [
        [
          21.273,
          -157.822
        ],
        [
          21.278,
          -157.745
        ],
        [
          21.273,
          -157.695
        ],
        [
          21.282,
          -157.677
        ],
        [
          21.314,
          -157.662
        ],
        [
          21.34,
          -157.695
        ],
        [
          21.395,
          -157.738
        ]
      ],
      [
        [
          21.422,
          -157.802
        ],
        [
          21.521,
          -157.837
        ],
        [
          21.639,
          -157.921
        ],
        [
          21.678,
          -157.951
        ],
        [
          21.674,
          -158.042
        ],
        [
          21.636,
          -158.055
        ],
        [
          21.592,
          -158.103
        ]
      ]
    ]
  },
  "driveRoutes": [
    {
      "id": "east_72",
      "name": "🌊 동부 72번 해안 루프",
      "color": "#0d9488",
      "duration": "순수 주행 약 2시간 (반일–종일)",
      "summary": "와이키키 → 다이아몬드헤드 → 한국지도마을 → 하나우마베이 → 할로나 → 마카푸우 → 씨라이프 → 와이마날로 → 카일루아 → 팔리(61번) 복귀",
      "tip": "12/23 씨라이프·12/24 하나우마베이 핵심 노선. 코코 마리나 센터(A급 화장실·만차 대기) 활용, 전망대·와이마날로 차량 털이 주의!",
      "stops": [
        "aston_waikiki_sunset",
        "fc_diamond_head",
        "fc_hawaii_kai_lookout",
        "fc_koko_marina",
        "fc_hanauma_bay",
        "fc_halona_sandy",
        "fc_makapuu_lookout",
        "fc_sea_life_park",
        "fc_waimanalo_beach",
        "fc_kailua_beach",
        "fc_lanikai_beach",
        "fc_tantalus_pali"
      ],
      "coords": [
        [
          21.2738,
          -157.8229
        ],
        [
          21.263,
          -157.808
        ],
        [
          21.274,
          -157.778
        ],
        [
          21.2795,
          -157.742
        ],
        [
          21.2812,
          -157.7118
        ],
        [
          21.2704,
          -157.7042
        ],
        [
          21.2725,
          -157.6949
        ],
        [
          21.2817,
          -157.6773
        ],
        [
          21.298,
          -157.665
        ],
        [
          21.3125,
          -157.6584
        ],
        [
          21.3143,
          -157.6626
        ],
        [
          21.3379,
          -157.6947
        ],
        [
          21.365,
          -157.716
        ],
        [
          21.3976,
          -157.727
        ],
        [
          21.3945,
          -157.744
        ],
        [
          21.372,
          -157.775
        ],
        [
          21.367,
          -157.793
        ],
        [
          21.332,
          -157.835
        ],
        [
          21.305,
          -157.848
        ],
        [
          21.2738,
          -157.8229
        ]
      ]
    },
    {
      "id": "north_pcc",
      "name": "🍍 노스쇼어·PCC 루프 (H-3→83번)",
      "color": "#ea580c",
      "duration": "순수 주행 약 2.5–3시간 (종일)",
      "summary": "와이키키 → H-3 고속도로 → 쿠알로아 → PCC → 카후쿠 → 와이메아 → 할레이바 → 돌 플랜테이션 → H-2/H-1 복귀",
      "tip": "12/20·22 서핑대회(Pipe Masters·Haleiwa Open) 정체 회피용 H-3→동부(83번 북상) 권장! PCC 20:45 쇼 후 야간 2차선 주의, 화장실은 할레이바 스토어 랏·푸드랜드 푸푸케아 정차.",
      "stops": [
        "aston_waikiki_sunset",
        "fc_h3_highway",
        "fc_tropical_farms",
        "fc_kualoa_regional",
        "fc_kualoa_ranch",
        "fc_pcc",
        "fc_laie_point",
        "fc_kahuku_sugar_mill",
        "mart_foodland_pupukea",
        "fc_waimea_valley",
        "fc_laniakea_turtle",
        "spot_haleiwa_alii_beach",
        "fc_haleiwa_town",
        "fc_dole_plantation",
        "fc_green_world_coffee"
      ],
      "coords": [
        [
          21.2738,
          -157.8229
        ],
        [
          21.308,
          -157.855
        ],
        [
          21.368,
          -157.915
        ],
        [
          21.391,
          -157.826
        ],
        [
          21.422,
          -157.795
        ],
        [
          21.465,
          -157.838
        ],
        [
          21.5008,
          -157.8442
        ],
        [
          21.5213,
          -157.8373
        ],
        [
          21.565,
          -157.875
        ],
        [
          21.608,
          -157.908
        ],
        [
          21.6391,
          -157.9212
        ],
        [
          21.6787,
          -157.951
        ],
        [
          21.702,
          -157.995
        ],
        [
          21.6746,
          -158.0419
        ],
        [
          21.6512,
          -158.0623
        ],
        [
          21.6363,
          -158.0545
        ],
        [
          21.6186,
          -158.0853
        ],
        [
          21.5924,
          -158.1032
        ],
        [
          21.526,
          -158.0376
        ],
        [
          21.455,
          -158.015
        ],
        [
          21.388,
          -157.988
        ],
        [
          21.338,
          -157.91
        ],
        [
          21.298,
          -157.838
        ],
        [
          21.2738,
          -157.8229
        ]
      ]
    },
    {
      "id": "h3_west",
      "name": "⛰️ H-3 절경 · 중부·서부 코스",
      "color": "#2563eb",
      "duration": "순수 주행 약 1.5–2시간",
      "summary": "와이키키 → 호오말루히아/뵤도인 → H-3 남서행(코올라우 협곡 정면 뷰) → 비숍박물관 → 진주만 → 와이켈레/코올리나",
      "tip": "H-3는 카네오헤→호놀룰루(남서행) 방향이 코올라우 산맥 정면 절경! 평일 06:30–09:00 동행 · 15:30–18:30 서행 H-1 정체 주의.",
      "stops": [
        "aston_waikiki_sunset",
        "fc_hoomaluhia",
        "fc_byodo_in",
        "fc_h3_highway",
        "fc_bishop_museum",
        "fc_pearl_harbor",
        "fc_waikele",
        "fc_koolina"
      ],
      "coords": [
        [
          21.2738,
          -157.8229
        ],
        [
          21.312,
          -157.848
        ],
        [
          21.367,
          -157.793
        ],
        [
          21.3872,
          -157.8069
        ],
        [
          21.4309,
          -157.8318
        ],
        [
          21.415,
          -157.805
        ],
        [
          21.391,
          -157.826
        ],
        [
          21.368,
          -157.915
        ],
        [
          21.3328,
          -157.8706
        ],
        [
          21.3679,
          -157.9383
        ],
        [
          21.4024,
          -158.0056
        ],
        [
          21.3396,
          -158.1235
        ]
      ]
    },
    {
      "id": "waikiki_city",
      "name": "🏙️ 와이키키·시내·다운타운 단거리",
      "color": "#9333ea",
      "duration": "구간별 5–20분 (시내·장보기·야경)",
      "summary": "숙소(2510호) → 알라모아나·돈키호테·코스트코 → 카카아코 SALT → 다운타운·시티라이츠(12/24) → 탄탈루스/미술관",
      "tip": "숙소 차고 6ft(183cm) 제한 · 귀환 시 Kuhio Ave(양방향)→Paoakalani Ave 진입! 12/24 시티라이츠 무료 주차장은 Beretania St 서행 좌측 차선 진입.",
      "stops": [
        "aston_waikiki_sunset",
        "mk_alamoana_magic",
        "mart_don_quijote",
        "mart_costco_iwilei",
        "fc_kakaako_salt",
        "ev_city_lights",
        "pk_fasi_municipal",
        "fc_downtown_iolani",
        "fc_homa",
        "fc_tantalus_pali"
      ],
      "coords": [
        [
          21.2738,
          -157.8229
        ],
        [
          21.283,
          -157.835
        ],
        [
          21.291,
          -157.8435
        ],
        [
          21.2943,
          -157.84
        ],
        [
          21.2981,
          -157.8606
        ],
        [
          21.3049,
          -157.8576
        ],
        [
          21.3186,
          -157.8693
        ],
        [
          21.3037,
          -157.8487
        ],
        [
          21.3149,
          -157.8219
        ],
        [
          21.278,
          -157.825
        ],
        [
          21.2738,
          -157.8229
        ]
      ]
    }
  ]
});
})();
/* EOF: map-data.js | VER: v52 */

/* === V65_MAP_COORDS_PATCH === */
(function () {
  const M = window.HAWAII_MAP_DATA;
  if (!M || !M.places || !M.aliases) return;
  const newPlaces = {
    sunset_beach: {
      name: '선셋 비치 (Sunset Beach)', cat: 'explore', area: '노스쇼어·북부',
      lat: 21.6780, lng: -158.0414, precision: 'entrance',
      tags: ['explore', 'beach', 'restroom', 'shower', 'xmas_open'],
      restroomGrade: 'B', restroomNote: '공원 공용 화장실·야외 샤워', shower: true, shade: false,
      parkingTier: 'free', fee: '무료',
      tip: '12월 겨울 빅웨이브 관람 전용(입수 금지) · 노스쇼어 일몰 명소'
    },
    sharks_cove: {
      name: '샤크스 코브 (푸푸케아)', cat: 'explore', area: '노스쇼어·북부',
      lat: 21.6517, lng: -158.0628, precision: 'entrance',
      tags: ['explore', 'beach', 'restroom', 'shower', 'xmas_open'],
      restroomGrade: 'A', restroomNote: '길 건너 푸드랜드 푸푸케아 A급 화장실 + 공용 화장실', shower: true, shade: false,
      parkingTier: 'free', fee: '무료',
      tip: '12월 파도·용암바위 입수 금지 · 푸드랜드 보급 + 푸드트럭 점심 거점'
    },
    waimea_bay_beach: {
      name: '와이메아 베이 (Waimea Bay)', cat: 'explore', area: '노스쇼어·북부',
      lat: 21.6416, lng: -158.0638, precision: 'entrance',
      tags: ['explore', 'beach', 'restroom', 'shower', 'xmas_open'],
      restroomGrade: 'B', restroomNote: '비치 파크 공용 화장실·야외 샤워', shower: true, shade: false,
      parkingTier: 'free', fee: '무료 (44면 소규모)',
      tip: '12월 9m+ 겨울 빅웨이브 입수 절대 금지 · 백사장 위쪽 안전선 뒤 관람'
    },
    hawaiian_railway: {
      name: '하와이안 철도 협회 에와 역사 관광열차 (Hawaiian Railway Society)', cat: 'explore', area: '중부·서부',
      lat: 21.3396, lng: -158.0375, precision: 'entrance',
      tags: ['explore', 'stroller', 'restroom', 'parking'],
      restroomGrade: 'B', restroomNote: '역 화장실(열차 내 화장실 없음, 탑승 전 필수 이용)', shower: false, shade: true,
      parkingTier: 'free', fee: '$20(만 2세 미만 무릎 무료)',
      tip: '수·토·일 운행 · 100년 협궤 기차 2시간 + 무료 장난감 기차 박물관'
    },
    keiki_kingdom: {
      name: '케이키 킹덤 호놀룰루 (Keiki Kingdom · 최대 실내 키즈카페)', cat: 'explore', area: '와이키키·시내',
      lat: 21.2981, lng: -157.8387, precision: 'entrance',
      tags: ['explore', 'indoor', 'stroller', 'restroom', 'parking'],
      restroomGrade: 'A', restroomNote: 'A급 실내 키즈카페 화장실', shower: false, shade: true,
      parkingTier: 'free', fee: '2시간 $22 / 보호자 $5 / 양말 $3',
      tip: '우천·더위 대피 1순위 · 만 2세 영유아 분리 구역 완비 · 무료 주차'
    },
    aloha_swap_meet: {
      name: '알로하 스타디움 스왑밋 & 마켓플레이스 (오아후 최대 노천 마켓)', cat: 'explore', area: '중부·서부',
      lat: 21.3729, lng: -157.9299, precision: 'entrance',
      tags: ['explore', 'stroller', 'restroom', 'parking'],
      restroomGrade: 'B', restroomNote: '스타디움 공용 화장실', shower: false, shade: false,
      parkingTier: 'free', fee: '$2 (11세 이하 무료)',
      tip: '수·토·일 오전 08:30–10:30 추천 · 하와이 아동복·기념품 와이키키 반값'
    },
    koko_crater_garden: {
      name: '코코 크레이터 식물원 (Koko Crater · 무료 사막·선인장 분화구)', cat: 'explore', area: '동부·카일루아',
      lat: 21.2879, lng: -157.6819, precision: 'entrance',
      tags: ['explore', 'parking'],
      restroomGrade: 'C', restroomNote: '입구 간이 화장실(매점·식수대 없음)', shower: false, shade: false,
      parkingTier: 'free', fee: '무료',
      tip: '평탄한 분화구 선인장·바오밥 숲 왕복 30–40분 산책 추천'
    },
    kuhio_hula_mound: {
      name: '쿠히오 비치 훌라 마운드 무료 석양 훌라 (도보 6분)', cat: 'momKids', area: '와이키키·시내',
      lat: 21.2756, lng: -157.8247, precision: 'entrance',
      tags: ['momKids', 'stroller', 'xmas_open'],
      restroomGrade: 'B', restroomNote: '쿠히오 비치 공용 화장실', shower: true, shade: false,
      parkingTier: 'walk', fee: '무료',
      tip: '매주 토요일 18:30–19:30 정통 무료 훌라 (여행 중 12/19, 12/26)'
    },
    waikiki_market: {
      name: '와이키키 마켓 (Waikiki Market · 도보 8분 로컬 대형 마트)', cat: 'mart', area: '와이키키·시내',
      lat: 21.2797, lng: -157.8260, precision: 'entrance',
      tags: ['mart', 'momKids', 'indoor', 'stroller', 'restroom', 'xmas_open'],
      restroomGrade: 'A', restroomNote: '2층 매장 깔끔한 화장실', shower: false, shade: true,
      parkingTier: 'walk', fee: '무료 입장 (주차 2시간 $4)',
      tip: '매일 06–22시 · 포케·완성 유부초밥·로스트 치킨·과일 도보 8분 해결'
    },
    moana_surfrider: {
      name: '모아나 서프라이더 반얀트리 코트야드 & 12월 진저브레드 로비', cat: 'momKids', area: '와이키키·시내',
      lat: 21.2770, lng: -157.8267, precision: 'entrance',
      tags: ['momKids', 'indoor', 'stroller', 'restroom', 'xmas_open'],
      restroomGrade: 'A', restroomNote: '호텔 로비 A급 화장실', shower: false, shade: true,
      parkingTier: 'walk', fee: '무료 관람',
      tip: '12월 한정 대형 트리·진저브레드 하우스·120년 반얀트리 그늘·흔들의자'
    },
    moolelo_xmas: {
      name: '모올렐로 스튜디오 크리스마스 스펙태큘러 (무료 인공눈·라이트 쇼)', cat: 'event', area: '와이키키·시내',
      lat: 21.2858, lng: -157.8047, precision: 'entrance',
      tags: ['event', 'stroller', 'restroom'],
      restroomGrade: 'B', restroomNote: '캠퍼스 화장실', shower: false, shade: false,
      parkingTier: 'free', fee: '야외 쇼·원더랜드 무료',
      tip: '12/20(일) 19:15 인공눈 6분 쇼 추천 · 와이키키에서 차로 10분'
    },
    ward_village_park: {
      name: '워드 빌리지 알로하 프라이데이 홀리데이 뮤직 & 데코 (12/18 금)', cat: 'event', area: '와이키키·시내',
      lat: 21.2923, lng: -157.8548, precision: 'entrance',
      tags: ['event', 'stroller', 'restroom', 'parking', 'xmas_open'],
      restroomGrade: 'A', restroomNote: '인근 워드 빌리지·홀푸즈 A급 화장실', shower: false, shade: true,
      parkingTier: 'free', fee: '무료',
      tip: '12/18(금) 17–19시 무료 라이브 + 인조잔디 클라이밍 놀이터'
    }
  };
  Object.keys(newPlaces).forEach((k) => { M.places[k] = newPlaces[k]; });

  const newAliases = {
    '와이키키·쿠히오 비치': 'mk_kuhio_beach',
    '듀크 카하나모쿠 라군': 'mk_hilton_lagoon',
    '알라모아나 & 매직 아일랜드': 'mk_alamoana_magic',
    '카이마나 / 산스 수시 비치': 'mk_sans_souci',
    '하나우마 베이': 'fc_hanauma_bay',
    '카일루아 비치 파크': 'fc_kailua_beach',
    '라니카이 비치': 'fc_lanikai_beach',
    '와이마날로 비치 파크': 'fc_waimanalo_beach',
    '샌디 비치': 'fc_halona_sandy',
    '코올리나 라군 (4개)': 'fc_koolina',
    '라니아케아 거북이 비치': 'fc_laniakea_turtle',
    '와이메아 베이': 'waimea_bay_beach',
    '선셋 비치': 'sunset_beach',
    '샤크스 코브 (푸푸케아)': 'sharks_cove',
    '로열 하와이안 센터 무료 산타 포토 & 홀리데이 쇼 (12/16 · 12/19)': 'mk_royal_hawaiian',
    '와이키키 비치 워크 홀리데이 멜레 2026 (12/19–25 매일 횃불 훌라)': 'mk_waikiki_beach_walk',
    '모올렐로 스튜디오 크리스마스 스펙태큘러 (무료 인공눈·라이트 쇼)': 'moolelo_xmas',
    '워드 빌리지 알로하 프라이데이 홀리데이 뮤직 & 데코 (12/18 금)': 'ward_village_park',
    '하와이안 철도 협회 에와 역사 관광열차 (Hawaiian Railway Society)': 'hawaiian_railway',
    '케이키 킹덤 호놀룰루 (Keiki Kingdom · 최대 실내 키즈카페)': 'keiki_kingdom',
    '알로하 스타디움 스왑밋 & 마켓플레이스 (오아후 최대 노천 마켓)': 'aloha_swap_meet',
    '코코 크레이터 식물원 (Koko Crater · 무료 사막·선인장 분화구)': 'koko_crater_garden',
    '쿠히오 비치 훌라 마운드 무료 석양 훌라 (도보 6분)': 'kuhio_hula_mound',
    '와이키키 마켓 (Waikiki Market · 도보 8분 로컬 대형 마트)': 'waikiki_market',
    '모아나 서프라이더 반얀트리 코트야드 & 12월 진저브레드 로비': 'moana_surfrider'
  };
  Object.keys(newAliases).forEach((a) => { M.aliases[a] = newAliases[a]; });
})();

/* === v72 Google Maps 검증 경로 메타 & 엄마+아이 도보 핀 보정 (하위 호환 확장) === */
(function () {
  if (typeof window === 'undefined') return;
  window.HAWAII_MAP_V72_PIN_FIX = Object.freeze({
    kuhio_beach_wall: { name: '쿠히오 방파제 동쪽 (Waikiki Wall)', lat: 21.271388, lng: -157.823012, note: '숙소 출발 시 기본 핀 대비 480m 단축' },
    kapiolani_bandstand: { name: '카피올라니 공원 밴드스탠드', lat: 21.268644, lng: -157.820896, note: '유아 피크닉 실이용 입구' }
  });
})();
/* v73_SYNC_OK */
/* v74_SYNC_OK */
/* v75_SYNC_OK */
/* v76_SYNC_OK */
/* v77_SYNC_OK */
/* v78_SYNC_OK */

/* ALOHA_V101_KUHIO_WALL_START */
(function () {
  if (typeof window === 'undefined' || !window.HAWAII_MAP_DATA) return;
  const M = window.HAWAII_MAP_DATA;
  M.places = M.places || {};
  M.aliases = M.aliases || {};
  if (!M.places.kuhio_beach_wall) {
    M.places.kuhio_beach_wall = {
      name: '쿠히오 방파제 (Waikiki Wall)',
      lat: 21.271388,
      lng: -157.823012,
      area: '와이키키',
      cat: 'momKids',
      stroller: true,
      indoor: false,
      shade: false,
      restroomGrade: 'B',
      freeParking: false,
      parkingTier: 'paid',
      tags: ['beach', 'momKids', 'stroller', 'walk'],
      tip: '숙소(2510호)에서 도보 4분 거리. 방파제 안쪽 잔잔한 파도로 만 2세·5세 유아 물놀이 최적, 해질녘 산책 코스.'
    };
  }
  M.aliases['쿠히오 방파제(Waikiki Wall)'] = 'kuhio_beach_wall';
  M.aliases['쿠히오 방파제 (Waikiki Wall)'] = 'kuhio_beach_wall';
  M.aliases['쿠히오 방파제 동쪽 (Waikiki Wall)'] = 'kuhio_beach_wall';
})();
/* ALOHA_V101_KUHIO_WALL_END */

/* ALOHA_V121_OAHU_COSTCO_ALIASES_START */
(function () {
  if (typeof window === 'undefined' || !window.HAWAII_MAP_DATA) return;
  const M = window.HAWAII_MAP_DATA;
  M.aliases = M.aliases || {};
  M.aliases['코스트코 이윌레이'] = 'mart_costco_iwilei';
  M.aliases['Costco Iwilei'] = 'mart_costco_iwilei';
  M.aliases['코스트코 하와이카이'] = 'mart_costco_hawaii_kai';
  M.aliases['Costco Hawaii Kai'] = 'mart_costco_hawaii_kai';
  M.aliases['코스트코 카폴레이'] = 'mart_costco_kapolei';
  M.aliases['Costco Kapolei'] = 'mart_costco_kapolei';
  M.aliases['코스트코 와이피오'] = 'mart_costco_waipio';
  M.aliases['Costco Waipio'] = 'mart_costco_waipio';
})();
/* ALOHA_V121_OAHU_COSTCO_ALIASES_END */
/* ALOHA_V129_NEW_PLACES_START */
(function () {
  if (typeof window === 'undefined' || !window.HAWAII_MAP_DATA) return;
  const M = window.HAWAII_MAP_DATA;
  M.places = M.places || {};
  M.aliases = M.aliases || {};
  const addPlaces = {
  "beach_kuilima_cove": {
    "id": "beach_kuilima_cove",
    "name": "쿠일리마 코브 (터틀베이)",
    "en": "Kuilima Cove (Turtle Bay)",
    "lat": 21.706,
    "lng": -157.9982,
    "area": "노스쇼어",
    "cat": "beach",
    "stroller": false,
    "indoor": false,
    "shade": false,
    "restroomGrade": "B",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "beach",
      "north",
      "snorkel",
      "freeParking"
    ],
    "tip": "12월 겨울에도 암초가 파도를 막아주는 노스쇼어 유일 유아 안전 라군. 리조트 북쪽 끝 무료 주차 20–30면(조기 만차 주의)."
  },
  "kids_city_alamoana": {
    "id": "kids_city_alamoana",
    "name": "키즈 시티 어드벤처 호놀룰루 (알라모아나 신점)",
    "en": "Kids City Adventure Honolulu",
    "lat": 21.2909,
    "lng": -157.8437,
    "area": "알라모아나",
    "cat": "family",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "indoor",
      "kids",
      "stroller",
      "freeParking"
    ],
    "tip": "2026 가을 알라모아나 Mauka Wing 2층(Target 옆) 확장 이전. 무료 주차 + 대형 실내 키즈카페."
  },
  "food_tamafuji": {
    "id": "food_tamafuji",
    "name": "돈카츠 타마후지 (Tonkatsu Tamafuji · 카파훌루)",
    "en": "Tonkatsu Tamafuji",
    "lat": 21.275,
    "lng": -157.8154,
    "area": "와이키키",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": false,
    "parkingTier": "validated",
    "tags": [
      "dining",
      "kapahulu",
      "highchair",
      "takeout"
    ],
    "tip": "숙소 차 4분 오아후 1티어 일식 돈카츠. 사전 예약 필수, Hee Hing Plaza 1시간 밸리데이션, 화요일 휴무."
  },
  "food_waiahole_poi": {
    "id": "food_waiahole_poi",
    "name": "와이아홀레 포이 팩토리 (Waiahole Poi Factory · 카네오헤)",
    "en": "Waiahole Poi Factory",
    "lat": 21.482,
    "lng": -157.8452,
    "area": "동부·북부",
    "cat": "dining",
    "stroller": true,
    "indoor": false,
    "shade": true,
    "restroomGrade": "B",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout"
    ],
    "tip": "쿠알로아·PCC 길목 하와이안 푸드 1티어. 무료 주차, Sweet Lady 디저트 필수. 화요일·12/25 휴무."
  },
  "food_pig_and_lady": {
    "id": "food_pig_and_lady",
    "name": "더 피그 앤 더 레이디 (The Pig & The Lady · 카이무키 신점)",
    "en": "The Pig & The Lady Kaimuki",
    "lat": 21.2825,
    "lng": -157.7979,
    "area": "카이무키",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": false,
    "parkingTier": "validated",
    "tags": [
      "dining",
      "highchair",
      "takeout"
    ],
    "tip": "2025.10 카이무키 Civil Beat Plaza 이전. 런치 쌀국수·반미 강추, 밸리데이션 주차, 월·12/25–26 휴무."
  },
  "food_off_the_hook": {
    "id": "food_off_the_hook",
    "name": "오프 더 훅 포케 마켓 (Off The Hook Poke Market · 마노아)",
    "en": "Off The Hook Poke Market",
    "lat": 21.31,
    "lng": -157.8101,
    "area": "마노아",
    "cat": "dining",
    "stroller": true,
    "indoor": false,
    "shade": true,
    "restroomGrade": "B",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout"
    ],
    "tip": "오아후 3대 포케(Cold Ginger Ahi). 무료 주차·현장 포장 추천, 일요일 휴무."
  },
  "food_adelas": {
    "id": "food_adelas",
    "name": "아델라스 컨트리 이터리 (Adela's Country Eatery · 카네오헤)",
    "en": "Adela's Country Eatery",
    "lat": 21.4182,
    "lng": -157.8013,
    "area": "동부",
    "cat": "dining",
    "stroller": false,
    "indoor": false,
    "shade": false,
    "restroomGrade": "C",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout"
    ],
    "tip": "수제 타로·우베 생면 파스타 100% 포장(1시간 전 사전 주문 필수). 호오말루히아 식물원 피크닉 추천."
  },
  "food_maui_brewing": {
    "id": "food_maui_brewing",
    "name": "마우이 브루잉 컴퍼니 와이키키 (Maui Brewing Co. · 비치콤버)",
    "en": "Maui Brewing Co. Waikiki",
    "lat": 21.2783,
    "lng": -157.8273,
    "area": "와이키키",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": false,
    "parkingTier": "paid",
    "tags": [
      "dining",
      "waikiki",
      "highchair",
      "takeout"
    ],
    "tip": "숙소 도보 12분 넓은 오픈에어·키즈메뉴 $10–$12·평일 15–17시 해피아워 피자 $14."
  }
};
  Object.keys(addPlaces).forEach((k) => {
    if (!M.places[k]) M.places[k] = addPlaces[k];
    M.aliases[addPlaces[k].name] = k;
    M.aliases[addPlaces[k].en] = k;
  });
})();
/* ALOHA_V129_NEW_PLACES_END */

/* ALOHA_V130_NEW_PLACES_START */
(function(){
  const M = window.HAWAII_MAP_DATA;
  if (!M || !M.places) return;
  M.aliases = M.aliases || {};
  const addPlaces = {
  "food_cafe_kaila": {
    "id": "food_cafe_kaila",
    "name": "카페 카일라 (Café Kaila · 카파훌루)",
    "en": "Café Kaila",
    "lat": 21.288129,
    "lng": -157.814961,
    "area": "와이키키",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "highchair",
      "takeout"
    ],
    "tip": "2026 Hale ʻAina 골드 브런치 1위·숙소 차 5분·마켓시티 무료 주차·키즈메뉴 $9."
  },
  "food_kamehameha_bakery": {
    "id": "food_kamehameha_bakery",
    "name": "카메하메하 베이커리 (Kamehameha Bakery · 칼리히)",
    "en": "Kamehameha Bakery",
    "lat": 21.321535,
    "lng": -157.87574,
    "area": "다운타운",
    "cat": "dining",
    "stroller": false,
    "indoor": false,
    "shade": false,
    "restroomGrade": "C",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout"
    ],
    "tip": "보랏빛 포이 글레이즈드 도넛 원조·무료 주차·포장 전용(오전 7–9시 조기 품절 주의)."
  },
  "food_henrys_place": {
    "id": "food_henrys_place",
    "name": "헨리스 플레이스 / 타카하시 과일점 (Henry's Place · 와이키키)",
    "en": "Henry's Place",
    "lat": 21.27961,
    "lng": -157.831623,
    "area": "와이키키",
    "cat": "dining",
    "stroller": true,
    "indoor": false,
    "shade": true,
    "restroomGrade": "C",
    "freeParking": false,
    "parkingTier": "paid",
    "tags": [
      "dining",
      "waikiki",
      "takeout"
    ],
    "tip": "인공색소 없는 천연 과일 셔벗·아이스크림(현금 결제 전용 Cash Only)."
  },
  "food_goma_tei": {
    "id": "food_goma_tei",
    "name": "고마 테이 라멘 (Goma Tei Ramen · 알라모아나 & 카할라 몰)",
    "en": "Goma Tei Ramen",
    "lat": 21.292303,
    "lng": -157.846457,
    "area": "알라모아나",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "highchair",
      "takeout",
      "indoor"
    ],
    "tip": "2026 Hale ʻAina 실버 라멘·알라모아나/카할라 몰 무료 주차·쇼유/우동 아이 친화."
  },
  "food_foodland_poke": {
    "id": "food_foodland_poke",
    "name": "푸드랜드 팜스 알라모아나 포케 바 (Foodland Farms Poke Bar)",
    "en": "Foodland Farms Ala Moana Poke Bar",
    "lat": 21.2918,
    "lng": -157.8452,
    "area": "알라모아나",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout",
      "indoor"
    ],
    "tip": "하와이 국민 마트 포케 1위·매일 06:00–22:00·무료 주차·아이용 무스비/치킨 동시 구매."
  },
  "food_fresh_catch": {
    "id": "food_fresh_catch",
    "name": "프레시 캐치 카파훌루 (Fresh Catch · 오노 씨푸드 일요 휴무 대안)",
    "en": "Fresh Catch Kapahulu",
    "lat": 21.288346,
    "lng": -157.81269,
    "area": "와이키키",
    "cat": "dining",
    "stroller": false,
    "indoor": false,
    "shade": false,
    "restroomGrade": "C",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout"
    ],
    "tip": "숙소 차 4분·일요일 영업(월 휴무)·포케+후리카케 연어+갈릭치킨 포장."
  },
  "food_tim_ho_wan": {
    "id": "food_tim_ho_wan",
    "name": "팀호완 와이키키 (Tim Ho Wan · 로열 하와이안 센터 3층)",
    "en": "Tim Ho Wan Waikiki",
    "lat": 21.278598,
    "lng": -157.829522,
    "area": "와이키키",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": false,
    "parkingTier": "paid",
    "tags": [
      "dining",
      "waikiki",
      "highchair",
      "takeout",
      "indoor"
    ],
    "tip": "미쉐린 딤섬·평일 14–18시 해피아워 음식 20% 할인·차슈바오/하가우 아이 친화."
  },
  "food_alicias_market": {
    "id": "food_alicias_market",
    "name": "알리시아스 마켓 (Alicia's Market · 칼리히 포케 & 로스트 포크)",
    "en": "Alicia's Market",
    "lat": 21.327333,
    "lng": -157.881905,
    "area": "다운타운",
    "cat": "dining",
    "stroller": false,
    "indoor": false,
    "shade": false,
    "restroomGrade": "C",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout"
    ],
    "tip": "월–토 10:00–14:00(일 휴무)·포케+바삭한 로스트포크/차슈 콤보 포장."
  },
  "food_teddys_waikiki": {
    "id": "food_teddys_waikiki",
    "name": "테디스 비거 버거 와이키키 (Teddy's Bigger Burgers · 동물원 바로 앞)",
    "en": "Teddy's Bigger Burgers Waikiki",
    "lat": 21.271984,
    "lng": -157.821673,
    "area": "와이키키",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "B",
    "freeParking": false,
    "parkingTier": "paid",
    "tags": [
      "dining",
      "waikiki",
      "highchair",
      "takeout"
    ],
    "tip": "호놀룰루 동물원 바로 앞·숙소 도보 6분·키즈메뉴 $7.50·매일 23시까지."
  },
  "food_merrimans": {
    "id": "food_merrimans",
    "name": "메리만스 호놀룰루 (Merriman's Honolulu · 워드 빌리지)",
    "en": "Merriman's Honolulu",
    "lat": 21.293789,
    "lng": -157.852239,
    "area": "알라모아나",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "highchair",
      "takeout",
      "indoor"
    ],
    "tip": "하와이 팜투테이블·키즈메뉴 $6–$12·해피아워 15:00–17:30·워드 빌리지 무료 주차."
  },
  "food_taniokas": {
    "id": "food_taniokas",
    "name": "타니오카스 씨푸드 & 케이터링 (Tanioka's Seafoods · 와이파후)",
    "en": "Tanioka's Seafoods & Catering",
    "lat": 21.384163,
    "lng": -158.001152,
    "area": "서부",
    "cat": "dining",
    "stroller": false,
    "indoor": false,
    "shade": false,
    "restroomGrade": "C",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "takeout"
    ],
    "tip": "수–일 09:00–14:00(월·화 휴무)·서부 로컬 전설 포케·갈릭치킨·무스비 포장."
  },
  "food_moena_cafe": {
    "id": "food_moena_cafe",
    "name": "모에나 카페 (Moena Cafe · 하와이 카이 코코 마리나)",
    "en": "Moena Cafe",
    "lat": 21.276539,
    "lng": -157.704528,
    "area": "동부",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "highchair",
      "takeout"
    ],
    "tip": "12/23 씨라이프·12/24 하나우마 차 5분·쇼트립 로코모코·키즈 $7·코코마리나 무료 주차."
  },
  "food_haleiwa_beach_house": {
    "id": "food_haleiwa_beach_house",
    "name": "할레이바 비치 하우스 (Haleiwa Beach House · 노스쇼어 풀서비스)",
    "en": "Haleiwa Beach House",
    "lat": 21.595947,
    "lng": -158.102811,
    "area": "북부",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "highchair",
      "takeout"
    ],
    "tip": "노스쇼어 드문 아기의자+키즈메뉴+깨끗한 화장실·대형 무료 주차(화 휴무)."
  },
  "food_maui_mikes": {
    "id": "food_maui_mikes",
    "name": "마우이 마이크스 화덕 치킨 (Maui Mike's · 와히아와 & 카일루아)",
    "en": "Maui Mike's Fire-Roasted Chicken",
    "lat": 21.384217,
    "lng": -157.738833,
    "area": "동부",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "highchair",
      "takeout"
    ],
    "tip": "화덕 로스트 치킨·키즈 드럼스틱 밀 $6.29·카일루아점은 화장실/대형 무료 주차 완비."
  },
  "food_nicos_kailua": {
    "id": "food_nicos_kailua",
    "name": "니코스 카일루아 (Nico's Kailua · 카일루아 저녁·씨푸드 거점)",
    "en": "Nico's Kailua",
    "lat": 21.420097,
    "lng": -157.747807,
    "area": "동부",
    "cat": "dining",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "dining",
      "freeParking",
      "highchair",
      "takeout"
    ],
    "tip": "카일루아 저녁 씨푸드·키즈메뉴 $11·저녁 라이브 음악·무료 주차(월 휴무)."
  },
  "exp_cirque_auana": {
    "id": "exp_cirque_auana",
    "name": "태양의 서커스 '아우아나' (Cirque du Soleil 'Auana · 와이키키)",
    "en": "Cirque du Soleil 'Auana",
    "lat": 21.2783,
    "lng": -157.8273,
    "area": "와이키키",
    "cat": "explore",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": false,
    "parkingTier": "paid",
    "tags": [
      "explore",
      "waikiki",
      "indoor",
      "stroller"
    ],
    "tip": "하와이 최초 상설 태양의 서커스·80분 실내 쇼·17:30 첫 회차·만 2세 무료(월·화 휴무)."
  },
  "exp_glass_bottom": {
    "id": "exp_glass_bottom",
    "name": "하와이 글래스 바텀 보트 (Hawaii Glass Bottom Boats · 케왈로 베이신)",
    "en": "Hawaii Glass Bottom Boats",
    "lat": 21.2947,
    "lng": -157.8568,
    "area": "알라모아나",
    "cat": "explore",
    "stroller": false,
    "indoor": false,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": false,
    "parkingTier": "paid",
    "tags": [
      "explore",
      "ocean"
    ],
    "tip": "힐튼 차 5분·1시간 유리바닥 보트·선내 화장실 완비·만 2세 무료."
  },
  "exp_sweet_land_farm": {
    "id": "exp_sweet_land_farm",
    "name": "스위트 랜드 팜 (Sweet Land Farm · 와이알루아 염소 체험 농장)",
    "en": "Sweet Land Farm",
    "lat": 21.5691,
    "lng": -158.1226,
    "area": "북부",
    "cat": "explore",
    "stroller": false,
    "indoor": false,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "explore",
      "freeParking",
      "animals"
    ],
    "tip": "목–토 09:00–14:00·입장 무료·염소 먹이주기($6)/젖짜기 투어(금·토)·산양유 젤라토."
  },
  "exp_skyline_halawa": {
    "id": "exp_skyline_halawa",
    "name": "호놀룰루 스카이라인 무인 고가 경전철 (Honolulu Skyline 2단계)",
    "en": "Honolulu Skyline (Halawa Station)",
    "lat": 21.3711,
    "lng": -157.9338,
    "area": "서부",
    "cat": "explore",
    "stroller": true,
    "indoor": true,
    "shade": true,
    "restroomGrade": "B",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "explore",
      "freeParking",
      "indoor",
      "stroller"
    ],
    "tip": "2025.10 공항·진주만 2단계 개통·맨 앞 통유리 뷰·만 5세 이하 무료(왕복 $10)."
  },
  "exp_chiefs_luau": {
    "id": "exp_chiefs_luau",
    "name": "치프스 루아우 (Chief's Luau · 카폴레이 정통 불쇼·루아우)",
    "en": "Chief's Luau",
    "lat": 21.334,
    "lng": -158.0888,
    "area": "서부",
    "cat": "explore",
    "stroller": true,
    "indoor": false,
    "shade": true,
    "restroomGrade": "A",
    "freeParking": false,
    "parkingTier": "paid",
    "tags": [
      "explore",
      "stroller"
    ],
    "tip": "오아후 최다 리뷰 정통 루아우·불쇼·만 0–4세 무료(월·수·목·금·일 · 주차 $13)."
  },
  "beach_kaiona": {
    "id": "beach_kaiona",
    "name": "카이오나 비치 파크 (와이마날로)",
    "en": "Kaiona Beach Park",
    "lat": 21.3259,
    "lng": -157.6828,
    "area": "동부",
    "cat": "beach",
    "stroller": true,
    "indoor": false,
    "shade": true,
    "restroomGrade": "B",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "beach",
      "freeParking",
      "stroller"
    ],
    "tip": "고대 돌담 양어장(Pahonu Pond) 방파제로 겨울철에도 가장 잔잔한 와이마날로 유아 천연 풀장."
  },
  "beach_pokai": {
    "id": "beach_pokai",
    "name": "포카이 베이 비치 파크 (서부 와이아나에)",
    "en": "Pōkaʻī Bay Beach Park",
    "lat": 21.444,
    "lng": -158.1921,
    "area": "서부",
    "cat": "beach",
    "stroller": true,
    "indoor": false,
    "shade": true,
    "restroomGrade": "B",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "beach",
      "freeParking",
      "stroller"
    ],
    "tip": "방파제 무파도 백사장 + 라이프가드 + 어린이 놀이터 완비(서부 차량 귀중품 보관 주의)."
  },
  "ev_kailua_markets": {
    "id": "ev_kailua_markets",
    "name": "카일루아 목요 파머스마켓(12/17) & 알로하 홈 마켓(12/20 · 무료)",
    "en": "Kailua Farmers Market & Aloha Home Market",
    "lat": 21.3944,
    "lng": -157.7433,
    "area": "동부",
    "cat": "explore",
    "stroller": true,
    "indoor": false,
    "shade": true,
    "restroomGrade": "B",
    "freeParking": true,
    "parkingTier": "free",
    "tags": [
      "explore",
      "freeParking",
      "stroller"
    ],
    "tip": "12/17(목) 16–19시 파머스마켓(지붕 우천 OK) & 12/20(일) 09–14시 알로하 홈 마켓(무료)."
  }
};
  Object.keys(addPlaces).forEach((k) => {
    if (!M.places[k]) M.places[k] = addPlaces[k];
    M.aliases[addPlaces[k].name] = k;
    M.aliases[addPlaces[k].en] = k;
  });
  // 기존 핀과 좌표 공유하는 교차 연동·행사 alias 연결
  const findId = (kw) => Object.keys(M.places).find((k) => ((M.places[k].name||'') + ' ' + (M.places[k].en||'')).toLowerCase().includes(kw));
  const linkAlias = (aliasName, kw) => {
    const id = findId(kw);
    if (id) M.aliases[aliasName] = id;
  };
  linkAlias("와이알라에 비치 파크 (카할라 · 해변 교차 연동)", "waialae");
  linkAlias("쿠알로아 리저널 파크 해변 (모자섬 · 해변 교차 연동)", "kualoa regional");
  linkAlias("호놀룰루 동물원 연말 홀리데이 위켄드 (12/19 기차·산타 & 12/20·26·27)", "honolulu zoo");
  linkAlias("알로힐라니 오셔나리움 스쿠버 산타 & 12/25 산타 포토 (무료)", "alohilani");
  linkAlias("후킬라우 마켓플레이스 크리스마스 축제 (PCC 입구 · 12/17–23 무료)", "polynesian cultural");
  linkAlias("알로하 카이 크리스마스 루아우 (씨라이프 파크 · 12/20까지 아동 무료)", "sea life park");
  linkAlias("로열 하와이안 밴드 무료 콘서트 (이올라니 궁전 · 12/18 금 12:00)", "iolani");
})();
/* ALOHA_V130_NEW_PLACES_END */

/* ALOHA_V133_TARGET_WAIKIKI_START */
(function () {
  const M = window.HAWAII_MAP_DATA;
  if (!M || !M.places) return;
  M.aliases = M.aliases || {};

  // 1) 기존 타깃 알라모아나 표기 보강 ('타겟'·'타깃'·'Target' 모두 검색되도록)
  if (M.places.mart_target_alamoana) {
    M.places.mart_target_alamoana.name = '타겟·타깃 알라모아나 (Target Ala Moana)';
    M.places.mart_target_alamoana.en = 'Target Oahu Honolulu Ala Moana';
    M.places.mart_target_alamoana.tip = '매일 07:00–23:59(12월 기준) · 알라모아나 무료 주차 · 유아용품·간식·기념품 최적 (12/25 휴무)';
    M.aliases['타겟 알라모아나'] = 'mart_target_alamoana';
    M.aliases['타깃 알라모아나'] = 'mart_target_alamoana';
    M.aliases['Target Ala Moana'] = 'mart_target_alamoana';
  }

  // 2) 타겟 와이키키점 신규 핀 추가 (2345 Kūhiō Ave · 인터내셔널 마켓 플레이스 · 숙소 도보 11분)
  M.places.mart_target_waikiki = {
    name: '타겟·타깃 와이키키 (Target Waikiki)',
    en: 'Target Oahu Waikiki',
    lat: 21.2784,
    lng: -157.8258,
    cat: 'mart',
    area: '와이키키·시내',
    precision: 'rooftop',
    sharedComplexId: 'intl_market',
    tags: ['mart', 'indoor', 'restroom', 'stroller'],
    restroomGrade: 'A',
    parkingTier: 'paid',
    shade: true,
    tip: '숙소 도보 11분(2345 Kūhiō Ave · 인터내셔널 마켓 플레이스 1–2층) · 매일 07:00–23:00(스벅 07–20시) · 우유·유아간식·생필품 수시 보충 최적 (주차 $25 구매 시 1시간 무료)'
  };
  M.aliases['타겟 와이키키'] = 'mart_target_waikiki';
  M.aliases['타깃 와이키키'] = 'mart_target_waikiki';
  M.aliases['Target Waikiki'] = 'mart_target_waikiki';
  M.aliases['Target Oahu Waikiki'] = 'mart_target_waikiki';
})();
/* ALOHA_V133_TARGET_WAIKIKI_END */

/* ALOHA_V134_MAP_FILTERS_CURATION_START */
(function () {
  const M = window.HAWAII_MAP_DATA;
  if (!M || !M.places) return;
  const P = M.places;

  // 1) 들르기(quickStop) 최상위 플래그 동기화 (25곳 정상화)
  Object.values(P).forEach((p) => {
    if (p && Array.isArray(p.tags) && p.tags.includes('quickStop')) {
      p.quickStop = true;
    }
  });

  // 2) 🎉 연말행사(holidayEvent) — 12/14–27 실제 방문 가능한 크리스마스·홀리데이 행사·조명·쇼 스팟 엄선
  const holidayEventIds = new Set([
    'ev_city_lights',
    'ev_hilton_fireworks',
    'ev_alamoana_santa',
    'ev_kcc_market',
    'moolelo_xmas',
    'ward_village_park',
    'mk_royal_hawaiian',
    'mk_intl_marketplace',
    'mk_waikiki_beach_walk',
    'mk_alohilani_oceanarium',
    'moana_surfrider',
    'kuhio_hula_mound',
    'fc_honolulu_zoo',
    'fc_pcc',
    'fc_sea_life_park'
  ]);
  Object.keys(P).forEach((id) => {
    const p = P[id];
    if (!p || id === 'ev_xmas_summary') return;
    if (holidayEventIds.has(id) || (p.cat === 'event' && id !== 'ev_xmas_summary')) {
      p.holidayEvent = true;
    }
  });

  // 3) 🎄 12/25 성탄절 확정 영업·개방 스팟 엄선 (xmasOpen === true)
  // 미검증 일반 식당·푸드트럭 제외, 12/25 실제 개방/영업이 확인된 핵심 스팟만 표시
  const xmasConfirmedOpenIds = new Set([
    // 마트·쇼핑몰 (12/25 정상 영업 확인)
    'mart_don_quijote',
    'mart_abc_waikiki',
    'waikiki_market',
    'mk_intl_marketplace',
    'mk_royal_hawaiian',
    'mk_waikiki_beach_walk',
    // 연말 행사·호텔 로비 무료 볼거리 (12/25 운영)
    'ev_hilton_fireworks',
    'ev_city_lights',
    'mk_alohilani_oceanarium',
    'moana_surfrider',
    // 365일 무료 개방 대표 해변·라군·공원·전망대
    'mk_kuhio_beach',
    'mk_hilton_lagoon',
    'mk_kapiolani_park',
    'mk_sans_souci',
    'fc_kailua_beach',
    'fc_koolina',
    'fc_halona_sandy',
    'fc_dh_beach_kahala',
    'fc_waialae_beach',
    'fc_waimanalo_beach',
    'fc_laniakea_turtle',
    'fc_laie_point',
    'fc_makapuu_lookout',
    'fc_makapuu_trail',
    'fc_kualoa_regional',
    'beach_kuilima_cove',
    'beach_kaiona',
    'beach_pokai',
    'spot_haleiwa_alii_beach',
    'sunset_beach',
    'waimea_bay_beach',
    // 12/25 영업 확인 호텔 다이닝
    'rs_hau_tree',
    'rs_house_without_key',
    'rs_tropics_bar',
    'rs_dukes'
  ]);

  const xmasConfirmedClosedIds = new Set([
    'mart_costco_iwilei',
    'mart_costco_hawaii_kai',
    'mart_costco_kapolei',
    'mart_costco_waipio',
    'mart_target_alamoana',
    'mart_target_waikiki',
    'mart_walmart_keeamoku',
    'mart_foodland_alamoana',
    'fc_honolulu_zoo',
    'fc_bishop_museum',
    'fc_homa',
    'fc_pearl_harbor',
    'fc_pcc',
    'fc_hanauma_bay',
    'fc_diamond_head',
    'fc_kualoa_ranch'
  ]);

  Object.keys(P).forEach((id) => {
    const p = P[id];
    if (!p) return;
    if (xmasConfirmedOpenIds.has(id)) {
      p.xmasOpen = true;
    } else if (xmasConfirmedClosedIds.has(id)) {
      p.xmasOpen = false;
    }
  });
})();
/* ALOHA_V134_MAP_FILTERS_CURATION_END */
/* ALOHA_V135_TAXONOMY_AND_COORDS_START */
(function () {
  if (typeof window === 'undefined' || !window.HAWAII_MAP_DATA) return;
  const M = window.HAWAII_MAP_DATA;
  M.places = M.places || {};
  M.aliases = M.aliases || {};

  // 1) Remove duplicate mk_kuhio_beach and redirect all aliases to kuhio_beach_wall
  if (M.places.mk_kuhio_beach) {
    delete M.places.mk_kuhio_beach;
  }
  Object.keys(M.aliases).forEach((k) => {
    if (M.aliases[k] === 'mk_kuhio_beach') M.aliases[k] = 'kuhio_beach_wall';
  });
  M.aliases['쿠히오 비치 방파제'] = 'kuhio_beach_wall';
  M.aliases['쿠히오 비치 방파제 (Kuhio Beach)'] = 'kuhio_beach_wall';
  M.aliases['Kuhio Beach'] = 'kuhio_beach_wall';
  if (M.places.kuhio_beach_wall) {
    M.places.kuhio_beach_wall.name = '쿠히오 비치 방파제 (Waikiki Wall)';
    M.places.kuhio_beach_wall.tip = '숙소(2510호) 도보 4분 거리. 방파제 안쪽 잔잔한 파도로 5세·2세 유아 물놀이 최적, 해질녘 산책·선셋 명소.';
  }

  // 2) Apply 181 verified 6-decimal WGS84 coordinates + official enName & address
  const V135_COORDS = {"rs_marugame": [21.279543, -157.825822, "Marugame Udon Waikiki", "2310 Kuhio Ave, Honolulu, HI 96815"], "rs_steak_shack": [21.277942, -157.833566, "Steak Shack", "2161 Kalia Rd, Honolulu, HI 96815"], "rs_rainbow_drivein": [21.275914, -157.81469, "Rainbow Drive-In", "3308 Kanaina Ave, Honolulu, HI 96815"], "rs_tsurutontan": [21.278782, -157.829424, "TsuruTonTan Waikiki", "2233 Kalakaua Ave #B310, Honolulu, HI 96815"], "rs_leonards": [21.284955, -157.813288, "Leonard's Bakery", "933 Kapahulu Ave, Honolulu, HI 96816"], "rs_dukes": [21.27696, -157.827672, "Duke's Waikiki", "2335 Kalakaua Ave #116, Honolulu, HI 96815"], "rs_island_vintage": [21.278332, -157.828548, "Island Vintage Coffee Waikiki", "2301 Kalakaua Ave #C215, Honolulu, HI 96815"], "rs_pioneer_saloon": [21.26935, -157.813707, "Pioneer Saloon", "3046 Monsarrat Ave, Honolulu, HI 96815"], "rs_dh_market": [21.269744, -157.811605, "Diamond Head Market & Grill", "3158 Monsarrat Ave, Honolulu, HI 96815"], "rs_boots_kimos": [21.377726, -157.729721, "Boots & Kimo's Homestyle Kitchen", "1020 Keolu Dr Suite D1, Kailua, HI 96734"], "rs_kalapawai": [21.397447, -157.729835, "Kalapawai Market (Kailua Beach)", "306 S Kalaheo Ave, Kailua, HI 96734"], "rs_iyasume": [21.276521, -157.823856, "Musubi Cafe IYASUME Waikiki Monarch", "2427 Kuhio Ave, Honolulu, HI 96815"], "rs_ono_seafood": [21.280966, -157.813835, "Ono Seafood", "747 Kapahulu Ave, Honolulu, HI 96816"], "rs_paia_fish": [21.279265, -157.826509, "Paia Fish Market Waikiki", "2299 Kuhio Ave, Honolulu, HI 96815"], "rs_wolfgangs": [21.278259, -157.828419, "Wolfgang's Steakhouse Waikiki", "2301 Kalakaua Ave, Honolulu, HI 96815"], "rs_eggs_n_things": [21.27493, -157.824235, "Eggs 'n Things Waikiki Beach Eggspress", "2464 Kalakaua Ave, Honolulu, HI 96815"], "rs_monkeypod": [21.277762, -157.833196, "Monkeypod Kitchen Waikiki", "2169 Kalia Rd Unit 111, Honolulu, HI 96815"], "rs_arancino": [21.273234, -157.822718, "Arancino di Mare", "2552 Kalakaua Ave, Honolulu, HI 96815"], "rs_konos": [21.279475, -157.825933, "Kono's Northshore Waikiki", "2310 Kuhio Ave #1-A, Honolulu, HI 96815"], "rs_tropics_bar": [21.281636, -157.837246, "Tropics Bar & Grill", "2005 Kalia Rd, Honolulu, HI 96815"], "rs_waiola": [21.292475, -157.828678, "Waiola Shave Ice", "2135 Waiola St, Honolulu, HI 96826"], "rs_house_without_key": [21.277561, -157.831909, "House Without A Key", "2199 Kalia Rd, Honolulu, HI 96815"], "rs_heavenly": [21.279898, -157.827796, "Heavenly Island Lifestyle", "342 Seaside Ave, Honolulu, HI 96815"], "rs_kona_brewing": [21.278217, -157.705773, "Kona Brewing Hawaii Kai", "7192 Kalanianaole Hwy Bldg I, Honolulu, HI 96825"], "rs_bogarts": [21.268842, -157.813588, "Bogart's Cafe", "3045 Monsarrat Ave, Honolulu, HI 96815"], "rs_koko_head_cafe": [21.281664, -157.799593, "Koko Head Cafe", "1120 12th Ave #100, Honolulu, HI 96816"], "rs_over_easy": [21.395124, -157.743081, "Over Easy", "418 Kuulei Rd #103, Kailua, HI 96734"], "rs_island_snow": [21.396821, -157.731032, "Island Snow Hawaii", "130 Kailua Rd, Kailua, HI 96734"], "rs_hau_tree": [21.263382, -157.821137, "Hau Tree", "2863 Kalakaua Ave, Honolulu, HI 96815"], "mart_costco_hawaii_kai": [21.283445, -157.709523, "Costco Wholesale Hawaii Kai", "333A Keahole St, Honolulu, HI 96825"], "mart_abc_waikiki": [21.273058, -157.822029, "ABC Stores #35", "2546 Lemon Rd, Honolulu, HI 96815"], "mart_safeway_kapahulu": [21.283907, -157.814666, "Safeway Kapahulu", "888 Kapahulu Ave, Honolulu, HI 96816"], "waikiki_market": [21.278481, -157.824173, "Waikiki Market", "2380 Kuhio Ave 2nd Floor, Honolulu, HI 96815"], "food_tamafuji": [21.274889, -157.815408, "Tonkatsu Tamafuji", "449 Kapahulu Ave, Honolulu, HI 96815"], "food_maui_brewing": [21.278289, -157.827357, "Maui Brewing Co. Waikiki", "2300 Kalakaua Ave, Honolulu, HI 96815"], "food_cafe_kaila": [21.288137, -157.815044, "Cafe Kaila", "2919 Kapiolani Blvd, Honolulu, HI 96816"], "food_henrys_place": [21.279722, -157.831675, "Henry's Place (Takahashi Fruit Stand)", "234 Beach Walk, Honolulu, HI 96815"], "food_fresh_catch": [21.288115, -157.812623, "Fresh Catch Kapahulu", "1113 Kapahulu Ave, Honolulu, HI 96816"], "food_tim_ho_wan": [21.278948, -157.829165, "Tim Ho Wan Waikiki", "2201 Kalakaua Ave, Bldg A, Level 3 #A-307, Honolulu, HI 96815"], "food_teddys_waikiki": [21.271932, -157.821616, "Teddy's Bigger Burgers Waikiki", "134 Kapahulu Ave, Honolulu, HI 96815"], "mart_target_waikiki": [21.278275, -157.825348, "Target Waikiki", "2345 Kuhio Ave, Honolulu, HI 96815"], "rs_liliha_alamoana": [21.290586, -157.841297, "Liliha Bakery Ala Moana", "1450 Ala Moana Blvd, Macy's Level 3, Honolulu, HI 96814"], "rs_giovannis_kakaako": [21.3, -157.860409, "Giovanni's Shrimp Truck Kakaako", "458 Keawe St, Floor 2 (H Mart), Honolulu, HI 96813"], "rs_makai_market": [21.290868, -157.843892, "Makai Market Food Court", "1450 Ala Moana Blvd, Level 1, Honolulu, HI 96814"], "rs_highway_inn": [21.297683, -157.861479, "Highway Inn Kaka'ako", "680 Ala Moana Blvd, Suite 105, Honolulu, HI 96813"], "rs_nicos_pier38": [21.317638, -157.877088, "Nico's Pier 38", "1129 N Nimitz Hwy, Honolulu, HI 96817"], "rs_giovannis_north": [21.677466, -157.948705, "Giovanni's Shrimp Truck Kahuku", "56-505 Kamehameha Hwy, Kahuku, HI 96731"], "rs_matsumoto": [21.590336, -158.102963, "Matsumoto Shave Ice", "66-111 Kamehameha Hwy, Haleiwa, HI 96712"], "rs_teds_bakery": [21.677479, -158.036393, "Ted's Bakery", "59-024 Kamehameha Hwy, Haleiwa, HI 96712"], "rs_kua_aina": [21.589027, -158.102651, "Kua 'Aina Sandwich Shop", "66-160 Kamehameha Hwy, Haleiwa, HI 96712"], "rs_side_street": [21.294429, -157.847407, "Side Street Inn (Ala Moana / Hopaka)", "1225 Hopaka St, Honolulu, HI 96814"], "rs_zippys": [21.278281, -157.813584, "Zippy's Kapahulu", "601 Kapahulu Ave, Honolulu, HI 96815"], "rs_moku_kitchen": [21.29828, -157.861659, "Moku Kitchen", "660 Ala Moana Blvd, Suite 145, Honolulu, HI 96813"], "rs_helenas": [21.330954, -157.865085, "Helena's Hawaiian Food", "1240 N School St, Honolulu, HI 96817"], "rs_seven_brothers": [21.646475, -157.921732, "Seven Brothers Burgers (Laie)", "55-510 Kamehameha Hwy, Laie, HI 96762"], "rs_kahuku_farms": [21.683107, -157.960327, "Kahuku Farms", "56-800 Kamehameha Hwy, Kahuku, HI 96731"], "rs_romys": [21.690176, -157.972782, "Romy's Kahuku Prawns & Shrimp", "56-1030 Kamehameha Hwy, Kahuku, HI 96731"], "rs_haleiwa_bowls": [21.592731, -158.10325, "Haleiwa Bowls", "66-030 Kamehameha Hwy, Haleiwa, HI 96712"], "rs_roys_beach": [21.704874, -157.997132, "Beach House by Roy Yamaguchi (Roy's Beach House)", "57-091 Kamehameha Hwy, Kahuku, HI 96731"], "rs_haleiwa_joes_haiku": [21.414225, -157.815415, "Haleiwa Joe's Haiku Gardens", "46-336 Haiku Rd, Kaneohe, HI 96744"], "mart_costco_iwilei": [21.318465, -157.870575, "Costco Wholesale Iwilei", "525 Alakawa St, Honolulu, HI 96817"], "mart_costco_kapolei": [21.326971, -158.088237, "Costco Wholesale Kapolei", "4589 Kapolei Pkwy, Kapolei, HI 96707"], "mart_costco_waipio": [21.426674, -158.000468, "Costco Wholesale Waipio", "94-1231 Ka Uka Blvd, Waipahu, HI 96797"], "mart_target_alamoana": [21.292473, -157.842112, "Target Ala Moana", "1450 Ala Moana Blvd, Suite 2401, Honolulu, HI 96814"], "mart_don_quijote": [21.293386, -157.838706, "Don Quijote Honolulu (Kaheka)", "801 Kaheka St, Honolulu, HI 96814"], "mart_walmart_keeamoku": [21.294623, -157.842794, "Walmart Honolulu (Keeaumoku)", "700 Keeaumoku St, Honolulu, HI 96814"], "mart_foodland_alamoana": [21.292608, -157.846605, "Foodland Farms Ala Moana", "1450 Ala Moana Blvd, Level 1, Honolulu, HI 96814"], "mart_foodland_pupukea": [21.648399, -158.061726, "Foodland Pupukea", "59-720 Kamehameha Hwy, Haleiwa, HI 96712"], "mart_whole_foods_queen": [21.294983, -157.852752, "Whole Foods Market Queen", "388 Kamakee St, Suite 100, Honolulu, HI 96814"], "mart_whole_foods_kailua": [21.39383, -157.742682, "Whole Foods Market Kailua", "629 Kailua Rd, Suite 100, Kailua, HI 96734"], "food_waiahole_poi": [21.48176, -157.846569, "Waiahole Poi Factory", "48-140 Kamehameha Hwy, Kaneohe, HI 96744"], "food_pig_and_lady": [21.282508, -157.797887, "The Pig & The Lady (Kaimuki)", "3650 Waialae Ave, Suite 120, Honolulu, HI 96816"], "food_off_the_hook": [21.309977, -157.810328, "Off The Hook Poke Market", "2908 E Manoa Rd, Honolulu, HI 96822"], "food_adelas": [21.418302, -157.801466, "Adela's Country Eatery", "45-1151 Kamehameha Hwy, Kaneohe, HI 96744"], "food_kamehameha_bakery": [21.321486, -157.875901, "Kamehameha Bakery", "1284 Kalani St, Honolulu, HI 96817"], "food_goma_tei": [21.290355, -157.842687, "Goma Tei Ramen (Ala Moana)", "1450 Ala Moana Blvd, Honolulu, HI 96814"], "food_foodland_poke": [21.292247, -157.846783, "Foodland Farms Ala Moana", "1450 Ala Moana Blvd, Honolulu, HI 96814"], "food_alicias_market": [21.324415, -157.88467, "Alicia's Market", "267 Mokauea St, Honolulu, HI 96819"], "food_merrimans": [21.293693, -157.852468, "Merriman's Honolulu", "1108 Auahi St, Honolulu, HI 96814"], "food_taniokas": [21.384162, -158.001112, "Tanioka's Seafoods and Catering", "94-903 Farrington Hwy, Waipahu, HI 96797"], "food_moena_cafe": [21.278622, -157.704723, "Moena Cafe", "7192 Kalanianaole Hwy Ste D-101, Honolulu, HI 96825"], "food_haleiwa_beach_house": [21.59598, -158.102688, "Haleiwa Beach House", "62-540 Kamehameha Hwy, Haleiwa, HI 96712"], "food_maui_mikes": [21.378529, -157.728836, "Maui Mike's Fire-Roasted Chicken Kailua", "1020 Keolu Dr, Kailua, HI 96734"], "food_nicos_kailua": [21.420207, -157.747696, "Nico's Kailua", "970 N Kalaheo Ave Ste A214, Kailua, HI 96734"], "fc_turtle_snorkel": [21.27416, -157.82046, "Aston Waikiki Sunset (Turtle Snorkel Pickup)", "229 Paoakalani Ave, Honolulu, HI 96815"], "fc_diamond_head": [21.263524, -157.806066, "Diamond Head State Monument (Crater Parking)", "4204 Diamond Head Rd, Honolulu, HI 96815"], "fc_pcc": [21.639023, -157.920265, "Polynesian Cultural Center", "55-370 Kamehameha Hwy, Laie, HI 96762"], "fc_sea_life_park": [21.313837, -157.663325, "Sea Life Park Hawaii", "41-202 Kalanianaole Hwy, Waimanalo, HI 96795"], "fc_discovery_center": [21.293613, -157.86202, "Hawaii Children's Discovery Center", "111 Ohe St, Honolulu, HI 96813"], "fc_bishop_museum": [21.333084, -157.870711, "Bernice Pauahi Bishop Museum", "1525 Bernice St, Honolulu, HI 96817"], "fc_waikiki_aquarium": [21.265912, -157.821908, "Waikiki Aquarium", "2777 Kalakaua Ave, Honolulu, HI 96815"], "fc_foster_botanical": [21.316772, -157.858136, "Foster Botanical Garden", "50 N Vineyard Blvd, Honolulu, HI 96817"], "fc_honolulu_zoo": [21.270746, -157.821526, "Honolulu Zoo", "151 Kapahulu Ave, Honolulu, HI 96815"], "fc_hoomaluhia": [21.388275, -157.807015, "Ho'omaluhia Botanical Garden", "45-680 Luluku Rd, Kaneohe, HI 96744"], "fc_kualoa_ranch": [21.520705, -157.837227, "Kualoa Ranch", "49-560 Kamehameha Hwy, Kaneohe, HI 96744"], "fc_hanauma_bay": [21.274029, -157.695745, "Hanauma Bay Nature Preserve (Parking & Entrance)", "100 Hanauma Bay Rd, Honolulu, HI 96825"], "fc_dole_plantation": [21.525844, -158.037613, "Dole Plantation", "64-1550 Kamehameha Hwy, Wahiawa, HI 96786"], "fc_waimea_valley": [21.636374, -158.0548, "Waimea Valley", "59-864 Kamehameha Hwy, Haleiwa, HI 96712"], "fc_byodo_in": [21.430719, -157.832236, "Byodo-In Temple", "47-200 Kahekili Hwy, Kaneohe, HI 96744"], "fc_kailua_beach": [21.39782, -157.727507, "Kailua Beach Park", "526 Kawailoa Rd, Kailua, HI 96734"], "fc_makapuu_trail": [21.305557, -157.655482, "Makapu'u Point Lighthouse Trailhead & Parking", "Makapuu Point Lighthouse Trail, Honolulu, HI 96825"], "fc_pearl_harbor": [21.367484, -157.938449, "Pearl Harbor National Memorial (Visitor Center)", "1 Arizona Memorial Pl, Honolulu, HI 96818"], "fc_homa": [21.304062, -157.848523, "Honolulu Museum of Art", "900 S Beretania St, Honolulu, HI 96814"], "fc_haleiwa_town": [21.589312, -158.103492, "Haleiwa Town Center", "66-165 Kamehameha Hwy, Haleiwa, HI 96712"], "fc_koolina": [21.338304, -158.123711, "Ko Olina Lagoons & Aulani (Lagoon 1)", "92-1185 Aliinui Dr, Kapolei, HI 96707"], "fc_halona_sandy": [21.282291, -157.676761, "Halona Blowhole Lookout", "8483 Kalanianaole Hwy, Honolulu, HI 96825"], "fc_hawaii_kai_lookout": [21.2753, -157.6957, "Hawaii Kai Lookout", "7514-7538 Kalanianaole Hwy, Honolulu, HI 96825"], "fc_dh_beach_kahala": [21.271939, -157.773664, "The Kahala Hotel & Resort", "5000 Kahala Ave, Honolulu, HI 96816"], "fc_downtown_iolani": [21.306808, -157.858753, "Iolani Palace", "364 S King St, Honolulu, HI 96813"], "fc_aloha_tower": [21.30706, -157.866012, "Aloha Tower", "1 Aloha Tower Dr, Honolulu, HI 96813"], "fc_kakaako_salt": [21.298239, -157.861068, "SALT at Our Kakaako", "691 Auahi St, Honolulu, HI 96813"], "fc_kualoa_regional": [21.512453, -157.837067, "Kualoa Regional Park", "49-479 Kamehameha Hwy, Kaneohe, HI 96744"], "fc_tropical_farms": [21.510462, -157.851394, "Tropical Farms Macadamia Nuts", "49-227 Kamehameha Hwy #A, Kaneohe, HI 96744"], "fc_lanikai_beach": [21.39248, -157.71511, "Lanikai Beach", "Mokulua Dr, Kailua, HI 96734"], "fc_waimanalo_beach": [21.33185, -157.694796, "Waimanalo Beach Park", "41-741 Kalanianaole Hwy, Waimanalo, HI 96795"], "fc_laniakea_turtle": [21.619383, -158.084706, "Laniakea Beach", "61-574 Pohaku Loa Way, Haleiwa, HI 96712"], "fc_tantalus_pali": [21.313424, -157.822865, "Tantalus Lookout (Puu Ualakaa State Wayside)", "Nutridge St, Honolulu, HI 96822"], "fc_manoa_falls": [21.332346, -157.800611, "Manoa Falls Trailhead", "3860 Manoa Rd, Honolulu, HI 96822"], "fc_koko_marina": [21.277849, -157.70459, "Koko Marina Center", "7192 Kalanianaole Hwy, Honolulu, HI 96825"], "fc_waikele": [21.401568, -158.007653, "Waikele Premium Outlets", "94-790 Lumiaina St, Waipahu, HI 96797"], "fc_punchbowl": [21.312471, -157.846098, "National Memorial Cemetery of the Pacific (Punchbowl)", "2177 Puowaina Dr, Honolulu, HI 96813"], "fc_star_of_honolulu": [21.306736, -157.86557, "Star of Honolulu (Pier 8)", "Aloha Tower Marketplace, Pier 8, 1 Aloha Tower Dr, Honolulu, HI 96813"], "fc_china_walls": [21.26153, -157.711319, "China Walls (Koko Kai Beach Park)", "Hanapepe Pl, Honolulu, HI 96825"], "fc_laie_point": [21.64834, -157.913731, "Laie Point State Wayside", "End of Naupaka St, Laie, HI 96762"], "fc_makapuu_lookout": [21.309408, -157.656869, "Makapuu Lookout", "Kalanianaole Hwy, Waimanalo, HI 96795"], "fc_waialae_beach": [21.26986, -157.777059, "Waialae Beach Park", "4925 Kahala Ave, Honolulu, HI 96816"], "fc_puuomahuka": [21.641472, -158.059162, "Puu O Mahuka Heiau State Historic Site", "59-818 Kamehameha Hwy, Haleiwa, HI 96712"], "fc_green_world_coffee": [21.513056, -158.041185, "Green World Coffee Farm", "71-101 Kamehameha Hwy, Wahiawa, HI 96786"], "fc_waialua_sugar_mill": [21.573703, -158.124699, "Old Waialua Sugar Mill", "67-106 Kealohanui St, Waialua, HI 96791"], "fc_h3_highway": [21.402074, -157.827834, "Interstate H-3 Scenic Drive (Windward Viaduct)", "Interstate H-3, Kaneohe, HI 96744"], "fc_kawaiahao_church": [21.304346, -157.857816, "Kawaiahao Church", "957 Punchbowl St, Honolulu, HI 96813"], "fc_kahuku_sugar_mill": [21.678146, -157.950386, "Kahuku Sugar Mill", "56-565 Kamehameha Hwy, Kahuku, HI 96731"], "mk_hilton_lagoon": [21.282444, -157.839281, "Duke Kahanamoku Lagoon (Hilton Hawaiian Village)", "2005 Kalia Rd, Honolulu, HI 96815"], "mk_kapiolani_park": [21.26574, -157.819483, "Kapiolani Regional Park", "3840 Paki Ave, Honolulu, HI 96815"], "mk_alohilani_oceanarium": [21.274691, -157.82319, "Alohilani Resort Waikiki Beach (Oceanarium)", "2490 Kalakaua Ave, Honolulu, HI 96815"], "mk_waikiki_library": [21.274378, -157.81676, "Waikiki-Kapahulu Public Library", "400 Kapahulu Ave, Honolulu, HI 96815"], "mk_royal_hawaiian": [21.278596, -157.828917, "Royal Hawaiian Center", "2201 Kalakaua Ave, Honolulu, HI 96815"], "mk_army_museum": [21.279062, -157.834001, "U.S. Army Museum of Hawaii", "2131 Kalia Rd, Honolulu, HI 96815"], "mk_hyatt_regency": [21.276051, -157.824954, "Hyatt Regency Waikiki Beach Resort and Spa", "2424 Kalakaua Ave, Honolulu, HI 96815"], "mk_sans_souci": [21.263382, -157.821137, "Sans Souci / Kaimana Beach", "2863 Kalakaua Ave, Honolulu, HI 96815"], "mk_alamoana_magic": [21.291173, -157.843875, "Ala Moana Center", "1450 Ala Moana Blvd, Honolulu, HI 96814"], "mk_intl_marketplace": [21.278288, -157.826553, "International Market Place", "2330 Kalakaua Ave, Honolulu, HI 96815"], "mk_waikiki_beach_walk": [21.279187, -157.831125, "Waikiki Beach Walk Plaza Stage", "226 Lewers St, Honolulu, HI 96815"], "mk_kahala_mall": [21.277262, -157.786301, "Kahala Mall", "4211 Waialae Ave, Honolulu, HI 96816"], "spot_haleiwa_alii_beach": [21.592764, -158.108804, "Haleiwa Alii Beach Park", "66-167 Haleiwa Rd, Haleiwa, HI 96712"], "sunset_beach": [21.674275, -158.039388, "Sunset Beach Park", "59-104 Kamehameha Hwy, Haleiwa, HI 96712"], "sharks_cove": [21.65039, -158.06321, "Shark's Cove (Pupukea Beach Park)", "59-727 Kamehameha Hwy, Haleiwa, HI 96712"], "waimea_bay_beach": [21.639509, -158.063563, "Waimea Bay Beach Park", "61-031 Kamehameha Hwy, Haleiwa, HI 96712"], "hawaiian_railway": [21.33201, -158.046396, "Hawaiian Railway Society", "91-1001 Renton Rd, Ewa Beach, HI 96706"], "keiki_kingdom": [21.299941, -157.837188, "Keiki Kingdom Honolulu", "1460 S Beretania St, Honolulu, HI 96814"], "aloha_swap_meet": [21.372422, -157.930566, "Aloha Stadium Swap Meet & Marketplace", "99-500 Salt Lake Blvd, Honolulu, HI 96818"], "koko_crater_garden": [21.284432, -157.685007, "Koko Crater Botanical Garden", "7491 Kokonani St, Honolulu, HI 96825"], "kuhio_hula_mound": [21.274913, -157.825018, "Kuhio Beach Hula Mound", "2453 Kalakaua Ave, Honolulu, HI 96815"], "moana_surfrider": [21.276359, -157.827023, "Moana Surfrider, A Westin Resort & Spa", "2365 Kalakaua Ave, Honolulu, HI 96815"], "kuhio_beach_wall": [21.271388, -157.823012, "Waikiki Wall (Kuhio Beach Breakwater)", "204 Kapahulu Ave, Honolulu, HI 96815"], "beach_kuilima_cove": [21.703299, -157.997041, "Kuilima Cove (Turtle Bay)", "57-091 Kamehameha Hwy, Kahuku, HI 96731"], "kids_city_alamoana": [21.291173, -157.843875, "Kids City Adventure - Ala Moana Center", "1450 Ala Moana Blvd, Ste 1401, Honolulu, HI 96814"], "exp_cirque_auana": [21.278289, -157.827357, "Cirque du Soleil 'Auana (Outrigger Waikiki Beachcomber)", "2300 Kalakaua Ave, Honolulu, HI 96815"], "exp_glass_bottom": [21.292227, -157.857591, "Hawaii Glass Bottom Boats (Kewalo Basin Harbor)", "1025 Ala Moana Blvd, Slip F21, Honolulu, HI 96814"], "exp_sweet_land_farm": [21.511328, -158.069476, "Sweet Land Farm", "65-1031A Kaukonahua Rd, Waialua, HI 96791"], "exp_skyline_halawa": [21.370943, -157.933603, "Halawa / Aloha Stadium Skyline Station", "99-232 Kamehameha Hwy, Aiea, HI 96701"], "exp_chiefs_luau": [21.33514, -158.088009, "Chief's Luau at Wet'n'Wild Hawaii", "400 Farrington Hwy, Kapolei, HI 96707"], "beach_kaiona": [21.325949, -157.682825, "Kaiona Beach Park", "41-575 Kalanianaole Hwy, Waimanalo, HI 96795"], "beach_pokai": [21.441324, -158.188437, "Pokai Bay Beach Park", "85-037 Pokai Bay St, Waianae, HI 96792"], "ev_kailua_markets": [21.393684, -157.742139, "Kailua Farmers' Market (Kailua Town Center)", "609 Kailua Rd, Kailua, HI 96734"], "aston_waikiki_sunset": [21.274096, -157.820392, "Aston Waikiki Sunset", "229 Paoakalani Ave, Honolulu, HI 96815"], "hilton_hawaiian_village": [21.282272, -157.83608, "Hilton Hawaiian Village Waikiki Beach Resort", "2005 Kalia Rd, Honolulu, HI 96815"], "hnl_airport": [21.329163, -157.916181, "Daniel K. Inouye International Airport (HNL)", "300 Rodgers Blvd, Honolulu, HI 96819"], "hertz_conrac": [21.33299, -157.91763, "Hertz Car Rental - HNL CONRAC", "300 Rodgers Blvd, Honolulu, HI 96819"], "texaco_airport": [21.343747, -157.928484, "IES #1531 Texaco (Airport Pre-Return Fuel)", "986 Valkenburgh St, Honolulu, HI 96818"], "ev_city_lights": [21.305082, -157.856802, "Honolulu City Lights (Honolulu Hale)", "530 S King St, Honolulu, HI 96813"], "ev_hilton_fireworks": [21.2821, -157.8392, "Hilton Friday Night Fireworks (Duke Kahanamoku Lagoon)", "2005 Kalia Rd, Honolulu, HI 96815"], "ev_alamoana_santa": [21.291173, -157.843875, "Ala Moana Center (Santa Photos & Holiday Shows)", "1450 Ala Moana Blvd, Honolulu, HI 96814"], "ev_xmas_summary": [21.277916, -157.828111, "Royal Hawaiian Center (Waikiki Holiday Hub)", "2201 Kalakaua Ave, Honolulu, HI 96815"], "ev_kcc_market": [21.268327, -157.799098, "KCC Farmers' Market (Parking Lot B)", "4303 Diamond Head Rd, Honolulu, HI 96816"], "pk_waikiki_shell": [21.26791, -157.817817, "Waikiki Shell Free Parking Lot (Kapiolani Park)", "2805 Monsarrat Ave, Honolulu, HI 96815"], "pk_fasi_municipal": [21.30392, -157.854015, "Frank F. Fasi Municipal Parking Garage", "1100 Alapai St, Honolulu, HI 96813"], "spot_marriott_restroom": [21.273234, -157.822718, "Waikiki Beach Marriott Resort & Spa", "2552 Kalakaua Ave, Honolulu, HI 96815"], "spot_windward_mall": [21.419023, -157.806385, "Windward Mall", "46-056 Kamehameha Hwy, Kaneohe, HI 96744"], "moolelo_xmas": [21.285995, -157.806656, "Moolelo Studios Christmas Spectacular (Sacred Hearts Academy)", "3253 Waialae Ave, Honolulu, HI 96816"], "ward_village_park": [21.29534, -157.853814, "Victoria Ward Park (Ward Village)", "1020 Auahi St, Honolulu, HI 96814"]};
  Object.keys(V135_COORDS).forEach((id) => {
    const p = M.places[id];
    if (!p) return;
    const [lat, lng, enName, address] = V135_COORDS[id];
    p.lat = lat;
    p.lng = lng;
    if (enName) p.enName = enName;
    if (address) p.address = address;
  });

  // 3) Apply 5-category feature-based sightGroup to all 81 unique sight places
  const V135_SIGHT_GROUPS = {"fc_turtle_snorkel": "beach", "fc_hanauma_bay": "beach", "fc_kailua_beach": "beach", "fc_koolina": "beach", "fc_lanikai_beach": "beach", "fc_waimanalo_beach": "beach", "fc_laniakea_turtle": "beach", "fc_waialae_beach": "beach", "mk_hilton_lagoon": "beach", "mk_sans_souci": "beach", "spot_haleiwa_alii_beach": "beach", "sunset_beach": "beach", "sharks_cove": "beach", "waimea_bay_beach": "beach", "kuhio_beach_wall": "beach", "beach_kuilima_cove": "beach", "beach_kaiona": "beach", "beach_pokai": "beach", "fc_diamond_head": "nature", "fc_foster_botanical": "nature", "fc_hoomaluhia": "nature", "fc_waimea_valley": "nature", "fc_makapuu_trail": "nature", "fc_halona_sandy": "nature", "fc_hawaii_kai_lookout": "nature", "fc_dh_beach_kahala": "nature", "fc_kualoa_regional": "nature", "fc_tantalus_pali": "nature", "fc_manoa_falls": "nature", "fc_china_walls": "nature", "fc_laie_point": "nature", "fc_makapuu_lookout": "nature", "fc_h3_highway": "nature", "mk_kapiolani_park": "nature", "koko_crater_garden": "nature", "fc_pcc": "activity", "fc_sea_life_park": "activity", "fc_discovery_center": "activity", "fc_waikiki_aquarium": "activity", "fc_honolulu_zoo": "activity", "fc_kualoa_ranch": "activity", "fc_dole_plantation": "activity", "fc_tropical_farms": "activity", "fc_star_of_honolulu": "activity", "fc_green_world_coffee": "activity", "mk_alohilani_oceanarium": "activity", "hawaiian_railway": "activity", "keiki_kingdom": "activity", "kuhio_hula_mound": "activity", "kids_city_alamoana": "activity", "exp_cirque_auana": "activity", "exp_glass_bottom": "activity", "exp_sweet_land_farm": "activity", "exp_skyline_halawa": "activity", "exp_chiefs_luau": "activity", "fc_bishop_museum": "culture", "fc_byodo_in": "culture", "fc_pearl_harbor": "culture", "fc_homa": "culture", "fc_downtown_iolani": "culture", "fc_punchbowl": "culture", "fc_puuomahuka": "culture", "fc_kawaiahao_church": "culture", "mk_waikiki_library": "culture", "mk_army_museum": "culture", "fc_haleiwa_town": "town", "fc_aloha_tower": "town", "fc_kakaako_salt": "town", "fc_koko_marina": "town", "fc_waikele": "town", "fc_waialua_sugar_mill": "town", "fc_kahuku_sugar_mill": "town", "mk_royal_hawaiian": "town", "mk_hyatt_regency": "town", "mk_alamoana_magic": "town", "mk_intl_marketplace": "town", "mk_waikiki_beach_walk": "town", "mk_kahala_mall": "town", "aloha_swap_meet": "town", "moana_surfrider": "town", "ev_kailua_markets": "town"};
  Object.keys(V135_SIGHT_GROUPS).forEach((id) => {
    const p = M.places[id];
    if (p) p.sightGroup = V135_SIGHT_GROUPS[id];
  });
})();
/* ALOHA_V135_TAXONOMY_AND_COORDS_END */
/* ALOHA_V138_FAMOUS_BEACHES_START */
(function () {
  const D = window.HAWAII_MAP_DATA;
  if (!D || !D.places) return;
  const NEW_PLACES = {"beach_makapuu": {"name": "마카푸우 비치 파크 (Makapuʻu Beach Park)", "enName": "Makapuʻu Beach Park", "address": "41-095 Kalanianaole Hwy, Waimanalo, HI 96795", "lat": 21.3111, "lng": -157.6601, "cat": "explore", "sightGroup": "beach", "area": "동부·카일루아", "precision": "parking", "tags": ["explore", "shower", "parking"], "restroomGrade": "B", "shower": true, "shade": false, "parkingTier": "free", "tip": "씨라이프 파크 바로 맞은편·웅장한 용암 절벽과 토끼섬(Manana) 뷰의 동부 대표 해변", "alert": "12월 겨울 파도(쇼어브레이크) 강함 — 유아 입수 주의·모래놀이/관람 권장"}, "beach_halona_cove": {"name": "할로나 비치 코브 (이터니티 비치) (Halona Beach Cove (Eternity Beach))", "enName": "Halona Beach Cove (Eternity Beach)", "address": "8483 Kalanianaole Hwy, Honolulu, HI 96825", "lat": 21.281705, "lng": -157.677583, "cat": "explore", "sightGroup": "beach", "area": "동부·카일루아", "precision": "parking", "tags": ["explore", "parking"], "restroomGrade": "none", "shower": false, "shade": false, "parkingTier": "free", "tip": "영화 〈지상에서 영원으로〉·〈캐리비안의 해적〉 촬영지인 용암 협곡 속 에메랄드 미니 비치", "alert": "급경사 바위길·라이프가드 없음·주차장 차량 털이 주의"}, "beach_bellows": {"name": "벨로스 필드 비치 파크 (Bellows Field Beach Park)", "enName": "Bellows Field Beach Park", "address": "41-043 Kalanianaole Hwy, Waimanalo, HI 96795", "lat": 21.357512, "lng": -157.708954, "cat": "explore", "sightGroup": "beach", "area": "동부·카일루아", "precision": "parking", "tags": ["explore", "shower", "parking"], "restroomGrade": "B", "shower": true, "shade": true, "parkingTier": "free", "tip": "울창한 아이언우드 소나무 그늘과 고운 밀가루 백사장으로 사랑받는 동부 주말 한정 명소", "alert": "금 12:00–일 20:00·공휴일만 일반 개방 (평일 출입 불가)"}, "beach_malaekahana": {"name": "말라에카하나 비치 (Malaekahana Beach)", "enName": "Malaekahana Beach", "address": "56-335 Kamehameha Hwy, Kahuku, HI 96731", "lat": 21.662301, "lng": -157.934858, "cat": "explore", "sightGroup": "beach", "area": "노스쇼어·북부", "precision": "parking", "tags": ["explore", "shower", "parking"], "restroomGrade": "B", "shower": true, "shade": true, "parkingTier": "free", "tip": "라이에·카후쿠 사이 1.6km 길게 뻗은 고운 백사장과 고트 아일랜드(Mokuʻauia) 전망의 숨은 보석"}, "beach_fort_derussy": {"name": "포트 드루시 비치 파크 (Fort DeRussy Beach Park)", "enName": "Fort DeRussy Beach Park", "address": "2055 Kalia Rd, Honolulu, HI 96815", "lat": 21.27964, "lng": -157.83425, "cat": "explore", "sightGroup": "beach", "area": "와이키키·시내", "precision": "parking", "tags": ["explore", "shower"], "restroomGrade": "B", "shower": true, "shade": true, "parkingTier": "paid", "tip": "와이키키에서 가장 넓고 쾌적한 백사장·대형 잔디 공원이 어우러진 가족 명소"}, "beach_ehukai_pipeline": {"name": "반자이 파이프라인 (에후카이 비치 파크) (Banzai Pipeline (Ehukai Beach Park))", "enName": "Banzai Pipeline (Ehukai Beach Park)", "address": "59-337 Ke Nui Rd, Haleiwa, HI 96712", "lat": 21.662347, "lng": -158.053987, "cat": "explore", "sightGroup": "beach", "area": "노스쇼어·북부", "precision": "parking", "tags": ["explore", "shower", "parking"], "restroomGrade": "B", "shower": true, "shade": false, "parkingTier": "free", "tip": "세계에서 가장 유명한 겨울 빅웨이브 서핑 성지 — 12월 파이프 마스터스 무대", "alert": "12월 겨울 빅웨이브 극도 위험 — 입수 절대 금지·백사장 위쪽 관람 전용"}, "beach_yokohama": {"name": "요코하마 베이 (케아와울라 비치) (Yokohama Bay (Keawaʻula Beach))", "enName": "Yokohama Bay (Keawaʻula Beach)", "address": "Farrington Hwy, Waianae, HI 96792", "lat": 21.5488, "lng": -158.242, "cat": "explore", "sightGroup": "beach", "area": "중부·서부", "precision": "parking", "tags": ["explore", "shower", "parking"], "restroomGrade": "B", "shower": true, "shade": false, "parkingTier": "free", "tip": "오아후 서쪽 포장도로 끝자락·와이아나에 절벽과 청록빛 바다가 만나는 야생 절경", "alert": "12월 쇼어브레이크 극도 위험(입수 금지) · 주변 상점 없음 · 차량 털이 주의"}, "beach_electric": {"name": "일렉트릭 비치 (카헤 포인트 비치 파크) (Electric Beach (Kahe Point Beach Park))", "enName": "Electric Beach (Kahe Point Beach Park)", "address": "92-301 Farrington Hwy, Kapolei, HI 96707", "lat": 21.3531, "lng": -158.1304, "cat": "explore", "sightGroup": "beach", "area": "중부·서부", "precision": "parking", "tags": ["explore", "shower", "parking"], "restroomGrade": "B", "shower": true, "shade": false, "parkingTier": "free", "tip": "발전소 온수 배출구 주변으로 수백 마리 열대어·바다거북·돌고래가 모이는 스노클링 성지", "alert": "조류·수심 강함(성인 상급자 전용·유아 입수 금지) · 주차장 차량 털이 주의"}};
  const NEW_ALIASES = {"할레이바 알리이 비치 파크": "spot_haleiwa_alii_beach", "할레이바 알리이 비치 파크 (Haleʻiwa Aliʻi Beach Park)": "spot_haleiwa_alii_beach", "마카푸우 비치 파크": "beach_makapuu", "마카푸우 비치 파크 (Makapuʻu Beach Park)": "beach_makapuu", "Makapuʻu Beach Park": "beach_makapuu", "할로나 비치 코브 (이터니티 비치)": "beach_halona_cove", "할로나 비치 코브 (이터니티 비치) (Halona Beach Cove (Eternity Beach))": "beach_halona_cove", "Halona Beach Cove (Eternity Beach)": "beach_halona_cove", "벨로스 필드 비치 파크": "beach_bellows", "벨로스 필드 비치 파크 (Bellows Field Beach Park)": "beach_bellows", "Bellows Field Beach Park": "beach_bellows", "말라에카하나 비치": "beach_malaekahana", "말라에카하나 비치 (Malaekahana Beach)": "beach_malaekahana", "Malaekahana Beach": "beach_malaekahana", "포트 드루시 비치 파크": "beach_fort_derussy", "포트 드루시 비치 파크 (Fort DeRussy Beach Park)": "beach_fort_derussy", "Fort DeRussy Beach Park": "beach_fort_derussy", "반자이 파이프라인 (에후카이 비치 파크)": "beach_ehukai_pipeline", "반자이 파이프라인 (에후카이 비치 파크) (Banzai Pipeline (Ehukai Beach Park))": "beach_ehukai_pipeline", "Banzai Pipeline (Ehukai Beach Park)": "beach_ehukai_pipeline", "요코하마 베이 (케아와울라 비치)": "beach_yokohama", "요코하마 베이 (케아와울라 비치) (Yokohama Bay (Keawaʻula Beach))": "beach_yokohama", "Yokohama Bay (Keawaʻula Beach)": "beach_yokohama", "일렉트릭 비치 (카헤 포인트 비치 파크)": "beach_electric", "일렉트릭 비치 (카헤 포인트 비치 파크) (Electric Beach (Kahe Point Beach Park))": "beach_electric", "Electric Beach (Kahe Point Beach Park)": "beach_electric"};
  const places = Object.assign({}, D.places);
  const aliases = Object.assign({}, D.aliases || {});
  Object.keys(NEW_PLACES).forEach((k) => {
    if (!places[k]) places[k] = NEW_PLACES[k];
  });
  Object.keys(NEW_ALIASES).forEach((a) => {
    aliases[a] = NEW_ALIASES[a];
  });
  window.HAWAII_MAP_DATA = Object.freeze(Object.assign({}, D, { places, aliases }));
})();
/* ALOHA_V138_FAMOUS_BEACHES_END */
/* ALOHA_V140_OAHU_FREE_PARKING_START */
(function () {
  const D = window.HAWAII_MAP_DATA;
  if (!D || !D.places) return;
  const NEW_PLACES = {"pk_ala_wai_harbor_free": {"name": "알라와이 소형 보트 하버 무료 주차장 (Ala Wai Small Boat Harbor)", "enName": "Ala Wai Small Boat Harbor Free Recreational Parking", "address": "1651 Ala Moana Blvd / Holomoana St, Honolulu, HI 96815", "lat": 21.281639, "lng": -157.840481, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 300면(04:30–22:30·최대 6시간) / 유료 329면($1/시간·24시간)", "tip": "힐튼 라군·와이키키 서쪽 해변 도보 3–5분(화장실·샤워장 인접). 6시간 이상 체류 시 처음부터 유료 구역($1/시간·카드/QR 선불) 이용 권장.", "alert": "MR TOW 즉시 견인($165) 매우 엄격: 6시간 초과, 22:30–04:30 야간 주차, 허가 구역(초록 스티커) 오주차 시 수 분 내 즉시 견인."}, "pk_ala_wai_blvd_free": {"name": "알라와이 블러바드 운하변 무료 노상주차 (Ala Wai Blvd Canal-Side)", "enName": "Ala Wai Boulevard Canal-Side Free Street Parking", "address": "Ala Wai Blvd (McCully St – Kapahulu Ave), Honolulu, HI 96815", "lat": 21.278888, "lng": -157.823124, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (운하 측 노상 / 월·금 08:30–11:30 도로청소 금지)", "tip": "알라와이 운하를 따라 이어진 무료 평행주차 구역. 와이키키 중심·해변 도보 8–12분, 오전·이른 오후 주차 유리.", "alert": "매주 월·금 08:30–11:30 도로청소 즉시 견인($200+) 함정! 야간 차량 털이 주의."}, "pk_waikiki_shell": {"name": "와이키키 셸 무료 공영주차장 (Waikiki Shell Free Lot)", "enName": "Tom Moffatt Waikiki Shell Free Parking Lot", "address": "2801 Monsarrat Ave, Honolulu, HI 96815", "lat": 21.269204, "lng": -157.81947, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–24:00 / 공연·행사 시 유료 전환 또는 폐쇄)", "tip": "호놀룰루 동물원 맞은편 대형 무료 주차장. 카피올라니 공원·퀸스 서프 비치·와이키키 동쪽 해변 도보 5–10분.", "alert": "콘서트·대형 행사 및 청소일에는 통제되거나 유료($8+)로 전환되므로 입구 표지판 필수 확인."}, "pk_kapiolani_park_paki_north": {"name": "카피올라니 공원 파키 애비뉴 무료 주차장 (Kapiolani Park Paki North)", "enName": "Kapiolani Regional Park Paki Ave Free Parking Lot", "address": "3840 Paki Ave, Honolulu, HI 96815", "lat": 21.265939, "lng": -157.817526, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–24:00 / 인접 노상 일부 4시간 제한)", "tip": "카피올라니 공원 테니스·축구장 인접 무료 주차장. 카이마나 비치·와이키키 아쿠아리움 도보 5–7분, 화장실·피크닉 테이블 완비.", "alert": "마라톤·공원 행사 시 파키 애비뉴 04:30–09:00 통제 가능. 24:00–05:00 폐장."}, "pk_kapiolani_park_paki_south": {"name": "카피올라니 공원 남쪽 무료 주차장 (Kapiolani Park South Lot)", "enName": "Kapiolani Regional Park South Free Parking Lot (Paki Ave)", "address": "Paki Ave near Diamond Head Rd, Honolulu, HI 96815", "lat": 21.264409, "lng": -157.818251, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–24:00)", "tip": "산수시(카이마나) 비치·골드코스트 해변 도보 3–5분 거리의 카피올라니 공원 남쪽 무료 노외 주차장.", "alert": "주말·오후 만차 빠름. 24:00–05:00 폐장 및 행사 통제 표지판 확인."}, "pk_monsarrat_ave_curb": {"name": "몬사라트 애비뉴 무료 노상주차 (Monsarrat Ave Free Curb)", "enName": "Monsarrat Avenue Free Curb Parking (Kapiolani Park Side)", "address": "Monsarrat Ave (Kalakaua Ave – Leahi Ave), Honolulu, HI 96815", "lat": 21.269132, "lng": -157.815852, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (구간별 상시 무료 또는 4시간 제한)", "tip": "몬사라트 맛집 거리(파이오니어 살룬·보가츠 등)·동물원 외곽 인접 무료 노상주차. 와이키키 동쪽 해변 도보 10분.", "alert": "일부 구간 4시간 제한 및 와이키키 셸 행사 시 임시 견인 구역 전환 여부 확인 필수."}, "pk_kaimana_sans_souci_kalakaua": {"name": "카이마나·산수시 비치 칼라카우아 무료 연석주차 (Kaimana / Sans Souci)", "enName": "Kaimana Beach (Sans Souci) Kalakaua Ave Unmetered Curb Strip", "address": "2777–2863 Kalakaua Ave, Honolulu, HI 96815", "lat": 21.263382, "lng": -157.821137, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (비미터 공원변 / 평일 06:00–10:00 견인구역 주의)", "tip": "와이키키 아쿠아리움–카이마나 비치 사이 비미터 무료 평행주차. 잔잔한 가족 해변 바로 앞, 공중화장실·샤워장 인접.", "alert": "평일 오전(06:00–10:00) 견인구역이며 인접 유료 미터 구간과 혼재되므로 표지판 필수 확인."}, "pk_makalei_beach_park": {"name": "마칼레이 비치 파크 무료 주차 (Makalei Beach Park)", "enName": "Makalei Beach Park Free Parking", "address": "3111 Diamond Head Rd, Honolulu, HI 96815", "lat": 21.257688, "lng": -157.816975, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–24:00)", "tip": "다이아몬드 헤드 로드 초입의 소규모 무료 주차 및 노상 구역. 조용한 잔디 공원·해변 접근로(화장실 없음).", "alert": "면수가 적고 적색 연석 주차금지 구역이 많음. 차내 귀중품 방치 금지."}, "pk_diamond_head_beach_park": {"name": "다이아몬드 헤드 비치 파크 무료 주차장 (Diamond Head Beach Park)", "enName": "Diamond Head Beach Park Free Parking (Lighthouse Side)", "address": "3300 Diamond Head Rd, Honolulu, HI 96815", "lat": 21.255653, "lng": -157.807666, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "다이아몬드 헤드 등대 인근 도로변 무료 주차. 포장 경사로로 해변 하강 가능, 야외 샤워기 구비(화장실 없음).", "alert": "22:00–05:00 주차 금지. 렌터카 차량 털이 빈발 구역이므로 귀중품 절대 방치 금지."}, "pk_kuilei_cliffs_amelia_earhart": {"name": "쿠일레이 절벽·아멜리아 에어하트 전망대 무료 주차장 (Kuilei Cliffs Lookout)", "enName": "Kuilei Cliffs Beach Park & Amelia Earhart Lookout Free Parking", "address": "3584 Diamond Head Rd, Honolulu, HI 96816", "lat": 21.256033, "lng": -157.804876, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "다이아몬드 헤드 남쪽 해안 절벽 전망대 무료 주차. 등대·서핑·태평양 조망 명소(화장실 없음).", "alert": "22:00–05:00 주차 금지. 오아후 대표 차량 털이 다발 구역 — 가방·귀중품 차내 보관 절대 금지."}, "pk_kcc_campus_lots": {"name": "KCC 무료 주차장 — 토요 파머스마켓·주말 개방 (KCC Lots C & E)", "enName": "Kapiolani Community College (KCC) Free Parking", "address": "4303 Diamond Head Rd, Honolulu, HI 96816", "lat": 21.270117, "lng": -157.802402, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (토요 마켓 07:30–11:00 / 주말 종일·평일 16:00 이후)", "tip": "토요 KCC 파머스마켓 시 Lot C·E 대규모 무료 개방. 다이아몬드 헤드 분화구 입구까지 도보 15–20분.", "alert": "평일 16:00 이전 퍼밋 없는 일반 차량 단속·견인 위험. 토요 마켓은 08:30 이전 방문 권장."}, "pk_waikiki_kapahulu_library": {"name": "와이키키-카파훌루 공공도서관 무료 주차장 (Waikiki-Kapahulu Library)", "enName": "Waikiki-Kapahulu Public Library Free Parking Lot", "address": "400 Kapahulu Ave, Honolulu, HI 96815", "lat": 21.27467, "lng": -157.816736, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (도서관 운영시간 이용객 전용 / 일·월 휴관)", "tip": "18면 소형 무료 주차장. 화·수·토 09–16시, 목 12–19시, 금 11–16시 개방. 도서관 화장실·무료 Wi-Fi 이용 가능.", "alert": "도서관 이용객 전용으로 휴관일·야간·외부 장시간 주차 시 견인 위험."}, "pk_ala_wai_community_park": {"name": "알라와이 커뮤니티 공원 무료 주차장 (Ala Wai Community Park)", "enName": "Ala Wai Community Park Free Parking Lot", "address": "2015 Kapiolani Blvd, Honolulu, HI 96826", "lat": 21.288795, "lng": -157.831849, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–23:00)", "tip": "알라와이 운하 북쪽 무료 공원 주차장(놀이터·화장실). 맥컬리 다리 건너 와이키키 도보 12–15분.", "alert": "23:00–05:00 공원 폐장 시간 주차 금지 및 야간 차량 털이 주의."}, "pk_paki_community_park": {"name": "파키 커뮤니티 공원 무료 주차 (Paki Community Park)", "enName": "Paki Community Park Free Parking (Leahi Ave)", "address": "3503 Leahi Ave, Honolulu, HI 96815", "lat": 21.27129, "lng": -157.815851, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00 / 주변 Leahi Ave 무료 노상)", "tip": "몬사라트·카파훌루 경계 지역 공원(놀이터·화장실). 몬사라트 맛집 거리·카피올라니 공원 도보 3–5분.", "alert": "주거지 진입로·소화전·적색 연석 주차금지 구간 준수 필수."}, "pk_crane_community_park": {"name": "크레인 커뮤니티 공원 무료 주차 (Crane Community Park)", "enName": "Crane Community Park Free Parking (Kapahulu)", "address": "2903 Kaimuki Ave, Honolulu, HI 96816", "lat": 21.286053, "lng": -157.81453, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "카파훌루 북쪽(레오나즈 베이커리 인근) 무료 공원·노상주차. 놀이터·화장실 구비.", "alert": "22:00–05:00 폐장. 인근 상가 사유지 주차장(Customers Only)은 견인이 매우 심하므로 주의."}, "pk_ala_moana_park": {"name": "알라모아나 리저널 파크 메인 무료 주차장 (Ala Moana Regional Park)", "enName": "Ala Moana Regional Park Main Lots", "address": "1201 Ala Moana Blvd, Honolulu, HI 96814", "lat": 21.290788, "lng": -157.851989, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (04:00–22:00 · 공원 전체 약 950면)", "tip": "서쪽 Kamakee St·Piikoi St 진입. 평일 오전·오후 4시 이후 여유. 화장실·샤워장·그늘 나무 완비.", "alert": "22:00–04:00 공원 폐쇄 및 야간 견인. 차내 귀중품 노출 금지."}, "pk_magic_island_free": {"name": "매직 아일랜드 무료 주차장 (Magic Island Parking Lot)", "enName": "Magic Island Parking Lot (Ala Moana Regional Park East)", "address": "1365 Ala Moana Blvd (Atkinson Dr Entrance), Honolulu, HI 96814", "lat": 21.28671, "lng": -157.845624, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (04:00–22:00)", "tip": "Atkinson Dr 신호등 진입이 힐튼 최단(도보 19–21분). 방파제 잔잔한 매직 아일랜드 라군·라이프가드(Tower 1G)·일몰·금요 불꽃놀이 관람 최적.", "alert": "22:00 이후 야간 견인 · 차량 내 귀중품·가방 노출 절대 금지."}, "pk_kewalo_basin_park": {"name": "케왈로 베이슨 공원 무료 주차장 (Kewalo Basin Park)", "enName": "Kewalo Basin Park Parking Lot", "address": "1125 Ala Moana Blvd (Ocean Side), Honolulu, HI 96814", "lat": 21.291358, "lng": -157.857738, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (공원 이용객 전용, 05:00–22:00)", "tip": "항구 바다 쪽(다이아몬드 헤드 방면) 시립 공원 구역 무료 개방. 서핑·피크닉·와이키키 전망에 적합.", "alert": "인접한 케왈로 베이슨 하버(선착장·보트 투어 측)는 $1–$2/시간 유료이므로 파란색 DPR 공원 표지판 구역만 이용."}, "pk_kakaako_waterfront": {"name": "카카아코 워터프론트 공원 무료 주차장 (Kakaako Waterfront Park)", "enName": "Kakaako Waterfront Park Parking Lot", "address": "102 Ohe St, Honolulu, HI 96813", "lat": 21.293963, "lng": -157.863146, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–19:00)", "tip": "넓은 시립 무료 야외 주차장. 해안 산책로·하와이 어린이 박물관·카카아코 파머스마켓 인근 방문 시 유용.", "alert": "매일 오후 7시 정각 게이트 잠김(일몰 후 출차 주의). 차내 귀중품 보관 금지."}, "pk_fasi_municipal": {"name": "프랭크 F. 파시 시립 주차장 / 호놀룰루 시청 (Frank F. Fasi Municipal Garage)", "enName": "Frank F. Fasi Municipal Parking Garage (Civic Center)", "address": "346 Alapai St / 650 S King St (Enter via S Beretania St), Honolulu, HI 96813", "lat": 21.305099, "lng": -157.853189, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "평일 16:00 이후·주말·공휴일 무료 (평일 주간 유료)", "tip": "다운타운 시립 주차장 중 유일하게 평일 야간·주말 무료(12월 호놀룰루 시티 라이츠 공식 무료 주차). S Beretania St 서행 좌측 차선(Alapai St 직후) 진입.", "alert": "Alapai St 출입구는 17시 폐쇄(야간·주말은 Beretania St 이용). 전고 제한 6ft 6in(1.98m)."}, "pk_punchbowl_cemetery": {"name": "태평양 국립묘지 / 펀치볼 무료 주차장 (Punchbowl National Cemetery)", "enName": "National Memorial Cemetery of the Pacific (Punchbowl)", "address": "2177 Puowaina Dr, Honolulu, HI 96813", "lat": 21.313073, "lng": -157.842647, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (08:00–18:00 · 입장·주차 무료)", "tip": "분화구 내부 도로 및 전망대 인근 지정 구역 무료 주차, 평일 여유로움.", "alert": "18:00 정각 정문 잠김. 국립묘지 내 음식물 섭취·피크닉·조깅·자전거 금지."}, "pk_foster_botanical": {"name": "포스터 보태니컬 가든 무료 주차장 (Foster Botanical Garden)", "enName": "Foster Botanical Garden Visitor Parking Lot", "address": "180 N Vineyard Blvd, Honolulu, HI 96817", "lat": 21.316163, "lng": -157.858606, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "주차 무료 (식물원 입장료 $5 별도, 09:00–16:00)", "tip": "다운타운·차이나타운 북단의 귀한 무료 방문객 주차장. 인접 관음사(Kuan Yin Temple)와 함께 둘러보기 좋음.", "alert": "식물원·사원 방문객 전용, 16:00 폐장에 맞춰 출차 필수."}, "pk_liliuokalani_garden": {"name": "릴리우오칼라니 보태니컬 가든 무료 주차장 (Liliuokalani Botanical Garden)", "enName": "Liliuokalani Botanical Garden Parking Lot", "address": "123 N Kuakini St, Honolulu, HI 96817", "lat": 21.320293, "lng": -157.85474, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (입장·주차 무료, 07:00–17:00)", "tip": "누우아누 스트림 폭포·고유종 식물 산책로. 포스터 식물원에서 차 2–3분 거리.", "alert": "면수가 적고 17:00 정각 게이트 잠김. 모기 기피제 권장."}, "pk_royal_mausoleum": {"name": "마우나 알라 왕실 묘역 무료 주차장 (Royal Mausoleum / Mauna Ala)", "enName": "Royal Mausoleum State Monument (Mauna Ala)", "address": "2261 Nuuanu Ave, Honolulu, HI 96817", "lat": 21.325534, "lng": -157.847479, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (평일 08:00–16:30)", "tip": "하와이 왕조 왕실 묘역 주립 사적지. 입구 안쪽 소규모 방문객 주차 및 입장 모두 무료.", "alert": "토·일·공휴일 휴무(게이트 폐쇄)."}, "pk_nuuanu_valley_park": {"name": "누우아누 밸리 공원 무료 주차장 (Nuuanu Valley Park)", "enName": "Nuuanu Valley Park Parking Lot", "address": "2925 Pali Hwy, Honolulu, HI 96817", "lat": 21.339167, "lng": -157.8425, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (공원 이용 시간 내)", "tip": "팔리 하이웨이 변 몽키포드 나무 그늘·피크닉 테이블 구비 시립 공원 무료 주차장.", "alert": "면수가 제한적이므로 공원 이용 목적에 한해 이용."}, "pk_sand_island_sra": {"name": "샌드 아일랜드 주립 휴양지 무료 주차장 (Sand Island SRA)", "enName": "Sand Island State Recreation Area", "address": "Sand Island Pkwy, Honolulu, HI 96819", "lat": 21.302696, "lng": -157.881424, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (하절기 07:00–19:45 / 동절기 07:00–18:45)", "tip": "호놀룰루 항구·와이키키 스카이라인·일몰 조망 주립공원 대형 무료 주차장.", "alert": "2026년 기준 상설 화장실 폐쇄(간이 화장실 대체). 마감 시 게이트 잠김·야간 견인."}, "pk_keehi_lagoon_park": {"name": "케에히 라군 비치 공원 무료 주차장 (Keʻehi Lagoon Beach Park)", "enName": "Ke'ehi Lagoon Beach Park", "address": "465 Lagoon Dr, Honolulu, HI 96819", "lat": 21.331789, "lng": -157.894847, "cat": "parking", "area": "와이키키·시내", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–22:00)", "tip": "호놀룰루 공항(HNL) 인근 넓은 무료 주차장. 비행 전 대기·놀이터 이용에 여유로움.", "alert": "수질 문제로 수영 비추천. 주간 이용 권장."}, "pk_waialae_beach_park": {"name": "와이알라에 비치 파크 무료 주차장 (Waialae Beach Park)", "enName": "Waialae Beach Park", "address": "4925 Kahala Ave, Honolulu, HI 96816", "lat": 21.270124, "lng": -157.777475, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "카할라 호텔 바로 옆 공공 해변 무료 주차장. 화장실·야외 샤워기·피크닉 테이블 완비(오전 일찍 권장).", "alert": "22:00–05:00 폐쇄 및 야간 견인."}, "pk_kahala_hunakai_access": {"name": "카할라 비치 후나카이 스트리트 무료 노상주차 (Kahala / Hunakai Access)", "enName": "Kahala Beach - Hunakai St Beach Access", "address": "4578 Kahala Ave (at Hunakai St), Honolulu, HI 96816", "lat": 21.264046, "lng": -157.784355, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상 주차", "tip": "후나카이 스트리트·카할라 애비뉴 적색 연석 외 구역 무료 노상 주차 후 공공 해변 진입로 이용.", "alert": "주택가 진입로(Driveway) 앞 주차 금지. 화장실·샤워 없음."}, "pk_kahala_pueo_access": {"name": "카할라 비치 푸에오 스트리트 무료 노상주차 (Kahala / Pueo Access)", "enName": "Kahala Beach - Pueo St Beach Access", "address": "Kahala Ave & Pueo St, Honolulu, HI 96816", "lat": 21.268774, "lng": -157.779697, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상 주차", "tip": "와이알라에 비치 파크 서쪽 조용한 카할라 해변 접근 구역 무료 노상 주차.", "alert": "적색 연석·소화전·차고 앞 단속 엄격. 해변 진입로 끝단 침식 계단 주의."}, "pk_kahala_mall": {"name": "카할라 몰 무료 주차장 (Kahala Mall)", "enName": "Kahala Mall", "address": "4211 Waialae Ave, Honolulu, HI 96816", "lat": 21.277852, "lng": -157.78698, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (쇼핑객 전용)", "tip": "홀푸드·메이시스·영화관 입점 실내 몰. 야외 및 2층 실내 주차 타워 모두 무료(우천 시 최적).", "alert": "쇼핑몰 이용객 전용(야간·장기 주차 금지)."}, "pk_wailupe_beach_park": {"name": "와일루페 비치 파크 무료 주차장 (Wailupe Beach Park)", "enName": "Wailupe Beach Park", "address": "5045 Kalanianaole Hwy, Honolulu, HI 96821", "lat": 21.276373, "lng": -157.759954, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "아이나 하이나 인근 한적한 로컬 해변 무료 주차장. 화장실·샤워기·피크닉 테이블 구비.", "alert": "22:00–05:00 폐쇄 및 야간 견인."}, "pk_kawaikui_beach_park": {"name": "카와이쿠이 비치 파크 무료 주차장 (Kawaikui Beach Park)", "enName": "Kawaikui Beach Park", "address": "5475 Kalanianaole Hwy, Honolulu, HI 96821", "lat": 21.27951, "lng": -157.744984, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "아이나 하이나 쇼핑센터 맞은편 넓은 잔디 공원 무료 주차장. 화장실·피크닉 테이블 완비.", "alert": "22:00–05:00 폐쇄. 수영보다는 피크닉·휴식에 적합."}, "pk_kuliouou_beach_park": {"name": "쿨리오우오우 비치 파크 무료 주차장 (Kuliouou Beach Park)", "enName": "Kuliouou Beach Park", "address": "100 Bay St, Honolulu, HI 96821", "lat": 21.284506, "lng": -157.721235, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "간조 시 얕은 모래톱이 드러나는 평화로운 소규모 무료 주차장. 화장실·샤워기 구비.", "alert": "22:00–05:00 폐쇄. 주말 오후 혼잡."}, "pk_kuliouou_ridge_trailhead": {"name": "쿨리오우오우 릿지 트레일헤드 무료 노상주차 (Kuliouou Ridge)", "enName": "Kuliouou Ridge Trailhead", "address": "Kalaau Pl, Honolulu, HI 96821", "lat": 21.301595, "lng": -157.72419, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상 주차", "tip": "동부 인기 하이킹 코스 입구 앞 Kalaau Pl 무료 노상 주차(오전 8시 이전 권장).", "alert": "조용한 주택가이므로 차고 앞 주차 금지 및 소음 주의."}, "pk_maunalua_bay_beach_park": {"name": "마우날루아 베이 비치 파크 무료 주차장 (Maunalua Bay)", "enName": "Maunalua Bay Beach Park", "address": "6600 Kalanianaole Hwy, Honolulu, HI 96825", "lat": 21.283712, "lng": -157.717472, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "2026년 2월 DLNR 시설 개선 완료된 대규모 무료 해변·보트 램프 주차장. 일몰·카약 명소.", "alert": "보트 트레일러 전용 구역에 일반 승용차 주차 금지. 차내 귀중품 주의."}, "pk_hawaii_kai_towne_center": {"name": "하와이 카이 타운 센터 무료 주차장 (Hawaii Kai Towne Center)", "enName": "Hawaii Kai Towne Center", "address": "333 Keahole St, Honolulu, HI 96825", "lat": 21.283661, "lng": -157.711096, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (쇼핑객 전용)", "tip": "코스트코·로스·마리나 식당가 대형 무료 야외 주차장. 동부 투어 장보기·식사 거점.", "alert": "쇼핑센터 이용객 전용."}, "pk_koko_marina_center": {"name": "코코 마리나 센터 무료 주차장 (Koko Marina Center)", "enName": "Koko Marina Center", "address": "7192 Kalanianaole Hwy, Honolulu, HI 96825", "lat": 21.276793, "lng": -157.704981, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (쇼핑객 전용)", "tip": "하나우마 베이 만차 회차 대기 거점(차 5분). 지상·주차타워 모두 무료, 코나 브루잉·레오나즈 트럭 위치.", "alert": "쇼핑객 전용. 주차 칸이 다소 좁아 회전 주의."}, "pk_koko_head_district_park": {"name": "코코 헤드 디스트릭트 파크 / 트레일헤드 무료 주차장 (Koko Head)", "enName": "Koko Head District Park (Koko Crater Railway Trailhead)", "address": "7604 Koko Head Park Rd, Honolulu, HI 96825", "lat": 21.277813, "lng": -157.692813, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (04:00–23:00)", "tip": "코코 헤드 철길 트레일 등산객용 100대 이상 대형 무료 주차장.", "alert": "이른 새벽(06시 전) 게이트가 닫혀 있을 수 있음. 차내 귀중품 도난 주의."}, "pk_koko_crater_botanical_garden": {"name": "코코 크레이터 식물원 무료 주차장 (Koko Crater Botanical Garden)", "enName": "Koko Crater Botanical Garden", "address": "7491 Kokonani St, Honolulu, HI 96825", "lat": 21.292845, "lng": -157.677428, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–18:00 · 입장·주차 무료)", "tip": "분화구 내부 선인장·플루메리아 식물원 입구 무료 지상 주차장.", "alert": "18:00 정각 게이트 잠김 — 마감 전 반드시 출차."}, "pk_koko_kai_china_walls": {"name": "코코 카이 미니 비치 파크 / 차이나 월스 무료 노상 (China Walls)", "enName": "Koko Kai Mini Beach Park (China Walls)", "address": "10 Hanapepe Pl, Honolulu, HI 96825", "lat": 21.261578, "lng": -157.710433, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상 주차 (05:00–22:00)", "tip": "차이나 월스 일몰 명소 앞 Hanapepe Pl 무료 노상 주차(일몰 30–40분 전 도착 권장).", "alert": "주택가 막다른 골목 — 차고 앞 주차·불법 유턴 금지. 화장실 없음, 높은 파도·절벽 주의."}, "pk_spitting_cave_portlock": {"name": "스피팅 케이브 / 포트록 무료 노상 (Spitting Cave)", "enName": "Spitting Cave (Portlock Public Access)", "address": "7 Lumahai St, Honolulu, HI 96825", "lat": 21.260323, "lng": -157.707358, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상 주차", "tip": "포트록 주택가 Lumahai St 끝단 공공 진입로 주변 무료 노상 주차.", "alert": "주택가 진입로·소화전 앞 주차 엄금. 절벽 다이빙 극도 위험, 화장실 없음."}, "pk_lanai_lookout": {"name": "라나이 전망대 무료 주차장 (Lanai Lookout)", "enName": "Lanai Lookout", "address": "8102 Kalanianaole Hwy, Honolulu, HI 96825", "lat": 21.276497, "lng": -157.685651, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "72번 동부 해안도로 변 넓은 무료 아스팔트 전망대 주차장. 회전율 빠름.", "alert": "렌터카 유리 파손 절도(Break-in) 빈발 구역 — 5분 정차라도 가방·귀중품 절대 방치 금지."}, "pk_halona_blowhole": {"name": "할로나 블로우홀 전망대 무료 주차장 (Halona Blowhole Lookout)", "enName": "Halona Blowhole Lookout", "address": "8483 HI-72 (Kalanianaole Hwy), Honolulu, HI 96825", "lat": 21.282421, "lng": -157.677108, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "할로나 블로우홀·할로나 비치 코브 동시 조망 무료 전망대 주차장. 회전율 빠름.", "alert": "동부 대표 차량 털이 다발 구역(귀중품 휴대 필수). 화장실 없음(인근 샌디 비치 이용)."}, "pk_sandy_beach_park": {"name": "샌디 비치 파크 무료 주차장 (Sandy Beach Park)", "enName": "Sandy Beach Park", "address": "8549 Kalanianaole Hwy, Honolulu, HI 96825", "lat": 21.28573, "lng": -157.673944, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "서쪽 메인·동쪽 보조 넓은 무료 주차장. 화장실(07–22시)·야외 샤워기·푸드트럭 완비.", "alert": "쇼어브레이크 파도 극도 위험(초보자 입수 금지). 차내 귀중품 보관 주의."}, "pk_wawamalu_beach_park": {"name": "와와말루 비치 파크 무료 주차장 (Wawamalu Beach Park)", "enName": "Wawamalu Beach Park", "address": "8549 Kalanianaole Hwy (East Lot), Honolulu, HI 96825", "lat": 21.287495, "lng": -157.669062, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "샌디 비치 바로 동쪽 한적한 무료 주차장. 조수 웅덩이·일출 감상에 적합.", "alert": "22:00–05:00 폐쇄. 강한 이안류·날카로운 용암 바위로 수영 부적합."}, "pk_queens_beach_kalama_trailhead": {"name": "칼라마 밸리 / 퀸스 비치 · 카이위 남측 트레일헤드 (Queen's Beach)", "enName": "Kalama Valley / Queen's Beach (Kaiwi South Trailhead)", "address": "Kalanianaole Hwy (opp. Kealahou St), Honolulu, HI 96825", "lat": 21.291493, "lng": -157.663216, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "칼로코 비치(옛 퀸스 비치)·카이위 쇼라인 남측 트레일 진입용 무료 노변 주차.", "alert": "오프로드 진입 금지, 화장실·그늘 없음, 차내 귀중품 보관 금지."}, "pk_makapuu_lighthouse": {"name": "마카푸우 등대 트레일 무료 주차장 (Makapuʻu Lighthouse Trailhead)", "enName": "Makapuu Point Lighthouse Trailhead Parking (Kaiwi State Scenic Shoreline)", "address": "Makapuʻu Lighthouse Rd (off Kalanianaʻole Hwy), Honolulu, HI 96825", "lat": 21.305832, "lng": -157.655499, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (동절기 07:00–18:45 / 하절기 07:00–19:45)", "tip": "입장·주차·예약 모두 무료! 12–4월 혹등고래 관찰 명소, 유모차 포장 산책로 직결.", "alert": "화장실·식수대 없음. 마감 시 게이트 잠김, 오전 9시 이후 만차 잦음, 차량 털이 주의."}, "pk_makapuu_lookout": {"name": "마카푸우 전망대 무료 주차장 (Makapuʻu Lookout)", "enName": "Makapuu Lookout Parking Lot", "address": "Kalanianaʻole Hwy (HI-72), Waimanalo, HI 96795", "lat": 21.308872, "lng": -157.657149, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "등산 없이 마카푸우 비치·토끼섬(Manana)·와이마날로 해안 절경 조망. 회전율 빠름.", "alert": "면수가 적고 주차 금지 구역 단속 잦음. 화장실 없음, 차량 털이 주의."}, "pk_makapuu_beach": {"name": "마카푸우 비치 파크 무료 주차장 (Makapuʻu Beach Park)", "enName": "Makapuu Beach Park Parking", "address": "Kalanianaʻole Hwy (HI-72), Waimanalo, HI 96795", "lat": 21.313626, "lng": -157.661036, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "씨라이프 파크 맞은편 해변 무료 주차장. 화장실·야외 샤워기·라이프가드 완비.", "alert": "강한 쇼어브레이크·고깔해파리 주의(유아 입수 금지). 맞은편 씨라이프 파크 유료 주차장 혼동 주의."}, "pk_kaupo_beach": {"name": "카우포 비치 파크 무료 주차장 (Kaupō Beach Park)", "enName": "Kaupo Beach Park Parking", "address": "Kalanianaʻole Hwy (north of Sea Life Park), Waimanalo, HI 96795", "lat": 21.316066, "lng": -157.664492, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–22:00)", "tip": "씨라이프 파크 바로 북쪽 한적한 무료 공영 주차장. 화장실·피크닉 공간 구비.", "alert": "주차장 22:00–07:00 폐쇄. 라이프가드 없음."}, "pk_kaiona_beach": {"name": "카이오나 비치 파크 무료 주차장 (Kaiona Beach Park)", "enName": "Kaiona Beach Park Parking", "address": "41-575 Kalanianaʻole Hwy, Waimanalo, HI 96795", "lat": 21.325566, "lng": -157.682041, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "고대 돌담 양어장 방파제로 겨울에도 잔잔한 유아 물놀이 명소. 화장실(07–20시)·야외 샤워기·피크닉 테이블 완비.", "alert": "주말 소규모 주차장 조기 만차. 화장실 20:00 폐쇄."}, "pk_waimanalo_beach": {"name": "와이마날로 비치 파크 무료 주차장 (Waimānalo Beach Park)", "enName": "Waimanalo Beach Park Parking", "address": "41-741 Kalanianaʻole Hwy, Waimanalo, HI 96795", "lat": 21.331512, "lng": -157.694457, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "고운 백사장·나무 그늘·화장실·샤워기 완비 대형 해변 공원(남쪽 보조 주차장도 무료).", "alert": "22:00–05:00 공원 폐쇄. 차내 귀중품 보관 주의."}, "pk_waimanalo_district": {"name": "와이마날로 디스트릭트 파크 무료 주차장 (Waimānalo District Park)", "enName": "Waimanalo District Park Parking", "address": "41-415 Hihimanu St, Waimanalo, HI 96795", "lat": 21.342418, "lng": -157.715392, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–22:00)", "tip": "와이마날로 타운 내 넓은 시립 공원 무료 주차장(놀이터·화장실). 목요일 오전 피플스 오픈 마켓 개최.", "alert": "주차장 22:00–07:00 폐쇄."}, "pk_waimanalo_bay_sherwood": {"name": "와이마날로 베이 / 셔우드 포레스트 무료 주차장 (Hūnānāniho)", "enName": "Waimanalo Bay Beach Park (Sherwood Forest) Parking", "address": "41-1062 Kalanianaʻole Hwy (Aloiloi St), Waimanalo, HI 96795", "lat": 21.345205, "lng": -157.704229, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–20:30)", "tip": "아이언우드 숲 그늘·넓은 백사장·라이프가드·화장실 완비(남쪽 구역 무료 주차장 병행).", "alert": "20:30–07:00 게이트 폐쇄. 차량 털이 주의(차 안 완전히 비우기)."}, "pk_bellows_field": {"name": "벨로우즈 필드 비치 파크 무료 주차장 (Bellows Field Beach Park)", "enName": "Bellows Field Beach Park Public Parking", "address": "41-043 Kalanianaʻole Hwy (Tinker Rd), Waimanalo, HI 96795", "lat": 21.357888, "lng": -157.708328, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (금 12:00–20:00, 토·일·연방공휴일 06:00–20:00 한정)", "tip": "Tinker Rd 진입. 소나무 그늘·완만한 파도·샤워·화장실·라이프가드 완비로 가족 인기 최상.", "alert": "월–금 오전 미군 전용 출입 불가! 20:00 게이트 폐쇄, 북쪽 군 전용 구역 진입 금지."}, "pk_kailua_beach_parking": {"name": "카일루아 비치 파크 메인 무료 주차장 (Kailua Beach Park Main Lot)", "enName": "Kailua Beach Park Main Parking Lot", "address": "526 Kawailoa Rd, Kailua, HI 96734", "lat": 21.397281, "lng": -157.726895, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "카일루아 비치 중앙 샤워·화장실 직결 대표 무료 주차장. 주말 오전 8시 이전 도착 권장.", "alert": "22:00–05:00 폐쇄. 만차 시 인근 주택가 불법 주차 즉시 견인."}, "pk_kailua_beach_boat_ramp": {"name": "카일루아 비치 보트 램프 무료 주차장 — 라니카이 합법 거점 (Boat Ramp Lot)", "enName": "Kailua Beach Park Boat Ramp Parking Lot", "address": "526 Kawailoa Rd (near Alala Rd), Kailua, HI 96734", "lat": 21.395379, "lng": -157.722263, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00 · 약 68면)", "tip": "라니카이 비치·라니카이 필박스(도보 10–15분) 방문 시 유일한 최인접 합법 무료 주차장!", "alert": "2026년 7월부터 라니카이 주택가(Mokulua Dr·ʻAʻalapapa Dr) 상시 주차 전면 금지·견인 — 반드시 이곳 이용."}, "pk_kalama_beach": {"name": "칼라마 비치 파크 무료 주차장 (Kalama Beach Park)", "enName": "Kalama Beach Park Parking", "address": "248 N Kalāheo Ave, Kailua, HI 96734", "lat": 21.404488, "lng": -157.739983, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–18:00)", "tip": "카일루아 비치 파크 만차 시 최적 대안. 화장실·샤워기·라이프가드(8C)·그늘 완비.", "alert": "18:00–07:00 조기 폐쇄 — 오후 6시 전 반드시 출차!"}, "pk_kailua_district_park": {"name": "카일루아 디스트릭트 파크 무료 주차장 (Kailua District Park)", "enName": "Kailua District Park Parking", "address": "21 S Kainalu Dr, Kailua, HI 96734", "lat": 21.393316, "lng": -157.738967, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "카일루아 타운 중심 대형 무료 주차장(수영장·놀이터·화장실). 타운 도보 이동 편리.", "alert": "22:00–05:00 폐쇄. 목요일 오전 오픈 마켓 및 주말 스포츠 행사 시 혼잡."}, "pk_ulupo_heiau": {"name": "울루포 헤이아우 사적지 무료 주차장 (Ulupō Heiau / Windward YMCA)", "enName": "Ulupo Heiau State Historic Site (Windward YMCA) Parking", "address": "1200 Kailua Rd, Kailua, HI 96734", "lat": 21.38464, "lng": -157.753261, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (월–금 07:00–19:00 · 일 휴무)", "tip": "고대 하와이 신전 유적지. 게이트 폐쇄 시 인접 Windward YMCA 무료 주차 후 도보 이동 가능.", "alert": "일요일 휴무, 차량 게이트 월–금 08–12시·토 08–15시 개방. 유적지 석축 훼손 금지."}, "pk_kawainui_marsh_kaha": {"name": "카와이누이 습지 트레일 / 카하 파크 무료 주차장 (Kawai Nui Park)", "enName": "Kawainui Marsh Trailhead (Kaha Park) Parking", "address": "750 Kaha St, Kailua, HI 96734", "lat": 21.405354, "lng": -157.75555, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–19:00)", "tip": "하와이 최대 담수 습지 제방 산책로(유모차 가능) 공식 무료 주차장.", "alert": "19:00–07:00 폐쇄. 산책로 그늘 부족(모자·선크림 필수)."}, "pk_maunawili_demo_trailhead": {"name": "마우나윌리 데몬스트레이션 트레일헤드 무료 주차 (Maunawili Trailhead)", "enName": "Maunawili Demonstration Trailhead Parking (Pali Hwy Hairpin)", "address": "Pali Hwy (HI-61 Hairpin Turn), Kailua, HI 96734", "lat": 21.365058, "lng": -157.779782, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (최대 2시간 제한)", "tip": "팔리 하이웨이 카일루아 방향 헤어핀 턴 바깥쪽 무료 노변 주차(약 5대).", "alert": "2시간 제한·면수 극소·차량 털이 다발 구역(장시간 산행 시 드롭오프 권장)."}, "pk_hoomaluhia_botanical_garden": {"name": "호오말루히아 식물원 무료 주차장 (Hoʻomaluhia Botanical Garden)", "enName": "Hoʻomaluhia Botanical Garden", "address": "45-680 Luluku Rd, Kaneohe, HI 96744", "lat": 21.385971, "lng": -157.808996, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (입장·주차 무료, 09:00–16:00)", "tip": "비지터 센터 및 내부 순환도로 곳곳 무료 주차장 완비.", "alert": "2026년 1월부터 매주 목요일 정기 휴관(12/25·1/1 휴관)! 마지막 입장 15:30, 16:00 전원 출차, 진입로 정차 촬영 금지."}, "pk_kaneohe_beach_park": {"name": "카네오헤 비치 파크 무료 주차장 (Kāneʻohe Beach Park)", "enName": "Kāneʻohe Beach Park", "address": "45-015 Waikalua Rd, Kaneohe, HI 96744", "lat": 21.412882, "lng": -157.786937, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–22:00)", "tip": "카네오헤 베이 남쪽 한적한 무료 공원 주차장(화장실·샤워실·보트 램프).", "alert": "주말 오전 조기 만차."}, "pk_heeia_state_park": {"name": "헤이아 주립공원 무료 주차장 (Heʻeia State Park)", "enName": "Heʻeia State Park", "address": "46-465 Kamehameha Hwy, Kaneohe, HI 96744", "lat": 21.441947, "lng": -157.808602, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (화–일 08:00–17:00 / 월 휴무)", "tip": "헤이아 양어장·카네오헤 베이·코올라우 산맥 전망 명소. 넉넉한 무료 주차장·화장실 구비.", "alert": "매주 월요일 정기 휴무."}, "pk_heeia_kea_harbor": {"name": "헤이아 케아 소형 보트 항구 무료 주차장 (Heʻeia Kea Harbor)", "enName": "Heʻeia Kea Small Boat Harbor", "address": "46-499 Kamehameha Hwy, Kaneohe, HI 96744", "lat": 21.443161, "lng": -157.810542, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (2025–2026 무료 유지)", "tip": "카네오헤 샌드바 투어 출발지·해안 낚시 무료 주차장(투어 15–20분 전 도착 권장).", "alert": "보트 트레일러 전용 구역(Trailer Zone) 일반 차량 주차 시 견인 위험."}, "pk_kahaluu_regional_park": {"name": "카할루우 리저널 파크 무료 주차장 (Kahaluʻu Regional Park)", "enName": "Kahaluʻu Regional Park", "address": "47-189 Waihee Rd, Kaneohe, HI 96744", "lat": 21.458547, "lng": -157.842172, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "넓은 무료 주차장·화장실·피크닉 테이블·놀이터 구비 시립 공원."}, "pk_laenani_beach_park": {"name": "래나니 비치 파크 무료 주차장 (Laenani Beach Park)", "enName": "Laenani Beach Park", "address": "47-070C Laenani Dr, Kaneohe, HI 96744", "lat": 21.459961, "lng": -157.832796, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–21:00)", "tip": "조용한 해변 공원 무료 주차장·화장실·피크닉 테이블. 카네오헤 베이 전망 우수.", "alert": "수심이 얕고 암초가 많아 수영보다는 산책·피크닉 적합."}, "pk_waiahole_beach_park": {"name": "와이아홀레 비치 파크 무료 주차장 (Waiāhole Beach Park)", "enName": "Waiāhole Beach Park", "address": "48-199 Kamehameha Hwy, Kaneohe, HI 96744", "lat": 21.484675, "lng": -157.847644, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–22:00)", "tip": "나무 그늘과 잔디밭이 있는 한적한 드라이브 쉼터.", "alert": "화장실·샤워실 없음. 인근 와이아홀레 포이 팩토리 고객 전용 주차장과 혼동 주의."}, "pk_tropical_farms_macadamia": {"name": "트로피컬 팜스 마카다미아 넛 무료 주차장 (Tropical Farms)", "enName": "Tropical Farms Macadamia Nuts", "address": "49-227 Kamehameha Hwy #A, Kaneohe, HI 96744", "lat": 21.510725, "lng": -157.851863, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (방문자 전용, 09:00–17:30)", "tip": "쿠알로아 리저널 파크 바로 남쪽 마카다미아·코나 커피 무료 시식 아울렛 주차장.", "alert": "매장 방문객 전용."}, "pk_kualoa_regional_park": {"name": "쿠알로아 리저널 파크 / 모자섬 무료 주차장 (Kualoa Regional Park)", "enName": "Kualoa Regional Park", "address": "49-479 Kamehameha Hwy, Kaneohe, HI 96744", "lat": 21.514008, "lng": -157.837109, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–20:00)", "tip": "모콜리이 섬(중국인 모자섬) 정면 뷰 대형 시립 공원. 북·중앙·남 3개 넓은 무료 주차장·화장실·샤워실 완비.", "alert": "20:00 게이트 폐쇄 전 출차 필수. 차내 귀중품 보관 금지."}, "pk_kalaeoio_beach_park": {"name": "칼라에오이오 비치 파크 무료 갓길 주차 (Kalaeʻōʻio Beach Park)", "enName": "Kalaeʻōʻio Beach Park", "address": "51-278 Kamehameha Hwy, Kaaawa, HI 96730", "lat": 21.545201, "lng": -157.846005, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (갓길 정차)", "tip": "쿠알로아–카아와 사이 한적한 사진·휴식 포인트.", "alert": "하이웨이 갓길 소규모 정차 공간(진출입 주의). 화장실·라이프가드 없음."}, "pk_kaaawa_beach_park": {"name": "카아와 비치 파크 무료 주차장 (Kaʻaʻawa Beach Park)", "enName": "Kaʻaʻawa Beach Park", "address": "51-329 Kamehameha Hwy, Kaaawa, HI 96730", "lat": 21.5499, "lng": -157.847102, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "에메랄드빛 바다·코올라우 절벽 뷰 소규모 무료 주차장. 화장실·샤워기 구비.", "alert": "면수 적음(주말 11시 전 권장), 라이프가드 없음."}, "pk_swanzy_beach_park": {"name": "스완지 비치 파크 무료 주차장 (Swanzy Beach Park)", "enName": "Swanzy Beach Park", "address": "51-489 Kamehameha Hwy, Kaaawa, HI 96730", "lat": 21.556142, "lng": -157.853003, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–22:00)", "tip": "리노베이션된 화장실·파빌리온·놀이터가 잘 정비된 무료 공원 주차장.", "alert": "해변 암초 많음(아쿠아슈즈 권장), 라이프가드 없음."}, "pk_kahana_bay_state_park": {"name": "카하나 베이 주립공원 무료 주차장 (Ahupuaʻa ʻO Kahana State Park)", "enName": "Ahupuaʻa ʻO Kahana State Park (Kahana Bay)", "address": "52-222 Kamehameha Hwy, Kaaawa, HI 96730", "lat": 21.556369, "lng": -157.875664, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (동절기 07:00–18:45 / 하절기 07:00–19:45)", "tip": "카하나 계곡과 만이 어우러진 절경 주립공원. 메인 및 보트 램프 측 모두 무료.", "alert": "동절기 18:45 게이트 마감. 차량 털이 빈발 구역 — 귀중품 절대 방치 금지."}, "pk_punaluu_beach_park": {"name": "푸나루우 비치 파크 무료 주차장 (Punaluʻu Beach Park)", "enName": "Punaluʻu Beach Park", "address": "53-378 Kamehameha Hwy, Hauula, HI 96717", "lat": 21.58083, "lng": -157.88667, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "야자수 해변 공원 무료 주차·화장실·피크닉 테이블. 드라이브 중 짧은 정차 적합.", "alert": "수질 주의보 반복 보고로 수영 비추천. 라이프가드 없음."}, "pk_hauula_beach_park": {"name": "하우울라 비치 파크 무료 주차장 (Hauʻula Beach Park)", "enName": "Hauʻula Beach Park", "address": "54-135 Kamehameha Hwy, Hauula, HI 96717", "lat": 21.612079, "lng": -157.911417, "cat": "parking", "area": "동부·카일루아", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "파빌리온 인근 무료 주차·화장실·샤워실 구비.", "alert": "면수 협소, 주간 방문 권장, 몽크실(물개) 발견 시 접근 금지."}, "pk_kokololio_beach_park": {"name": "코콜롤리오 비치 파크 무료 주차장 (Kokololio Beach Park)", "enName": "Kokololio Beach Park Parking", "address": "55-017 Kamehameha Hwy, Hauula, HI 96717", "lat": 21.623997, "lng": -157.919433, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–19:00 / 하절기 20:00)", "tip": "약 225대 규모의 넓은 무료 포장 주차장. 화장실·샤워기·피크닉 테이블 완비(파운더스 비치 전 화장실 이용 최적).", "alert": "라이프가드 미배치·파도 주의. 차내 귀중품 보관 금지."}, "pk_laie_beach_pounders": {"name": "라이에 비치 / 파운더스 비치 무료 주차장 (Pounders Beach)", "enName": "Laie Beach Park (Pounders Beach) Parking", "address": "55-205 Kamehameha Hwy, Laie, HI 96762", "lat": 21.631993, "lng": -157.921211, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–19:00)", "tip": "약 43대 규모 무료 포장 주차장(PCC 차 3분). 야외 샤워기·피크닉 테이블 구비.", "alert": "화장실·라이프가드 없음. 겨울철 쇼어브레이크 파도 매우 강해 유아 입수 주의."}, "pk_polynesian_cultural_center": {"name": "폴리네시안 문화센터 / 후킬라우 마켓 무료 주차장 (PCC)", "enName": "Polynesian Cultural Center & Hukilau Marketplace Free Parking", "address": "55-370 Kamehameha Hwy, Laie, HI 96762", "lat": 21.638169, "lng": -157.920005, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (2025–2026 공식 무료 확인)", "tip": "입장권 없이도 후킬라우 마켓플레이스(식당·상점) 무료 주차 가능. 무료 셔틀 운행.", "alert": "수·일요일 휴무. 옆 코트야드 메리어트 유료 주차장과 혼동 주의."}, "pk_laie_point_wayside": {"name": "라이에 포인트 주립 전망대 무료 주차장 (Laie Point)", "enName": "Laie Point State Wayside Parking", "address": "End of Naupaka St, Laie, HI 96762", "lat": 21.648456, "lng": -157.914501, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–19:00)", "tip": "Naupaka St 막다른 길 끝 약 12대 규모 무료 주차. 회전율 빠름.", "alert": "면수 협소·화장실 없음. 주택가 앞 불법 주차 엄금."}, "pk_hukilau_beach_park": {"name": "후킬라우 비치 파크 무료 주차장 (Hukilau Beach Park)", "enName": "Hukilau Beach Park Parking", "address": "55-671 Kamehameha Hwy, Laie, HI 96762", "lat": 21.652519, "lng": -157.928544, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "약 50대 규모 무료 비포장 주차장(PCC 북쪽 1마일). 잔디밭·야외 샤워기 구비.", "alert": "라이프가드 없음·공중화장실 미운영(인근 라이에 쇼핑센터 이용)."}, "pk_malaekahana_kalanai": {"name": "말라에카하나 주립 휴양지 남쪽·칼라나이 포인트 무료 주차장 (Malaekahana South)", "enName": "Malaekahana State Recreation Area (Kalanai Point / South) Parking", "address": "56-020 Kamehameha Hwy, Laie, HI 96762", "lat": 21.659977, "lng": -157.928999, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (비거주자 포함 주간 무료 · 동절기 07:00–18:45)", "tip": "약 200대 대형 무료 주차장·화장실·샤워기·피크닉 테이블 완비. 썰물 시 염소섬 조망.", "alert": "북쪽 카후쿠 구역(56-335)은 2026.10.26–2027 상반기 주차장 공사로 폐쇄 중! 반드시 남쪽 칼라나이 포인트(56-020) 입구 이용."}, "pk_kahuku_sugar_mill": {"name": "카후쿠 슈가 밀 / 푸드트럭 단지 무료 주차장 (Kahuku Sugar Mill)", "enName": "Kahuku Sugar Mill & Food Trucks Parking", "address": "56-565 Kamehameha Hwy, Kahuku, HI 96731", "lat": 21.677837, "lng": -157.949888, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (이용객 전용)", "tip": "세븐 브라더스·카후쿠 새우트럭·화장실·야외 테이블 완비 대형 무료 주차장(옆 블록 지오반니 카후쿠점도 자체 무료).", "alert": "점심 피크(11:30–14:00) 혼잡."}, "pk_kahuku_golf_course": {"name": "카후쿠 골프 코스 해변 접근 무료 주차장 (Kahuku Golf Course)", "enName": "Kahuku Golf Course Public Parking (Beach Access)", "address": "56-701 Kamehameha Hwy, Kahuku, HI 96731", "lat": 21.677651, "lng": -157.94623, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–18:00)", "tip": "시영 9홀 골프장 무료 주차장(Puuluana St 진입). 한적한 카후쿠 해변 접근 가능.", "alert": "페어웨이 가장자리 이동 시 골프공 주의."}, "pk_turtle_bay_public_beach": {"name": "터틀 베이 / 쿠일리마 코브 공용 해변 무료 주차장 (Turtle Bay Beach Access)", "enName": "Turtle Bay / Kuilima Cove Public Beach Access Parking", "address": "57-091 Kamehameha Hwy, Kahuku, HI 96731", "lat": 21.70391, "lng": -157.996837, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (지정 Public Beach Access 44면 한정)", "tip": "리츠칼튼 리브랜딩 이후에도 44면 무료 공용 구획 유지. Kuilima Dr 진입 후 'Public Beach Access' 표지판 따라 우측 끝(로이즈·헬기장 방면) 선착순 무료. 쿠일리마 코브 유아 라군 직결.", "alert": "주말 오전 9시 전 조기 만차(07:00–09:00 권장). 일반 리조트 유료 구역 오주차 시 과금·견인 위험."}, "pk_kawela_bay_public_access": {"name": "카웰라 베이 공용 해변 무료 주차 (Kawela Bay Public Access)", "enName": "Kawela Bay Public Beach Access Parking", "address": "57-146 Kamehameha Hwy, Kahuku, HI 96731", "lat": 21.695699, "lng": -158.007169, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "터틀 베이 서쪽 쿠일리마 팜(과일 가판대) 인근 무료 노변 주차 후 숲길로 카웰라 베이(반얀트리·거북이) 이동.", "alert": "차량 털이 빈발 구역(과일 가판대 인근이 상대적으로 안전, 귀중품 보관 금지). 화장실·라이프가드 없음."}, "pk_sunset_beach_support": {"name": "선셋 비치 서포트 파크 무료 주차장 (Sunset Beach Support Park)", "enName": "Sunset Beach Support Park Parking", "address": "59-088 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.674173, "lng": -158.040218, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "선셋 비치 맞은편 산쪽 메인 무료 주차장(화장실·샤워장·잔디밭 구비). 일몰 60–90분 전 도착 권장.", "alert": "하이웨이 횡단 주의. 11–2월 서핑 대회 기간 일반 차량 통제 가능."}, "pk_ehukai_beach_park": {"name": "에후카이 비치 / 반자이 파이프라인 무료 주차장 (Ehukai Beach Park)", "enName": "Ehukai Beach Park Parking", "address": "59-337 Ke Nui Rd, Haleiwa, HI 96712", "lat": 21.66491, "lng": -158.05092, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:30–20:00)", "tip": "반자이 파이프라인 바로 앞 포장 무료 주차장(화장실·샤워장·라이프가드). 만차 시 건너편 선셋 네이버후드 파크 이용.", "alert": "겨울철 빅웨이브·서핑 대회 기간 조기 만차 및 입수 극도 위험."}, "pk_sunset_beach_neighborhood_park": {"name": "선셋 비치 네이버후드 파크 / 에후카이 필박스 무료 주차장", "enName": "Sunset Beach Neighborhood Park", "address": "59-360 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.6639, "lng": -158.0506, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–18:00)", "tip": "에후카이 필박스 트레일 및 에후카이 비치 만차 시 가장 안전한 시립 무료 공영 주차장.", "alert": "바로 안쪽 초등학교 교내 주차장 진입 절대 금지."}, "pk_pupukea_sharks_cove": {"name": "푸푸케아 비치 · 샤크스 코브 무료 주차장 (Shark's Cove)", "enName": "Pupukea Beach Park (Shark's Cove Lot)", "address": "59-727 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.65252, "lng": -158.061972, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "푸드랜드 푸푸케아 맞은편 무료 공영 주차장(화장실·샤워장). 여름 스노클링, 겨울엔 푸드트럭·관람 거점.", "alert": "10–4월 겨울 파도 입수 극도 위험. 차내 귀중품 도난 주의."}, "pk_pupukea_three_tables": {"name": "푸푸케아 비치 · 쓰리 테이블스 무료 주차장 (Three Tables)", "enName": "Pupukea Beach Park (Three Tables Lot)", "address": "59-760 Kamehameha Hwy (Pupukea Rd), Haleiwa, HI 96712", "lat": 21.646028, "lng": -158.063674, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "와이메아 베이 만차 시 도보 5–10분 대안 무료 주차. 2026년 3월부터 신규 라이프가드 타워 배치.", "alert": "면수가 매우 적어 10시 전 만차. 화장실은 북쪽 샤크스 코브 이용."}, "pk_puu_o_mahuka_heiau": {"name": "푸우 오 마후카 헤이아우 주립 사적지 무료 주차장 (Puʻu O Mahuka)", "enName": "Puu O Mahuka Heiau State Historic Site Parking", "address": "59-818 Kamehameha Hwy (via Pupukea Rd), Haleiwa, HI 96712", "lat": 21.644722, "lng": -158.061944, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (09:00–17:30)", "tip": "와이메아 베이를 내려다보는 오아후 최대 고대 신전 무료 주차장(입장·주차 무료).", "alert": "화장실 없음. 돌담 위에 올라가지 마세요."}, "pk_waimea_bay_beach_park": {"name": "와이메아 베이 비치 파크 무료 주차장 (Waimea Bay)", "enName": "Waimea Bay Beach Park Parking", "address": "61-031 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.639313, "lng": -158.062188, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00 · 44면)", "tip": "화장실·샤워장·피크닉 테이블·라이프가드 완비. 주말 07:30–08:30 이전 도착 필수.", "alert": "44면으로 9시 전후 조기 만차. 절벽 위 갓길 불법 주차 즉시 단속(와이메아 밸리는 2025–2026 PARKLINQ 유료 전환)."}, "pk_chuns_reef_roadside": {"name": "천스 리프 무료 노상 주차 구역 (Chun's Reef)", "enName": "Chun's Reef Roadside Public Parking", "address": "61-507 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.6213, "lng": -158.082, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "카메하메하 하이웨이 도로변 소수 무료 노상 주차 구역.", "alert": "화장실·샤워장·라이프가드 없음. 아스팔트 밖 합법 구역에만 완전히 정차."}, "pk_laniakea_beach_parking": {"name": "라니아케아 비치 / 터틀 비치 무료 공영 주차장 (Laniakea Beach)", "enName": "Laniakea Beach Public Parking", "address": "61-574 Pohaku Loa Way, Haleiwa, HI 96712", "lat": 21.61877, "lng": -158.085431, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (약 30면 비포장 · 북행 우회전 진입 전용)", "tip": "해변 맞은편 산쪽 시 소유 무료 공영 주차장. 북행(Northbound) 차선 우회전 진입·우회전 출차만 허용.", "alert": "도로 이설·신규 주차장 공사가 2028년 중반으로 연기(2026.10 기준 중단). 신호 횡단보도 없어 횡단 매우 위험, 갓길 불법 정차·좌회전 진입 엄격 단속."}, "pk_papailoa_beach_access": {"name": "파파일로아 비치 퍼블릭 액세스 무료 노상 (Papaʻiloa Beach)", "enName": "Papailoa Beach Public Access Street Parking", "address": "61-745 Papailoa Rd, Haleiwa, HI 96712", "lat": 21.613167, "lng": -158.094694, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상 주차", "tip": "Papailoa Rd 서쪽 끝 공공 해변 진입로 인근 한적한 무료 노상 주차.", "alert": "편의시설·라이프가드 없음. 주택 진입로·우편함 막으면 즉시 견인."}, "pk_haleiwa_beach_park": {"name": "할레이와 비치 파크 무료 주차장 (Haleiwa Beach Park)", "enName": "Haleiwa Beach Park", "address": "62-449 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.598525, "lng": -158.103176, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "레인보우 브리지 북쪽 시립 무료 주차장(샤워·화장실·놀이터). 라니아케아보다 주차 훨씬 수월.", "alert": "차내 귀중품 보관 금지. 22:00–05:00 야간 주차 금지."}, "pk_puaena_point_beach_park": {"name": "푸아에나 포인트 비치 파크 무료 주차장 (Puaena Point)", "enName": "Puaena Point Beach Park", "address": "Kahalewai Pl, Haleiwa, HI 96712", "lat": 21.600364, "lng": -158.103445, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–22:00)", "tip": "초보자 서핑·바다거북 관찰 명소 무료 공영 주차장.", "alert": "차량 털이 주의 보고 다수 — 차 안에 가방·귀중품 절대 남기지 말 것."}, "pk_haleiwa_alii_beach_park": {"name": "할레이와 알리이 비치 파크 무료 주차장 (Haleiwa Alii Beach)", "enName": "Haleiwa Alii Beach Park", "address": "66-167 Haleiwa Rd, Haleiwa, HI 96712", "lat": 21.593414, "lng": -158.108087, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "할레이와 타운·보트 하버 인접 19에이커 무료 주차장. 화장실(07–22시)·샤워·라이프가드 완비.", "alert": "주차장 노면 포트홀 서행 주의. 겨울 서핑 대회 기간 조기 만차."}, "pk_haleiwa_small_boat_harbor": {"name": "할레이와 스몰 보트 하버 무료 주차장 (Haleiwa Boat Harbor)", "enName": "Haleiwa Small Boat Harbor", "address": "66-105 Haleiwa Rd, Haleiwa, HI 96712", "lat": 21.593965, "lng": -158.106768, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (2025–2026 DLNR 무료 확인)", "tip": "알라와이와 달리 유료화 미적용. 상어 케이지 다이빙·보트 투어 출발 시 일반 무료 구획 이용.", "alert": "보트 트레일러 전용·허가증 전용 구획 오주차 시 즉시 견인."}, "pk_haleiwa_store_lots": {"name": "할레이와 스토어 랏츠 무료 주차장 (Haleiwa Store Lots)", "enName": "Haleiwa Store Lots", "address": "66-111 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.59086, "lng": -158.103364, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (이용객 전용, 07:00–21:00)", "tip": "마츠모토 쉐이브 아이스·테디스 버거 뒤편 쾌적한 무료 주차장(화장실·그늘 쉼터 완비).", "alert": "이용객 전용 단속 엄격(외부 이동 시 견인 위험)."}, "pk_haleiwa_town_center": {"name": "할레이와 타운 센터 무료 주차장 (Haleiwa Town Center)", "enName": "Haleiwa Town Center", "address": "66-165 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.588869, "lng": -158.103282, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (이용객 전용)", "tip": "롱스 드럭스·쿠아아이나 버거 인근 쇼핑몰 무료 주차장(스토어 랏츠 만차 시 대안).", "alert": "쇼핑몰 이용객 전용."}, "pk_north_shore_marketplace": {"name": "노스쇼어 마켓플레이스 무료 주차장 (North Shore Marketplace)", "enName": "North Shore Marketplace", "address": "66-250 Kamehameha Hwy, Haleiwa, HI 96712", "lat": 21.585931, "lng": -158.102701, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (이용객 전용, 07:00–22:00)", "tip": "코노스·촐로스·로컬 부티크 무료 주차장(안쪽 외곽 구획 여유).", "alert": "관리 요원 상시 순찰 — 반드시 마켓플레이스 이용 시에만 주차."}, "pk_kaiaka_bay_beach_park": {"name": "카이아카 베이 비치 파크 무료 주차장 (Kaiaka Bay Beach Park)", "enName": "Kaiaka Bay Beach Park", "address": "66-449 Haleiwa Rd, Haleiwa, HI 96712", "lat": 21.586784, "lng": -158.11637, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:45–20:30)", "tip": "할레이와 타운 차 3분 거리 53에이커 한적한 무료 공원 주차장. 일몰·피크닉 적합.", "alert": "20:30 게이트 잠김 — 일몰 후 늦지 않게 출차."}, "pk_old_waialua_sugar_mill": {"name": "올드 와이알루아 슈가 밀 무료 주차장 (Old Waialua Sugar Mill)", "enName": "Old Waialua Sugar Mill", "address": "67-106 Kealohanui St, Waialua, HI 96791", "lat": 21.573498, "lng": -158.12412, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (방문자 전용)", "tip": "와이알루아 커피·비누 공장 앞 넓은 자갈 무료 주차장(주차 매우 여유).", "alert": "우천 시 물웅덩이 주의."}, "pk_waialua_district_park": {"name": "와이알루아 디스트릭트 파크 무료 주차장 (Waialua District Park)", "enName": "Waialua District Park", "address": "67-180 Goodale Ave, Waialua, HI 96791", "lat": 21.575012, "lng": -158.123403, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "슈가 밀 인근 시립 공원(놀이터·공중화장실) 무료 포장 주차장.", "alert": "22:00–05:00 폐쇄."}, "pk_aweoweo_beach_park": {"name": "아웨오웨오 비치 파크 무료 노상 주차 (Aweoweo Beach Park)", "enName": "Aweoweo Beach Park", "address": "68-197 Au St, Waialua, HI 96791", "lat": 21.582577, "lng": -158.140191, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상 (07:00–21:00)", "tip": "와이알루아 주택가 안쪽 한적한 로컬 해변 공원(샤워·화장실·놀이터).", "alert": "주택 진입로(Driveway) 앞 주차 금지."}, "pk_mokuleia_beach_park": {"name": "모쿨레이아 비치 파크 무료 주차장 (Mokuleia Beach Park)", "enName": "Mokuleia Beach Park", "address": "68-919 Farrington Hwy, Waialua, HI 96791", "lat": 21.581781, "lng": -158.192247, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–19:00)", "tip": "딜링햄 비행장 맞은편 한적한 무료 주차장(화장실·샤워·피크닉 테이블).", "alert": "암초·강한 파도로 일반 수영 부적합."}, "pk_mokuleia_army_beach": {"name": "모쿨레이아 아미 비치 무료 노상 주차 (Mokuleia Army Beach)", "enName": "Mokuleia Army Beach / Dillingham Airfield Beach Access", "address": "Farrington Hwy (HI-930), Waialua, HI 96791", "lat": 21.578401, "lng": -158.218288, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 노상", "tip": "딜링햄 비행장 서단 패링턴 하이웨이 해안 측 무료 노상 주차(드라마 LOST 촬영지).", "alert": "화장실·라이프가드 없음. 비행장 사유지 진입 금지, 귀중품 관리 주의."}, "pk_kaena_point_north_trailhead": {"name": "카에나 포인트 주립공원 북부 트레일헤드 무료 주차장 (Kaena Point North)", "enName": "Kaena Point State Park (Mokuleia Trailhead Parking)", "address": "End of Farrington Hwy (HI-930), Waialua, HI 96791", "lat": 21.578859, "lng": -158.23703, "cat": "parking", "area": "노스쇼어·북부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–19:00)", "tip": "노스쇼어 포장도로 끝자락 무료 비포장 주차장(카에나 포인트 트레일 출발점).", "alert": "깊은 포트홀 서행 필수, 화장실·식수·그늘 없음, 차량 털이 주의."}, "pk_keaiwa_heiau": {"name": "케아이와 헤이아우 주립 휴양지 무료 주차장 (Keaiwa Heiau / Aiea Loop)", "enName": "Keaiwa Heiau State Recreation Area (Aiea Loop Trail)", "address": "99-1849 Aiea Heights Dr, Aiea, HI 96701", "lat": 21.395994, "lng": -157.902462, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (주간 무료 · 동절기 07:00–18:45 / 하절기 19:45)", "tip": "아이에아 루프 트레일 기점·피크닉 구역 무료 주차장(화장실·피크닉 테이블 완비).", "alert": "마감 시 게이트 잠김. 주말 오전 조기 만차."}, "pk_aiea_bay_sra": {"name": "아이에아 베이 주립 휴양지 무료 주차장 (Aiea Bay SRA)", "enName": "Aiea Bay State Recreation Area", "address": "Kamehameha Hwy, Aiea, HI 96701", "lat": 21.377459, "lng": -157.935725, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–17:30)", "tip": "진주만 자전거 도로 동쪽 기점 해안 주립공원 무료 주차장(그늘·화장실).", "alert": "17:30 정각 게이트 폐쇄."}, "pk_blaisdell_park": {"name": "닐 S. 블레이즈델 파크 무료 주차장 (Neal S. Blaisdell Park)", "enName": "Neal S. Blaisdell Park (Pearl Harbor Bike Path)", "address": "98-319 Kamehameha Hwy, Aiea, HI 96701", "lat": 21.386663, "lng": -157.955493, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–22:00)", "tip": "진주만 자전거 도로 직결 무료 주차장(화장실·놀이터·진주만 전망).", "alert": "차내 귀중품 보관 금지 및 야간 방문 주의."}, "pk_halawa_skyline_pr": {"name": "할라와 스카이라인 환승주차장 무료 (Halawa Skyline Park & Ride)", "enName": "Halawa (Aloha Stadium) Skyline Station Park & Ride", "address": "99-232 Kamehameha Hwy, Aiea, HI 96701", "lat": 21.371113, "lng": -157.932297, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (스카이라인·더버스 이용객 전용, 최대 24시간)", "tip": "590면 대형 무료 환승주차장. 2025.10 공항·칼리히 연장 개통된 스카이라인 무인 경전철 탑승 거점.", "alert": "대중교통 탑승객 전용(인근 행사·공연 주차 시 견인 위험)."}, "pk_pearlridge_center": {"name": "펄리지 센터 무료 주차장 (Pearlridge Center)", "enName": "Pearlridge Center", "address": "98-1005 Moanalua Rd, Aiea, HI 96701", "lat": 21.384026, "lng": -157.944668, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (쇼핑객 전용)", "tip": "하와이 최대 실내 쇼핑몰 대형 무료 주차장. 진주만 전후 식사·쇼핑 최적.", "alert": "쇼핑몰 이용객 전용."}, "pk_pearl_highlands": {"name": "펄 하이랜즈 센터 무료 주차장 (Pearl Highlands Center)", "enName": "Pearl Highlands Center", "address": "1000 Kamehameha Hwy, Pearl City, HI 96782", "lat": 21.396939, "lng": -157.9765, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (쇼핑객 전용)", "tip": "샘스클럽·릴리하 베이커리·푸드코트 연결 3층 무료 주차장.", "alert": "주말·저녁 상층 혼잡."}, "pk_waipio_soccer": {"name": "와이피오 페닌슐라 사커 콤플렉스 무료 주차장 (Waipio Soccer)", "enName": "Waipio Peninsula Soccer Complex", "address": "93-061 Waipio Point Access Rd, Waipahu, HI 96797", "lat": 21.374326, "lng": -158.00046, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "넓은 무료 야외 주차장 완비.", "alert": "주말 토너먼트 시 진입로 정체."}, "pk_central_oahu_regional_park": {"name": "센트럴 오아후 리저널 파크 무료 주차장 (CORP)", "enName": "Patsy T. Mink Central Oahu Regional Park (CORP)", "address": "94-801 Kamehameha Hwy, Waipahu, HI 96797", "lat": 21.41499, "lng": -158.008144, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:30–22:00)", "tip": "놀이터·산책로·수영장 인근 다수 대형 무료 주차장.", "alert": "주말 유소년 경기 시 혼잡."}, "pk_waikele_outlets": {"name": "와이켈레 프리미엄 아울렛 무료 주차장 (Waikele Outlets)", "enName": "Waikele Premium Outlets", "address": "94-790 Lumiaina St, Waipahu, HI 96797", "lat": 21.401255, "lng": -158.007083, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (쇼핑객 전용)", "tip": "야외 대형 무료 주차장 + 건너편 와이켈레 센터도 무료.", "alert": "쇼핑백을 차 안에 두고 자리 비우지 말 것(차량 털이 예방)."}, "pk_hawaiis_plantation_village": {"name": "하와이 플랜테이션 빌리지 무료 주차장 (Plantation Village)", "enName": "Hawaii's Plantation Village", "address": "94-695 Waipahu St, Waipahu, HI 96797", "lat": 21.385037, "lng": -158.011695, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (방문자 전용 / 입장료 별도, 월–토 09–14시)", "tip": "사탕수수 농장 야외 박물관 부지 내 무료 주차장.", "alert": "오후 2시 조기 마감 및 일요일 휴무."}, "pk_mililani_district_park": {"name": "밀릴라니 디스트릿 파크 무료 주차장 (Mililani District Park)", "enName": "Mililani District Park", "address": "94-1150 Lanikuhana Ave, Mililani, HI 96789", "lat": 21.441328, "lng": -158.018247, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "놀이터·화장실·스포츠 시설 구비 시립 공원 무료 주차장."}, "pk_wahiawa_botanical_garden": {"name": "와히아와 보태니컬 가든 무료 주차장 (Wahiawa Botanical Garden)", "enName": "Wahiawa Botanical Garden", "address": "1396 California Ave, Wahiawa, HI 96786", "lat": 21.502184, "lng": -158.018023, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (입장·주차 무료, 09:00–16:00)", "tip": "열대우림·레인보우 유칼립투스 시립 식물원 입구 무료 주차장(12/25·1/1 휴무).", "alert": "16:00 폐장. 모기 기피제 권장."}, "pk_wahiawa_freshwater_sra": {"name": "와히아와 프레시워터 주립 휴양지 무료 주차장 (Lake Wilson)", "enName": "Wahiawa Freshwater State Recreation Area", "address": "380 Walker Ave, Wahiawa, HI 96786", "lat": 21.492867, "lng": -158.026742, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (동절기 07:00–18:45 / 하절기 19:45)", "tip": "레이크 윌슨 호숫가 피크닉·화장실 구비 무료 주차장.", "alert": "마감 시 게이트 폐쇄, 차내 귀중품 보관 금지."}, "pk_dole_plantation": {"name": "돌 플랜테이션 무료 주차장 (Dole Plantation)", "enName": "Dole Plantation", "address": "64-1550 Kamehameha Hwy, Wahiawa, HI 96786", "lat": 21.526198, "lng": -158.038548, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (주차·방문객센터 무료, 09:30–17:30)", "tip": "노스쇼어 길목 대형 무료 주차장(오전 10시 전후 여유, 12/25 휴무).", "alert": "정오–14시 혼잡. 차 안 캐리어·가방 노출 금지."}, "pk_green_world_coffee": {"name": "그린 월드 커피 팜 무료 주차장 (Green World Coffee Farm)", "enName": "Green World Coffee Farm", "address": "71-101 Kamehameha Hwy, Wahiawa, HI 96786", "lat": 21.512833, "lng": -158.041309, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (07:00–18:00)", "tip": "돌 플랜테이션 차 2분 거리, 무료 커피 시음·야외 정원·여유로운 무료 주차장."}, "pk_puuloa": {"name": "푸울로아 비치 파크 무료 주차장 (Puʻuloa Beach Park)", "enName": "Puʻuloa Beach Park", "address": "91-027 Fort Weaver Rd, Ewa Beach, HI 96706", "lat": 21.314971, "lng": -157.99206, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–20:00)", "tip": "에바 비치 동쪽 넓은 무료 주차장(화장실·샤워·피크닉). 맑은 날 와이키키 스카이라인 조망.", "alert": "20:00 폐장."}, "pk_ewa_beach": {"name": "에바 비치 커뮤니티 파크 무료 주차장 (ʻEwa Beach Park)", "enName": "ʻEwa Beach Community Park", "address": "91-955 North Rd, Ewa Beach, HI 96706", "lat": 21.315619, "lng": -158.007287, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "해변 바로 옆 무료 포장 주차장(놀이터·그늘 나무·피크닉).", "alert": "맞은편 고교 방문자 주차 금지. 낮 시간 이용 및 귀중품 주의."}, "pk_oneula": {"name": "오네울라 비치 / 하우 부시 무료 주차장 (Oneʻula / Hau Bush)", "enName": "Oneʻula Beach Park (Hau Bush)", "address": "91-295 Papipi Rd, Ewa Beach, HI 96706", "lat": 21.305555, "lng": -158.02986, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "해변 맞닿은 넓은 무료 비포장 주차장(화장실·간이 샤워기).", "alert": "바위 해안(서핑·낚시 위주). 차량 시건·귀중품 관리 주의."}, "pk_white_plains": {"name": "화이트 플레인스 비치 무료 주차장 (White Plains Beach)", "enName": "White Plains Beach", "address": "White Plains Rd, Ewa Beach, HI 96706", "lat": 21.304289, "lng": -158.045371, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (일반 민간인 무료 출입·주차)", "tip": "대규모 무료 공영 주차장(샤워·화장실·라이프가드). 초보 서핑 명소.", "alert": "차량 유리 파손 절도 빈발 구역 — 차 안에 물건 절대 방치 금지."}, "pk_barbers_point": {"name": "바버스 포인트 비치 파크 무료 주차장 (Barbers Point)", "enName": "Barbers Point Beach Park", "address": "91-121 Olai St, Kapolei, HI 96707", "lat": 21.297074, "lng": -158.104359, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "한적한 무료 시립 주차장(화장실·피크닉). 바버스 포인트 등대 산책 출발지.", "alert": "옆 저메인스 루아우 고객 주차장 혼동 주의. 차내 귀중품 보관 금지."}, "pk_koolina_lagoon1": {"name": "코올리나 라군 1 무료 퍼블릭 주차장 (Ko Olina Lagoon 1 – Koholā)", "enName": "Ko Olina Lagoon 1 (Koholā) Public Beach Access Parking", "address": "92-1185 Aliinui Dr, Kapolei, HI 96707", "lat": 21.337226, "lng": -158.123399, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (일출–일몰 · 약 20면 선착순)", "tip": "디즈니 아울라니·포시즌스 앞 라군 1 무료 공영 주차장. 주말 08–09시 전 만차 시 라군 4(102면) 이용 후 해변 산책로 도보 이동 추천.", "alert": "일몰 후 야간 견인, 리조트 유료 주차장 혼동 주의, 라이프가드 없음."}, "pk_koolina_lagoon2": {"name": "코올리나 라군 2 무료 퍼블릭 주차장 (Ko Olina Lagoon 2 – Honu)", "enName": "Ko Olina Lagoon 2 (Honu) Public Beach Access Parking", "address": "92-104 Waialii Pl, Kapolei, HI 96707", "lat": 21.335616, "lng": -158.122693, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (일출–일몰 · 약 20면 선착순)", "tip": "라군 1보다 한적하고 잔잔해 유아 물놀이 최적(화장실·샤워기 구비).", "alert": "약 20면 조기 만차(코올리나 입구 전광판 확인). 야간 주차 금지."}, "pk_koolina_lagoon3": {"name": "코올리나 라군 3 무료 퍼블릭 주차장 (Ko Olina Lagoon 3 – Naiʻa)", "enName": "Ko Olina Lagoon 3 (Naiʻa) Public Beach Access Parking", "address": "92-149 Waipahe Pl, Kapolei, HI 96707", "lat": 21.33295, "lng": -158.121429, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (일출–일몰 · 약 20면 선착순)", "tip": "메리어트 인접 라군 3 무료 공영 주차장(라군 4 대형 무료 주차장에서도 도보 근접).", "alert": "약 20면 조기 만차, 일몰 후 야간 주차 금지."}, "pk_koolina_lagoon4": {"name": "코올리나 라군 4 대형 무료 퍼블릭 주차장 (Ko Olina Lagoon 4 – Ulua)", "enName": "Ko Olina Lagoon 4 (Ulua) Public Beach Access Parking", "address": "92-100 Waipahe Pl, Kapolei, HI 96707", "lat": 21.32831, "lng": -158.121235, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (일출–일몰 · 약 102면 최대 규모)", "tip": "코올리나 4개 라군 중 가장 큰 무료 공영 주차장(화장실·샤워·잔디밭). 아울라니·라군 1–3 방문 시에도 가장 확실한 무료 거점!", "alert": "남쪽 인접 코올리나 마리나(약 $22–$25.80 유료)·상가(유료)와 혼동 주의 — 반드시 Lagoon 4 Ulua 표지판 진입."}, "pk_kahe_point": {"name": "카헤 포인트 / 일렉트릭 비치 무료 주차장 (Electric Beach)", "enName": "Kahe Point Beach Park (Electric Beach)", "address": "92-301 Farrington Hwy, Kapolei, HI 96707", "lat": 21.352968, "lng": -158.130278, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "일렉트릭 비치 스노클링 명소 무료 공영 주차장(화장실·샤워·라이프가드).", "alert": "차량 절도(Break-in) 빈발 구역 — 귀중품 절대 방치 금지. 조류 강해 성인 상급자 전용."}, "pk_tracks": {"name": "트랙스 비치 파크 무료 주차장 (Tracks Beach Park)", "enName": "Tracks Beach Park", "address": "92-201 Farrington Hwy, Kapolei, HI 96707", "lat": 21.360067, "lng": -158.131792, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "일렉트릭 비치 북쪽 한적한 무료 주차장(화장실·샤워). 일몰 감상 적합.", "alert": "차내 귀중품 보관 금지."}, "pk_nanakuli": {"name": "나나쿨리 비치 파크 무료 주차장 (Nānākuli Beach Park)", "enName": "Nānākuli Beach Park (Kalanianaʻole Beach Park)", "address": "89-269 Farrington Hwy, Waianae, HI 96792", "lat": 21.382179, "lng": -158.146649, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "넓은 무료 시립 주차장(화장실·샤워·라이프가드·잔디밭).", "alert": "북쪽 끝 강한 조류 주의, 차내 귀중품 보관 금지."}, "pk_ulehawa": {"name": "울레하와 비치 파크 무료 주차장 (Ulehawa Beach Park)", "enName": "Ulehawa Beach Park", "address": "87-1581 Farrington Hwy, Waianae, HI 96792", "lat": 21.394364, "lng": -158.159851, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "일몰·낚시용 짧은 정차에 적합한 무료 해안 주차장.", "alert": "수영 부적합, 짧은 정차 위주 이용 권장."}, "pk_maili": {"name": "마일리 비치 파크 무료 주차장 (Māʻili Beach Park)", "enName": "Māʻili Beach Park", "address": "87-021 Farrington Hwy, Waianae, HI 96792", "lat": 21.416466, "lng": -158.177271, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "핑크 필박스(Puʻu O Hulu) 인근 넓은 무료 주차장(화장실·샤워·놀이터·라이프가드).", "alert": "차량 털이 위험 구역 — 차 안에 가방·귀중품 절대 방치 금지."}, "pk_lualualei": {"name": "루아루알레이 비치 파크 무료 주차장 (Lualualei Beach Park)", "enName": "Lualualei Beach Park", "address": "86-221 Farrington Hwy, Waianae, HI 96792", "lat": 21.431659, "lng": -158.183236, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00 / #2 구역 20:00 마감)", "tip": "낚시·일몰 짧은 정차용 무료 주차장.", "alert": "해수욕은 인근 포카이 베이 추천."}, "pk_pokai_bay": {"name": "포카이 베이 비치 파크 무료 주차장 (Pōkaʻī Bay Beach Park)", "enName": "Pōkaʻī Bay Beach Park", "address": "85-037 Waianae Valley Rd, Waianae, HI 96792", "lat": 21.441359, "lng": -158.189246, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–22:00)", "tip": "방파제 무파도 서부 최고 가족 수영 명소. 넓은 무료 주차장·화장실·샤워·놀이터·라이프가드 완비(주말 10시 전 권장).", "alert": "인근 도로변 일부 유료 구간과 혼동 없이 공원 내 무료 주차장 이용."}, "pk_waianae_harbor": {"name": "와이아나에 스몰 보트 하버 무료 주차장 (Waiʻanae Boat Harbor)", "enName": "Waiʻanae Small Boat Harbor", "address": "85-491 Farrington Hwy, Waianae, HI 96792", "lat": 21.450917, "lng": -158.195342, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (일반 방문객 지정 구역, 04:30–22:30)", "tip": "돌고래·고래 보트 투어 출발지 무료 공영 주차 구역 넉넉.", "alert": "트레일러·허가증 전용 칸 및 22:30 이후 주차 시 견인."}, "pk_makaha": {"name": "마카하 비치 파크 무료 주차장 (Mākaha Beach Park)", "enName": "Mākaha Beach Park", "address": "84-369 Farrington Hwy, Waianae, HI 96792", "lat": 21.478834, "lng": -158.222028, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료", "tip": "해변 앞 무료 공영 주차장 + 도로변 무료(화장실·샤워·라이프가드).", "alert": "겨울 대형 너울·쇼어브레이크 주의, 도로변 차량 도난 유의."}, "pk_keaau": {"name": "케아아우 비치 파크 무료 주차장 (Keaʻau Beach Park)", "enName": "Keaʻau Beach Park", "address": "83-431 Farrington Hwy, Waianae, HI 96792", "lat": 21.495171, "lng": -158.229233, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (05:00–20:00)", "tip": "한적한 무료 공원 주차장(화장실·피크닉·넓은 잔디밭). 일몰 명소.", "alert": "20:00 폐장. 암초 해안(아쿠아슈즈 권장)."}, "pk_yokohama_kaena": {"name": "요코하마 베이 / 카에나 포인트 서쪽 무료 주차장 (Yokohama Bay)", "enName": "Yokohama Bay / Kaʻena Point State Park (West Side)", "address": "Farrington Hwy (End of Hwy 93), Waianae, HI 96792", "lat": 21.556155, "lng": -158.248532, "cat": "parking", "area": "중부·서부", "precision": "parking", "tags": ["parking"], "parkingTier": "free", "fee": "무료 (06:00–19:00 · 입장·주차 무료)", "tip": "93번 도로 서쪽 끝 무료 포장 주차장(도로 건너 화장실·샤워·라이프가드).", "alert": "18시경 진입 통제 가능, 파도 극도 거침, 외진 구역 차량 털이 주의(귀중품 보관 금지)."}, "pk_wailana_garage": {"name": "와일라나 주차장 (Wailana Garage · 힐튼 백업)", "enName": "Wailana Garage (Elite Parking)", "address": "1860 Ala Moana Blvd, Honolulu, HI 96815", "lat": 21.2846, "lng": -157.8358, "area": "와이키키·시내", "cat": "parking", "precision": "parking", "tags": ["parking"], "parkingTier": "budget", "fee": "주간 정액 $20 (08:00–17:00) / $4/시간 / 24시간 $45", "tip": "힐튼 도보 3분 · 알라와이 보트 하버 만차·우천 시 최강 실내 유료 백업"}};
  const NEW_ALIASES = {"알라와이 소형 보트 하버 무료 주차장 (Ala Wai Small Boat Harbor)": "pk_ala_wai_harbor_free", "Ala Wai Small Boat Harbor Free Recreational Parking": "pk_ala_wai_harbor_free", "알라와이 블러바드 운하변 무료 노상주차 (Ala Wai Blvd Canal-Side)": "pk_ala_wai_blvd_free", "Ala Wai Boulevard Canal-Side Free Street Parking": "pk_ala_wai_blvd_free", "와이키키 셸 무료 공영주차장 (Waikiki Shell Free Lot)": "pk_waikiki_shell", "Tom Moffatt Waikiki Shell Free Parking Lot": "pk_waikiki_shell", "카피올라니 공원 파키 애비뉴 무료 주차장 (Kapiolani Park Paki North)": "pk_kapiolani_park_paki_north", "Kapiolani Regional Park Paki Ave Free Parking Lot": "pk_kapiolani_park_paki_north", "카피올라니 공원 남쪽 무료 주차장 (Kapiolani Park South Lot)": "pk_kapiolani_park_paki_south", "Kapiolani Regional Park South Free Parking Lot (Paki Ave)": "pk_kapiolani_park_paki_south", "몬사라트 애비뉴 무료 노상주차 (Monsarrat Ave Free Curb)": "pk_monsarrat_ave_curb", "Monsarrat Avenue Free Curb Parking (Kapiolani Park Side)": "pk_monsarrat_ave_curb", "카이마나·산수시 비치 칼라카우아 무료 연석주차 (Kaimana / Sans Souci)": "pk_kaimana_sans_souci_kalakaua", "Kaimana Beach (Sans Souci) Kalakaua Ave Unmetered Curb Strip": "pk_kaimana_sans_souci_kalakaua", "마칼레이 비치 파크 무료 주차 (Makalei Beach Park)": "pk_makalei_beach_park", "Makalei Beach Park Free Parking": "pk_makalei_beach_park", "다이아몬드 헤드 비치 파크 무료 주차장 (Diamond Head Beach Park)": "pk_diamond_head_beach_park", "Diamond Head Beach Park Free Parking (Lighthouse Side)": "pk_diamond_head_beach_park", "쿠일레이 절벽·아멜리아 에어하트 전망대 무료 주차장 (Kuilei Cliffs Lookout)": "pk_kuilei_cliffs_amelia_earhart", "Kuilei Cliffs Beach Park & Amelia Earhart Lookout Free Parking": "pk_kuilei_cliffs_amelia_earhart", "KCC 무료 주차장 — 토요 파머스마켓·주말 개방 (KCC Lots C & E)": "pk_kcc_campus_lots", "Kapiolani Community College (KCC) Free Parking": "pk_kcc_campus_lots", "와이키키-카파훌루 공공도서관 무료 주차장 (Waikiki-Kapahulu Library)": "pk_waikiki_kapahulu_library", "Waikiki-Kapahulu Public Library Free Parking Lot": "pk_waikiki_kapahulu_library", "알라와이 커뮤니티 공원 무료 주차장 (Ala Wai Community Park)": "pk_ala_wai_community_park", "Ala Wai Community Park Free Parking Lot": "pk_ala_wai_community_park", "파키 커뮤니티 공원 무료 주차 (Paki Community Park)": "pk_paki_community_park", "Paki Community Park Free Parking (Leahi Ave)": "pk_paki_community_park", "크레인 커뮤니티 공원 무료 주차 (Crane Community Park)": "pk_crane_community_park", "Crane Community Park Free Parking (Kapahulu)": "pk_crane_community_park", "알라모아나 리저널 파크 메인 무료 주차장 (Ala Moana Regional Park)": "pk_ala_moana_park", "Ala Moana Regional Park Main Lots": "pk_ala_moana_park", "매직 아일랜드 무료 주차장 (Magic Island Parking Lot)": "pk_magic_island_free", "Magic Island Parking Lot (Ala Moana Regional Park East)": "pk_magic_island_free", "케왈로 베이슨 공원 무료 주차장 (Kewalo Basin Park)": "pk_kewalo_basin_park", "Kewalo Basin Park Parking Lot": "pk_kewalo_basin_park", "카카아코 워터프론트 공원 무료 주차장 (Kakaako Waterfront Park)": "pk_kakaako_waterfront", "Kakaako Waterfront Park Parking Lot": "pk_kakaako_waterfront", "프랭크 F. 파시 시립 주차장 / 호놀룰루 시청 (Frank F. Fasi Municipal Garage)": "pk_fasi_municipal", "Frank F. Fasi Municipal Parking Garage (Civic Center)": "pk_fasi_municipal", "태평양 국립묘지 / 펀치볼 무료 주차장 (Punchbowl National Cemetery)": "pk_punchbowl_cemetery", "National Memorial Cemetery of the Pacific (Punchbowl)": "pk_punchbowl_cemetery", "포스터 보태니컬 가든 무료 주차장 (Foster Botanical Garden)": "pk_foster_botanical", "Foster Botanical Garden Visitor Parking Lot": "pk_foster_botanical", "릴리우오칼라니 보태니컬 가든 무료 주차장 (Liliuokalani Botanical Garden)": "pk_liliuokalani_garden", "Liliuokalani Botanical Garden Parking Lot": "pk_liliuokalani_garden", "마우나 알라 왕실 묘역 무료 주차장 (Royal Mausoleum / Mauna Ala)": "pk_royal_mausoleum", "Royal Mausoleum State Monument (Mauna Ala)": "pk_royal_mausoleum", "누우아누 밸리 공원 무료 주차장 (Nuuanu Valley Park)": "pk_nuuanu_valley_park", "Nuuanu Valley Park Parking Lot": "pk_nuuanu_valley_park", "샌드 아일랜드 주립 휴양지 무료 주차장 (Sand Island SRA)": "pk_sand_island_sra", "Sand Island State Recreation Area": "pk_sand_island_sra", "케에히 라군 비치 공원 무료 주차장 (Keʻehi Lagoon Beach Park)": "pk_keehi_lagoon_park", "Ke'ehi Lagoon Beach Park": "pk_keehi_lagoon_park", "와이알라에 비치 파크 무료 주차장 (Waialae Beach Park)": "pk_waialae_beach_park", "Waialae Beach Park": "pk_waialae_beach_park", "카할라 비치 후나카이 스트리트 무료 노상주차 (Kahala / Hunakai Access)": "pk_kahala_hunakai_access", "Kahala Beach - Hunakai St Beach Access": "pk_kahala_hunakai_access", "카할라 비치 푸에오 스트리트 무료 노상주차 (Kahala / Pueo Access)": "pk_kahala_pueo_access", "Kahala Beach - Pueo St Beach Access": "pk_kahala_pueo_access", "카할라 몰 무료 주차장 (Kahala Mall)": "pk_kahala_mall", "Kahala Mall": "pk_kahala_mall", "와일루페 비치 파크 무료 주차장 (Wailupe Beach Park)": "pk_wailupe_beach_park", "Wailupe Beach Park": "pk_wailupe_beach_park", "카와이쿠이 비치 파크 무료 주차장 (Kawaikui Beach Park)": "pk_kawaikui_beach_park", "Kawaikui Beach Park": "pk_kawaikui_beach_park", "쿨리오우오우 비치 파크 무료 주차장 (Kuliouou Beach Park)": "pk_kuliouou_beach_park", "Kuliouou Beach Park": "pk_kuliouou_beach_park", "쿨리오우오우 릿지 트레일헤드 무료 노상주차 (Kuliouou Ridge)": "pk_kuliouou_ridge_trailhead", "Kuliouou Ridge Trailhead": "pk_kuliouou_ridge_trailhead", "마우날루아 베이 비치 파크 무료 주차장 (Maunalua Bay)": "pk_maunalua_bay_beach_park", "Maunalua Bay Beach Park": "pk_maunalua_bay_beach_park", "하와이 카이 타운 센터 무료 주차장 (Hawaii Kai Towne Center)": "pk_hawaii_kai_towne_center", "Hawaii Kai Towne Center": "pk_hawaii_kai_towne_center", "코코 마리나 센터 무료 주차장 (Koko Marina Center)": "pk_koko_marina_center", "Koko Marina Center": "pk_koko_marina_center", "코코 헤드 디스트릭트 파크 / 트레일헤드 무료 주차장 (Koko Head)": "pk_koko_head_district_park", "Koko Head District Park (Koko Crater Railway Trailhead)": "pk_koko_head_district_park", "코코 크레이터 식물원 무료 주차장 (Koko Crater Botanical Garden)": "pk_koko_crater_botanical_garden", "Koko Crater Botanical Garden": "pk_koko_crater_botanical_garden", "코코 카이 미니 비치 파크 / 차이나 월스 무료 노상 (China Walls)": "pk_koko_kai_china_walls", "Koko Kai Mini Beach Park (China Walls)": "pk_koko_kai_china_walls", "스피팅 케이브 / 포트록 무료 노상 (Spitting Cave)": "pk_spitting_cave_portlock", "Spitting Cave (Portlock Public Access)": "pk_spitting_cave_portlock", "라나이 전망대 무료 주차장 (Lanai Lookout)": "pk_lanai_lookout", "Lanai Lookout": "pk_lanai_lookout", "할로나 블로우홀 전망대 무료 주차장 (Halona Blowhole Lookout)": "pk_halona_blowhole", "Halona Blowhole Lookout": "pk_halona_blowhole", "샌디 비치 파크 무료 주차장 (Sandy Beach Park)": "pk_sandy_beach_park", "Sandy Beach Park": "pk_sandy_beach_park", "와와말루 비치 파크 무료 주차장 (Wawamalu Beach Park)": "pk_wawamalu_beach_park", "Wawamalu Beach Park": "pk_wawamalu_beach_park", "칼라마 밸리 / 퀸스 비치 · 카이위 남측 트레일헤드 (Queen's Beach)": "pk_queens_beach_kalama_trailhead", "Kalama Valley / Queen's Beach (Kaiwi South Trailhead)": "pk_queens_beach_kalama_trailhead", "마카푸우 등대 트레일 무료 주차장 (Makapuʻu Lighthouse Trailhead)": "pk_makapuu_lighthouse", "Makapuu Point Lighthouse Trailhead Parking (Kaiwi State Scenic Shoreline)": "pk_makapuu_lighthouse", "마카푸우 전망대 무료 주차장 (Makapuʻu Lookout)": "pk_makapuu_lookout", "Makapuu Lookout Parking Lot": "pk_makapuu_lookout", "마카푸우 비치 파크 무료 주차장 (Makapuʻu Beach Park)": "pk_makapuu_beach", "Makapuu Beach Park Parking": "pk_makapuu_beach", "카우포 비치 파크 무료 주차장 (Kaupō Beach Park)": "pk_kaupo_beach", "Kaupo Beach Park Parking": "pk_kaupo_beach", "카이오나 비치 파크 무료 주차장 (Kaiona Beach Park)": "pk_kaiona_beach", "Kaiona Beach Park Parking": "pk_kaiona_beach", "와이마날로 비치 파크 무료 주차장 (Waimānalo Beach Park)": "pk_waimanalo_beach", "Waimanalo Beach Park Parking": "pk_waimanalo_beach", "와이마날로 디스트릭트 파크 무료 주차장 (Waimānalo District Park)": "pk_waimanalo_district", "Waimanalo District Park Parking": "pk_waimanalo_district", "와이마날로 베이 / 셔우드 포레스트 무료 주차장 (Hūnānāniho)": "pk_waimanalo_bay_sherwood", "Waimanalo Bay Beach Park (Sherwood Forest) Parking": "pk_waimanalo_bay_sherwood", "벨로우즈 필드 비치 파크 무료 주차장 (Bellows Field Beach Park)": "pk_bellows_field", "Bellows Field Beach Park Public Parking": "pk_bellows_field", "카일루아 비치 파크 메인 무료 주차장 (Kailua Beach Park Main Lot)": "pk_kailua_beach_parking", "Kailua Beach Park Main Parking Lot": "pk_kailua_beach_parking", "카일루아 비치 보트 램프 무료 주차장 — 라니카이 합법 거점 (Boat Ramp Lot)": "pk_kailua_beach_boat_ramp", "Kailua Beach Park Boat Ramp Parking Lot": "pk_kailua_beach_boat_ramp", "칼라마 비치 파크 무료 주차장 (Kalama Beach Park)": "pk_kalama_beach", "Kalama Beach Park Parking": "pk_kalama_beach", "카일루아 디스트릭트 파크 무료 주차장 (Kailua District Park)": "pk_kailua_district_park", "Kailua District Park Parking": "pk_kailua_district_park", "울루포 헤이아우 사적지 무료 주차장 (Ulupō Heiau / Windward YMCA)": "pk_ulupo_heiau", "Ulupo Heiau State Historic Site (Windward YMCA) Parking": "pk_ulupo_heiau", "카와이누이 습지 트레일 / 카하 파크 무료 주차장 (Kawai Nui Park)": "pk_kawainui_marsh_kaha", "Kawainui Marsh Trailhead (Kaha Park) Parking": "pk_kawainui_marsh_kaha", "마우나윌리 데몬스트레이션 트레일헤드 무료 주차 (Maunawili Trailhead)": "pk_maunawili_demo_trailhead", "Maunawili Demonstration Trailhead Parking (Pali Hwy Hairpin)": "pk_maunawili_demo_trailhead", "호오말루히아 식물원 무료 주차장 (Hoʻomaluhia Botanical Garden)": "pk_hoomaluhia_botanical_garden", "Hoʻomaluhia Botanical Garden": "pk_hoomaluhia_botanical_garden", "카네오헤 비치 파크 무료 주차장 (Kāneʻohe Beach Park)": "pk_kaneohe_beach_park", "Kāneʻohe Beach Park": "pk_kaneohe_beach_park", "헤이아 주립공원 무료 주차장 (Heʻeia State Park)": "pk_heeia_state_park", "Heʻeia State Park": "pk_heeia_state_park", "헤이아 케아 소형 보트 항구 무료 주차장 (Heʻeia Kea Harbor)": "pk_heeia_kea_harbor", "Heʻeia Kea Small Boat Harbor": "pk_heeia_kea_harbor", "카할루우 리저널 파크 무료 주차장 (Kahaluʻu Regional Park)": "pk_kahaluu_regional_park", "Kahaluʻu Regional Park": "pk_kahaluu_regional_park", "래나니 비치 파크 무료 주차장 (Laenani Beach Park)": "pk_laenani_beach_park", "Laenani Beach Park": "pk_laenani_beach_park", "와이아홀레 비치 파크 무료 주차장 (Waiāhole Beach Park)": "pk_waiahole_beach_park", "Waiāhole Beach Park": "pk_waiahole_beach_park", "트로피컬 팜스 마카다미아 넛 무료 주차장 (Tropical Farms)": "pk_tropical_farms_macadamia", "Tropical Farms Macadamia Nuts": "pk_tropical_farms_macadamia", "쿠알로아 리저널 파크 / 모자섬 무료 주차장 (Kualoa Regional Park)": "pk_kualoa_regional_park", "Kualoa Regional Park": "pk_kualoa_regional_park", "칼라에오이오 비치 파크 무료 갓길 주차 (Kalaeʻōʻio Beach Park)": "pk_kalaeoio_beach_park", "Kalaeʻōʻio Beach Park": "pk_kalaeoio_beach_park", "카아와 비치 파크 무료 주차장 (Kaʻaʻawa Beach Park)": "pk_kaaawa_beach_park", "Kaʻaʻawa Beach Park": "pk_kaaawa_beach_park", "스완지 비치 파크 무료 주차장 (Swanzy Beach Park)": "pk_swanzy_beach_park", "Swanzy Beach Park": "pk_swanzy_beach_park", "카하나 베이 주립공원 무료 주차장 (Ahupuaʻa ʻO Kahana State Park)": "pk_kahana_bay_state_park", "Ahupuaʻa ʻO Kahana State Park (Kahana Bay)": "pk_kahana_bay_state_park", "푸나루우 비치 파크 무료 주차장 (Punaluʻu Beach Park)": "pk_punaluu_beach_park", "Punaluʻu Beach Park": "pk_punaluu_beach_park", "하우울라 비치 파크 무료 주차장 (Hauʻula Beach Park)": "pk_hauula_beach_park", "Hauʻula Beach Park": "pk_hauula_beach_park", "코콜롤리오 비치 파크 무료 주차장 (Kokololio Beach Park)": "pk_kokololio_beach_park", "Kokololio Beach Park Parking": "pk_kokololio_beach_park", "라이에 비치 / 파운더스 비치 무료 주차장 (Pounders Beach)": "pk_laie_beach_pounders", "Laie Beach Park (Pounders Beach) Parking": "pk_laie_beach_pounders", "폴리네시안 문화센터 / 후킬라우 마켓 무료 주차장 (PCC)": "pk_polynesian_cultural_center", "Polynesian Cultural Center & Hukilau Marketplace Free Parking": "pk_polynesian_cultural_center", "라이에 포인트 주립 전망대 무료 주차장 (Laie Point)": "pk_laie_point_wayside", "Laie Point State Wayside Parking": "pk_laie_point_wayside", "후킬라우 비치 파크 무료 주차장 (Hukilau Beach Park)": "pk_hukilau_beach_park", "Hukilau Beach Park Parking": "pk_hukilau_beach_park", "말라에카하나 주립 휴양지 남쪽·칼라나이 포인트 무료 주차장 (Malaekahana South)": "pk_malaekahana_kalanai", "Malaekahana State Recreation Area (Kalanai Point / South) Parking": "pk_malaekahana_kalanai", "카후쿠 슈가 밀 / 푸드트럭 단지 무료 주차장 (Kahuku Sugar Mill)": "pk_kahuku_sugar_mill", "Kahuku Sugar Mill & Food Trucks Parking": "pk_kahuku_sugar_mill", "카후쿠 골프 코스 해변 접근 무료 주차장 (Kahuku Golf Course)": "pk_kahuku_golf_course", "Kahuku Golf Course Public Parking (Beach Access)": "pk_kahuku_golf_course", "터틀 베이 / 쿠일리마 코브 공용 해변 무료 주차장 (Turtle Bay Beach Access)": "pk_turtle_bay_public_beach", "Turtle Bay / Kuilima Cove Public Beach Access Parking": "pk_turtle_bay_public_beach", "카웰라 베이 공용 해변 무료 주차 (Kawela Bay Public Access)": "pk_kawela_bay_public_access", "Kawela Bay Public Beach Access Parking": "pk_kawela_bay_public_access", "선셋 비치 서포트 파크 무료 주차장 (Sunset Beach Support Park)": "pk_sunset_beach_support", "Sunset Beach Support Park Parking": "pk_sunset_beach_support", "에후카이 비치 / 반자이 파이프라인 무료 주차장 (Ehukai Beach Park)": "pk_ehukai_beach_park", "Ehukai Beach Park Parking": "pk_ehukai_beach_park", "선셋 비치 네이버후드 파크 / 에후카이 필박스 무료 주차장": "pk_sunset_beach_neighborhood_park", "Sunset Beach Neighborhood Park": "pk_sunset_beach_neighborhood_park", "푸푸케아 비치 · 샤크스 코브 무료 주차장 (Shark's Cove)": "pk_pupukea_sharks_cove", "Pupukea Beach Park (Shark's Cove Lot)": "pk_pupukea_sharks_cove", "푸푸케아 비치 · 쓰리 테이블스 무료 주차장 (Three Tables)": "pk_pupukea_three_tables", "Pupukea Beach Park (Three Tables Lot)": "pk_pupukea_three_tables", "푸우 오 마후카 헤이아우 주립 사적지 무료 주차장 (Puʻu O Mahuka)": "pk_puu_o_mahuka_heiau", "Puu O Mahuka Heiau State Historic Site Parking": "pk_puu_o_mahuka_heiau", "와이메아 베이 비치 파크 무료 주차장 (Waimea Bay)": "pk_waimea_bay_beach_park", "Waimea Bay Beach Park Parking": "pk_waimea_bay_beach_park", "천스 리프 무료 노상 주차 구역 (Chun's Reef)": "pk_chuns_reef_roadside", "Chun's Reef Roadside Public Parking": "pk_chuns_reef_roadside", "라니아케아 비치 / 터틀 비치 무료 공영 주차장 (Laniakea Beach)": "pk_laniakea_beach_parking", "Laniakea Beach Public Parking": "pk_laniakea_beach_parking", "파파일로아 비치 퍼블릭 액세스 무료 노상 (Papaʻiloa Beach)": "pk_papailoa_beach_access", "Papailoa Beach Public Access Street Parking": "pk_papailoa_beach_access", "할레이와 비치 파크 무료 주차장 (Haleiwa Beach Park)": "pk_haleiwa_beach_park", "Haleiwa Beach Park": "pk_haleiwa_beach_park", "푸아에나 포인트 비치 파크 무료 주차장 (Puaena Point)": "pk_puaena_point_beach_park", "Puaena Point Beach Park": "pk_puaena_point_beach_park", "할레이와 알리이 비치 파크 무료 주차장 (Haleiwa Alii Beach)": "pk_haleiwa_alii_beach_park", "Haleiwa Alii Beach Park": "pk_haleiwa_alii_beach_park", "할레이와 스몰 보트 하버 무료 주차장 (Haleiwa Boat Harbor)": "pk_haleiwa_small_boat_harbor", "Haleiwa Small Boat Harbor": "pk_haleiwa_small_boat_harbor", "할레이와 스토어 랏츠 무료 주차장 (Haleiwa Store Lots)": "pk_haleiwa_store_lots", "Haleiwa Store Lots": "pk_haleiwa_store_lots", "할레이와 타운 센터 무료 주차장 (Haleiwa Town Center)": "pk_haleiwa_town_center", "Haleiwa Town Center": "pk_haleiwa_town_center", "노스쇼어 마켓플레이스 무료 주차장 (North Shore Marketplace)": "pk_north_shore_marketplace", "North Shore Marketplace": "pk_north_shore_marketplace", "카이아카 베이 비치 파크 무료 주차장 (Kaiaka Bay Beach Park)": "pk_kaiaka_bay_beach_park", "Kaiaka Bay Beach Park": "pk_kaiaka_bay_beach_park", "올드 와이알루아 슈가 밀 무료 주차장 (Old Waialua Sugar Mill)": "pk_old_waialua_sugar_mill", "Old Waialua Sugar Mill": "pk_old_waialua_sugar_mill", "와이알루아 디스트릭트 파크 무료 주차장 (Waialua District Park)": "pk_waialua_district_park", "Waialua District Park": "pk_waialua_district_park", "아웨오웨오 비치 파크 무료 노상 주차 (Aweoweo Beach Park)": "pk_aweoweo_beach_park", "Aweoweo Beach Park": "pk_aweoweo_beach_park", "모쿨레이아 비치 파크 무료 주차장 (Mokuleia Beach Park)": "pk_mokuleia_beach_park", "Mokuleia Beach Park": "pk_mokuleia_beach_park", "모쿨레이아 아미 비치 무료 노상 주차 (Mokuleia Army Beach)": "pk_mokuleia_army_beach", "Mokuleia Army Beach / Dillingham Airfield Beach Access": "pk_mokuleia_army_beach", "카에나 포인트 주립공원 북부 트레일헤드 무료 주차장 (Kaena Point North)": "pk_kaena_point_north_trailhead", "Kaena Point State Park (Mokuleia Trailhead Parking)": "pk_kaena_point_north_trailhead", "케아이와 헤이아우 주립 휴양지 무료 주차장 (Keaiwa Heiau / Aiea Loop)": "pk_keaiwa_heiau", "Keaiwa Heiau State Recreation Area (Aiea Loop Trail)": "pk_keaiwa_heiau", "아이에아 베이 주립 휴양지 무료 주차장 (Aiea Bay SRA)": "pk_aiea_bay_sra", "Aiea Bay State Recreation Area": "pk_aiea_bay_sra", "닐 S. 블레이즈델 파크 무료 주차장 (Neal S. Blaisdell Park)": "pk_blaisdell_park", "Neal S. Blaisdell Park (Pearl Harbor Bike Path)": "pk_blaisdell_park", "할라와 스카이라인 환승주차장 무료 (Halawa Skyline Park & Ride)": "pk_halawa_skyline_pr", "Halawa (Aloha Stadium) Skyline Station Park & Ride": "pk_halawa_skyline_pr", "펄리지 센터 무료 주차장 (Pearlridge Center)": "pk_pearlridge_center", "Pearlridge Center": "pk_pearlridge_center", "펄 하이랜즈 센터 무료 주차장 (Pearl Highlands Center)": "pk_pearl_highlands", "Pearl Highlands Center": "pk_pearl_highlands", "와이피오 페닌슐라 사커 콤플렉스 무료 주차장 (Waipio Soccer)": "pk_waipio_soccer", "Waipio Peninsula Soccer Complex": "pk_waipio_soccer", "센트럴 오아후 리저널 파크 무료 주차장 (CORP)": "pk_central_oahu_regional_park", "Patsy T. Mink Central Oahu Regional Park (CORP)": "pk_central_oahu_regional_park", "와이켈레 프리미엄 아울렛 무료 주차장 (Waikele Outlets)": "pk_waikele_outlets", "Waikele Premium Outlets": "pk_waikele_outlets", "하와이 플랜테이션 빌리지 무료 주차장 (Plantation Village)": "pk_hawaiis_plantation_village", "Hawaii's Plantation Village": "pk_hawaiis_plantation_village", "밀릴라니 디스트릿 파크 무료 주차장 (Mililani District Park)": "pk_mililani_district_park", "Mililani District Park": "pk_mililani_district_park", "와히아와 보태니컬 가든 무료 주차장 (Wahiawa Botanical Garden)": "pk_wahiawa_botanical_garden", "Wahiawa Botanical Garden": "pk_wahiawa_botanical_garden", "와히아와 프레시워터 주립 휴양지 무료 주차장 (Lake Wilson)": "pk_wahiawa_freshwater_sra", "Wahiawa Freshwater State Recreation Area": "pk_wahiawa_freshwater_sra", "돌 플랜테이션 무료 주차장 (Dole Plantation)": "pk_dole_plantation", "Dole Plantation": "pk_dole_plantation", "그린 월드 커피 팜 무료 주차장 (Green World Coffee Farm)": "pk_green_world_coffee", "Green World Coffee Farm": "pk_green_world_coffee", "푸울로아 비치 파크 무료 주차장 (Puʻuloa Beach Park)": "pk_puuloa", "Puʻuloa Beach Park": "pk_puuloa", "에바 비치 커뮤니티 파크 무료 주차장 (ʻEwa Beach Park)": "pk_ewa_beach", "ʻEwa Beach Community Park": "pk_ewa_beach", "오네울라 비치 / 하우 부시 무료 주차장 (Oneʻula / Hau Bush)": "pk_oneula", "Oneʻula Beach Park (Hau Bush)": "pk_oneula", "화이트 플레인스 비치 무료 주차장 (White Plains Beach)": "pk_white_plains", "White Plains Beach": "pk_white_plains", "바버스 포인트 비치 파크 무료 주차장 (Barbers Point)": "pk_barbers_point", "Barbers Point Beach Park": "pk_barbers_point", "코올리나 라군 1 무료 퍼블릭 주차장 (Ko Olina Lagoon 1 – Koholā)": "pk_koolina_lagoon1", "Ko Olina Lagoon 1 (Koholā) Public Beach Access Parking": "pk_koolina_lagoon1", "코올리나 라군 2 무료 퍼블릭 주차장 (Ko Olina Lagoon 2 – Honu)": "pk_koolina_lagoon2", "Ko Olina Lagoon 2 (Honu) Public Beach Access Parking": "pk_koolina_lagoon2", "코올리나 라군 3 무료 퍼블릭 주차장 (Ko Olina Lagoon 3 – Naiʻa)": "pk_koolina_lagoon3", "Ko Olina Lagoon 3 (Naiʻa) Public Beach Access Parking": "pk_koolina_lagoon3", "코올리나 라군 4 대형 무료 퍼블릭 주차장 (Ko Olina Lagoon 4 – Ulua)": "pk_koolina_lagoon4", "Ko Olina Lagoon 4 (Ulua) Public Beach Access Parking": "pk_koolina_lagoon4", "카헤 포인트 / 일렉트릭 비치 무료 주차장 (Electric Beach)": "pk_kahe_point", "Kahe Point Beach Park (Electric Beach)": "pk_kahe_point", "트랙스 비치 파크 무료 주차장 (Tracks Beach Park)": "pk_tracks", "Tracks Beach Park": "pk_tracks", "나나쿨리 비치 파크 무료 주차장 (Nānākuli Beach Park)": "pk_nanakuli", "Nānākuli Beach Park (Kalanianaʻole Beach Park)": "pk_nanakuli", "울레하와 비치 파크 무료 주차장 (Ulehawa Beach Park)": "pk_ulehawa", "Ulehawa Beach Park": "pk_ulehawa", "마일리 비치 파크 무료 주차장 (Māʻili Beach Park)": "pk_maili", "Māʻili Beach Park": "pk_maili", "루아루알레이 비치 파크 무료 주차장 (Lualualei Beach Park)": "pk_lualualei", "Lualualei Beach Park": "pk_lualualei", "포카이 베이 비치 파크 무료 주차장 (Pōkaʻī Bay Beach Park)": "pk_pokai_bay", "Pōkaʻī Bay Beach Park": "pk_pokai_bay", "와이아나에 스몰 보트 하버 무료 주차장 (Waiʻanae Boat Harbor)": "pk_waianae_harbor", "Waiʻanae Small Boat Harbor": "pk_waianae_harbor", "마카하 비치 파크 무료 주차장 (Mākaha Beach Park)": "pk_makaha", "Mākaha Beach Park": "pk_makaha", "케아아우 비치 파크 무료 주차장 (Keaʻau Beach Park)": "pk_keaau", "Keaʻau Beach Park": "pk_keaau", "요코하마 베이 / 카에나 포인트 서쪽 무료 주차장 (Yokohama Bay)": "pk_yokohama_kaena", "Yokohama Bay / Kaʻena Point State Park (West Side)": "pk_yokohama_kaena", "와일라나 주차장": "pk_wailana_garage", "Wailana Garage": "pk_wailana_garage", "알라와이 소형 보트 하버": "pk_ala_wai_harbor_free", "알라와이 보트 하버": "pk_ala_wai_harbor_free", "매직 아일랜드 무료 주차장": "pk_magic_island_free", "코올리나 라군 4 무료 주차장": "pk_koolina_lagoon4"};
  const places = Object.assign({}, D.places);
  const aliases = Object.assign({}, D.aliases || {});
  Object.keys(NEW_PLACES).forEach((k) => {
    places[k] = NEW_PLACES[k];
  });
  if (places.mk_alamoana_magic) {
    places.mk_alamoana_magic = Object.assign({}, places.mk_alamoana_magic, {
      parkingTier: 'validated',
      fee: '쇼핑객 전용 무료 (10시 개장 · 비쇼핑객 LPR 최대 $150 단속 주의 / 공원 무료는 매직 아일랜드 이용)'
    });
  }
  if (places.mart_walmart_keeamoku) {
    places.mart_walmart_keeamoku = Object.assign({}, places.mart_walmart_keeamoku, {
      parkingTier: 'validated',
      tip: '기념품·과자·생필품 최저가 (12/25 휴무) · ⚠️ LPR 3시간 무료 제한(초과 시 $20–$48 벌금)'
    });
  }
  if (places.mart_don_quijote) {
    places.mart_don_quijote = Object.assign({}, places.mart_don_quijote, {
      parkingTier: 'validated',
      tip: '12/25 성탄절 08–22시 정상 영업! 매장 이용객 전용 무료(비쇼핑객 견인 주의)'
    });
  }
  Object.keys(NEW_ALIASES).forEach((a) => {
    aliases[a] = NEW_ALIASES[a];
  });
  window.HAWAII_MAP_DATA = Object.freeze(Object.assign({}, D, { places, aliases }));
})();
/* ALOHA_V140_OAHU_FREE_PARKING_END */
