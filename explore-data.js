// 하와이 가족 여행 2026 — 탐험 탭 전용 확장 데이터 & 갤러리 라이트박스 (v22)
// 기존 tips-data.js의 맛집·운전·안전·숙소·영어카드·준비물 데이터를 그대로 유지하면서
// 탐험 29곳(학회 10 + 가족 코스 15 + 12월 행사 4)의 공식 상세 정보와 검증된 사진 275장(항목당 8–10장)을 제공합니다.
(function () {
  const M = 'https://www.google.com/maps/search/?api=1&query=';
  const W = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
  if (!window.TIPS_DATA) window.TIPS_DATA = {};

  window.TIPS_DATA.momKids = [
    {
      title: "쿠히오 비치 방파제 (Kuhio Beach)",
      "expTags": ["비치·공원"], stroller: true, indoor: false,
      badge: "숙소 도보 9분 · 무료",
      hours: "매일 05:00–24:00 (연중무휴 · 12/25 개방)",
      fee: "전 연령 무료 (비치체어·파라솔 대여 별도)",
      img: W + "Kuhio_Beach_Park.jpg?width=800",
      imgQuery: "Kuhio Beach Park Waikiki Wall Oahu Hawaii",
      officialUrl: "https://www.honolulu.gov/dpr/dpr-news/kuhio-beach-park-closure-hours-modified-for-consistency-with-nearby-park/",
      review: "숙소에서 가장 가까운 해변이자 콘크리트 방파제가 파도를 막아주어 만 2세·5세 아이와 파도 걱정 없이 물놀이·모래놀이하기 최고의 스폿입니다.",
      mapUrl: M + "Kuhio+Beach+Park+Waikiki",
      bullets: [
        "콘크리트 방파제(쿠히오 폰드) 안쪽은 수심이 얕고 잔잔해 유아 물놀이 최상",
        "숙소(Aston Waikiki Sunset)에서 평탄한 보행로로 도보 9–10분(약 0.4마일)",
        "바로 옆 듀크 카하나모쿠 동상·카파에마후 치유의 돌 포토타임 연계 가능",
        "매주 토요일 18:30–19:30 쿠히오 비치 훌라 마운드 무료 훌라 공연",
      ],
      details: [
        "운영시간·휴무: 매일 05:00–24:00 개방(자정–05:00 야간 폐쇄), 12월 크리스마스 포함 연중무휴입니다.",
        "이동·주차: 숙소에서 도보 이동이 가장 편합니다. 차량 이용 시 인근 호놀룰루 동물원 주차장(시간당 $1.50, 최대 4시간) 이용 가능합니다.",
        "유모차·그늘: 칼라카우아 애비뉴 해변 산책로는 평탄해 방파제 앞까지 유모차 진입이 수월합니다. 백사장 그늘이 적으므로 야자수 잔디 구역이나 휴대용 우산·그늘막을 권장합니다.",
        "편의시설: 공원 내 무료 공중화장실과 야외 담수 샤워기가 완비되어 있으며, 숙소 4층에서 무료 대여한 비치타월을 챙겨 가면 좋습니다.",
        "추천 시간대: 오전 07:00–09:30이 햇볕이 부드럽고 인파가 적어 아이들과 놀기 가장 쾌적합니다. 물놀이 후 도보 3분 알로힐라니 오셔나리움(10:30 먹이주기)으로 이어가면 완벽합니다.",
      ],
      gallery: [
        { src: W + "Kuhio_Beach_Park.jpg?width=800", cap: "쿠히오 비치 파크 해변과 산책로 전경" },
        { src: W + "Kuhio_Beach_Honolulu_(2).jpg?width=800", cap: "맑은 날의 쿠히오 비치 해안가" },
        { src: "https://www.honolulu.gov/dpr/wp-content/uploads/sites/34/2024/07/144302.jpg", cap: "호놀룰루 공원국 공식 쿠히오 비치 파크 풍경" },
        { src: "https://thishawaiilife.com/wp-content/uploads/2022/08/Kuhio-beach-Waikiki-1.jpg", cap: "파도가 잔잔한 쿠히오 비치 방파제 안쪽 수영 구역" },
        { src: "https://seatern.uk/wp-content/uploads/2020/10/Oahu-012-tray1-slide06.jpg", cap: "와이키키 월(방파제)과 쿠히오 비치 해안" },
        { src: W + "Waikiki_Beach_Honolulu._(13980768719).jpg?width=800", cap: "쿠히오 비치 인근 듀크 카하나모쿠 동상과 와이키키 해변" },
        { src: "https://d2exd72xrrp1s7.cloudfront.net/www/000/1k6/gb/gbqwfnhrtc0b1454a6wm56spm4bgd5fj6-uhi54634720/0?width=2880&crop=false&q=80", cap: "꽃 레이가 걸린 듀크 카하나모쿠 동상" },
        { src: W + "Hawaiian_Hula%2C_Waikiki_Beach%2C_Honolulu%2C_Hawaii%2C_USA2.jpg?width=800", cap: "와이키키 해변의 하와이 전통 훌라 공연" },
        { src: W + "Waikiki_Beach_Honolulu._(53114898286).jpg?width=800", cap: "와이키키 해변과 리조트 스카이라인" },
        { src: W + "Waikiki_beach_from_Diamond_Head_crater%2C_Oahu%2C_Hawaii_-_panoramio.jpg?width=800", cap: "다이아몬드 헤드에서 내려다본 쿠히오·와이키키 해변" },
      ],
    },
    {
      title: "힐튼 듀크 카하나모쿠 라군",
      "expTags": ["비치·공원"], stroller: true, indoor: false,
      badge: "파도 없는 인공 라군 · 무료",
      hours: "연중무휴 상시 개방 (인접 비치 공원 05:00–22:00)",
      fee: "라군·해변 전 연령 무료 (비투숙객 개방)",
      img: W + "Duke_Kahanamoku_Lagoon_in_Waikiki_(21987935366).jpg?width=800",
      imgQuery: "Duke Kahanamoku Lagoon Hilton Hawaiian Village Waikiki",
      officialUrl: "https://hiltonhawaiianvillage.com/resort-information/",
      review: "파도가 전혀 없는 5에이커 인공 해수 라군으로, 만 2세 아이의 첫 바다 물놀이 장소로 가장 안전하며 아빠 학회 장소(힐튼)와 바로 붙어 있어 합류 동선도 완벽합니다.",
      mapUrl: M + "Duke+Kahanamoku+Lagoon+Hilton+Hawaiian+Village",
      bullets: [
        "파도가 전혀 없고 수심이 완만해 만 2세·5세 유아 물놀이에 최적",
        "아빠 학회(IEEE CDC) 개최지 힐튼 하와이안 빌리지 바로 앞이라 점심·퇴근 합류 편리",
        "비투숙객도 라군·해변·리조트 내 화장실 및 카페 자유롭게 이용 가능",
        "매주 금요일 19:45 불꽃놀이가 바로 위에서 터지는 최고의 관람 명당",
      ],
      details: [
        "운영·요금: 라군과 앞 해변은 비투숙객에게도 100% 무료 개방됩니다(단, 호텔 수영장과 투숙객 전용 선베드는 이용 불가, 패들보드·수상자전거 대여는 현장 유료).",
        "이동·주차: 숙소에서 도보 약 35분(1.6마일)으로 아이 동반 도보는 길므로 우버/리프트(Diamond Head Tower Porte Cochere 하차)나 버스를 추천합니다. 힐튼 주차장은 셀프 $72.25/일로 비싸므로 차량 이용 시 포트 드루시/할레 코아 주차장 활용이 유리합니다.",
        "유모차·그늘: 라군 둘레 전체가 평탄한 산책로로 연결되어 유모차 이동이 매우 편하고, 주변 잔디밭과 야자수 그늘에 돗자리를 펴기 좋습니다.",
        "준비물 팁: 라군 바닥 모래가 단단히 다져진 구간이 있어 아쿠아슈즈를 신기면 편합니다. 수질이 가장 맑고 한적한 오전 시간대 방문을 추천합니다.",
        "연계 코스: 물놀이 후 리조트 내 레인보우 바자(Rainbow Bazaar) 상점가 산책이나 도보 5분 거리 포트 드루시 공원·미 육군 박물관과 묶기 좋습니다.",
      ],
      gallery: [
        { src: W + "Duke_Kahanamoku_Lagoon_in_Waikiki_(21987935366).jpg?width=800", cap: "파도 없이 잔잔한 듀크 카하나모쿠 라군 전경" },
        { src: W + "DukesLagoon4.jpg?width=800", cap: "레인보우 타워가 보이는 듀크 라군 북쪽 뷰" },
        { src: W + "DukesLagoon1.jpg?width=800", cap: "바다 쪽으로 펼쳐진 듀크 라군 남쪽 뷰" },
        { src: W + "Hilton_Waikiki_Hawaii._(16545672009).jpg?width=800", cap: "힐튼 하와이안 빌리지 앞 라군과 백사장" },
        { src: "https://assets.hiltonstatic.com/images/c_fill,w_1920,h_1080,q_70,f_auto,g_auto/v1645552073/dx/wp/hnlhvhh-hilton-hawaiian-village-waikiki-beach-resort/media-library/HNLHVHH_AerialSunset-1/HNLHVHH_AerialSunset-1.jpg?_i=AA", cap: "노을 지는 힐튼 하와이안 빌리지와 라군 항공뷰" },
        { src: "https://hiltonhawaiianvillage.com/wp-content/uploads/2025/07/hero-rainbow-tower-lagoon-768x338.jpg", cap: "레인보우 타워와 듀크 카하나모쿠 라군 공식 이미지" },
        { src: W + "Hilton_Hawaiian_Village.jpg?width=800", cap: "힐튼 하와이안 빌리지 입구 표지판과 조형물" },
        { src: W + "Rainbow_Tower.jpg?width=800", cap: "무지개 모자이크 벽화가 유명한 레인보우 타워" },
        { src: W + "Hilton_Hawaiian_Village_from_sea%2C_Rainbow_tower_-_panoramio.jpg?width=800", cap: "바다에서 바라본 레인보우 타워와 힐튼 리조트" },
        { src: W + "Grand_Islander_tower_in_the_Hilton_Hawaiian_Village_Waik%C4%ABk%C4%AB_Beach_Resort_02.jpg?width=800", cap: "힐튼 하와이안 빌리지 그랜드 아일랜더 타워" },
      ],
    },
    {
      title: "카피올라니 공원 & 와이키키 센터",
      "expTags": ["비치·공원", "무료공연"], stroller: true, indoor: false,
      badge: "숙소 도보 10–20분 · 무료",
      hours: "매일 05:00–24:00 (연중무휴 · 12/25 개방)",
      fee: "전 연령 무료 (일요 로열 하와이안 밴드 무료)",
      img: W + "Kapiolani_Park.jpg?width=800",
      imgQuery: "Kapiolani Regional Park Waikiki Shell Diamond Head",
      officialUrl: "https://www.honolulu.gov/dpr/kapiolani-regional-park/",
      review: "100년 넘은 대형 반얀트리 그늘 아래 다이아몬드 헤드를 바라보며 아이들이 마음껏 뛰어놀고 피크닉하기 좋은 와이키키 최대 녹지 공원입니다.",
      mapUrl: M + "Kapiolani+Regional+Park+Honolulu",
      bullets: [
        "다이아몬드 헤드 전경과 거대한 반얀트리·몽키포드 그늘이 풍부한 광활한 잔디밭",
        "매주 일요일 오후 카피올라니 밴드스탠드에서 로열 하와이안 밴드 무료 공연",
        "숙소에서 공원 초입(동물원·와이키키 셸 방면) 도보 10–12분, 중심부 도보 20분",
        "카파훌루 거리에서 무스비·포케·말라사다를 포장해 돗자리 피크닉하기 최적",
      ],
      details: [
        "운영시간·요금: 매일 05:00–24:00 개방(12월 공휴일 정상 개방), 입장료와 밴드스탠드 야외 공연 모두 무료입니다.",
        "주차 정보: 차량 이용 시 와이키키 셸(Waikiki Shell) 무료 주차장(Monsarrat Ave 맞은편)이나 호놀룰루 동물원 주차장($1.50/시간, 최대 4시간)을 이용할 수 있습니다.",
        "유모차·화장실: 평탄한 포장 산책로가 공원 전역으로 이어져 유모차 산책에 쾌적합니다. 공원이 넓으므로 밴드스탠드·해변 쪽 공중화장실 위치를 미리 확인해 두면 편합니다.",
        "공연 포인트: 일요일 오후 로열 하와이안 밴드 무료 공연 외에도 와이키키 셸 인근 킬로하나 훌라 쇼(수–일 09:30–10:30) 일정을 함께 즐길 수 있습니다.",
        "연계 코스: 공원 바로 안에 호놀룰루 동물원, 와이키키 아쿠아리움, 카이마나 비치가 모여 있어 유모차로 반나절 묶음 일정을 짜기 좋습니다.",
      ],
      gallery: [
        { src: W + "Kapiolani_Park.jpg?width=800", cap: "푸른 잔디와 큰 나무가 어우러진 카피올라니 공원" },
        { src: W + "Kapiolani_Park%2C_Waikiki%2C_Oahu%2C_Hawaii_-_panoramio_(2).jpg?width=800", cap: "다이아몬드 헤드가 보이는 카피올라니 공원 풍경" },
        { src: W + "Back_side_view_of_Kapiolani_Bandstand_with_pond_2013-06-22_15-35.jpg?width=800", cap: "연못과 어우러진 카피올라니 밴드스탠드 전경" },
        { src: W + "Royal_Hawaiian_Band_performance_at_the_bandstand_in_Kapiolani_Park._(26356009045).jpg?width=800", cap: "카피올라니 밴드스탠드 로열 하와이안 밴드 무료 공연" },
        { src: W + "Waikiki_Shell_Amphitheater.jpg?width=800", cap: "다이아몬드 헤드 아래 자리한 와이키키 셸 야외 공연장" },
        { src: W + "WaikikiShell2010.jpg?width=800", cap: "카피올라니 공원 내 와이키키 셸 전경" },
        { src: W + "Diamond_Head_(6616557303).jpg?width=800", cap: "카피올라니 공원에서 바라본 다이아몬드 헤드 분화구" },
        { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Kapiolani_Park,_Waikiki,_Oahu,_Hawaii_-_panoramio.jpg?width=800", cap: "여유로운 카피올라니 리저널 파크 산책로" },
        { src: "https://www.honolulu.gov/dpr/wp-content/uploads/sites/34/2023/12/1915_makeeisland_resize-e1757452275781.jpg", cap: "호놀룰루 공원국 아카이브 속 카피올라니 공원 역사 풍경" },
      ],
    },
    {
      title: "알로힐라니 리조트 오셔나리움 (Alohilani Oceanarium)",
      "expTags": ["무료공연"], stroller: true, indoor: true,
      badge: "숙소 도보 5분 · 실내 무료",
      hours: "로비 24시간 개방 · 먹이주기 매일 10:30 / 14:30",
      fee: "로비 수족관·먹이주기 관람 전 연령 무료",
      img: W + "Alohilani-Resort-Waikiki.jpg?width=800",
      imgQuery: "Alohilani Resort Waikiki Beach Oceanarium fish feeding",
      officialUrl: "https://www.alohilaniresort.com/hotel/oceanarium/",
      review: "숙소에서 걸어서 단 5분! 2층 높이 28만 갤런 대형 수족관과 다이버 먹이주기를 시원한 실내에서 영어 부담 없이 무료로 관람할 수 있는 숨은 효자 코스입니다.",
      mapUrl: M + "Alohilani+Resort+Waikiki+Beach",
      bullets: [
        "숙소에서 도보 5분(0.2마일)으로 가장 가까운 100% 실내 냉방 관람 스폿",
        "28만 갤런 2층 높이 대형 해수 수족관에 하와이 토착 어종 약 48종·650여 마리 서식",
        "매일 10:30–10:45 / 14:30–14:45 다이버 먹이주기 쇼 무료 관람",
        "1층 카이 커피(Kai Coffee)에서 커피·간식을 사서 로비 휴식 가능",
      ],
      details: [
        "운영시간·유의사항: 호텔 로비는 24시간 연중무휴 개방됩니다. 공식 먹이주기는 매일 10:30·14:30 진행되며 12월 중순에는 스쿠버 산타(Scuba Claus) 이벤트가 열리기도 합니다(단, 구 레스토랑은 폐업했으므로 당일 로비 프런트에서 먹이주기 진행 여부를 가볍게 확인하세요).",
        "입장료·주차: 로비 수족관 및 먹이주기 관람은 비투숙객 포함 전 연령 무료입니다. 숙소에서 도보 5분 거리이므로 차량 이동은 불필요합니다(호텔 주차 셀프 $55/일).",
        "유모차·편의시설: 호텔 로비와 엘리베이터 동선이 넓고 단차가 없어 유모차 이동이 최상이며, 로비 층 깔끔한 호텔 화장실을 이용할 수 있습니다.",
        "아이 포인트: 마스코트 가시복어 오필리아(Ophelia)와 다이버가 수조 안에서 먹이를 주는 장면에 만 2세·5세 모두 눈을 떼지 못합니다.",
        "연계 코스: 길 건너 바로 쿠히오 비치(1번 항목)여서 오전 해변 물놀이 후 10:30 먹이주기에 맞춰 시원하게 쉬어가기 완벽합니다.",
      ],
      gallery: [
        { src: W + "Alohilani-Resort-Waikiki.jpg?width=800", cap: "알로힐라니 리조트 와이키키 비치 정문 외관" },
        { src: "https://www.alohilaniresort.com/wp-content/uploads/2021/10/Alohilani_stock_0149-Ophelia-1.jpg", cap: "오셔나리움 마스코트 가시복어 오필리아(Ophelia)" },
        { src: "https://www.alohilaniresort.com/wp-content/uploads/2025/05/ALO32525-56-1.jpg", cap: "알로힐라니 오셔나리움 공식 이벤트 현장" },
        { src: "https://www.hotel-scoop.com/wp-content/uploads/2025/08/Alohilani-Oahu-lobby-Rebmann.jpg", cap: "산호 조형물이 인상적인 알로힐라니 리조트 로비" },
        { src: "https://www.alohilaniresort.com/wp-content/uploads/2020/03/Kris-Goto-Mural-Retouched-Version_900x600.jpg", cap: "오셔나리움 물고기들이 그려진 리조트 내 크리스 고토 벽화" },
        { src: "https://andathousandwords.com/wp-content/uploads/2019/11/alohilani-x-merel-pooldeck6549insta.jpg", cap: "알로힐라니 리조트 스웰(Swell) 인피니티 풀 데크" },
        { src: "https://www.revealedtravelguides.com/wp-content/uploads/2022/11/Alohilani-Resort-Waikiki-Beach-e1669723730639.jpg", cap: "와이키키 해변 맞은편 알로힐라니 리조트 전경" },
        { src: "https://hawaiitravelwithkids.com/wp-content/uploads/2021/10/Alohilani-Resort-in-Waikiki1.jpg", cap: "가족 여행객에게 인기 있는 알로힐라니 리조트 전경" },
        { src: "https://cdn.thelocalmomsnetwork.net/wp-content/uploads/2023/07/20104832/IMG_4795-768x1024-1.jpg", cap: "개방감 있는 알로힐라니 리조트 야외 로비 공간" },
      ],
    },
    {
      title: "와이키키-카파훌루 공공 도서관 (Waikiki-Kapahulu Library)",
      "expTags": [], stroller: true, indoor: true,
      badge: "숙소 도보 10분 · 실내 무료",
      hours: "화·수·토 09–16시 / 목 12–19시 / 금 11–16시 (일·월 휴관)",
      fee: "입장·열람·어린이 프로그램 전 연령 무료",
      img: W + "Honolulu-Waikiki-Kapahulu-Library-far.JPG?width=800",
      imgQuery: "Waikiki Kapahulu Public Library Honolulu Hawaii",
      officialUrl: "https://www.librarieshawaii.org/branch/waikiki-kapahulu-public-library/",
      review: "한낮 뜨거운 햇볕이나 소나기를 피해 유아용 영어 그림책과 듀플로·레고 블록 놀이를 시원하게 즐길 수 있는 숙소 도보 10분 거리 로컬 보물 쉼터입니다.",
      mapUrl: M + "Waikiki-Kapahulu+Public+Library+Honolulu",
      bullets: [
        "숙소에서 알라와이 운하변 평탄한 보행로로 도보 10분(0.5마일)",
        "개방형 어린이 도서 구역에 유아용 가구·그림책·듀플로/레고 놀이 완비",
        "화요일 오전(10:00–11:00) 무료 스토리타임 및 가족 공예 프로그램 운영",
        "12/21(월)·12/28(월) 특별 개관, 12/25(금)–26(토) 휴관",
      ],
      details: [
        "운영시간·12월 일정: 정규 운영은 화·수·토 09:00–16:00, 목 12:00–19:00, 금 11:00–16:00(일·월 휴관)입니다. 2026년 12월 연휴 조정으로 12/21(월)·12/28(월) 특별 개관하고 12/25(금)–26(토) 휴관합니다.",
        "이용 요금: 관광객도 별도 절차나 영어 대화 없이 무료 입장·열람 및 무료 Wi-Fi 이용이 가능합니다(도서 외부 대출용 임시 회원증만 $10).",
        "이동·주차: 숙소에서 유모차로 도보 10분 거리이며, 차량 이용 시 전용 무료 주차장 18면이 마련되어 있습니다.",
        "유모차·시설: 단층 구조에 대성당형 통창으로 밝고 쾌적하며, 실내 화장실과 저렴한 중고 도서 코너(Friends Book Store)가 있습니다.",
        "연계 코스: 카파훌루 애비뉴(레너즈 베이커리, 세이프웨이 등) 바로 입구여서 도서관 휴식 후 말라사다 간식이나 장보기 동선으로 이어가기 좋습니다.",
      ],
      gallery: [
        { src: W + "Honolulu-Waikiki-Kapahulu-Library-far.JPG?width=800", cap: "카파훌루 애비뉴에 위치한 와이키키-카파훌루 공공 도서관 외관" },
        { src: "https://www.librarieshawaii.org/wp-content/uploads/2017/09/Waikiki_Kapahulu.jpg", cap: "하와이 주립 도서관 공식 지점 전경 사진" },
        { src: "https://i0.wp.com/libraryplanet.net/wp-content/uploads/2020/02/1de5e-img_0045.jpg?fit=1200%2C900&ssl=1", cap: "자연 채광이 가득한 도서관 실내 공간" },
        { src: "https://www.waikikigetdown.com/dimages/15931/3627101732.jpg", cap: "와이키키-카파훌루 공공 도서관 입구 및 안내" },
        { src: "https://www.librarieshawaii.org/wp-content/uploads/2024/12/Presentation1-1.jpg", cap: "어린이 스토리타임 공식 안내 이미지" },
        { src: "https://www.librarieshawaii.org/wp-content/uploads/2025/08/Images-for-Library-Word-Press-2.jpg", cap: "어린이 레고 챌린지(LEGO Challenge) 프로그램" },
        { src: "https://www.librarieshawaii.org/wp-content/uploads/2026/06/LEGO-Make-Take.jpg", cap: "가족 무료 참여 레고 만들기(LEGO Make & Take)" },
        { src: "https://www.librarieshawaii.org/wp-content/uploads/2026/02/Celebrating-Black-History-Month.jpg", cap: "도서관 어린이·가족 스토리타임 행사 안내" },
        { src: W + "Honolulu-Library-for-Blind%26Handicapped.JPG?width=800", cap: "바로 옆(402 Kapahulu Ave) 시각·신체장애인 도서관 건물" },
      ],
    },
    {
      title: "로열 하와이안 센터 · 쉐라톤 모래조각 · 핑크 팰리스 산책",
      "expTags": ["마트·몰", "무료공연"], stroller: true, indoor: false,
      badge: "와이키키 중심 산책 · 무료",
      hours: "센터 매일 10:00–21:00 (365일) · 호텔 로비 24시간",
      fee: "산책·모래조각·무료 문화강좌 전 연령 무료",
      img: W + "Sand_Sculpture_%40_Sheraton_Waikiki_(5216372872).jpg?width=800",
      imgQuery: "Royal Hawaiian Center Sheraton Waikiki sand sculpture Royal Hawaiian Hotel",
      officialUrl: "https://www.royalhawaiiancenter.com/visit",
      review: "로열 하와이안 센터, 핑크 팰리스 정원, 쉐라톤 로비 크리스마스 대형 모래조각과 잉어 먹이주기까지 평탄한 유모차 동선으로 한 번에 즐기는 와이키키 핵심 산책 코스입니다.",
      mapUrl: M + "Royal+Hawaiian+Center+Waikiki",
      bullets: [
        "쉐라톤 와이키키 로비의 12월 크리스마스 대형 모래조각 & 매일 11:00 잉어 먹이주기 무료",
        "로열 하와이안 센터 로열 그로브 무료 문화 강좌(목 11:30 케이키 훌라, 월 우쿨렐레, 금 레이)",
        "핑크 팰리스(로열 하와이안 호텔) 아치 복도·코코넛 정원 포토 산책",
        "크리스마스(12/25) 포함 365일 연중무휴로 연말 일정에도 안심 방문",
      ],
      details: [
        "운영시간·휴무: 로열 하와이안 센터는 매일 10:00–21:00(365일 정상 영업), 쉐라톤·로열 하와이안 호텔 로비와 정원은 24시간 개방됩니다.",
        "이동·주차: 숙소에서 도보 18–19분(약 0.8마일) 평지 산책로로 연결됩니다. 차량 이용 시 센터 티켓리스 주차장은 $25 이상 구매 검증 시 1시간 무료 + 2·3시간째 각 $3(카드 전용)입니다.",
        "유모차·그늘·식사: 센터(엘리베이터 완비)→로열 하와이안→쉐라톤이 모두 평탄하게 이어지며 아케이드·나무 그늘이 많습니다. B동 2층 파이나 라나이 푸드코트에 아기 의자와 다양한 메뉴가 있습니다.",
        "아이 포인트: 쉐라톤 로비 매일 11:00–11:15 잉어 연못 먹이주기(예약 불필요)와 대형 크리스마스 모래조각, 로열 하와이안 베이커리 간식 타임이 인기입니다.",
        "무료 편의: 센터 전역 무료 Wi-Fi(1일 2시간)와 B동 1층 헬루모아 할레(Helumoa Hale) 게스트 서비스를 이용할 수 있습니다.",
      ],
      gallery: [
        { src: W + "Sand_Sculpture_%40_Sheraton_Waikiki_(5216372872).jpg?width=800", cap: "쉐라톤 와이키키 로비의 정교한 대형 모래조각" },
        { src: "https://marriott.scene7.com/is/image/marriotts7prod/si-hnlws-pathway-decorations-41828:Feature-Hor?wid=1920&fit=constrain", cap: "쉐라톤 와이키키 12월 홀리데이 시즌 장식 통로" },
        { src: W + "Royal_Hawaiian_Center.jpg?width=800", cap: "칼라카우아 애비뉴 로열 하와이안 센터 외관" },
        { src: "https://images.squarespace-cdn.com/content/v1/5fd80073dba154430f784e70/2c019bf2-1fb2-4127-9679-7d99b85957c9/IMG_0051.jpeg", cap: "로열 하와이안 센터 공식 방문 안내 이미지" },
        { src: W + "Royal_Hawaiian_Hotel%2C_Kalakaua_Avenue%2C_Waikiki%2C_Honolulu%2C_HI_-_52273410664.jpg?width=800", cap: "핑크 팰리스 로열 하와이안 호텔 외관" },
        { src: W + "Royal_Hawaiian_Hotel%2C_Kalakaua_Avenue%2C_Waikiki%2C_Honolulu%2C_HI_-_52273413129.jpg?width=800", cap: "스페인 식민지 양식의 핑크빛 로열 하와이안 본관" },
        { src: W + "Royal_Hawaiian_Hotel_seen_from_the_sea.jpg?width=800", cap: "와이키키 바다에서 바라본 로열 하와이안 호텔" },
        { src: W + "The_Royal_Hawaiian_Hotel_-_panoramio.jpg?width=800", cap: "야자수와 어우러진 핑크 팰리스 정원 풍경" },
        { src: W + "Sheraton_Waikiki_from_Waikiki_Beach.jpg?width=800", cap: "와이키키 해변에서 바라본 쉐라톤 와이키키 전경" },
        { src: W + "Sheraton-waikiki.JPG?width=800", cap: "곡선형 외관이 돋보이는 쉐라톤 와이키키 호텔" },
      ],
    },
    {
      title: "하와이 미 육군 박물관 & 포트 드루시 비치 공원",
      "expTags": ["비치·공원"], stroller: true, indoor: true,
      badge: "실내 무료 박물관 + 넓은 해변",
      hours: "박물관 화–토 10:00–17:00 (일·월·공휴일 휴관)",
      fee: "박물관·비치 공원 전 연령 무료 (자율 기부)",
      img: W + "Honolulu-BatteryRandolph-ArmyMuseum.JPG?width=800",
      imgQuery: "US Army Museum of Hawaii Fort DeRussy Beach Park Waikiki",
      officialUrl: "https://home.army.mil/hawaii/army-museum",
      review: "실물 전차·야포·요새 모형으로 만 5세 남자아이가 열광하는 무료 실내 박물관과, 와이키키에서 가장 한적하고 그늘이 많은 포트 드루시 잔디·해변을 함께 즐기는 알찬 코스입니다.",
      mapUrl: M + "U.S.+Army+Museum+of+Hawaii+Honolulu",
      bullets: [
        "옛 해안포대(배터리 랜돌프) 내부의 실물 전차·야포·축소 모형 무료 관람",
        "박물관 바로 앞 포트 드루시 비치 공원은 와이키키에서 가장 넓고 한적한 잔디·백사장",
        "힐튼 듀크 라군(2번 항목)과 도보 5분 거리라 학회 날 반나절 연계에 최적",
        "박물관 화–토 10:00–17:00 운영 (일·월 및 12/25 연방 공휴일 휴관)",
      ],
      details: [
        "운영시간·휴무: 박물관은 화–토 10:00–17:00 개방(일·월·미국 연방 공휴일 12/25 휴관)이며, 포트 드루시 비치 공원은 연중무휴 개방됩니다.",
        "이동·주차: 숙소에서 도보 27–29분(1.2마일)이므로 우버/차량 또는 6번(쉐라톤)에서 도보 8–10분 연계를 추천합니다. 맞은편 할레 코아 사라토가 주차장은 박물관 검증 시 첫 1시간 $4, 이후 시간당 $3입니다.",
        "유모차·냉방·화장실: 박물관 실내와 공원 잔디·해변 보행로 모두 평탄해 유모차 이동이 편리하며, 박물관 실내 냉방·화장실과 공원 샤워기·피크닉 테이블이 완비되어 있습니다.",
        "아이 관람 팁: 박물관 규모가 적당해 40–60분이면 지치지 않고 95식 경전차, 1902년식 야포, 배터리 랜돌프 미니어처를 재미있게 둘러볼 수 있습니다.",
        "추천 동선: 오전 미 육군 박물관 관람 → 포트 드루시 나무 그늘 피크닉·모래놀이 → 도보 5분 힐튼 라군 합류 코스가 효율적입니다.",
      ],
      gallery: [
        { src: W + "Honolulu-BatteryRandolph-ArmyMuseum.JPG?width=800", cap: "미 국가사적지로 등록된 하와이 미 육군 박물관 전경" },
        { src: W + "Battery_Randolph.jpg?width=800", cap: "박물관 건물로 쓰이는 역사적 해안포대 배터리 랜돌프 외관" },
        { src: W + "Hawaii_Army_Museum_2009_(1).jpg?width=800", cap: "하와이 미 육군 박물관 입구와 야외 전시 공간" },
        { src: W + "U.S._Army_Museum_of_Hawaii_sign.jpg?width=800", cap: "하와이 미 육군 박물관 공식 표지판" },
        { src: W + "US_Army_Museum_of_Hawaii_-_IMG_2408.JPG?width=800", cap: "박물관 내 실물 경전차(95식 하고) 전시" },
        { src: W + "US_Army_Museum_of_Hawaii_-_IMG_2422.JPG?width=800", cap: "1902년식 3인치 야포가 전시된 박물관 내부" },
        { src: W + "US_Army_Museum_of_Hawaii_-_IMG_2420.JPG?width=800", cap: "아이들이 흥미롭게 보는 배터리 랜돌프 축소 모형" },
        { src: W + "US_Army_Museum_of_Hawaii_-_IMG_2418.JPG?width=800", cap: "박물관 내부 포탄실(Shell Room) 전시 공간" },
        { src: W + "Fort_DeRussy_Beach_Park.jpg?width=800", cap: "넓고 한적한 포트 드루시 비치 공원 해변" },
        { src: "https://images.squarespace-cdn.com/content/v1/678fddc5f21f90741f67139f/3a291dea-c38a-44a6-8d27-d373f71fca11/USAMH9527++cropped.jpg", cap: "하와이 육군 박물관 협회(HAMS) 공식 대표 사진" },
      ],
    },
    {
      title: "하얏트 리젠시 와이키키 파머스 마켓 & 폭포 아트리움",
      "expTags": ["마트·몰"], stroller: true, indoor: false,
      badge: "숙소 도보 9분 · 월·수 마켓",
      hours: "파머스 마켓 월·수 16:00–20:00 · 아트리움 상시 개방",
      fee: "입장·관람 전 연령 무료",
      img: W + "Hyatt_Regency_Waikiki_Beach_Resort_(15663814915).jpg?width=800",
      imgQuery: "Hyatt Regency Waikiki Beach Resort waterfall atrium farmers market",
      officialUrl: "https://www.hyatt.com/hyatt-regency/en-US/hnlrw-hyatt-regency-waikiki-beach-resort-and-spa/events-and-attractions",
      review: "숙소에서 걸어서 9분 거리에 3층 높이 실내 인공 폭포가 있어 아이들이 좋아하고, 월·수요일 오후에는 신선한 하와이 과일·말라사다를 구경하는 파머스 마켓이 열립니다.",
      mapUrl: M + "Hyatt+Regency+Waikiki+Beach+Resort+and+Spa",
      bullets: [
        "매주 월·수요일 16:00–20:00 1층 푸알레일라니 아트리움에서 무료 파머스 마켓 개최",
        "1–3층을 시원하게 쏟아지는 실내 대형 폭포와 개방형 아트리움 상시 무료 관람",
        "지붕이 덮인 아트리움이라 12월 갑작스러운 소나기(스콜)에도 쾌적하게 산책",
        "숙소에서 도보 9분(0.4마일) 거리로 학회 마치는 오후 시간대 가볍게 방문",
      ],
      details: [
        "운영시간·요금: 파머스 마켓은 매주 월·수 16:00–20:00(입장 무료), 폭포 아트리움은 매일 상시 무료 개방됩니다.",
        "이동·주차: 숙소에서 도보 9분 거리라 도보·유모차 이동을 강력 권장합니다(호텔 주차장 투숙객 기준 셀프 $65+세금/박).",
        "유모차·화장실: 1층 바닥이 평탄하고 아트리움 중앙 엘리베이터와 깔끔한 호텔 화장실이 바로 연결되어 만 2세 아이 화장실 이용·휴식이 매우 편리합니다.",
        "마켓 이용 팁: 인기 말라사다·컷 과일 부스는 저녁에 줄이 길어지므로 16:00–17:00 초반 방문을 추천합니다. 소규모 로컬 부스용으로 소액 현금($20–$40)을 챙기면 편합니다.",
        "아이 포인트: 폭포 물소리를 구경하며 파파야·바나나·말라사다 간식을 먹고 바로 앞 와이키키 해변 일몰 산책으로 이어가기 좋습니다.",
      ],
      gallery: [
        { src: "https://images.letsway.com/live/tr:w-640/https://storage.googleapis.com/kouto-api-media-live/2024/11/1be0be72e9407f023ec7509eda1bcf8a929975af60ac55d6.jpg", cap: "하얏트 리젠시 와이키키 파머스 마켓 로컬 부스" },
        { src: W + "2021-10-12_04_51_20_First_floor_of_the_Hyatt_Regency_Waikiki_Resort_and_Spa_in_Waikiki%2C_Honolulu%2C_Oahu%2C_Hawaii.jpg?width=800", cap: "파머스 마켓이 열리는 하얏트 1층 개방형 아트리움" },
        { src: W + "2021-10-12_04_50_12_Interior_of_the_second_floor_of_the_Hyatt_Regency_Waikiki_Resort_and_Spa_in_Waikiki%2C_Honolulu%2C_Oahu%2C_Hawaii.jpg?width=800", cap: "하얏트 리젠시 와이키키 2층 아트리움 내부 전경" },
        { src: W + "2021-10-12_04_50_42_Escalator_from_the_second_floor_to_the_first_floor_of_the_Hyatt_Regency_Waikiki_Resort_and_Spa_in_Waikiki%2C_Honolulu%2C_Oahu%2C_Hawaii.jpg?width=800", cap: "2층에서 1층 아트리움으로 내려가는 에스컬레이터" },
        { src: W + "Hyatt_Regency_Waikiki_Beach_Resort_(15663814915).jpg?width=800", cap: "푸알레일라니 아트리움 숍스(Pualeilani Atrium Shops)" },
        { src: "https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2018/07/18/1542/Hyatt-Regency-Waikiki-Beach-Resort-and-Spa-P494-Exterior-Beach.jpg/Hyatt-Regency-Waikiki-Beach-Resort-and-Spa-P494-Exterior-Beach.4x3.jpg", cap: "와이키키 해변과 마주한 하얏트 리젠시 리조트 외관" },
        { src: W + "Hyatt_Regency_Waikiki_in_Honolulu%2C_Hawaii.jpg?width=800", cap: "칼라카우아 애비뉴에서 바라본 하얏트 리젠시 타워" },
        { src: W + "2021-10-12_09_26_38_View_northeast_from_the_beach_toward_the_Diamond_Head_Tower_of_the_Hyatt_Regency_Waikiki_Resort_and_Spa_in_Waikiki%2C_Honolulu%2C_Oahu%2C_Hawaii.jpg?width=800", cap: "와이키키 비치에서 바라본 다이아몬드 헤드 타워" },
        { src: W + "Rainbow_Hyatt_Regency_Waikiki.jpg?width=800", cap: "하얏트 트윈 타워 위로 뜬 하와이 무지개" },
        { src: W + "Waikiki_beach_near_Hyatt_Regency_-_panoramio.jpg?width=800", cap: "하얏트 리젠시 바로 앞 와이키키 해변 풍경" },
      ],
    },
    {
      title: "산스 수시 / 카이마나 비치 (Sans Souci Beach)",
      "expTags": ["비치·공원"], stroller: false, indoor: false,
      badge: "로컬 가족 해변 · 몽크실 출몰",
      hours: "연중무휴 24시간 개방 (라이프가드 상주)",
      fee: "전 연령 무료",
      img: "https://www.gohawaii.com/sites/default/files/styles/image_gallery_bg_xl/public/hero-unit-images/HTA_01278_SansSouciKaimanaBeach.jpg.webp?itok=lfTozJ_L",
      imgQuery: "Sans Souci Kaimana Beach Waikiki Oahu Hawaii",
      officialUrl: "https://www.gohawaii.com/islands/oahu/things-to-do/beaches/sans-souci-kaimana-beach-park",
      review: "와이키키 중심보다 훨씬 한적하고 외곽 산호초가 파도를 막아 수심이 얕고 맑아, 현지 가족들이 사랑하는 물놀이 명소이자 하와이안 몽크실을 만날 수 있는 해변입니다.",
      mapUrl: M + "Sans+Souci+Beach+Kaimana+Waikiki",
      bullets: [
        "외곽 산호초가 파도를 막아 바닥이 고운 모래이고 수심이 얕아 유아 물놀이에 안전",
        "멸종위기종 하와이안 몽크실(Monk Seal)이 자주 올라와 쉬는 생태 해변",
        "와이키키 아쿠아리움·카피올라니 공원 바로 옆이라 유모차 연계 산책 최적",
        "라이프가드 상주, 인접 나타토리움 옆 공중화장실 및 야외 샤워기 완비",
      ],
      details: [
        "운영·요금: 연중무휴 24시간 무료 개방되며, 라이프가드 타워와 인근 화장실·샤워기가 갖춰져 있습니다.",
        "이동·주차: 숙소에서 칼라카우아 애비뉴 해변 산책로로 도보 20분(0.9마일)입니다. 전용 주차장은 없으며 카피올라니 공원 무료 노상 주차(평일 06:00–10:00 견인 구역 표지판 필수 확인!)나 동물원·아쿠아리움 주차($1.50/시간)를 이용합니다.",
        "몽크실 안전 수칙: 해변에 몽크실이 올라와 있을 경우 일반 개체는 15m(50ft), 어미·새끼는 45m(150ft) 이상 거리를 두고 보호 펜스를 넘지 않도록 아이들에게 안내해 주세요.",
        "물놀이 팁: 무역풍이 약한 오전에 물이 가장 맑고 잔잔합니다. 바깥쪽 카푸아 수로는 조류가 있을 수 있으므로 라이프가드 타워 앞 얕은 모래 구간에서 노세요.",
        "그늘 준비: 백사장에 자연 그늘이 많지 않아 비치 우산이나 팝업 선셰이드를 챙기면 만 2세 아이 휴식에 유용합니다.",
      ],
      gallery: [
        { src: "https://www.gohawaii.com/sites/default/files/styles/image_gallery_bg_xl/public/hero-unit-images/HTA_01278_SansSouciKaimanaBeach.jpg.webp?itok=lfTozJ_L", cap: "잔잔한 파도와 고운 모래가 펼쳐진 산스 수시·카이마나 비치" },
        { src: "https://i0.wp.com/wanderlustyle.com/wp-content/uploads/2026/10/kaimana-beach-monk-seal-waikiki.jpg", cap: "카이마나 비치 모래사장에서 휴식하는 하와이안 몽크실" },
        { src: "https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=630,fit=cover,quality=85,format=auto/images/jcogs_img/cache/MonkSealresize_-_abcdef_-_1875d062c973bdfdf2f28ff0f5193c8cfe91e893.jpg", cap: "카이마나 비치의 대표 야생동물 하와이안 몽크실" },
        { src: W + "Waikiki_at_dusk.jpg?width=800", cap: "산스 수시 해변에서 바라본 와이키키 황혼 파노라마" },
        { src: W + "Diamond_Head_Honolulu_Hawaii_(37870196185).jpg?width=800", cap: "다이아몬드 헤드 자락에 자리한 카이마나 비치와 와이키키 동단" },
        { src: W + "Kaimana_Beach_Hotel%2C_Waikiki%2C_Oahu%2C_Hawaii_-_panoramio.jpg?width=800", cap: "카이마나 비치 바로 앞에 위치한 카이마나 비치 호텔" },
        { src: W + "Bleachers--Waikiki_Natatorium_War_Memorial_near_Kaimana_Beach-sunny.jpg?width=800", cap: "카이마나 비치 인접 와이키키 나타토리움 전쟁 기념관" },
        { src: W + "Ewa_Seawall--Waikiki_Natatorium_War_Memorial_near_Kaimana_Beach.jpg?width=800", cap: "카이마나 비치 옆 나타토리움 방파제와 에메랄드빛 바다" },
        { src: W + "Kapiolani_Park%2C_Waikiki%2C_Oahu%2C_Hawaii_-_panoramio_(2).jpg?width=800", cap: "해변 바로 건너편에 펼쳐진 카피올라니 공원 잔디밭" },
      ],
    },
    {
      title: "알라모아나 센터 무료 훌라 쇼 & 매직 아일랜드 라군",
      "expTags": ["비치·공원", "무료공연", "마트·몰"], stroller: true, indoor: true,
      badge: "차량 6분 · 무료 주차 · 매일 15시 훌라",
      hours: "훌라 쇼 매일 15:00 (20분) · 라군 04:00–22:00",
      fee: "훌라 쇼·라군·주차 모두 전 연령 무료",
      img: W + "Ala_Moana_Beach_Park%2C_Magic_Island%2C_Honolulu.jpg?width=800",
      imgQuery: "Ala Moana Center Centerstage Hula Show Magic Island Lagoon",
      officialUrl: "https://www.alamoanacenter.com/en/events/46997/",
      review: "오후 3시 무료 홀리데이 훌라 쇼를 보고 횡단보도만 건너 파도 없는 매직 아일랜드 라군 물놀이와 선셋까지 원스톱으로 끝내는 가성비 최강 오후 코스입니다.",
      mapUrl: M + "Ala+Moana+Center+Magic+Island+Lagoon",
      bullets: [
        "1층 센터스테이지 매일 15:00 무료 훌라 쇼 (11/27–12/24 홀리데이 버전, 일요일 케이키 훌라)",
        "길 건너 매직 아일랜드 라군은 거대 방파제가 파도를 완전히 막아 수영장처럼 잔잔",
        "알라모아나 센터·매직 아일랜드 공원 모두 대형 무료 주차장 완비",
        "1층 마카이 마켓 푸드코트·3층 마우카 윙 어린이 놀이터로 식사·휴식 완벽 해결",
      ],
      details: [
        "운영시간·요금: 센터스테이지 무료 훌라 쇼는 매일 15:00(20분간) 열리며, 매주 일요일은 어린이 무용수들이 출연하는 Keiki Hula Show입니다. 매직 아일랜드 라군은 매일 04:00–22:00 무료 개방됩니다.",
        "이동·주차: 숙소에서 차량 5–7분(약 2마일) 거리이며, 알라모아나 센터 주차장과 매직 아일랜드 공원 주차장(450면 이상, 22시 이후 견인 주의) 모두 무료입니다.",
        "관람 팁: 센터스테이지 앞줄 벤치가 빨리 차므로 14:40 전 도착해 유모차를 통로 가장자리에 세우면 시야가 좋습니다.",
        "추천 동선: 15:00 훌라 쇼 → 15:30 3층 놀이터/간식 → 16:00 매직 아일랜드 라군 물놀이 → 17:50 전후 하와이 선셋 감상 순서가 황금 동선입니다.",
        "편의시설: 알라모아나 센터 내부에 깨끗한 화장실·수유 공간·푸드코트가 모두 갖춰져 있어 영유아 동반 부담이 전혀 없습니다.",
      ],
      gallery: [
        { src: W + "Ala_Moana_Centerstage_at_the_Ala_Mona_Center.jpg?width=800", cap: "매일 오후 3시 무료 훌라 쇼가 열리는 알라모아나 센터스테이지" },
        { src: W + "Ala_Moana_Center_Stage_(23087254924).jpg?width=800", cap: "야자수와 조명이 어우러진 센터스테이지 전경" },
        { src: W + "Hula_in_Ala_Moana_Center.jpg?width=800", cap: "알라모아나 센터 무대 위 훌라 공연" },
        { src: W + "Hula_Performance_at_Ala_Moana_(10257625646).jpg?width=800", cap: "화려한 전통 의상의 센터스테이지 훌라 댄서들" },
        { src: W + "Performance_by_Hula_La_Nei_Aloha_%40_Ala_Moana_Centerstage_(27787857564).jpg?width=800", cap: "로컬 훌라 할라우의 라이브 공연 모습" },
        { src: W + "Watching_a_performance_at_Ala_Moana_Centerstage_(23419729910).jpg?width=800", cap: "센터스테이지 공연을 둘러싸고 관람하는 가족·방문객" },
        { src: W + "Ala_Moana_Beach_Park%2C_Magic_Island%2C_Honolulu.jpg?width=800", cap: "매직 아일랜드 라군에서 바라본 호놀룰루 스카이라인" },
        { src: W + "Ala_moana_beach_magic_island.jpg?width=800", cap: "잔잔한 물결의 알라모아나 비치와 매직 아일랜드 해변" },
        { src: W + "Breakwaters_%40_Magic_Island_(9182269900).jpg?width=800", cap: "파도를 막아 잔잔한 라군을 만드는 매직 아일랜드 방파제" },
        { src: W + "A_walk_at_Magic_Island%2C_Honolulu%2C_Hawaii.jpg?width=800", cap: "유모차 산책하기 좋은 매직 아일랜드 해안 산책로" },
      ],
    }
  ];

  window.TIPS_DATA.familyCourses = [
    {"title": "거북이 스노클링 (12/20 확정)",
      "expTags": ["동물·바다", "체험·탈것"], "stroller": false, "indoor": false, "badge": "12/20 확정 · 숙소 앞 픽업", "hours": "07:25 픽업 – 12:00 복귀 (와이키키 해상 보트 투어)", "fee": "예약 확정 완료 (4인 가족 · 장비·구명조끼 포함)", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A_Sea_Turtle_in_Hawaii.jpg?width=800", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/A_Sea_Turtle_in_Hawaii.jpg?width=800", "cap": "하와이 바다거북(호누) 스노클링"}, {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_green_sea_turtle_2.jpg?width=800", "cap": "하와이 푸른바다거북 (Chelonia mydas)"}], "bullets": ["🚐 픽업·복귀: 07:25 숙소(Aston Sunset) 앞 도로변 픽업 → 12:00경 복귀 (오후 낮잠·카파훌루 맛집 연계)", "👶 만 5세·만 2세 팁: 수영복 미리 착용 + 긴팔 래시가드·후드 판초 타월 지참 — 만 2세는 보트 위 거북이 관람 및 교대 입수", "🐢 야생동물 보호: 바다거북(호누)과 법정 최소 3m(10ft) 거리 유지 및 접촉 절대 금지", "🧴 준비물: 리프 세이프 선크림 · 멀미약(출발 30분 전) · 방수팩 · 마른 여벌 옷"], "details": ["보트 탑승 전 아침을 가볍게 먹고, 뱃멀미가 걱정되면 탑승 30분 전 멀미약을 복용하세요.", "투어 종료 후 12:30경 숙소 복귀해 샤워·낮잠 휴식을 취한 뒤 오후에 카파훌루 거리(레오나즈·레인보우 드라이브인)로 가볍게 나가는 일정입니다."], "review": "숙소 바로 앞 픽업으로 렌터카 운전 부담 없이 와이키키 바다거북을 만나는 확정 핵심 일정입니다.", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waikiki+Beach+Honolulu+HI"},
    {"title": "다이아몬드 헤드 (12/21 확정)",
      "expTags": ["자연·전망"], "stroller": false, "indoor": false, "badge": "12/21 확정 · 아기띠 필수", "hours": "07:35 예약 입장 – 10:15 하산 (개방 06:00–18:00)", "fee": "예약 확정 완료 (비거주자 입장 $5/인 · 주차 $10/대 · 만 3세 이하 무료)", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/DiamondHeadCrater.jpg?width=800", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/DiamondHeadCrater.jpg?width=800", "cap": "다이아몬드 헤드 분화구 파노라마"}, {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Moon_over_Diamond_Head_crater_from_Waialae,_Oahu,_Hawaii_-_panoramio.jpg?width=800", "cap": "오아후 남부 다이아몬드 헤드 전경"}], "bullets": ["🚗 출발·주차: 숙소에서 차량 7분(사전예약 주차장 진입 · 예약 시간 30분 전–후 입장 필수)", "👶 유모차 불가: 중반 이후 가파른 74계단 + 어두운 터널 + 99계단 구간 — 만 2세는 아기띠/힙시트 필수, 만 5세는 운동화 착용", "💧 준비물: 1인당 생수 500ml+ · 모자 · 선크림 · 가벼운 간식 (정상 그늘 적음)", "🥞 하산 동선: 10:30 하산 직후 차량 3분 거리 몬사라트 애비뉴(파이오니어 살룬·다이아몬드 헤드 마켓) 브런치 최적"], "details": ["왕복 약 2.6km(1.6마일), 아이 동반 천천히 왕복 1시간 30분–2시간 소요됩니다.", "예약 확인 QR코드와 신분증을 입구에서 제시하므로 패스 지갑에 미리 확인해 두세요."], "review": "이른 아침 햇볕이 강해지기 전에 오르는 확정 하이라이트로, 하산 직후 몬사라트 브런치와 알라모아나 쇼핑까지 완벽히 이어집니다.", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diamond+Head+State+Monument+Honolulu+HI"},
    {"title": "폴리네시안 문화센터 + HĀ 쇼 (12/22 확정)",
      "expTags": ["문화·역사", "체험·탈것"], "stroller": true, "indoor": false, "badge": "12/22 확정 · 무료 주차", "hours": "10:45 숙소 출발 · 후킬라우 마켓 11:00 · 빌리지 12:15–17:30 · HĀ 쇼 19:30–20:45", "fee": "예약 확정 완료 (전용 주차장 무료)", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2023-04-20%2C_Polynesian_Cultural_Center%2C_Laie%2C_Hawaii%2C_164237.jpg?width=800", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/2023-04-20%2C_Polynesian_Cultural_Center%2C_Laie%2C_Hawaii%2C_164237.jpg?width=800", "cap": "폴리네시안 문화센터(PCC) 전경"}, {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/2018_Polynesian_Cultural_Center_01.jpg?width=800", "cap": "PCC 사모아 빌리지 전통 가옥"}], "bullets": ["🚗 이동 시간: 와이키키에서 편도 1시간 10분–1시간 20분 (10:45 출발 권장 · 무료 주차)", "🎭 필수 코스: 사모아 코코넛·불 피우기 쇼(아이 최애) · 카누 퍼레이드 · 6개 폴리네시아 섬 마을 체험", "🔥 HĀ 저녁 쇼(19:30–20:45): 불쇼·북소리 음향이 매우 크므로 만 2세용 귀마개·얇은 겉옷·담요 지참", "🌙 야간 귀가: 쇼 종료 후 출차 정체 + 야간 운전 1시간+ 감안 22:15–22:30 숙소 도착 예정"], "details": ["오전 07:00 숙소에서 12/24 하나우마 베이 온라인 예약을 먼저 마친 뒤 여유 있게 10:45에 출발하세요.", "단지 내 이동 거리가 넓고 평탄하므로 유모차 지참을 강력 추천합니다."], "review": "사모아 쇼부터 저녁 뷔페·HĀ 불쇼까지 하루를 꽉 채우는 확정 메인 일정으로, 유모차·귀마개·겉옷만 챙기면 만 5·2세도 끝까지 즐깁니다.", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Polynesian+Cultural+Center+Laie+HI", "officialUrl": "https://www.polynesia.com/"},
    {"title": "씨라이프 파크 (12/23 확정)",
      "expTags": ["동물·바다", "체험·탈것"], "stroller": true, "indoor": false, "badge": "12/23 확정 · 동남부 해양", "hours": "매일 10:00–16:00 (09:15 숙소 출발 · 14:15 복귀)", "fee": "예약 확정 완료 (주차비 $18 + 세금 현장 결제)", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sea_Life_Park_Hawaii.jpg?width=800", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sea_Life_Park_Hawaii.jpg?width=800", "cap": "마카푸우 절벽 아래 씨라이프 파크"}, {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Dolphins_Sea_Life_Park_2009.JPG?width=800", "cap": "씨라이프 파크 돌고래 쇼"}], "bullets": ["🐬 아이 최애 포인트: 돌고래·바다사자 쇼 · 상어·가오리 대형 수조 · 바다거북 먹이주기 · 펭귄 관람", "🚗 이동·주차: 숙소에서 동남부 해안도로 차량 25–30분 · 주차비 $18+세금 · 유모차 이동 매우 편리", "📅 성탄 장보기 연계: 14:15 파크 종료 후 복귀 동선에서 12/25 휴무 대비 코스트코·타깃·월마트 장보기 완료 필수", "💨 날씨 팁: 마카푸우 절벽 바로 아래라 바람이 강하므로 아이 얇은 바람막이·모자 지참"], "details": ["전날 PCC 늦은 귀가(22:15+) 피로를 고려해 09:15 여유 출발로 잡혀 있습니다.", "입장 즉시 당일 돌고래·바다사자 쇼 시간표를 확인해 동선을 맞추면 만 5·2세 집중력이 최고조에 달합니다."], "review": "만 5세·만 2세 모두 가장 좋아할 돌고래·거북이·펭귄 해양 테마파크 확정 일정이며, 오후 성탄 장보기까지 깔끔하게 이어집니다.", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sea+Life+Park+Hawaii+Waimanalo"},
    {
      title: "하와이 칠드런스 디스커버리 센터",
      "expTags": ["체험·탈것"], stroller: true, indoor: true,
      badge: "실내 키즈 박물관 · 카카아코",
      emblem: "실내",
      hours: "화–금 09:00–13:00 / 토–일 10:00–15:00 (월·12/24–25 휴관)",
      fee: "만 1세 이상 $15 (성인·만 5세·만 2세 각 $15, 1세 미만 무료)",
      img: "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/hawaii-childrens-discovery-ctr-1024x683.jpg",
      imgQuery: "Hawaii Childrens Discovery Center Honolulu exhibits",
      officialUrl: "https://www.discoverycenterhawaii.org/visit",
      review: "하와이안 항공 기내·소방차·마트 역할놀이부터 0–3세 전용 유아 구역까지 만 5세와 만 2세 모두 시간 가는 줄 모르고 노는 오아후 최고의 실내 어린이 체험관입니다.",
      mapUrl: M + "Hawaii+Childrens+Discovery+Center+Honolulu",
      bullets: [
        "만 5세 최애: Your Town(소방관·마트·은행) & Hawaiian Rainbows(비행기 조종·화물선)",
        "만 2세 최애: 0–3세 전용 Little Explorers & 만 5세 이하 Tot Spot 안전 구역",
        "3층 Your Rainbow World에 한국·일본 등 세계 문화 체험 전시 운영",
        "숙소에서 차량 10분(3.6마일), 옆 카카아코 워터프론트 파크 무료 주차 가능",
      ],
      details: [
        "운영시간·휴무: 화–금 09:00–13:00, 토–일 10:00–15:00 운영(매주 월요일 및 12/24–25·1/1 휴관). 열대우림 구역은 폐관 30분 전 조기 마감하므로 오픈 직후 입장이 유리합니다.",
        "공식 입장료: 만 1세 이상 전원 $15(성인·만 5세·만 2세 동일, 성인 1인당 어린이 최대 4인 동반 필수)입니다.",
        "유모차 규정: 전시관 내부 유모차 반입 금지(로비 유모차 주차 구역 보관)이며, 프런트 데스크에서 아기띠를 무료 대여할 수 있습니다.",
        "식사·간식 규정: 전시관·로비 내 외부 음식물 반입 금지입니다. 내부 Kids Cafe를 이용하거나 바로 옆 카카아코 워터프론트 파크 야외 테이블에서 간식을 드세요.",
        "소요 시간: 평균 2–3시간 추천. 우천 시나 한낮 자외선이 강한 날 실내 대피 코스로 가장 만족도가 높습니다.",
      ],
      gallery: [
        { src: "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/hawaii-childrens-discovery-ctr-1024x683.jpg", cap: "하와이 칠드런스 디스커버리 센터 체험 전시 전경" },
        { src: "https://cdn.sanity.io/images/nxpteyfv/goguides/a0d08d8ab2a5b605ca95962622e158c4b67333cd-1600x1067.jpg?fp-x=0.5&fp-y=0.5&w=1600&q=75&fit=max&auto=format", cap: "카카아코에 위치한 칠드런스 디스커버리 센터 건물 외관" },
        { src: "https://static.wixstatic.com/media/1ca00d_26d79759d0764054bc0f836ba951e4a0~mv2.jpg/v1/fill/w_768,h_664,fp_0.30_0.28,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/kids-portrait-05.jpg", cap: "어린이들이 참여하는 오감 체험 프로그램" },
        { src: "https://static.wixstatic.com/media/1ca00d_9d78103b4dce4de7825d66f19c281320~mv2.jpg/v1/fill/w_980,h_1470,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/kids-portrait-20.jpg", cap: "센터 내부 인터랙티브 전시실 놀이 모습" },
        { src: "https://hilittlebird.com/wp-content/uploads/2012/11/Little_bird_photography_7361.jpg", cap: "만 5세 이하 유아가 즐기기 좋은 실내 놀이 공간" },
        { src: "https://www.alamoanahotelhonolulu.com/Portals/alamoanahotelhonolulu.com/Pages/ThingsToDo/Child-1920x720.jpg?ver=2018-09-21-095331-213", cap: "다양한 역할놀이와 학습이 결합된 어린이 박물관" },
        { src: "https://www.familydaysout.com/application/files/2416/4325/2040/discovery.jpeg", cap: "하와이 칠드런스 디스커버리 센터 전시 갤러리" },
        { src: "https://static.wixstatic.com/media/1ca00d_12c4082d62fe4a8d93109962aef54eba~mv2.png", cap: "하와이 칠드런스 디스커버리 센터 공식 대표 그래픽" },
      ],
    },
    {
      title: "비숍 박물관 (Bishop Museum)",
      "expTags": ["문화·역사"], stroller: true, indoor: true,
      badge: "숙소 키 혜택(성인1+자녀 무료)",
      hours: "매일 09:00–17:00 (12/24–25·1/1 휴관)",
      fee: "일반 성인 약 $34–39 · 숙소 키 제시 시 성인 1+자녀 전원 무료!",
      img: W + "Bishop_Museum_exterior.jpg?width=800",
      imgQuery: "Bishop Museum Honolulu Hawaiian Hall Science Adventure Center",
      officialUrl: "https://www.bishopmuseum.org/visit/",
      review: "Aston Waikiki Sunset 객실 키 혜택으로 4인 가족이 성인 1인 요금만 내고 입장 가능하며, 용암 분출 과학관과 15m 향유고래 표본이 아이들에게 큰 감동을 줍니다.",
      mapUrl: M + "Bishop+Museum+Honolulu",
      bullets: [
        "숙소 어메니티 피 혜택: 객실 키 제시 시 성인 1인 + 만 17세 미만 자녀 무료 (성인 1명분만 결제!)",
        "사이언스 어드벤처 센터: 실시간 용암 분출 시연·화산·해양 인터랙티브 과학 체험",
        "하와이안 홀: 천장에 매달린 15m 거대 향유고래 표본과 하와이 왕족 유물",
        "플라네타리움 주간 쇼($3 추가, 만 3세 이하 무릎 착석 무료) 도착 즉시 시간표 확인",
      ],
      details: [
        "운영시간·휴무: 매일 09:00–17:00 운영하며 추수감사절, 크리스마스 이브(12/24), 크리스마스 당일(12/25), 신정(1/1) 휴관합니다.",
        "입장료·숙소 혜택: 일반 현장/온라인 기준 성인 $33.95–$38.95, 4–17세 $25.95–$30.95, 만 3세 이하 무료입니다. Aston Waikiki Sunset 객실 키 제시 시 성인 1+만 17세 미만 자녀 무료 혜택이 적용되어 4인 가족 기준 성인 1인 요금만 결제하면 됩니다.",
        "이동·주차: 숙소에서 차량 약 12분(6.5마일) 소요되며, 주간 주차비는 차량당 $10(주차장 내 QR 코드 모바일 결제)입니다.",
        "추천 동선·유모차: 사이언스 어드벤처 센터 → 하와이안 홀 → 플라네타리움(64석 선착순, 수요일 낮 일반 쇼 없음) 순으로 2.5–3시간 권장합니다. 캠퍼스가 평탄해 유모차 이동이 편리하고 중앙 잔디광장(Great Lawn)에서 휴식하기 좋습니다.",
        "준비물: 전시관·플라네타리움 내부 음식물 반입 금지(야외 테이블·카페 이용)이며, 실내 냉방이 강해 얇은 겉옷을 챙기세요.",
      ],
      gallery: [
        { src: W + "Bishop_Museum_exterior.jpg?width=800", cap: "1889년 설립된 비숍 박물관 본관 석조 외관" },
        { src: W + "Bishop_Museum_-_Hawaiian_Hall_(22471241648).jpg?width=800", cap: "하와이안 홀 내부와 천장에 매달린 거대 향유고래 표본" },
        { src: W + "BPBishopMuseum-Hawaiianhall-frontend.JPG?width=800", cap: "역사적인 하와이안 홀 정면 전경" },
        { src: W + "Bishop_Museum_-_Science_Center_(22268411503).jpg?width=800", cap: "아이들이 좋아하는 사이언스 어드벤처 센터 외관" },
        { src: W + "Bishop_Museum_-_Science_Center_(22268412723).jpg?width=800", cap: "화산·해양 체험이 가득한 사이언스 센터 전경" },
        { src: W + "Richard_T._Mamiya_Science_Adventure_Center_(2854286932).jpg?width=800", cap: "리처드 마미야 사이언스 어드벤처 센터 입구" },
        { src: W + "Bishop_Museum_-_Planetarium_(22701544380).jpg?width=800", cap: "폴리네시아 항해술과 별자리를 관람하는 플라네타리움" },
        { src: W + "Bishop_Museum_Planetarium_(22701536840).jpg?width=800", cap: "돔 형태의 J. 와투물 플라네타리움 건물" },
        { src: W + "Kalani%CA%BB%C5%8Dpu%CA%BBu_%CA%BBAhu_%CA%BBula_and_mahiole.jpg?width=800", cap: "하와이안 홀에 전시된 고대 왕족의 깃털 망토와 투구" },
        { src: W + "Bishop_Museum_-_Bishop_Hall_(22471203387).jpg?width=800", cap: "비숍 홀 건축물과 야외 잔디광장" },
      ],
    },
    {
      title: "와이키키 아쿠아리움",
      "expTags": ["동물·바다"], stroller: true, indoor: true,
      badge: "숙소 도보 16분 · 아담한 수족관",
      hours: "매일 09:00–16:30 입장 (17:00 마감 · 12/25 휴관)",
      fee: "성인 $12 / 만 5세(4–12세) $5 / 만 2세(3세 이하) 무료",
      img: W + "Waikiki_Aquarium_entrance.JPG?width=800",
      imgQuery: "Waikiki Aquarium Honolulu Hawaii jellyfish coral reef",
      officialUrl: "https://www.waikikiaquarium.org/",
      review: "하와이 대학교가 운영하는 아담하고 알찬 수족관으로, 60–90분이면 지치지 않고 해파리·거대 조개·흑기흉상어·살아있는 산호초를 가까이서 볼 수 있습니다.",
      mapUrl: M + "Waikiki+Aquarium+Honolulu",
      bullets: [
        "성인 $12, 만 5세 $5, 만 2세 무료로 부담 없는 가격과 60–90분 컴팩트 동선",
        "어두운 방의 몽환적 해파리 수조, 자이언트 클램, 흑기흉상어, 하와이 고유 산호초",
        "실내외 전 구역 단층 평지라 유모차 관람이 매우 수월",
        "호놀룰루 동물원·카피올라니 공원·카이마나 비치와 도보 연계 가능",
      ],
      details: [
        "운영시간·휴무: 매일 09:00–16:30 입장(17:00 마감), 추수감사절·크리스마스 당일(12/25) 휴관합니다.",
        "이동·주차: 숙소에서 도보 약 16분(0.7마일) 또는 차량 4분 거리입니다. 입구 앞 방문객 전용 소규모 무료 주차장이 있으며 혼잡 시 매표소에서 2시간 주차 패스를 받습니다.",
        "리노베이션 참고: 일부 시설 개보수 공사로 하와이 몽크물범 서식지 구역이 일시 폐쇄될 수 있으니 방문 전 공식 사이트 공지를 확인하세요.",
        "관람 팁: 해변 쪽 야외 산호초 수조와 실내 해파리·곰치 수조가 아이들 시선을 사로잡으며, 바로 옆 카이마나 비치 물놀이와 묶으면 반나절 코스로 완벽합니다.",
        "소요 시간: 유아 동반 기준 60–90분이면 충분히 관람할 수 있습니다.",
      ],
      gallery: [
        { src: W + "Waikiki_Aquarium_entrance.JPG?width=800", cap: "카피올라니 공원 해안가의 와이키키 아쿠아리움 정문" },
        { src: W + "Waikiki_Aquarium_(7733361682).jpg?width=800", cap: "하와이 대학교가 운영하는 아담한 해양 수족관 전경" },
        { src: W + "Waikiki_Aquarium_Jellyfish.jpg?width=800", cap: "몽환적인 조명의 라군 해파리 전시 수조" },
        { src: W + "Giant_clams_and_fish_at_Waikiki_Aquarium.JPG?width=800", cap: "거대 조개(자이언트 클램)와 열대어가 공존하는 산호초 수조" },
        { src: W + "Blacktip_Reef_Shark_(Waikiki_Aquarium).jpg?width=800", cap: "수조를 유영하는 흑기흉상어(Blacktip Reef Shark)" },
        { src: W + "Hawaiian_monk_seal01.JPG?width=800", cap: "하와이 고유 멸종위기종 몽크물범(개보수 시 관람 여부 확인)" },
        { src: W + "Xanthichthys_mento_at_Waikiki_Aquarium-01.jpg?width=800", cap: "하와이 해역의 화려한 크로스해치 트리거피시" },
        { src: W + "Pocillopora_damicornis_at_Waikiki_Aquarium.jpg?width=800", cap: "살아 있는 하와이 고유 산호초 생태 전시" },
        { src: W + "Dragon_eel3.JPG?width=800", cap: "독특한 무늬의 하와이 드래곤 곰치(Dragon Eel)" },
        { src: "https://www.waikikiaquarium.org/wp-content/uploads/2026/08/1.1_Mangrove_FRONT.jpg", cap: "공식 웹사이트의 하와이 맹그로브 해양 생태 수조" },
      ],
    },
    {
      title: "포스터 식물원 (Foster Botanical)",
      "expTags": ["자연·전망"], stroller: true, indoor: false,
      badge: "도심 속 열대 정원 · 만 5세 이하 무료",
      hours: "매일 09:00–16:00 (최종 입장 15:30 · 12/25·1/1 휴무)",
      fee: "성인 $5 / 만 5세·만 2세(5세 이하) 무료",
      img: W + "Foster_Botanical_Garden_entrance.jpg?width=800",
      imgQuery: "Foster Botanical Garden Honolulu Hawaii baobab orchid",
      officialUrl: "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/foster-botanical-garden/",
      review: "호놀룰루 도심 한가운데에서 거대한 바오밥나무·반얀트리·나비 정원·난초 온실을 유모차로 1시간 남짓 여유롭게 산책하는 가성비 최고($5, 아이 무료) 식물원입니다.",
      mapUrl: M + "Foster+Botanical+Garden+Honolulu",
      bullets: [
        "성인 $5, 만 5세·만 2세 모두 무료로 14에이커 평탄한 그늘 산책로 이용",
        "거대 바오밥나무, 1850년대 반얀트리, 버터플라이 가든, 선사시대 소철원, 난초 온실",
        "숙소에서 차량 약 12분(4.4마일) 거리로 접근성 우수",
        "가마쿠라 대불 복제 불상과 열대 정자에서 가족 사진 촬영 추천",
      ],
      details: [
        "운영시간·휴무: 매일 09:00–16:00(최종 입장 15:30), 크리스마스 당일(12/25)과 신정(1/1)만 휴무입니다.",
        "이동·주차: 숙소에서 차량 12분 거리입니다. N Vineyard Blvd 입구 측 무료 주차장이 있으나 소규모이므로 만차 시 인근 노상 또는 차이나타운 유료 주차장을 이용하세요.",
        "유모차·소요시간: 전체적으로 평탄하고 나무 그늘이 짙어 유모차 산책에 최적이며 1–1.5시간이면 충분히 돌아봅니다(월·수–토 10:30 무료 도슨트 투어도 있으나 유아 동반은 자유 산책 추천).",
        "주의사항: 열대 수목이 울창해 유아용 모기 기피제가 필수입니다. 원내 독성 식물 구역(Poisonous Plants Garden)에서는 만 2세 아이가 잎이나 열매를 만지지 않도록 주의해 주세요.",
        "연계 코스: 바로 인근 비숍 박물관이나 호놀룰루 미술관, 다운타운 차이나타운 점심과 묶기 좋습니다.",
      ],
      gallery: [
        { src: W + "Foster_Botanical_Garden_entrance.jpg?width=800", cap: "호놀룰루 도심 속 오아시스 포스터 식물원 정문" },
        { src: W + "Foster_Botanical_Garden_sign.jpg?width=800", cap: "포스터 식물원 입구 안내 표지판" },
        { src: W + "Foster_Botanical_Garden_conservatory.jpg?width=800", cap: "희귀 난초와 열대 식물이 가득한 유리 온실(Conservatory)" },
        { src: W + "Foster_Garden_Garden_Path.jpg?width=800", cap: "유모차 산책에 좋은 울창한 그늘 산책로" },
        { src: W + "Foster_Garden_Gazebo_1.jpg?width=800", cap: "잠시 쉬어가기 좋은 식물원 내 열대 정자" },
        { src: W + "Foster_Garden_Buddha_Statue.jpg?width=800", cap: "식물원 명소인 가마쿠라 대불 복제 불상" },
        { src: W + "Banyan_tree_Foster_Botanical_Gardens.jpg?width=800", cap: "1850년대부터 자란 웅장한 반얀트리" },
        { src: W + "Baobab_Tree01.jpg?width=800", cap: "아이들이 신기해하는 거대한 바오밥나무" },
        { src: W + "Orchid%2C_Foster_Botanical_Garden_01.jpg?width=800", cap: "온실 주변의 화려한 열대 난초 꽃" },
        { src: W + "Palms%2C_Foster_Botanical_Garden_22.jpg?width=800", cap: "하늘 높이 뻗은 희귀 야자수 정원" },
      ],
    },
    {
      title: "호놀룰루 동물원 (Honolulu Zoo)",
      "expTags": ["동물·바다"], stroller: true, indoor: false,
      badge: "숙소 도보 7분 · 유모차 최적",
      hours: "매일 10:00–15:00 입장 (16:00 마감 · 12/25 휴무)",
      fee: "성인 $21 / 만 5세(3–12세) $13 / 만 2세 무료",
      img: W + "Honolulu_Zoo.jpg?width=800",
      imgQuery: "Honolulu Zoo Waikiki giraffe flamingo keiki zoo",
      officialUrl: "https://www.honolulu.gov/des/zoo/",
      review: "숙소에서 유모차를 끌고 단 7분이면 정문에 닿는 최고의 접근성! 기린·홍학·사자 등 아프리카 사바나 구역과 케이키 주 놀이터가 있어 아이 만족도가 매우 높습니다.",
      mapUrl: M + "Honolulu+Zoo+Waikiki",
      bullets: [
        "숙소에서 평탄한 길로 도보 7분(0.3마일) — 주차 걱정 없이 유모차로 바로 방문",
        "42.5에이커 전 구역 평지 포장도로로 유모차 이동 100% 최적화",
        "아프리카 사바나(기린·얼룩말·사자·홍학) & 어린이 놀이터·케이키 주(Keiki Zoo)",
        "만 2세 무료, 10:00 오픈런 시 선선하고 동물 활동량 최상",
      ],
      details: [
        "운영시간·휴무: 매일 10:00–15:00 입장(관람 마감 16:00), 연중무휴이며 크리스마스 당일(12/25)만 휴무입니다.",
        "공식 입장료: 일반 성인(13세+) $21, 어린이(3–12세) $13, 만 2세 이하 무료입니다.",
        "이동·주차: 숙소에서 도보 7분 거리라 도보 이동을 추천합니다(차량 이용 시 Kapahulu Ave 주차장 $1.50/시간, 최대 4시간).",
        "추천 동선·소요시간: 입장 마감이 15:00로 빠르므로 오전 10:00 오픈 직후 입장해 2–2.5시간 천천히 둘러보는 것이 가장 좋습니다.",
        "준비물 팁: 그늘이 없는 사바나 구간이 있으므로 유모차 햇빛 가리개, 모자, 선크림, 충분한 물과 간식을 챙기세요.",
      ],
      gallery: [
        { src: W + "Honolulu_Zoo.jpg?width=800", cap: "다이아몬드 헤드가 배경으로 보이는 호놀룰루 동물원 입구" },
        { src: W + "Honolulu_Zoo%2C_Kapahulu_Ave%2C_Honolulu_(503268)_(17068998877).jpg?width=800", cap: "카파훌루 애비뉴 쪽 호놀룰루 동물원 정문 전경" },
        { src: W + "Long_lines_%40_the_Honolulu_Zoo_(5608357054).jpg?width=800", cap: "가족 단위 방문객이 모이는 동물원 매표소 입구" },
        { src: W + "Giraffe_(Giraffa_camelopardalis_reticulata).jpg?width=800", cap: "아프리카 사바나 구역의 인기 동물 그물무늬기린" },
        { src: W + "Multiple_species_of_flamingo_at_the_Honolulu_Zoo.png?width=800", cap: "분홍빛 깃털이 화사한 홍학(플라밍고) 무리" },
        { src: W + "White_Pelican_%40_Honolulu_Zoo_(18782624952).jpg?width=800", cap: "연못가에서 쉬고 있는 커다란 흰사다새(펠리컨)" },
        { src: W + "Egret_%40_Honolulu_Zoo_(18166996793).jpg?width=800", cap: "열대 조류 구역의 백로" },
        { src: W + "Toco_toucans_(Ramphastos_toco)_(2854233691).jpg?width=800", cap: "큰 부리가 인상적인 토코투칸(왕부리새)" },
        { src: W + "Sun_Conures_(9163113923).jpg?width=800", cap: "알록달록한 색감의 썬코뉴어 앵무새" },
        { src: W + "Warthog_%40_Honolulu_Zoo_(18599812598).jpg?width=800", cap: "아프리카 사바나 구역의 흑멧돼지(워트호그)" },
      ],
    },
    {
      title: "호오말루히아 식물원",
      "expTags": ["자연·전망", "무료"], stroller: true, indoor: false,
      badge: "코올라우 산맥 절경 · 무료",
      hours: "09:00–16:00 (최종 진입 15:30 · 목·12/25·1/1 휴무)",
      fee: "입장·주차 전 연령 무료",
      img: W + "Ho'omaluhia_Botanical_Garden_-_mountain_view.JPG?width=800",
      imgQuery: "Hoomaluhia Botanical Garden Kaneohe Oahu Koolau mountains",
      officialUrl: "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/hoomaluhia-botanical-garden/",
      review: "병풍처럼 솟은 코올라우 산맥과 400에이커 열대 숲을 차로 드라이브하며 즐기고, 호수 변 잔디밭에서 여유롭게 산책할 수 있는 오아후 최고의 무료 힐링 명소입니다.",
      mapUrl: M + "Ho'omaluhia+Botanical+Garden+Kaneohe",
      bullets: [
        "400에이커 광활한 열대 수목원을 차량 드라이브 + 지정 주차장 산책으로 편안히 관람",
        "입장료·주차료 전 연령 무료, 로코 와이말루히아 호수 무료 캐치앤릴리즈 낚시 운영",
        "진입로 도로변 정차·촬영 금지 & 시속 15마일(15 MPH) 준수 필수",
        "매주 목요일 휴무 — 동부 코스(뵤도인·카일루아)와 묶기 최적",
      ],
      details: [
        "운영시간·휴무: 09:00–16:00(최종 차량 진입 15:30, 16:00 퇴장), 매주 목요일·크리스마스 당일(12/25)·신정(1/1) 휴무입니다.",
        "이동·주차: 숙소에서 차량 약 24분(14.5마일) 소요되며 내부 지정 주차장은 모두 무료입니다. 입구 야자수 진입로에서 정차해 사진 찍는 행위는 안전상 엄격히 금지됩니다.",
        "유모차·동선: 차로 세계 열대 지역별 테마 정원을 드라이브한 뒤 비지터 센터나 호수(Loko Waimaluhia) 주차장에 세우고 걷는 동선이 편합니다(비 온 뒤 흙길은 질퍽하므로 차량 이동 권장).",
        "소요 시간: 드라이브와 호수 산책·잔디밭 휴식 포함 1.5–2시간을 권장합니다.",
        "날씨·모기 대비: 윈드워드 산자락이라 12월 소나기가 잦고 모기가 많으므로 우비·우산, 여벌 옷, 유아용 모기 기피제를 꼭 챙기세요.",
      ],
      gallery: [
        { src: W + "Ho'omaluhia_Botanical_Garden_-_mountain_view.JPG?width=800", cap: "병풍처럼 펼쳐진 코올라우 산맥과 식물원 전경" },
        { src: "https://www.honolulu.gov/dpr/wp-content/uploads/sites/34/2024/04/hoomaluhia-4-1024x575.jpg", cap: "호놀룰루시 공식 대표 사진(야자수 길과 코올라우 산맥)" },
        { src: W + "Ho'omaluhia_Botanical_Garden_-_lake_view.JPG?width=800", cap: "평화로운 분위기의 로코 와이말루히아 호수 풍경" },
        { src: W + "Hoomaluhia_Botanical_Garden_-_Open_Area.jpg?width=800", cap: "아이들이 뛰놀기 좋은 넓고 푸른 잔디밭과 산맥" },
        { src: W + "Hoomaluhia_Botanical_Garden_(5).jpg?width=800", cap: "웅장한 산봉우리 아래 펼쳐진 열대 수목원" },
        { src: W + "Hoomaluhia_Botanical_Garden_-_Along_the_Stream_Trail.jpg?width=800", cap: "시냇물을 따라 이어지는 울창한 숲속 산책로" },
        { src: W + "Hoomaluhia_Botanical_Garden_-_Along_the_Stream_Trail_(2).jpg?width=800", cap: "열대 식물이 우거진 스트림 트레일 풍경" },
        { src: W + "Palm_Tree_Flowering_Bunch_-_Hoomaluhia_Botanical_Garden.jpg?width=800", cap: "이국적인 열대 야자수 꽃송이" },
        { src: W + "Blue_Marble_Closeup_-_Hoomaluhia_Botanical_Garden.jpg?width=800", cap: "신비로운 파란 구슬 열매(블루 마블 트리)" },
      ],
    },
    {
      title: "쿠알로아 랜치 (Movie Sites)",
      "expTags": ["체험·탈것", "자연·전망"], stroller: false, indoor: false,
      badge: "쥬라기 공원 촬영지 · 전 연령 버스",
      hours: "매일 운영 (체크인 08:00–16:30 · 12/25·1/1 휴무)",
      fee: "성인 $59.95 / 만 5세(3–12세) $39.95 / 만 2세 무료(+세금)",
      img: W + "Jurassic_Valley.jpg?width=800",
      imgQuery: "Kualoa Ranch Hollywood Movie Sites Tour Jurassic Valley Oahu",
      officialUrl: "https://www.kualoa.com/tours-and-activities",
      review: "영화 쥬라기 공원·콩의 압도적인 초록 협곡을 빈티지 스쿨버스로 누비는 투어로, 만 2세 유아까지 전 가족이 함께 탑승할 수 있는 유일한 대표 액티비티입니다.",
      mapUrl: M + "Kualoa+Ranch+Kaneohe+Hawaii",
      bullets: [
        "Movie Sites & Ranch Tour(90분)는 만 2세 포함 전 연령 탑승 가능 (유아 무료, 예약 등록 필수)",
        "쥬라기 공원 통나무 포토존, 콩: 스컬 아일랜드 세트, 2차 대전 벙커 하차 관람",
        "숙소에서 차량 약 39분(23.6마일), 넓은 전용 주차장 무료",
        "12월 성수기 오전 인기 타임은 조기 매진되므로 사전 온라인 예약 필수",
      ],
      details: [
        "운영시간·휴무: 매일 운영(체크인 08:00–16:30, 카페 07:30–15:00), 크리스마스 당일(12/25)과 신정(1/1)만 휴무입니다.",
        "공식 요금(Movie Sites 90분): 성인 $59.95, 어린이(만 3–12세) $39.95(+세금), 만 2세 이하 유아는 보호자 무릎 착석 무료이나 예약 시 Infant 인원으로 반드시 등록해야 합니다.",
        "연령 제한 주의: UTV(만 5세+), 정글 익스페디션·쥬라기 어드벤처(만 3세+)는 만 2세 탑승 불가이므로 온 가족 동반은 Movie Sites & Ranch Tour가 정답입니다.",
        "유모차·탑승 팁: 90분간 비포장 계곡길을 달리므로 만 2세는 아기띠 착용이나 보호자 품에 안는 것이 안전하며, 유모차는 차량이나 비지터 센터 라커에 보관하세요.",
        "체크인·소요시간: 투어 출발 45분 전 도착 권장. 투어 90분 + 비지터 센터 식사·기념품 포함 총 2.5–3시간 소요되며, 맞은편 모콜리이 섬(중국인 모자섬) 뷰도 일품입니다.",
      ],
      gallery: [
        { src: W + "Jurassic_Valley.jpg?width=800", cap: "영화 쥬라기 공원의 배경이 된 웅장한 쥬라기 밸리" },
        { src: W + "2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu%2C_Hawaii.jpg?width=800", cap: "카메하메하 하이웨이 변의 쿠알로아 랜치 메인 입구" },
        { src: W + "Looking_Up_%40_Jurassic_Park_(16576548108).jpg?width=800", cap: "깎아지른 초록 절벽이 압도적인 카아아와 계곡" },
        { src: W + "Kualoa_Ranch.jpg?width=800", cap: "쿠알로아 랜치 목장과 산맥의 파노라마 전경" },
        { src: W + "Kualoa_Ranch_(15606090355).jpg?width=800", cap: "영화 촬영지 투어 중 마주하는 드넓은 계곡 초원" },
        { src: W + "Kualoa_Ranch_(14992601213).jpg?width=800", cap: "투어 코스를 따라 이어지는 목장길과 산봉우리" },
        { src: W + "Kualoa_Ranch_(15616262652).jpg?width=800", cap: "쿠알로아 랜치 특유의 극적인 산악 능선" },
        { src: W + "Kualoa_Ranch_2014.jpg?width=800", cap: "초록빛 산자락과 목장이 어우러진 풍경" },
        { src: W + "2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu,_Hawaii.jpg?width=800", cap: "해안도로에서 바라본 카아아와 밸리 전경" },
        { src: W + "Chinaman's_Hat_-_Oahu_Hawaii.JPG?width=800", cap: "쿠알로아 랜치 맞은편 바다에 떠 있는 모콜리이 섬(중국인 모자섬)" },
      ],
    },
    {
      title: "하나우마 베이 스노클링",
      "expTags": ["동물·바다"], stroller: false, indoor: false,
      badge: "이틀 전 07시 예약 · 만 12세 이하 무료",
      hours: "수–일 06:45–16:00 (입장 –13:30 · 월·화·12/25 휴무)",
      fee: "성인 $25(+수수료) / 만 5세·만 2세 무료 · 주차 $3",
      img: W + "Hanauma_Bay.jpg?width=800",
      imgQuery: "Hanauma Bay Nature Preserve Oahu snorkeling coral reef",
      officialUrl: "https://www.honolulu.gov/dpr/hanauma-bay-nature-preserve/",
      review: "화산 분화구가 만든 에메랄드빛 천연 해양 보호구역으로, 얕은 물가에서도 열대어를 볼 수 있어 성인 스노클링과 유아 모래놀이를 함께 즐기기 좋습니다.",
      mapUrl: M + "Hanauma+Bay+Nature+Preserve+Honolulu",
      bullets: [
        "방문 이틀 전 오전 07:00(HST) 온라인 사전 예약 필수 (만 12세 이하 무료·인원 등록 필수)",
        "매주 월·화요일 및 크리스마스(12/25)·신정(1/1) 휴무",
        "입장 전 9분 해양 보호 교육 영상 시청 필수 (한국어 자막·안내 지원)",
        "언덕 경사가 가팔라 10분 간격 운행하는 트램(Tramway) 이용 추천",
      ],
      details: [
        "운영시간·휴무: 수–일요일 06:45–16:00(최종 입장 13:30, 해변 퇴장 15:30). 매주 월·화요일과 12/25·1/1은 휴무입니다.",
        "입장료·주차: 비거주자 성인(13세+) $25(+수수료), 만 12세 이하 무료입니다. 숙소에서 차량 21분(11.4마일), 주차비 $3(조기 만차되므로 07:00–09:00 타임 예약 강력 권장)입니다.",
        "유아 동반 팁: 오전 일찍이 가장 맑고 잔잔합니다. 만 5세는 어린이용 수경·마스크, 만 2세는 모래놀이 도구·래시가드를 챙기고 얕은 물에서도 보호자가 밀착 주시하세요.",
        "준비물 필수: 하단 해변에는 매점이 없으므로 식수·간식·비치타월·돗자리와 리프 세이프(Reef-Safe) 선크림을 미리 챙겨 내려가야 합니다.",
        "소요 시간: 영상 시청, 트램 이동, 물놀이, 야외 샤워까지 총 3–4시간이 적당합니다.",
      ],
      gallery: [
        { src: W + "Hanauma_Bay.jpg?width=800", cap: "에메랄드빛 산호초가 한눈에 들어오는 하나우마 베이 대표 전경" },
        { src: W + "Hanauma_Bay_Preserve_(53312032222).jpg?width=800", cap: "화산 분화구 지형에 형성된 하나우마 베이 자연보호구역" },
        { src: W + "Hanauma_Bay_Panoramic.jpg?width=800", cap: "만 전체가 펼쳐지는 와이드 파노라마 뷰" },
        { src: W + "Hanauma_Bay_from_Visitor_Center_HDR_-_August_2010_-_panoramio.jpg?width=800", cap: "상단 비지터 센터 전망대에서 내려다본 해변" },
        { src: W + "Hanauma_Bay_from_the_Road_Down_HDR_-_August_2010_-_panoramio.jpg?width=800", cap: "해변으로 내려가는 언덕길에서 본 하나우마 베이" },
        { src: W + "Hanauma_Bay_Beach_Detail.JPG?width=800", cap: "야자수와 하얀 모래사장이 이어지는 해변 디테일" },
        { src: W + "Hanauma_Bay_beach%2C_view_from_water.jpg?width=800", cap: "바다 쪽에서 바라본 얕고 잔잔한 해변 풍경" },
        { src: W + "Hanauma_Bay-aerial.JPG?width=800", cap: "산호초 지대가 선명하게 보이는 하나우마 베이 항공 뷰" },
        { src: W + "Sea_turtle_hanauma_bay.jpg?width=800", cap: "운이 좋으면 만날 수 있는 하나우마 베이의 바다거북(호누)" },
        { src: W + "Hanauma_Bay_and_Koko_Crater%2C_Honolulu_(503735)_(20914600892).jpg?width=800", cap: "코코 크레이터와 어우러진 하나우마 베이 해안선" },
      ],
    },
    {
      title: "돌 플랜테이션 (파인애플 기차)",
      "expTags": ["체험·탈것"], stroller: true, indoor: false,
      badge: "노스쇼어 길목 · 무료 주차",
      hours: "매일 09:30–17:30 (티켓 –17:00 · 12/25 휴무)",
      fee: "입장 무료 · 기차 성인 $15 / 만 5세 $12.85 / 만 2세 무료",
      img: W + "Dole_Plantation_Pineapple_Express_Train_(3752644959).jpg?width=800",
      imgQuery: "Dole Plantation Oahu Pineapple Express train Dole Whip",
      officialUrl: "https://www.doleplantation.com/tours/",
      review: "파인애플 농장을 20분간 달리는 꼬마 기차와 달콤한 원조 돌휩 아이스크림 조합으로 만 5세·만 2세 모두 기분 좋게 즐기는 노스쇼어 필수 경유지입니다.",
      mapUrl: M + "Dole+Plantation+Wahiawa+Hawaii",
      bullets: [
        "파인애플 익스프레스 기차(약 20분): 성인 $15 / 만 5세 $12.85 / 만 2세 무료 (현장 선착순 발권)",
        "비지터 센터·기프트숍·돌휩(Dole Whip) 매장·잉어 연못 무료 입장",
        "숙소에서 차량 약 35분(26.2마일), 대형 주차장 무료",
        "정오 단체 버스 혼잡을 피해 09:30–10:00 오픈 직후 기차부터 발권 추천",
      ],
      details: [
        "운영시간·휴무: 매일 09:30–17:30(어트랙션 티켓 17:00 마감), 크리스마스 당일(12/25) 휴무입니다.",
        "공식 요금: 기차 성인 $15 / 4–12세 $12.85 / 4세 미만 무료, 미로 성인 $10 / 어린이 $8, 콤보(기차+미로) 성인 $20.75 / 어린이 $16.25(현장 선착순 구매, 사전 예약 불가)입니다.",
        "유모차·미로 팁: 비지터 센터와 정원은 유모차 이동이 수월하나 기차 탑승 시 유모차는 승강장에 보관해야 합니다. 미로는 그늘이 없고 40–60분 걸려 만 2세 동반 시 기차+돌휩 위주 1.5–2시간 코스를 추천합니다.",
        "편의시설: 남녀 화장실이 잘 갖춰져 있으나 별도 유모차 대여는 없으므로 개인 유모차를 챙기세요.",
        "연계 코스: 와이메아 밸리·할레이바 타운 등 노스쇼어 일정 가는 길에 오전에 들르면 동선이 매끄럽습니다(주차장 옆 레인보우 유칼립투스 나무도 볼거리).",
      ],
      gallery: [
        { src: W + "Dole_Plantation_Pineapple_Express_Train_(3752644959).jpg?width=800", cap: "농장을 달리는 파인애플 익스프레스 기차" },
        { src: W + "The_Pineapple_Express_(185696645).jpeg?width=800", cap: "야자수 아래 정차한 파인애플 익스프레스 열차" },
        { src: W + "Dole_Pineapple_Plantation%2C_Oahu%2C_Hawaii%2C_USA1.jpg?width=800", cap: "돌 플랜테이션의 드넓은 파인애플 밭 전경" },
        { src: W + "Dole_Pineapple_Plantation_Field.jpg?width=800", cap: "줄지어 자라는 하와이 파인애플 재배지" },
        { src: W + "Pineapple_Garden_Maze_(2858310906).jpg?width=800", cap: "기네스북에 등재된 파인애플 가든 미로" },
        { src: W + "USMC-14203.jpg?width=800", cap: "돌 플랜테이션 입구 안내판과 파인애플 조형물" },
        { src: W + "2021-10-06_16_34_39_A_cup_of_Dole_Whip_at_the_Dole_Plantation_in_Oahu%2C_Hawaii.jpg?width=800", cap: "시원하고 달콤한 대표 디저트 돌휩(Dole Whip)" },
        { src: W + "2021-10-06_16_25_54_Sugar_cane_growing_at_the_Dole_Plantation_in_Oahu%2C_Hawaii.jpg?width=800", cap: "농장 내 사탕수수와 열대 작물 정원" },
        { src: W + "2021-10-06_16_02_10_Banana_trees_at_the_Dole_Plantation_in_Oahu%2C_Hawaii.jpg?width=800", cap: "열대 바나나 나무가 자라는 플랜테이션 가든" },
      ],
    },
    {
      title: "와이메아 밸리 (식물원+폭포)",
      "expTags": ["자연·전망", "문화·역사"], stroller: true, indoor: false,
      badge: "유모차 가능 폭포 · 12월 매일 개장",
      hours: "12/1–30 매일 09:00–16:00 (12/24 –15시 · 12/25 휴무)",
      fee: "성인 $26 / 만 5세(4–12세) $18 / 만 2세 무료 (셔틀 별도)",
      img: W + "Waimea_Falls%2C_O%CA%BBahu_(2024)-104A4148.jpg?width=800",
      imgQuery: "Waimea Valley Waimea Falls Oahu Hawaii botanical garden",
      officialUrl: "https://www.waimeavalley.net/admission",
      review: "입구에서 폭포까지 전 구간 완만한 포장도로여서 유모차를 밀고 오아후에서 가장 편하게 닿을 수 있는 폭포이자, 라이프가드와 무료 구명조끼가 구비된 안전한 폭포 물놀이 명소입니다.",
      mapUrl: M + "Waimea+Valley+Haleiwa+Hawaii",
      bullets: [
        "입구–와이메아 폭포 편도 0.75마일(왕복 2.4km) 전 구간 평탄한 포장도로로 유모차 최적",
        "12월(12/1–30)은 월요일 휴무 없이 매일 09:00–16:00 운영 (12/24 15시 마감, 12/25 휴무)",
        "폭포 연못 라이프가드 상주 & 구명조끼 무료 대여 (기상·수질에 따라 수영 허용)",
        "하산 시 아이가 지치면 편도 셔틀($10, 14:00 티켓 마감) 활용 가능",
      ],
      details: [
        "운영시간·휴무: 12월은 매일 09:00–16:00 운영하며, 12/24(목)은 09:00–15:00 단축 운영, 크리스마스 당일(12/25)은 휴무입니다.",
        "공식 요금: 성인 $26, 어린이(만 4–12세) $18, 만 3세 이하(만 2세) 무료입니다. 내부 셔틀은 선택 이용(편도 $10 / 왕복 $20, 14:00 발권 마감)입니다.",
        "이동·주차: 숙소에서 차량 약 55분(38.2마일) 소요됩니다. 12월 노스쇼어 파도 시즌에는 주차장이 빠르게 차므로 오전 방문을 권장합니다(주차 요금 정책은 현장 안내 확인).",
        "추천 동선·준비물: 올라갈 때 열대 식물원과 하와이 전통 가옥(카우할레)을 구경하고, 폭포에서 물놀이 후 하산 시 필요하면 셔틀을 타세요. 수영복·수건·아쿠아슈즈·유아용 모기 기피제가 필수입니다.",
        "소요 시간·주의: 총 2–3시간 추천. 우천이나 유량 증가 시 폭포 수영이 일시 중단될 수 있으니 입장 시 매표소에서 당일 수영 가능 여부를 확인하세요.",
      ],
      gallery: [
        { src: W + "Waimea_Falls%2C_O%CA%BBahu_(2024)-104A4148.jpg?width=800", cap: "울창한 열대 숲속으로 떨어지는 와이메아 폭포" },
        { src: W + "Waimea_Falls_(5216452573).jpg?width=800", cap: "라이프가드가 상주하는 와이메아 폭포 연못" },
        { src: W + "Waimea_Falls.jpg?width=800", cap: "시원하게 쏟아지는 와이메아 폭포 정면 풍경" },
        { src: W + "Waimea_Valley_Audubon_Center_-_general_view.JPG?width=800", cap: "희귀 열대 식물이 가득한 와이메아 밸리 식물원" },
        { src: W + "Waimea_Valley_Audubon_Center%2C_Oahu%2C_Hawaii_-_waterfall_view.JPG?width=800", cap: "계곡 깊숙이 자리한 와이메아 폭포 전경" },
        { src: W + "Hale_Ola.JPG?width=800", cap: "하와이 전통 가옥 카우할레(할레 올라) 복원지" },
        { src: W + "Hale_O_Lono_Heiau_01.JPG?width=800", cap: "고대 하와이 농경의 신전 할레 오 로노 헤이아우" },
        { src: W + "2021-10-06_14_10_12_Forests_along_the_main_trail_to_Waihi_Falls_within_Waimea_Valley_on_Oahu%2C_Hawaii.jpg?width=800", cap: "유모차로 걷기 좋은 폭포 방향 포장 산책로" },
        { src: W + "2021-10-06_13_45_31_Picnic_tables_and_snack_bar_along_the_trail_to_Waihi_Falls_within_Waimea_Valley_in_Oahu%2C_Hawaii.jpg?width=800", cap: "산책로 중간의 피크닉 테이블과 스낵바 쉼터" },
        { src: W + "2021-10-06_13_27_13_View_northwest_down_the_Waimea_River_from_the_trail_to_Waihi_Falls_within_Waimea_Valley_in_Oahu%2C_Hawaii.jpg?width=800", cap: "산책로에서 내려다본 와이메아 강과 계곡" },
      ],
    },
    {
      title: "뵤도인 사원 (Byodo-In)",
      "expTags": ["문화·역사", "자연·전망"], stroller: true, indoor: false,
      badge: "코올라우 배경 · 잉어 먹이주기",
      hours: "매일 08:30–16:30 (12/24 –12시 · 12/25 휴무)",
      fee: "성인 $10 / 만 2–12세 $6 (카드 전용) · 주차 $6",
      img: W + "Byodo-In_Temple_in_Hawaii.jpg?width=800",
      imgQuery: "Byodo-In Temple Oahu Hawaii koi pond Koolau mountains",
      officialUrl: "https://byodo-in.com/visit/",
      review: "웅장한 코올라우 산맥 아래 평화로운 붉은 사원과 수백 마리 비단잉어·거북이·평화의 종 타종 체험까지 1시간 내외로 짧고 강렬한 인상을 남기는 동부 명소입니다.",
      mapUrl: M + "Byodo-In+Temple+Kaneohe+Hawaii",
      bullets: [
        "기프트숍에서 잉어 먹이를 사서 수백 마리 비단잉어·거북이·흑고니 먹이주기 체험",
        "사원 입구 대형 범종(평화의 종) 직접 타종 체험 — 만 5세·2세 모두 인기",
        "현장 신용카드 결제만 가능(현금 불가), 성인 $10 / 만 2–12세 $6 / 주차 $6",
        "코올라우 산맥 병풍 배경의 인생 가족 사진 스폿 (소요 시간 45–60분)",
      ],
      details: [
        "운영시간·휴무: 매일 08:30–16:30(최종 입장 16:15), 크리스마스 이브(12/24)는 08:30–12:00 단축 운영, 크리스마스 당일(12/25) 휴무입니다.",
        "공식 요금·주차: 성인 $10, 만 2–12세(만 5세·만 2세 모두 해당) $6, 주차 $6이며 현장 신용카드 결제만 가능합니다. 숙소에서 차량 약 33분(17마일) 거리로 묘지 공원 안쪽 도로 끝까지 들어가면 사원 앞 주차장에 닿습니다.",
        "유모차·안전 주의: 연못 둘레와 정원은 평탄해 유모차 이동이 편하지만 본당 내부(아미타불) 입장 시 신발을 벗고 계단을 올라야 합니다. 연못 가장자리에 난간이 없는 구간이 있어 만 2세 아이 손을 꼭 잡아주세요.",
        "날씨 대비: 코올라우 산맥 바로 아래라 소나기가 잦으므로 접이식 우산이나 유모차 레인커버를 챙기세요.",
        "연계 코스: 카일루아 비치, 호오말루히아 식물원, 쿠알로아 랜치와 동부 드라이브 코스로 묶기 좋습니다.",
      ],
      gallery: [
        { src: W + "Byodo-In_Temple_in_Hawaii.jpg?width=800", cap: "잔잔한 연못에 비친 뵤도인 사원 정면" },
        { src: W + "Byodo-In_Temple_at_the_base_of_the_Ko'olau_Mountains.jpg?width=800", cap: "웅장한 코올라우 산맥 아래 자리한 뵤도인 사원" },
        { src: W + "Byodo-In_Temple%2C_front_view.jpg?width=800", cap: "일본 교토 평등원을 본뜬 붉은 목조 본당" },
        { src: W + "Byodo-In_temple_at_Valley_of_the_Temples_Memorial_Park.jpg?width=800", cap: "밸리 오브 더 템플스 메모리얼 파크 내 사원 전경" },
        { src: W + "Byodo-In_Temple._Hawaii._(15077583556).jpg?width=800", cap: "푸른 잔디와 열대 나무에 둘러싸인 사원" },
        { src: W + "Bridge_at_entrance_to_Byodo-in_Temple_-_panoramio.jpg?width=800", cap: "사원 경내로 들어서는 입구 다리" },
        { src: W + "Koi_at_Byodo-In_Temple%2C_Oahu.JPG?width=800", cap: "연못을 가득 메운 형형색색 비단잉어 떼" },
        { src: W + "Koi_Pond_%40_Byodo-In_Temple_(15402918187).jpg?width=800", cap: "평화로운 분위기의 뵤도인 사원 잉어 연못" },
        { src: W + "Meditation_pavillion_(8622725037).jpg?width=800", cap: "연못가에서 쉬어갈 수 있는 명상 정자" },
        { src: W + "Statue_of_the_Lotus_Buddha_at_Byodo-In_Temple.jpg?width=800", cap: "본당 내부에 모셔진 대형 금빛 아미타불 좌상" },
      ],
    },
    {
      title: "카일루아 비치 파크",
      "expTags": ["동물·바다", "무료"], stroller: false, indoor: false,
      badge: "에메랄드 백사장 · 무료 주차·샤워",
      hours: "공원 04:00–24:00 · 주차장·화장실 05:00–22:00 (연중무휴)",
      fee: "입장·주차 전 연령 무료",
      img: W + "Kailua_Beach_(4674122318).jpg?width=800",
      imgQuery: "Kailua Beach Park Oahu Hawaii turquoise water Mokulua",
      officialUrl: "https://www.honolulu.gov/dpr/park-closure-hours/",
      review: "산호초 없이 고운 흰 모래와 에메랄드빛 잔잔한 바다, 화장실·샤워기·그늘 잔디밭·무료 주차장까지 완벽히 갖춰 영유아 가족에게 라니카이보다 훨씬 편한 최고의 비치입니다.",
      mapUrl: M + "Kailua+Beach+Park+Oahu+Hawaii",
      bullets: [
        "바닥이 고운 백사장으로 완만하게 깊어지고 오전에는 잔잔해 만 2·5세 물놀이 최상",
        "화장실·야외 샤워기·그늘진 잔디밭·피크닉 테이블·라이프가드(08:00–18:30) 완비",
        "입구 앞 칼라파와이 마켓에서 샌드위치·커피를 사서 그늘 잔디 피크닉 추천",
        "주말·연말에는 10시 이후 주차 만차 — 09:00–09:30 이전 도착 권장",
      ],
      details: [
        "운영시간·휴무: 공원은 04:00–24:00, 주차장·화장실·샤워실은 05:00–22:00 개방(크리스마스 포함 연중무휴), 라이프가드는 매일 08:00–18:30 상주합니다.",
        "이동·주차: 숙소에서 차량 약 31분(16.2마일, Pali Hwy 경유) 소요되며 공원 내 무료 공영 주차장이 여러 곳 있습니다(오전 9시 반 이전 도착 추천).",
        "유모차 활용: 공원 잔디밭과 화장실·피크닉 구역까지 포장 보도가 이어지므로 백사장 진입 직전 그늘진 잔디밭에 베이스캠프를 잡으면 짐 이동이 매우 편합니다.",
        "오전 방문 추천: 오후로 갈수록 동부 무역풍이 강해져 모래가 날리고 체감 수온이 내려갈 수 있으므로 오전 2–3시간 물놀이 후 카일루아 타운(차량 5분) 점심 코스가 이상적입니다.",
        "준비물: 바람막이, 비치타월, 모래놀이 장난감, 여벌 옷을 챙기세요.",
      ],
      gallery: [
        { src: W + "Kailua_Beach_(4674122318).jpg?width=800", cap: "에메랄드빛 바다와 고운 백사장이 펼쳐진 카일루아 비치" },
        { src: W + "Kailua_Beach_lifeguard_tower_at_sunset.jpg?width=800", cap: "카일루아 비치 파크의 라이프가드 타워와 해변" },
        { src: W + "Ka'ihekauila_(9215889526).jpg?width=800", cap: "카일루아 비치 파크 해변의 하와이 전통 카누" },
        { src: W + "Ocean_view_from_Kailua%2C_Oahu.jpg?width=800", cap: "맑고 잔잔한 카일루아 바다 풍경" },
        { src: W + "View_of_Kailua_Bay_(27217112054).jpg?width=800", cap: "드넓게 이어진 카일루아 베이 해안선" },
        { src: W + "-View_of_Kailua_and_the_Mokulua_Islands%2C_Oahu_(27217135504).jpg?width=800", cap: "카일루아 해변과 앞바다의 모쿨루아 쌍둥이 섬" },
        { src: W + "Mokulua_Islands%2C_Oahu_Hawaii.JPG?width=800", cap: "카일루아·라니카이 앞바다에 떠 있는 모쿨루아 섬" },
        { src: W + "Kailua_Aerial.jpg?width=800", cap: "하늘에서 내려다본 카일루아 비치의 맑은 수색" },
        { src: W + "Kalapawai_Market%2C_South_Kalaheo_Ave%2C_Kailua_(503418)_(18967348544).jpg?width=800", cap: "카일루아 비치 파크 입구의 명소 칼라파와이 마켓" },
      ],
    },
    {
      title: "마카푸우 등대 트레일",
      "expTags": ["자연·전망", "동물·바다", "무료"], stroller: true, indoor: false,
      badge: "유모차 포장 트레일 · 12월 고래 관찰",
      hours: "동절기(12월) 매일 07:00–18:45 (365일 연중무휴)",
      fee: "입장·주차 전 연령 무료",
      img: W + "Makapu'u_Lighthouse_from_hiking_trail.JPG?width=800",
      imgQuery: "Makapuu Point Lighthouse Trail Oahu Hawaii whales",
      officialUrl: "https://dlnr.hawaii.gov/dsp/hiking/oahu/makapuu-point-lighthouse-trail/",
      review: "왕복 3.2km 전 구간이 아스팔트로 포장되어 유모차를 밀고 정상 전망대까지 오를 수 있으며, 12월에는 붉은 지붕 등대 너머로 혹등고래를 찾는 재미가 쏠쏠합니다.",
      mapUrl: M + "Makapu'u+Point+Lighthouse+Trail+Oahu",
      bullets: [
        "왕복 2마일(3.2km) 전 구간 아스팔트 포장도로로 유모차 하이킹 가능",
        "11–5월 혹등고래 회유 시즌 — 트레일 중간 고래 관찰 포인트·망원경 활용",
        "입장료·주차료 무료, 크리스마스(12/25) 포함 365일 연중무휴 개방",
        "화장실·매점·그늘 없음 — 출발 전 화장실 다녀오고 식수·모자 필수",
        "🐋 12월 혹등고래 명소 1위: 트레일 중간 2번째 전망대(고래 안내판)에서 바람 약한 오전(07–10시) 카이위 해협 수평선을 15분 스캔하면 무료 혹등고래 물기둥 목격 확률이 가장 높습니다."
      ],
      details: [
        "운영시간·휴무: 동절기(노동절 다음 날–3/31) 매일 07:00–18:45 개방하며 크리스마스 포함 365일 무료 이용 가능합니다.",
        "이동·주차: 숙소에서 차량 약 27분(14마일, H-1 E → HI-72 경유), 전용 무료 주차장을 이용합니다. 차량 절도 주의 구역이므로 차 안에 짐을 절대 보이지 않게 두세요.",
        "화장실·그늘 주의: 트레일 입구와 정상 모두 화장실·매점·나무 그늘이 전혀 없습니다. 인근 샌디 비치나 하와이 카이 상가에서 화장실을 미리 다녀오고 식수를 충분히 챙기세요.",
        "유모차·강풍 팁: 지속적인 오르막(고도차 약 150m)이므로 하산 시 유모차 손목 스트랩을 꼭 착용하고, 정상은 바람이 강하므로 턱끈 있는 모자·바람막이·선크림을 준비해 오전 07:30–09:00 방문을 추천합니다.",
        "소요 시간·안전: 아이들과 천천히 왕복 1.5–2시간 소요됩니다. 등대 자체는 출입 금지이며 절벽 아래 비공식 샛길(타이드풀)은 매우 위험하니 절대 내려가지 마세요.",
      ],
      gallery: [
        { src: W + "Makapu'u_Lighthouse_from_hiking_trail.JPG?width=800", cap: "하이킹 트레일에서 내려다본 붉은 지붕 마카푸우 등대" },
        { src: W + "View_from_makapu%E2%80%99u_lighthouse_point.jpg?width=800", cap: "정상 전망대에서 바라본 동부 해안과 마나나(래빗) 섬" },
        { src: W + "Makapu'u_Lighthouse.JPG?width=800", cap: "푸른 바다 절벽 위에 자리한 1909년 건립 마카푸우 등대" },
        { src: W + "Makapu'u_Point_lighthouse_(2)_(46507456711).jpg?width=800", cap: "마카푸우 포인트 절벽과 에메랄드빛 파도" },
        { src: W + "Makapuu_Point_Lighthouse%2C_Oahu%2C_Hawaii_-_panoramio.jpg?width=800", cap: "트레일 정상에서 감상하는 마카푸우 등대 클로즈업" },
        { src: W + "A153%2C_Oahu%2C_Hawaii%2C_USA%2C_Makapu'u_Point%2C_lighthouse%2C_2007.JPG?width=800", cap: "카이위 해안 절벽과 마카푸우 등대 전경" },
        { src: W + "Makapu%CA%BBu_Point_Hawaii.JPG?width=800", cap: "마카푸우 포인트 해안선과 깎아지른 절벽" },
        { src: W + "Koko_Head_crater_and_Kaiwi_shoreline_from_Makapuu_trail%2C_Oahu%2C_Hawaii_-_panoramio.jpg?width=800", cap: "트레일에서 조망하는 코코 헤드 분화구와 카이위 해안" },
        { src: W + "Koko_Head_crater_and_Kaiwi_shoreline_from_Makapuu_trail%2C_Oahu%2C_Hawaii_-_panoramio_(1).jpg?width=800", cap: "오르막길에서 뒤돌아본 남동부 해안 파노라마" },
      ],
    },
    {
      title: "진주만 국립 기념관",
      "expTags": ["문화·역사", "무료"], stroller: true, indoor: false,
      badge: "역사 기념관 · 보트 예약 $1/인",
      hours: "매일 07:00–17:00 (보트 08:00–15:30 · 12/25·1/1 휴무)",
      fee: "비지터 센터 무료 · 보트 예약 $1/인(유아 포함) · 주차 $7",
      img: W + "USS_Arizona_Memorial%2C_Pearl_Harbor%2C_Honolulu%2C_HI_-_52264431290.jpg?width=800",
      imgQuery: "Pearl Harbor National Memorial USS Arizona Memorial Oahu",
      officialUrl: "https://www.nps.gov/valr/planyourvisit/hours.htm",
      review: "태평양 전쟁의 역사를 생생히 만나는 오아후 대표 사적지로, 미 해군 보트를 타고 침몰한 USS 애리조나함 위의 순백 기념관을 방문하는 경험이 인상적입니다.",
      mapUrl: M + "Pearl+Harbor+National+Memorial+Honolulu",
      bullets: [
        "비지터 센터·전시관 2곳·기록영화 전원 무료, USS 애리조나 보트 예약 수수료 $1/인",
        "구명조끼 정원 규정상 만 5세·만 2세도 반드시 1인 1티켓(Recreation.gov) 예약 필수",
        "불투명 가방 반입 금지 — 여벌 옷·물티슈는 투명 지퍼백에 담아 유모차 하단 반입",
        "해군 보트·기념관 내 유모차 반입 불가 (극장 앞 보관 + 아기띠 착용 필수)",
      ],
      details: [
        "운영시간·휴무: 매일 07:00–17:00(USS 애리조나 보트 08:00–15:30, 12:00–13:00 휴항), 추수감사절·크리스마스 당일(12/25)·신정(1/1) 휴무(12/24 정상 운영)입니다.",
        "이동·주차: 숙소에서 차량 약 21분(12.3마일, 출근 시간대 30–40분) 소요되며 주차비 1일 $7(주차장 내 QR 결제)입니다.",
        "가방·유모차 규정: 백팩·토트백 등 불투명 가방 반입이 엄격히 금지됩니다(입구 유료 보관소 이용 가능). 여벌 옷·물티슈·간식은 투명 지퍼백에 담아 유모차 하단에 넣으면 반입 가능하며, 보트 탑승 시 유모차는 극장 앞에 세우고 아기띠를 사용하세요.",
        "추천 동선: 예약 1시간 전 도착 → 무료 전시관 2곳 관람 → 10분 전 극장 체크인 → 23분 기록영화 → 해군 보트·애리조나 기념관(약 45분) 순으로 총 2–2.5시간 소요됩니다.",
        "식음료·에티켓: 실내·보트·기념관에는 물만 반입 가능하며, 추모 공간이므로 정숙을 유지하고 Recreation.gov 예약 QR코드를 미리 캡처해 두세요.",
      ],
      gallery: [
        { src: W + "USS_Arizona_Memorial%2C_Pearl_Harbor%2C_Honolulu%2C_HI_-_52264431290.jpg?width=800", cap: "진주만 바다 위에 떠 있는 USS 애리조나 기념관" },
        { src: W + "USS_Arizona_Memorial_(10764991403).jpg?width=800", cap: "침몰한 애리조나함 선체 위에 세워진 순백의 기념관" },
        { src: W + "USS_Arizona_Memorial%2C_Pearl_Harbor%2C_Oahu.jpg?width=800", cap: "푸른 하늘과 어우러진 USS 애리조나 기념관 전경" },
        { src: W + "Pearl_Harbor_Visitor_Center_is_the_entry_point_of_the_Pearl_Harbor_National_Memorial.jpg?width=800", cap: "진주만 국립 기념관 비지터 센터와 애리조나 기념관" },
        { src: W + "USS_Arizona_Memorial_from_the_boat.JPG?width=800", cap: "미 해군 셔틀 보트에서 바라본 기념관 모습" },
        { src: W + "USS_Arizona_Memorial_from_the_tour_boat.JPG?width=800", cap: "보트로 접근하며 만나는 USS 애리조나 기념관" },
        { src: W + "USS_Arizona_memorial_list_of_names_at_Pearl_Harbor.jpg?width=800", cap: "희생자들의 이름이 새겨진 기념관 내부 추모의 벽" },
        { src: W + "USS_Arizona_from_USS_Arizona_Memorial%2C_Pearl_Harbor%2C_Honolulu%2C_HI_-_52263949251.jpg?width=800", cap: "기념관 아래 수면으로 보이는 애리조나함 잔해" },
        { src: W + "USS_Arizona_Memorial_Flag%2C_Pearl_Harbor%2C_Oahu.jpg?width=800", cap: "기념관에 휘날리는 성조기" },
        { src: W + "Arizona_Memorial_With_USS_Missouri_1.jpg?width=800", cap: "애리조나 기념관 너머로 보이는 USS 미주리 전함" },
      ],
    },
    {
      title: "호놀룰루 미술관 (Honolulu Museum of Art)",
      "expTags": ["문화·역사"], stroller: true, indoor: true,
      badge: "숙소 키 혜택(성인1+자녀 무료)",
      hours: "수·목·토·일 10–18시 / 금 10–21시 (월·화·12/25 휴관)",
      fee: "일반 성인 $25 · 만 18세 이하 무료 · 숙소 키 성인 1+자녀 무료!",
      img: W + "Honolulu_Museum_of_Art_-_entrance_veranda.JPG?width=800",
      imgQuery: "Honolulu Museum of Art HoMA courtyard Monet Van Gogh",
      officialUrl: "https://honolulumuseum.org/",
      review: "Aston Waikiki Sunset 객실 키 혜택으로 성인 1명 요금($25)만으로 모네·고흐·고갱 명화와 아름다운 야외 중정을 유모차로 쾌적하게 누리는 품격 있는 실내 코스입니다.",
      mapUrl: M + "Honolulu+Museum+of+Art+900+S+Beretania+St",
      bullets: [
        "숙소 어메니티 피 혜택: 성인 1명 + 만 18세 미만 자녀 전원 무료 (4인 가족 성인 1명분만 결제)",
        "모네 〈수련〉, 반 고흐 〈밀밭〉, 세잔, 고갱 등 인상주의 거장 원화 소장",
        "오픈에어 야외 중정(중앙·아시아·지중해식) 구조로 아이가 답답할 때 바로 야외 휴식 가능",
        "숙소에서 차량 9–10분(3.1마일), 전 구역 유모차 친화 & 무료 유모차 대여 가능",
      ],
      details: [
        "운영시간·휴무: 수·목·토·일 10:00–18:00, 금 10:00–21:00 운영하며 매주 월·화요일과 12/25·1/1 휴관합니다(12/24·12/31은 16:00 조기 마감).",
        "입장료·숙소 혜택: 일반 성인 $25, 만 18세 이하 무료입니다. Aston Waikiki Sunset 어메니티 피 혜택(성인 1+만 18세 미만 자녀 무료)을 적용하면 성인 1명분($25)만 결제하면 됩니다(체크인 시 프런트 이용 방법 확인 권장).",
        "이동·주차: 숙소에서 차량 9–10분 거리이며, 본관 뒤 HoMA 아트 스쿨 주차장(1111 Victoria St, 카드 전용, 시간당 $3·일 최대 $8 / 입장객 발리데이션 여부 입구 확인)을 이용합니다.",
        "추천 동선: 개관(10:00) 또는 수·목 오후 방문 → 인상주의 명화실 → 아시아·하와이 컬렉션 → 야외 HoMA 카페(11:00–15:00) 순으로 1.5–2시간 관람을 추천합니다.",
        "주의사항: 백팩·큰 가방·우산은 안내 데스크에 보관해야 하며 외부 음식·음료 반입 금지(플래시 없는 촬영은 대부분 허용)입니다.",
      ],
      gallery: [
        { src: W + "Honolulu_Museum_of_Art_-_entrance_veranda.JPG?width=800", cap: "하와이·스페인 식민지 양식의 미술관 정면 베란다" },
        { src: W + "Honolulu_Academy_of_Arts.jpg?width=800", cap: "열대 정원과 어우러진 호놀룰루 미술관 외관" },
        { src: "https://hawaiitravelwithkids.com/wp-content/uploads/2020/01/Asian-Courtyard-at-Honolulu-Museum-of-Art.jpg", cap: "평화로운 분위기의 미술관 내부 야외 아시아 중정" },
        { src: W + "Claude_Monet_-_Water_Lilies%2C_1917-1919.JPG?width=800", cap: "대표 소장품 클로드 모네 〈수련〉(1917–1919)" },
        { src: W + "Vincent_van_Gogh%2C_Wheat_Field%2C_June_1888%2C_Oil_on_canvas.jpg?width=800", cap: "대표 소장품 빈센트 반 고흐 〈밀밭〉(1888)" },
        { src: W + "Paul_C%C3%A9zanne_-_'Un_Clos'_('A_Close')%2C_c._1890.JPG?width=800", cap: "대표 소장품 폴 세잔 〈울타리 안〉(c. 1890)" },
        { src: W + "Paul_Gauguin_(1848-1903)_-_Lomg-term_anonymous_loan_to_the_Honolulu_Academy_of_Arts.JPG?width=800", cap: "폴 고갱의 남태평양 유화 소장품" },
        { src: W + "'La_Grande_Penelope'%2C_bronze_sculpture_by_--Antoine_Bourdelle--%2C_1912%2C_--Honolulu_Academy_of_Arts--.jpg?width=800", cap: "앙투안 부르델의 청동 조각 〈위대한 페넬로페〉" },
        { src: W + "Aloha_wear_labels_from_the_Honolulu_Museum_of_Art.jpg?width=800", cap: "하와이 지역 문화를 보여주는 알로하 셔츠 컬렉션" },
      ],
    },
    {
      title: "할레이바 타운 (Haleiwa Town)",
      "expTags": ["문화·역사", "무료"], stroller: true, indoor: false,
      badge: "노스쇼어 서핑 마을 · 돌/와이메아 경유",
      hours: "상점·식당 매일 10:00–18:00 전후 (해변 공원 연중무휴, 12/25 상점 다수 휴무)",
      fee: "타운 산책·주차 무료 (식사·간식 별도)",
      img: "https://www.gohawaii.com/sites/default/files/styles/image_gallery_bg_xl/public/hero-unit-images/Haleiwa%20Sign%20Photo%20Op%202.jpg.webp?itok=168AKmYv",
      imgQuery: "Haleiwa Town North Shore Oahu Store Lots Matsumoto Shave Ice",
      officialUrl: "https://haleiwastorelots.com/",
      review: "돌 플랜테이션·와이메아 밸리와 노스쇼어 일직선으로 묶기 좋은 레트로 서핑 마을입니다. 마츠모토 쉐이브아이스와 지오바니 새우트럭, 레인보우 브릿지 포토스팟까지 한 번에 즐기기 좋습니다.",
      mapUrl: M + "Haleiwa+Store+Lots+Oahu+HI",
      bullets: [
        "대표 먹거리: 마츠모토 쉐이브아이스(1951년 창업, 10:00–18:00) & 지오바니 갈릭 새우트럭(10:30–17:00)",
        "할레이바 스토어 로츠(Haleiwa Store Lots): 유모차 산책이 편한 깔끔한 오픈에어 상점가·공용 주차장",
        "랜드마크 포토스팟: 할레이바 서퍼 표지판, 아나훌루 강 위 아치형 레인보우 브릿지",
        "12월 겨울 노스쇼어 해변(알리이 비치 파크)은 큰 파도 시즌 → 아이들 입수 금지, 거북이·서퍼 구경만!"
      ],
      details: [
        "위치·동선: 돌 플랜테이션에서 북쪽으로 차 15분, 와이메아 밸리에서 남쪽으로 차 15분 거리에 있어 12/19 노스쇼어 원데이 점심·간식 경유지로 완벽합니다.",
        "주차 팁: 할레이바 스토어 로츠(66-111 Kamehameha Hwy, 약 95면) 또는 할레이바 알리이 비치 파크(66-167 Haleiwa Rd) 무료 주차장을 이용하세요. 주말 정오–14시는 만차가 잦아 약간 일찍 도착하는 게 유리합니다.",
        "아이 동반 포인트: 마츠모토 쉐이브아이스는 레인보우 시럽+바닐라 아이스크림 토핑이 만 5세·2세에게 인기 만점이며, 바로 옆 Teddy's Bigger Burgers·Island Vintage Coffee로 어른 식사도 해결됩니다.",
        "안전·보안 주의: 12월은 노스쇼어 대형 파도 시즌이므로 해변 물놀이는 절대 피하고 잔디·모래 위에서 구경만 하세요. 주차 시 차 안에 가방이나 쇼핑백을 절대 노출하지 마세요."
      ],
      gallery: [
        { src: "https://www.gohawaii.com/sites/default/files/styles/image_gallery_bg_xl/public/hero-unit-images/Haleiwa%20Sign%20Photo%20Op%202.jpg.webp?itok=168AKmYv", cap: "노스쇼어 서핑 마을의 상징 할레이바 타운 표지판" },
        { src: "https://www.islands.com/img/gallery/hawaiis-stunning-bridge-in-the-heart-of-haleiwa-is-situated-on-a-pristine-river-with-photogenic-beauty/intro-1759851452.jpg", cap: "아나훌루 강 위에 놓인 할레이바 레인보우 브릿지" },
        { src: "https://www.hawaiiactivities.com/travelguide/wp-content/uploads/Haleiwa_Town_Bridge.jpg", cap: "할레이바 타운 북쪽 관문 아치형 다리 전경" },
        { src: "https://images.squarespace-cdn.com/content/v1/55e2518ee4b077beb02498cf/1677101213038-0HL1KYI58YTQO0C5GBZ2/DSC_0962.JPG?format=750w", cap: "할레이바 스토어 로츠 내 마츠모토 쉐이브 아이스" },
        { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa_Beach_and_Maeaea_Beach_-_Haleiwa_Oahu_Hawaii.jpg?width=800", cap: "시그니처 레인보우 시럽 마츠모토 쉐이브 아이스" },
        { src: "https://www.travelonthereg.com/wp-content/uploads/2020/02/Garlic-Shrimp.jpeg", cap: "노스쇼어 명물 지오바니 갈릭 쉬림프 플레이트" },
        { src: "https://aloalotravel.com/en/wp-content/uploads/2026/06/haleiwa-beach-1-600x338.jpg", cap: "할레이바 알리이 비치 파크 해변과 야자수 풍경" },
        { src: W + "Matsumoto_Shave_Ice_(4571070822).jpg?width=800", cap: "1951년부터 이어온 레트로 감성 마츠모토 매장" }
      ]
    }
  ];

  window.TIPS_DATA.events = [
    {
      title: "Honolulu City Lights (호놀룰루 시청)", stroller: true, indoor: false,
      badge: "12월 필수 야경 · 전 구역 무료",
      hours: "12/5 개막 – 12/30 매일 · 야외 점등 18:00– / 시청 내부 07:45–22:00",
      fee: "전 구역 무료 · 시영 주차장 무료",
      img: W + "Christmas_Tree_%40_Honolulu_City_Lights_(5272804675).jpg?width=800",
      imgQuery: "Honolulu City Lights Shaka Santa Christmas tree Honolulu Hale",
      officialUrl: "https://www.honolulucitylights.org/faq",
      review: "21피트 샤카 산타·투투 멜레, 50피트 대형 트리, 시청 내부 캐릭터 트리 전시까지 12월 하와이에서만 만날 수 있는 압도적 규모의 무료 크리스마스 축제입니다.",
      mapUrl: M + "Honolulu+Hale+530+S+King+St+Honolulu",
      bullets: [
        "21피트 샤카 산타·투투 멜레 분수대 조형물과 50피트 공식 크리스마스 트리 야경",
        "호놀룰루 시청(Honolulu Hale) 내부 중정의 수십 개 테마·캐릭터 트리 전시 필수 관람",
        "12/6–12/30 매일 18:00–21:00 시빅 센터 잔디광장 푸드 벤더 운영",
        "숙소에서 차량 11–13분(3.7마일), Frank F. Fasi 시영 주차장 무료 이용",
      ],
      details: [
        "운영시간·일정: 12/5 개막 후 12/30까지 매일 야외 광장 08:00–22:00(조명 점등 약 18:00–익일 06:00), 시청 내부 트리·리스 전시 07:45–22:00, 푸드 벤더 18:00–21:00 운영됩니다.",
        "이동·주차: 숙소에서 차량 11–13분 거리이며 Frank F. Fasi Municipal Parking Lot(Beretania St→Alapaʻi St 좌측 진입)이 무료입니다. 주말·12/20–24는 만차가 빠르므로 평일 방문을 권장합니다.",
        "황금 도착 시간: 17:45–18:15 일몰 직전에 도착하면 무료 주차 확보가 쉽고, 샤카 산타 앞에서 밝을 때 한 컷·18:00 점등 후 야경 한 컷을 모두 담을 수 있습니다.",
        "유모차·복장: 시청 앞 광장과 내부 중정이 모두 평지라 유모차 이동이 쾌적합니다. 12월 저녁 바람이 선선할 수 있어 아이들 얇은 가디건을 챙기세요.",
        "저녁 해결: 잔디광장 로컬 푸드 트럭·부스에서 간편하게 저녁이나 간식을 먹으며 피크닉 분위기를 즐길 수 있습니다.",
      ],
      gallery: [
        { src: W + "Christmas_Tree_%40_Honolulu_City_Lights_(5272804675).jpg?width=800", cap: "호놀룰루 시티 라이츠 50피트 공식 크리스마스 트리" },
        { src: W + "2014_Honolulu_City_Lights_Christmas_Tree_(15992775429).jpg?width=800", cap: "밤하늘 아래 화려하게 점등된 호놀룰루 시청 대형 트리" },
        { src: W + "%22Shaka_Santa%22_with_Tutu_Mele_and_Turtle_with_drinks_(2853850017).jpg?width=800", cap: "분수대에 앉은 샤카 산타·투투 멜레와 거북이 조형물" },
        { src: W + "Shaka_Santa_(2853849657).jpg?width=800", cap: "하와이식 샤카(Shaka) 인사를 건네는 21피트 샤카 산타" },
        { src: W + "Mr_and_Mrs_SantaClaus.jpg?width=800", cap: "호놀룰루 시청 앞 인기 포토존 산타 부부" },
        { src: W + "Christmas_Tree_%26_Honolulu_Hale_(5288750203).jpg?width=800", cap: "호놀룰루 시청(Honolulu Hale) 외관과 트리 야경" },
        { src: W + "Mele_Kalikimaka_Blocks_(6615771201).jpg?width=800", cap: "대형 Mele Kalikimaka 알파벳 블록 포토존" },
        { src: W + "Hau'oli_Makahiki_Hou_Blocks_(5272807061).jpg?width=800", cap: "하와이어 새해 인사 Hauoli Makahiki Hou 블록" },
        { src: W + "Honolulu_City_Lights_Parade_2012_(8328159507).jpg?width=800", cap: "개막일 밤을 장식하는 일렉트릭 라이트 퍼레이드" },
        { src: W + "Honolulu_City_Lights_(11701935453).jpg?width=800", cap: "호놀룰루 시티 라이츠 야외 테마 조명 전시" },
      ],
    },
    {
      title: "힐튼 금요일 밤 불꽃놀이 (12/18 · 12/25)", stroller: true, indoor: false,
      badge: "확정 일정 · 매주 금 19:45 무료",
      hours: "12/18(금) & 12/25(금) 19:45 (약 5–10분간)",
      fee: "해변·라군 산책로 관람 전 연령 무료",
      img: "https://hiltonhawaiianvillage.com/wp-content/uploads/2025/05/fireworks-from-the-beach-1600x1000-r1.jpg",
      imgQuery: "Hilton Hawaiian Village Friday Night Fireworks Waikiki",
      officialUrl: "https://hiltonhawaiianvillage.com/friday-night-fireworks/",
      review: "여행 기간 중 두 번(12/18 학회 종료일 & 12/25 크리스마스 밤) 모두 무료로 만나는 와이키키 밤하늘의 하이라이트 불꽃 쇼입니다.",
      mapUrl: M + "Duke+Kahanamoku+Beach+Hilton+Hawaiian+Village",
      bullets: [
        "2026년 12/18(금)·12/25(금) 19:45 발사 확정 (약 5–10분, 기상 악화 시 취소 가능)",
        "대부분 명소가 문을 닫는 12/25 크리스마스 밤을 채우는 최고의 무료 이벤트",
        "최고 관람 명당: 듀크 카하나모쿠 라군 잔디·해변 또는 무료 주차 가능한 매직 아일랜드",
        "만 2세 폭음 대비 유아용 귀마개 또는 라군 뒤쪽·매직 아일랜드 원거리 관람 추천",
      ],
      details: [
        "일정·요금: 매주 금요일 19:45(12/18, 12/25 해당) 발사되며, 비투숙객도 해변과 라군 산책로에서 무료 관람할 수 있습니다.",
        "이동·주차: 숙소에서 도보 33–34분(1.5마일)으로 아이 동반 도보는 길므로 우버/리프트를 추천합니다. 힐튼 주차장은 셀프 $72.25로 매우 비싸므로 차량 이용 시 매직 아일랜드 무료 주차장(원거리 관람)을 활용하세요.",
        "자리 확보·소음 팁: 19:15 전 돗자리를 펴고 간식을 먹이며 대기하면 좋습니다. 해변 바로 앞은 폭음이 크므로 만 2세 아이가 놀라지 않도록 귀마개를 챙기거나 라군 뒤쪽 잔디에서 관람하세요.",
        "귀가 정체 회피: 19:55 종료 직후 우버 호출과 인파가 몰리므로 리조트 카페에서 20분 쉬었다 이동하거나 포트 드루시 방면으로 걸어나가 호출하면 훨씬 빠릅니다.",
        "안전 팁: 야간 해변 조명이 어두우므로 만 5세 아이에게 야광 팔찌를 채워두면 미아 방지에 효과적입니다.",
      ],
      gallery: [
        { src: "https://hiltonhawaiianvillage.com/wp-content/uploads/2025/05/fireworks-from-the-beach-1600x1000-r1.jpg", cap: "힐튼 하와이안 빌리지 해변 위로 터지는 금요 불꽃놀이" },
        { src: W + "Waikiki_Hilton_Fireworks_(4608140598).jpg?width=800", cap: "와이키키 밤하늘을 수놓는 힐튼 금요일 불꽃놀이" },
        { src: W + "Waikiki_Hilton_Fireworks_(4607532157).jpg?width=800", cap: "바다 수면에 반사되는 힐튼 불꽃놀이 장관" },
        { src: W + "Waikiki_Hilton_Fireworks_(4607529911).jpg?width=800", cap: "힐튼 하와이안 빌리지 앞바다 금요 불꽃 쇼" },
        { src: W + "Duke_Kahanamoku_Lagoon_in_Waikiki_(21987935366).jpg?width=800", cap: "불꽃놀이 인기 관람 명당 듀크 카하나모쿠 라군" },
        { src: W + "Hilton_Waikiki_Hawaii._(16545672009).jpg?width=800", cap: "힐튼 리조트 앞 듀크 카하나모쿠 비치와 라군 전경" },
        { src: W + "Rainbow_Tower.jpg?width=800", cap: "불꽃 발사 지점 바로 옆 상징적 레인보우 타워" },
        { src: W + "Lagoon_Tower_Night_(30551030651).jpg?width=800", cap: "불꽃놀이 전후로 아름다운 힐튼 라군 타워 야경" },
        { src: W + "Hilton_Hawaiian_Village_from_sea%2C_Rainbow_tower_-_panoramio.jpg?width=800", cap: "바다에서 바라본 힐튼 하와이안 빌리지와 레인보우 타워" },
        { src: W + "DukesLagoon4.jpg?width=800", cap: "가족 단위 관람객이 모이는 듀크 라군 해변 산책로" },
      ],
    },
    {
      title: "알라모아나 센터 산타 포토 & 홀리데이 쇼", stroller: true, indoor: true,
      badge: "50피트 빅 산타 · 12/24까지",
      hours: "산타 포토 –12/24 · 홀리데이 훌라 매일 15:00 (12/25 휴무)",
      fee: "빅 산타·훌라 쇼·편지쓰기 무료 (산타 포토 패키지 유료)",
      img: "https://aloha-state-daily-img.imgix.net/Articles/ala-moana-center-big-santa-2026.jpg?ixlib=js-3.8.0&q=75&auto=compress&fm=webp",
      imgQuery: "Ala Moana Center Big Santa Christmas holiday Honolulu",
      officialUrl: "https://www.alamoanacenter.com/en/events/performances/",
      review: "마카이 주차장 위의 50피트 초대형 빅 산타, 4층 산타 할레 포토존, 3층 산타 우체통과 매일 오후 3시 홀리데이 훌라 쇼까지 아이들과 크리스마스 기분을 만끽하는 곳입니다.",
      mapUrl: M + "Ala+Moana+Center+Honolulu",
      bullets: [
        "50피트 빅 산타(마카이 주차 데크) 상시 전시 — 길 건너 매직 아일랜드 입구에서 전신 샷 추천",
        "4층 Hoʻokipa Terrace 산타 포토(–12/24): 12/12–23 10:00–21:00(일 –20:00), 12/24 –18:00",
        "3층 마우카 윙 어린이 놀이터 옆 무료 산타 편지 쓰기(Letters to Santa) & 1층 무료 선물 포장",
        "1층 센터스테이지 매일 15:00 홀리데이 훌라 쇼 (12/25 센터 전체 휴무)",
      ],
      details: [
        "운영시간·휴무: 12/4–23 월–토 10:00–21:00(일 20:00), 크리스마스 이브(12/24) 09:00–18:00 단축 영업, 크리스마스 당일(12/25) 휴무입니다.",
        "이동·주차: 숙소에서 차량 5–7분(1.9마일), 대형 무료 주차장을 이용합니다(오후 혼잡 시 Mauka ʻEwa 주차타워 추천).",
        "산타 포토 예약 팁: 낮잠 전 오전 10:00–11:30 타임슬롯을 Where Is Santa에서 사전 예약하면 만 2세 아이 컨디션이 좋고 대기 시간이 짧습니다.",
        "Pet Night 주의: 12/14–15(16:00–21:00)는 반려동물 촬영 시간(Pet Night)이므로 강아지를 무서워하는 아이라면 해당 시간대를 피하세요.",
        "무료 혜택: 1층 Guest Services에서 당일 영수증 제시 시 최대 3개까지 무료 선물 포장을 제공합니다.",
      ],
      gallery: [
        { src: "https://aloha-state-daily-img.imgix.net/Articles/ala-moana-center-big-santa-2026.jpg?ixlib=js-3.8.0&q=75&auto=compress&fm=webp", cap: "알라모아나 센터 마카이 주차 데크 위 50피트 빅 산타" },
        { src: "https://i.ytimg.com/vi/-vjK6NO8P4U/maxresdefault.jpg", cap: "알라모아나 대로를 내려다보는 빅 산타 전경" },
        { src: "https://brookfieldproperties-ala-moana-center-prod.web.arc-cdn.net/resizer/v2/https%3A%2F%2Fcloudfront-us-east-1.images.arcpublishing.com%2Fbrookfieldproperties%2FQHFDOLDT6REXLL75DWQYH74EOE.jpg?smart=true&auth=64d5618d975698e562b27bd5ef7bce5c46853177efe0820ca8c94abc1fce1434", cap: "알라모아나 센터 공식 빅 산타 홀리데이 프로모션" },
        { src: "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/210f1fd6-130b-4697-948b-ce2a38098c53", cap: "연말 분위기로 꾸며진 알라모아나 센터" },
        { src: W + "Performance_at_Ala_Moana_CenterStage_(5275038283).jpg?width=800", cap: "대형 크리스마스 트리 앞 센터스테이지 홀리데이 공연" },
        { src: W + "Performance_at_Ala_Moana_CenterStage_(5275644868).jpg?width=800", cap: "연말 시즌 알라모아나 센터스테이지 특별 무대" },
        { src: W + "Evening_Performance_at_Ala_Moana's_CenterStage_(5275648156).jpg?width=800", cap: "저녁 조명이 켜진 센터스테이지 홀리데이 쇼" },
        { src: "https://cloudfront-us-east-1.images.arcpublishing.com/brookfieldproperties/SL2V3YARNRH2VJLZSLS4B2HZ7I.jpg", cap: "알라모아나 센터스테이지 공식 훌라 공연 모습" },
      ],
    },
    {
      title: "12/24–25 크리스마스 마트·명소 휴무 총정리", stroller: true, indoor: true,
      badge: "필독 · 크리스마스 운영 체크",
      emblem: "12/25",
      warn: true,
      hours: "12/24(목) 단축·조기마감 / 12/25(금) 주요 마트·명소 대거 휴무",
      fee: "12/25 정상 개방: 해변·공원·돈키호테(08–22시)·힐튼 불꽃놀이",
      img: W + "Christmas_in_Waikiki_(5292085521).jpg?width=800",
      imgQuery: "Waikiki Honolulu Christmas decorations beach Santa",
      officialUrl: "https://www.donquijotehawaii.com/store-locations",
      review: "12/25 당일은 코스트코·타깃·푸드랜드·알라모아나·주요 유료 명소가 모두 쉬므로 12/23까지 장보기를 마치고, 당일은 해변·호텔 트리 산책·돈키호테·19:45 힐튼 불꽃놀이로 채우는 것이 정답입니다.",
      mapUrl: M + "Don+Quijote+Honolulu+801+Kaheka+St",
      bullets: [
        "12/25 휴무 마트·몰: 코스트코(주유소 포함), 타깃, 푸드랜드, 알라모아나 센터 전면 휴무",
        "12/25 정상 영업: 돈키호테 호놀룰루(08:00–22:00), 와이키키 ABC 스토어(대부분 영업), 로열 하와이안 센터",
        "12/24 이브부터 휴무 주의: 비숍 박물관, 하와이 칠드런스 디스커버리 센터",
        "12/25 휴무 명소: 동물원, 아쿠아리움, 돌 플랜테이션, 진주만, 하나우마베이, 다이아몬드헤드, 호놀룰루 미술관",
      ],
      details: [
        "12/23(수)까지 장보기 완료: 코스트코(12/24 17시 마감·12/25 휴무), 타깃(12/24 20시 마감·12/25 휴무), 푸드랜드(12/25 휴무)가 모두 닫으므로 숙소용 우유·과일·간식은 미리 확보하세요.",
        "12/25 비상 장보기: 돈키호테 호놀룰루(801 Kaheka St, 숙소 차량 10분)가 12/25 08:00–22:00 정상 영업하며, 세이프웨이(일부 단축)와 와이키키 ABC 스토어도 이용 가능합니다.",
        "12/24(목) 단축 영업 체크: 알라모아나 센터 09:00–18:00, 돌 플랜테이션 09:30–16:00, 와이메아 밸리 09:00–15:00, 뵤도인 08:30–12:00, 호놀룰루 미술관 –16:00 마감입니다.",
        "12/25(금) 추천 무료 일정: 오전 카이마나 비치 또는 매직 아일랜드 물놀이 → 오후 와이키키 호텔 로비 크리스마스 트리·모래조각 산책(모아나 서프라이더·쉐라톤·로열 하와이안) → 저녁 19:45 힐튼 금요 불꽃놀이.",
        "12/25 야간 추천: 호놀룰루 시티 라이츠 야외 조명과 시청 내부 트리 전시도 12/25 정상 개방되어 크리스마스 밤 산책으로 훌륭합니다.",
      ],
      gallery: [
        { src: W + "Christmas_in_Waikiki_(5292085521).jpg?width=800", cap: "12월 25일 크리스마스 당일 화창한 와이키키 풍경" },
        { src: W + "Christmas_in_Waikiki_(5292686650).jpg?width=800", cap: "연말 장식으로 꾸며진 와이키키 거리" },
        { src: "https://cache.marriott.com/is/image/marriotts7prod/wi-hnlwi-holiday-entrance-hero-22855:Feature-Hor?wid=1920&fit=constrain", cap: "모아나 서프라이더 호텔의 클래식 크리스마스 입구 장식" },
        { src: "https://ca-times.brightspotcdn.com/dims4/default/1acafa8/2147483647/strip/true/crop/2048x1155+0+0/resize/1440x812!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2Fb0%2F13%2Fe23766e5a2c84b846ddde8548350%2Fla-trb-hawaii-waikiki-christmas-pg-20141222-001", cap: "쉐라톤 와이키키 로비의 하와이안 크리스마스 모래 조각 산타" },
        { src: "https://www.govisithawaii.com/wp-content/uploads/2014/12/waikiki-christmas.jpg", cap: "열대 야자수와 어우러진 와이키키 크리스마스 트리" },
        { src: "https://waikikitrolley.com/wp-content/uploads/christmas-event-honolulu-2026.webp", cap: "2026년 호놀룰루 연말 크리스마스 이벤트 야경" },
        { src: "https://i0.wp.com/wanderlustyle.com/wp-content/uploads/2026/07/honolulu-city-lights-mele-kalikimaka-hawaii.jpg", cap: "따뜻한 하와이의 밤을 밝히는 Mele Kalikimaka 조명" },
        { src: "https://assets.st-note.com/production/uploads/images/166488318/rectangle_large_type_2_e880bb4b96638da1f4bc9f3ee3d940f6.jpeg?width=1200", cap: "알로하 셔츠를 입고 인사하는 하와이 스타일 산타" },
      ],
    }
  ];

// === V43_PATCH_START ===

  function v43MergeGallery(arr, mapObj) {
    if (!Array.isArray(arr)) return;
    Object.keys(mapObj).forEach(function (k) {
      var item = arr[Number(k)];
      if (!item) return;
      if (!Array.isArray(item.gallery)) item.gallery = [];
      var seen = new Set(item.gallery.map(function (g) { return g && g.src; }));
      mapObj[k].forEach(function (g) {
        if (g && g.src && !seen.has(g.src)) {
          item.gallery.push(g);
          seen.add(g.src);
        }
      });
      if (!item.img && item.gallery.length) item.img = item.gallery[0].src;
    });
  }

  var v43Exp = {"familyCourses":{"0":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Green_Sea_Turtle_(43781715354).jpg?width=800","cap":"NOAA 촬영 하와이 바다 속 푸른바다거북(호누) 유영"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_swimming,_Hawaii.jpg?width=800","cap":"하와이 산호초 해역에서 헤엄치는 푸른바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/A_Sea_Turtle_in_Hawaii.jpg?width=800","cap":"하와이 스노클링 중 포착한 수중 바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Snorkelers_with_sea_turtle_(Kahaluu_Bay).jpg?width=800","cap":"하와이 바다에서 거북이와 함께 즐기는 스노클링 풍경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Green_sea_turtle_coming_up_for_air.jpg?width=800","cap":"오아후 바다 수면 위로 숨 쉬러 올라오는 푸른바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Green_Sea_Turtle,_Maui.jpg?width=800","cap":"맑은 하와이 바닷물 위로 얼굴을 내민 푸른바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Green_Sea_Turtle._(17219615561).jpg?width=800","cap":"오아후 라니아케아 비치의 하와이 푸른바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_green_sea_turtle_1.jpg?width=800","cap":"오아후 터틀비치에서 휴식 중인 푸른바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_green_sea_turtle_4.jpg?width=800","cap":"해변에서 바다로 돌아가는 오아후 푸른바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Green_Sea_Turtle_on_Ho%27okipa_Beach,_Maui,_Hawaii.jpg?width=800","cap":"하와이 해변에서 일광욕하는 푸른바다거북 전경"}],"1":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800","cap":"와이키키 해변 너머로 우뚝 솟은 다이아몬드 헤드 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki_Beach.jpg?width=800","cap":"와이키키 비치에서 바라본 다이아몬드 헤드 분화구 능선"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/A_view_of_Diamond_Head_at_sunrise_(5046134965).jpg?width=800","cap":"일출 빛으로 물든 다이아몬드 헤드와 와이키키 해안"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_crater_aerial_Jan_2022.png?width=800","cap":"상공에서 내려다본 다이아몬드 헤드 분화구 항공 뷰"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2022_Diamond_Head_Trail_01.jpg?width=800","cap":"다이아몬드 헤드 분화구 내부 정상 하이킹 트레일"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_View_From_Diamond_Head_(15544503191).jpg?width=800","cap":"다이아몬드 헤드 정상에서 내려다본 와이키키 해변과 시내"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Waikiki_from_Diamond_Head.jpg?width=800","cap":"정상에서 조망한 와이키키와 카피올라니 공원"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_Summit_Waikiki_Panorama.jpg?width=800","cap":"다이아몬드 헤드 정상 와이키키 와이드 파노라마"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_Lighthouse,_Oahu,_Hawaii.jpg?width=800","cap":"다이아몬드 헤드 남쪽 절벽 아래 해안 등대"}],"2":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Polynesian_Cultural_Center_entrance.jpg?width=800","cap":"오아후 라이에 폴리네시안 문화센터 입구 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/The_Luau_at_the_Polynesian_Cultural_Center_(14087323903).jpg?width=800","cap":"폴리네시안 문화센터 전통 루아우 만찬장 전경"},{"src":"https://www.polynesia.com/globalassets/ha-breath-of-life-fire-exhibition.jpeg","cap":"공식 HĀ: 브레스 오브 라이프 저녁 불춤 쇼"}],"3":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Sea_Life_Park_Hawaii_(16102122019).jpg?width=800","cap":"마카푸 해안 절벽 아래 씨라이프 파크 항공 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Dolphins_Sea_Life_Park_2009.JPG?width=800","cap":"씨라이프 파크 돌고래 라군 큰돌고래 점프 공연"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Sea_Life_Park_Hawaii.jpg?width=800","cap":"씨라이프 파크 하와이 파크 내부 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Sea_Life_Park_Penguin_(3696475161).jpg?width=800","cap":"씨라이프 파크 펭귄 해비타트의 훔볼트 펭귄"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/View_from_makapu%E2%80%99u_lighthouse_point.jpg?width=800","cap":"마카푸 전망대에서 본 오아후 동부 해안과 토끼섬"},{"src":"https://cdn.sanity.io/images/2l5jptr8/production/3d9946b79531daf7212a6b836538d93e398cc6af-800x600.jpg?w=3840&q=75&auto=format","cap":"씨라이프 파크 공식 메인 해양 체험 풍경"},{"src":"https://cdn.sanity.io/images/2l5jptr8/production/7d93ee047f419787d39524945cdd288e0f196c5b-2048x1536.webp?w=3840&h=2560&fit=crop&auto=format&q=75","cap":"씨라이프 파크 공식 돌고래·바다사자 교감 프로그램"},{"src":"https://cdn.sanity.io/images/2l5jptr8/production/2f572d48e5f00266cb853a0682e897b92b51d636-2048x1536.webp","cap":"씨라이프 파크 공식 하와이 리프 라군 전시관"},{"src":"https://cdn.sanity.io/images/2l5jptr8/production/67d7ced35529325a421c653cd269c2293de4cd47-2048x1536.webp?w=1200&h=630&fit=crop&auto=format","cap":"씨라이프 파크 공식 하와이 해양동물 소개"}],"4":[{"src":"https://wpcdn.us-east-1.vip.tn-cloud.net/www.hawaiibusiness.com/content/uploads/2025/04/e/z/hero-for-kids-this-kakaako-institution-is-45000-square-feet-of-fun.jpg","cap":"카카아코 칠드런스 디스커버리 센터 내부 체험 전시"},{"src":"https://cdn.sanity.io/images/nxpteyfv/goguides/a0d08d8ab2a5b605ca95962622e158c4b67333cd-1600x1067.jpg?fp-x=0.5&fp-y=0.5&w=1600&q=75&fit=max&auto=format","cap":"하와이 칠드런스 디스커버리 센터 어린이 전시 공간"},{"src":"https://www.alamoanahotelhonolulu.com/Portals/alamoanahotelhonolulu.com/Pages/ThingsToDo/Child-1920x720.jpg?ver=2018-09-21-095331-213","cap":"어린이 인터랙티브 체험 활동"},{"src":"https://static.wixstatic.com/media/1ca00d_9d78103b4dce4de7825d66f19c281320~mv2.jpg/v1/fill/w_980,h_1470,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/kids-portrait-20.jpg","cap":"칠드런스 디스커버리 센터 공식 교육 프로그램"},{"src":"https://hilittlebird.com/wp-content/uploads/2012/11/Little_bird_photography_7361.jpg","cap":"카카아코 칠드런스 디스커버리 센터 실내 놀이 전시"}],"19":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa_sign_(14014199875).jpg?width=800","cap":"노스쇼어 할레이바 타운 진입 상징 환영 표지판"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa_bridge.jpg?width=800","cap":"할레이바 아나훌루 강 레인보우 브리지"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ore_Haleiwa_Hawaii_Oahu_Matsumoto_Shave_Ice_(33673668945).jpg?width=800","cap":"할레이바 타운 대표 명물 마츠모토 쉐이브 아이스"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Surfing_in_the_blue_(Unsplash).jpg?width=800","cap":"노스쇼어 반자이 파이프라인 서핑 파도"}]},"momKids":{"0":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kuhio_Beach_Honolulu_(1).jpg?width=800","cap":"와이키키 쿠히오 비치 해변과 방파제 구간"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kuhio_Beach_Honolulu_(2).jpg?width=800","cap":"쿠히오 비치 해안가와 산책로 풍경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Prince_Jonah_Kuhio_Kalanianaole_in_Waikiki_(28868895943).jpg?width=800","cap":"쿠히오 비치 앞 조나 쿠히오 왕자 동상"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Kuhio_statue_in_Waikiki.jpg?width=800","cap":"쿠히오 비치 공원 입구 쿠히오 왕자 동상"}],"1":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/DukesLagoon4.jpg?width=800","cap":"힐튼 레인보우 타워와 듀크 카하나모쿠 라군 북쪽 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/DukesLagoon1.jpg?width=800","cap":"남쪽 바다 방향에서 본 듀크 카하나모쿠 라군"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Waikiki_Hawaii._(16545672009).jpg?width=800","cap":"힐튼 하와이안 빌리지 앞 듀크 카하나모쿠 비치와 라군"}],"2":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Royal_Hawaiian_Band_performance_at_the_bandstand_in_Kapiolani_Park._(26356009045).jpg?width=800","cap":"카피올라니 공원 야외 음악당 로열 하와이안 밴드 공연"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Back_side_view_of_Kapiolani_Bandstand_with_pond_2013-06-22_15-35.jpg?width=800","cap":"연못과 어우러진 카피올라니 밴드스탠드 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_from_Kapiolani_Park_(4671606548).jpg?width=800","cap":"카피올라니 공원에서 바라본 와이키키 스카이라인"}],"3":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Jellyfish_at_Waikiki_Aquarium.jpg?width=800","cap":"(인근 참고) 와이키키 아쿠아리움 해파리 수조"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Zebra_Shark_at_Waikiki_Aquarium.jpg?width=800","cap":"(인근 참고) 와이키키 아쿠아리움 대형 수조와 상어"}],"4":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu-Library-for-Blind%26Handicapped.JPG?width=800","cap":"와이키키-카파훌루 인접 주립 도서관 건물"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/HawaiiStateLibrary-murals%2Bbooks.JPG?width=800","cap":"(동일 시스템 참고) 하와이 주립 도서관 본관 어린이실"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2023-04-19,_Hawaii_State_Library,_01.jpg?width=800","cap":"(동일 시스템 참고) 하와이 주립 도서관 본관 외관"}],"8":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_Honolulu_Hawaii_(37870196185).jpg?width=800","cap":"카이마나 비치 해안선과 다이아몬드 헤드 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_War_Memorial_Natatorium.jpg?width=800","cap":"카이마나 비치 바로 옆 와이키키 전쟁기념관 나타토리움"}]},"events":{"0":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_City_Lights_(6615775499).jpg?width=800","cap":"호놀룰루 시티 라이츠 야간 조명과 연말 조형물"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Mr_and_Mrs_SantaClaus.jpg?width=800","cap":"호놀룰루 시청 분수대 샤카 산타와 투투 멜레 조형물"}],"2":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Performance_at_Ala_Moana_CenterStage_(5275038283).jpg?width=800","cap":"12월 크리스마스트리가 장식된 알라모아나 센터스테이지 공연"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Evening_Performance_at_Ala_Moana%27s_CenterStage_(5275648156).jpg?width=800","cap":"알라모아나 센터스테이지 12월 저녁 홀리데이 공연"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Performance_at_Ala_Moana_CenterStage_(5275644868).jpg?width=800","cap":"알라모아나 센터스테이지 연말 특별 무대"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Centerstage_at_the_Ala_Mona_Center.jpg?width=800","cap":"알라모아나 센터 중앙 야외 무대 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hula_Performance_at_Ala_Moana_(10257625646).jpg?width=800","cap":"알라모아나 센터 무료 훌라 공연 모습"}],"3":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Christmas_ornaments_in_Hawaii_1.jpg?width=800","cap":"하와이 바다 테마 크리스마스 오너먼트 장식"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_City_Hall_(5721373110).jpg?width=800","cap":"샤카 사인을 한 호놀룰루 시청 산타 조형물"}]}};
  v43MergeGallery(window.TIPS_DATA.familyCourses, v43Exp.familyCourses);
  v43MergeGallery(window.TIPS_DATA.momKids, v43Exp.momKids);
  v43MergeGallery(window.TIPS_DATA.events, v43Exp.events);
// === V43_PATCH_END ===

// === V46_FAMILY_COST_START ===
  var v46ExpCost = {"familyCourses":{"0":"우리 가족(4인): 예약·결제 확정 완료 (장비·구명조끼 포함)","1":"우리 가족(4인) 총액: $25 (입장 $5×3명 + 주차 $10 · 만 2세 무료 · 예약 확정)","2":"우리 가족(4인): 예약·결제 확정 완료 (전용 주차 무료)","3":"우리 가족(4인): 입장 예약 확정 + 현장 주차 약 $19 ($18+세금)","4":"우리 가족(4인) 총액: $60 (만 1세 이상 $15×4명)","5":"우리 가족(4인) 총액: 약 $34–$39 (숙소 키로 성인 1+아이 2 무료! 미적용 시 약 $94–$109)","6":"우리 가족(4인) 총액: $29 (성인 $12×2 + 만 5세 $5 · 만 2세 무료)","7":"우리 가족(4인) 총액: $10 (성인 $5×2 · 만 5·2세 무료)","8":"우리 가족(4인) 총액: $55 (성인 $21×2 + 만 5세 $13 · 만 2세 무료)","9":"우리 가족(4인) 총액: $0 (입장·주차 전 연령 무료)","10":"우리 가족(4인) 총액: $159.85 + 세금(약 $167) (성인×2 + 만 5세 · 만 2세 무료)","11":"우리 가족(4인) 총액: $53 + 온라인 수수료 (성인 $25×2 + 주차 $3 · 아이 2 무료)","12":"우리 가족(4인) 총액: 기차 약 $43 + 세금(약 $45) (성인 $15×2 + 만 5세 $12.85 · 만 2세 무료)","13":"우리 가족(4인) 총액: $70 (성인 $26×2 + 만 5세 $18 · 만 2세 무료 · 셔틀 별도)","14":"우리 가족(4인) 총액: $38 (성인 $10×2 + 만 5·2세 $6×2 + 주차 $6 · 카드 전용)","15":"우리 가족(4인) 총액: $0 (입장·주차 무료)","16":"우리 가족(4인) 총액: $0 (입장·주차 무료)","17":"우리 가족(4인) 총액: $11 (보트 예약 $1×4명 + 주차 $7 · 비지터 센터 무료)","18":"우리 가족(4인) 총액: $25 (숙소 키로 성인 1+아이 2 무료! 미적용 시 $50)","19":"우리 가족(4인) 총액: $0 (산책·주차 무료 · 식사·간식 별도)"},"events":{"2":"우리 가족(4인): 관람 무료 · 산타 포토 패키지 선택 시 약 $40–$55"}};
  Object.keys(v46ExpCost.familyCourses).forEach(function (k) {
    if (window.TIPS_DATA.familyCourses[Number(k)]) window.TIPS_DATA.familyCourses[Number(k)].familyCost = v46ExpCost.familyCourses[k];
  });
  Object.keys(v46ExpCost.events).forEach(function (k) {
    if (window.TIPS_DATA.events[Number(k)]) window.TIPS_DATA.events[Number(k)].familyCost = v46ExpCost.events[k];
  });
// === V46_FAMILY_COST_END ===

// === V48_EXPLORE_START ===
  var v48FcAreas = {"0":"와이키키·시내","1":"와이키키·시내","2":"노스쇼어·북부","3":"동부·카일루아","4":"와이키키·시내","5":"와이키키·시내","6":"와이키키·시내","7":"와이키키·시내","8":"와이키키·시내","9":"동부·카일루아","10":"노스쇼어·북부","11":"동부·카일루아","12":"중부·서부","13":"노스쇼어·북부","14":"동부·카일루아","15":"동부·카일루아","16":"동부·카일루아","17":"중부·서부","18":"와이키키·시내","19":"노스쇼어·북부"};
  (window.TIPS_DATA.familyCourses || []).forEach(function (it, i) {
    if (!it.area && v48FcAreas[String(i)]) it.area = v48FcAreas[String(i)];
  });
  var v48NewFc = [{"title":"코올리나 라군 4곳 & 아울라니 산책 (Ko Olina)",
      "expTags": ["동물·바다", "무료"],"area":"중부·서부","stroller":true,"indoor":false,"badge":"Oahu Revealed 가족 1순위 · 무료 주차","hours":"매일 일출–일몰 (라군 4 무료 공용주차장 09시 이전 도착 권장)","fee":"입장 무료 · 공용 주차 무료 (아울라니 로비·기념품점 무료 구경)","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 간식·식사 별도)","img":"https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=630,fit=cover,quality=85,format=auto/images/jcogs_img/cache/IMG_6242_-_abcdef_-_64c322605c0065df3698be1d8a52826f41c336b5_-_abcdef_-_e8f7a86e5a8f0b921021575a7e81de79d28c17b0.jpeg","imgQuery":"Ko Olina Lagoons Aulani Disney Resort Oahu Hawaii","officialUrl":"https://koolina.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Ko+Olina+Lagoon+4+Public+Parking+Kapolei+HI","bullets":["🌊 파도 없는 4개 인공 석호: 방파제로 바깥 파도를 완벽히 막아 만 5·2세 물놀이·초보 스노클링에 오아후 최상급 환경","🅿️ 주차 필승 팁: 라군 1–3은 주차면 20대 미만으로 오전에 만차 — 약 100면 규모의 라군 4(Ulua Lagoon) 공용 주차장을 09시 전에 노리세요","🏰 디즈니 아울라니 산책: 라군 1 앞 아울라니 리조트 로비·정원·기념품점(칼레파스 스토어)은 비투숙객도 무료로 구경 가능","🌅 서부 정면 일몰: 숙소에서 H-1 서쪽 편도 45–60분 소요 · 해변 매점이 없으므로 간식·물·그늘막 지참 필수"],"details":["4개 라군 모두 안전요원(Lifeguard)이 상주하지 않으므로 바깥쪽 수로 입구보다 안쪽 얕은 모래사장에서 놀아야 안전합니다.","라군 해변 산책로가 평탄하게 1–4번까지 이어져 유모차 산책과 선셋 감상에 최적화되어 있습니다."],"review":"Oahu Revealed가 가족 거점 1순위로 꼽는 서부 보석 코스. 라군 4에 무료 주차하고 유모차로 아울라니까지 산책하면 하루가 완벽합니다.","gallery":[{"src":"https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=630,fit=cover,quality=85,format=auto/images/jcogs_img/cache/IMG_6242_-_abcdef_-_64c322605c0065df3698be1d8a52826f41c336b5_-_abcdef_-_e8f7a86e5a8f0b921021575a7e81de79d28c17b0.jpeg","cap":"코올리나 라군 해변 전경"},{"src":"https://mickeyvisit.com/wp-content/uploads/2018/12/Disney-Image-42.jpeg","cap":"아울라니 디즈니 리조트 전경"},{"src":"https://thehawaiivacationguide.com/wp-content/uploads/2022/12/Aulani-Disney-Resort-Review.jpeg","cap":"아울라니 디즈니 리조트 & 스파 수영장 및 라군"}]},{"title":"72번 동부 해안 전망대 (할로나 블로우홀 · 샌디 비치)",
      "expTags": ["동물·바다", "자연·전망", "무료"],"area":"동부·카일루아","stroller":true,"indoor":false,"badge":"패키지 10종 필수 · 무료 주차","hours":"매일 24시간 개방 (오전 순광·만조 시간대 물기둥 가장 높음)","fee":"무료 (42면 무료 전용 주차장 · 15–20분 단기 정차)","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 동부 드라이브 경유)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/HI_Oahu_Halona_Blowhole_Lookout1.jpg?width=800","imgQuery":"Halona Blowhole Lookout Sandy Beach Oahu Hawaii","officialUrl":"https://www.honolulu.gov/dpr/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Halona+Blowhole+Lookout+Honolulu+HI","bullets":["💦 9m 용암 물기둥: 파도가 용암 동굴을 통과해 최고 30ft(약 9m) 높이로 솟구치는 장관 · 12월 겨울엔 앞바다 혹등고래 분수도 포착","🍼 유모차 완벽 전망대: 주차장에서 상단 난간까지 평탄한 포장 보도로 연결되어 만 2세 유모차 그대로 안전 관람 가능","🚗 동선 최강 연계: 12/23 씨라이프 파크 · 12/24 하나우마 베이 · 12/25 마카푸우 오갈 때 바로 옆 72번 국도라 15분만 세워도 충분","⚠️ 안전 & 화장실: 아래쪽 할로나 코브 바윗길은 아이와 내려가지 말고 난간에서만 관람 · 화장실은 차 2분 거리 샌디 비치 공원 이용",
        "🐋 12월 혹등고래 무료 스팟: 할로나 블로우홀과 차로 2분 거리 라나이 룩아웃(Lānaʻi Lookout) 모두 하이킹 없이 주차장 바로 앞에서 12월 혹등고래 물기둥을 관찰할 수 있습니다."
      ],"details":["전망대 바로 서쪽 라나이 룩아웃(Lānaʻi Lookout)과 동쪽 샌디 비치(파도가 매우 강해 관람 전용)까지 한 번에 묶어 드라이브하면 좋습니다.","전망대 주차장은 차량 털이 주의 구역이므로 귀중품·가방은 절대 좌석에 두지 마세요."],"review":"국내 패키지 10종과 해외 가이드북이 빠짐없이 넣는 오아후 최고의 해안 절경 구간. 동부 일정 오가는 길에 부담 없이 들르기 좋습니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/HI_Oahu_Halona_Blowhole_Lookout1.jpg?width=800","cap":"할로나 블로우홀 전망대 해안 절경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Sandy_Oahu_Beach_from_Halona_Blowhole%2C_Oahu%2C_Hawaii%2C_USA1.jpg?width=800","cap":"할로나 블로우홀에서 바라본 샌디 비치"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Sandy_Beach_Oahu.jpg?width=800","cap":"오아후 남동부 72번 국도 샌디 비치"}]},{"title":"한국지도마을 전망대 (하와이 카이 룩아웃)",
      "expTags": ["자연·전망", "무료"],"area":"동부·카일루아","stroller":true,"indoor":false,"badge":"국내 패키지 단골 · 무료 포토스팟","hours":"매일 24시간 개방 (7514 Kalanianaʻole Hwy · 일몰 뷰 명소)","fee":"무료 (도로변 소규모 무료 전망 주차 공간 · 5–10분 정차)","familyCost":"4인 총 입장료: $0 무료 (동부 해안 드라이브 5분 정차)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Hawaii_Kai_and_Maunalua_Bay.jpg?width=800","imgQuery":"Hawaii Kai Lookout Maunalua Bay Oahu Hawaii","officialUrl":"https://www.gohawaii.com/islands/oahu","mapUrl":"https://www.google.com/maps/search/?api=1&query=Hawaii+Kai+Lookout+7514+Kalanianaole+Hwy+Honolulu","bullets":["🇰🇷 한반도 지형 마리나: 하와이 카이 고급 주거지와 마우날루아 베이 해안선이 한반도 지도 모양처럼 펼쳐져 한국 여행객 필수 인증샷 명소","⛰️ 코코 헤드·다이아몬드 헤드 조망: 맞은편 코코 크레이터 철길 등산로와 멀리 다이아몬드 헤드까지 한 프레임에 담기는 파노라마","🚗 72번 국도 직결: 숙소에서 차 20분, 하나우마 베이 입구 바로 직전 언덕이라 동부 해안 드라이브 중 잠깐 정차하기 가장 편함","🅿️ 주차 팁: 도로변 정차 공간이 협소하므로 자리 여유가 있을 때만 안전하게 진입해 5–10분 촬영 후 이동하세요"],"details":["노랑풍선·플래닛투어 등 국내 패키지에서 차창 또는 단기 정차로 꼭 소개하는 포인트입니다.","코코 마리나 센터(차 3분)와 하나우마 베이(차 2분) 사이에 있어 동선 낭비가 전혀 없습니다."],"review":"하나우마 베이나 씨라이프 파크 가는 길에 5분만 세워도 하와이 카이 마리나와 코코 헤드가 한눈에 들어오는 시원한 포토 스팟입니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hawaii_Kai_and_Maunalua_Bay.jpg?width=800","cap":"하와이 카이(한국지도마을)와 마우날루아 베이 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/View_Maunalua_Bay_to_Hawaii_Kai.jpg?width=800","cap":"마우날루아 베이 너머로 보이는 하와이 카이 해안선"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/HawaiiKai.jpg?width=800","cap":"하와이 카이 마리나 및 주거단지 항공 뷰"}]},{"title":"다이아몬드 헤드 비치 전망대 & 카할라 호텔 돌고래 라군",
      "expTags": ["동물·바다", "자연·전망", "무료"],"area":"와이키키·시내","stroller":true,"indoor":false,"badge":"등반 없이 절경 · 돌고래 무료 관람","hours":"전망대 24시간 / 카할라 돌핀 퀘스트 라군 매일 08:30–17:00","fee":"전망대 무료 · 돌고래 관람 무료 (카할라 호텔 주차 별도 유료)","familyCost":"4인 총 입장료: $0 무료 (카할라 호텔 주차 시 유료 · 식사 시 할인)","img":"https://dolphinquest.com/wp-content/uploads/sites/6013/2023/11/Kahala-Hotel-Resort-2-scaled.jpg?resize=1200%2C900&zoom=2","imgQuery":"Amelia Earhart Lookout Kahala Hotel Dolphin Quest Oahu","officialUrl":"https://dolphinquest.com/oahu-hawaii/","mapUrl":"https://www.google.com/maps/search/?api=1&query=The+Kahala+Hotel+Resort+5000+Kahala+Ave+Honolulu","bullets":["✈️ 아멜리아 에어하트 전망대: 다이아몬드 헤드 등반 없이 차로 8분 만에 서퍼들과 12월 혹등고래를 내려다보는 해안 절벽 전망대","🐬 카할라 호텔 돌고래 무료 관람: 고급 주택가 드라이브 끝 더 카할라 호텔 야외 라군에서 비투숙객도 돌고래를 가까이서 무료 관람 가능","🍼 유모차 완벽 동선: 호텔 로비를 지나 폭포와 수영장 사이 라군까지 계단 없는 유모차 경로가 마련되어 만 5·2세 대만족","🚗 숙소 초근접: Aston Waikiki Sunset에서 차 8–15분 거리라 오후 자투리 시간 1시간 나들이 코스로 딱 좋습니다"],"details":["돌핀 퀘스트 유료 체험을 이용하면 4시간 무료 주차 발리데이션이 제공되며, 단순 관람만 할 때는 호텔 셀프/발렛 주차 요금이 부과됩니다.","전망대(3584 Diamond Head Rd)에서 카할라 애비뉴를 따라 달리는 해안 고급 주택가 드라이브 자체가 패키지 단골 코스입니다."],"review":"패키지 단골 카할라 드라이브에 아이들이 열광하는 카할라 호텔 야외 돌고래 무료 관람까지 묶은 실속 1시간 코스입니다.","gallery":[{"src":"https://d2exd72xrrp1s7.cloudfront.net/www/000/1k7/qx/qxz3p8a7g0041huo2dozj6ejm4qrvc837-uhi66308209/0?width=2880&crop=false&q=80","cap":"다이아몬드 헤드 비치 전망대(아멜리아 에어하트 기념비)"},{"src":"https://dolphinquest.com/wp-content/uploads/sites/6013/2023/11/Kahala-Hotel-Resort-2-scaled.jpg?resize=1200%2C900&zoom=2","cap":"카할라 호텔 돌핀 퀘스트 돌고래 라군"},{"src":"https://static-new.lhw.com/HotelImages/Final/LW2713/lw2713_157969915_720x450.jpg","cap":"더 카할라 호텔 & 리조트 해변 및 라군 전경"}]},{"title":"호놀룰루 다운타운 역사 지구 (이올라니 궁전 · 카메하메하)",
      "expTags": ["문화·역사", "무료"],"area":"와이키키·시내","stroller":true,"indoor":true,"badge":"미국 유일 왕궁 · 12/24 시청 야경 바로 옆","hours":"이올라니 궁전 화–토 09:00–16:00 (일·월·12/25 휴무 · 외관·동상 상시)","fee":"외관·동상 무료 · 궁전 내부 오디오투어 성인 약 $27 / 만 5–12세 약 $12 / 만 4세 이하 무료","familyCost":"외관·동상 산책 $0 / 내부 투어 시 4인 약 $66 (온라인 사전예약 필수)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Iolani_Palace_%2815536110307%29.jpg?width=800","imgQuery":"Iolani Palace King Kamehameha Statue Honolulu Hawaii","officialUrl":"https://www.iolanipalace.org/visit/tours-admission/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Iolani+Palace+364+S+King+St+Honolulu+HI","bullets":["👑 미국 유일의 왕궁: 1882년 완공된 하와이 왕국 이올라니 궁전과 길 건너 황금 카메하메하 대왕 동상, 주정부 청사가 도보 5분 내 밀집","📅 온라인 사전 예약 필수: 2026년 기준 현장 워크인 발권 불가 — 내부 투어(60–90분)는 반드시 공식 사이트 사전 예약 필요","🍼 유모차 규정: 개인 유모차는 궁전 내부 반입 불가하지만 궁전 전용 유모차를 무료 대여해 주며, 입장 시 덧신 착용·수영복 불가","🎄 12/24 저녁 최적 연계: 12/24 Honolulu City Lights(호놀룰루 시청) 바로 옆 블록이라 야경 산책 때 외관·동상을 자연스럽게 함께 관람"],"details":["궁전 정원과 카메하메하 동상 외관 사진 촬영만 한다면 무료이며, 주차는 인근 Aliʻi Place 또는 Aloha Tower 주차장을 이용하면 편리합니다.","국내 패키지 1일차와 해외 가이드북 3종(Fodor's·Frommer's·Moon), 글로벌 투어 3사가 모두 포함하는 오아후 역사 핵심지입니다."],"review":"낮에 굳이 단독 일정을 잡지 않아도 12/24 시청 크리스마스 야경 보러 갈 때 바로 옆에서 카메하메하 동상과 궁전 외관을 한 번에 즐길 수 있습니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Iolani_Palace_%2815536110307%29.jpg?width=800","cap":"호놀룰루 다운타운 이올라니 궁전"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Iolani_Palace_%2815536110307%29.jpg?width=800","cap":"이올라니 궁전 정면 외관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kamehameha_I_full_5111.jpg?width=800","cap":"알리이올라니 할레 앞 카메하메하 대왕 동상"}]},{"title":"알로하 타워 10층 전망대 & 차이나타운",
      "expTags": ["자연·전망", "문화·역사", "무료"],"area":"와이키키·시내","stroller":true,"indoor":true,"badge":"2026.10 5년 만에 재개장 · 무료 전망대","hours":"전망대 매일 09:00–17:00 / 마켓플레이스 08:00–22:00","fee":"10층 전망대 무료 · 주차 상점 이용 시 첫 1시간 무료(이후 $2/시간)","familyCost":"4인 총 입장료: $0 무료 (주차 상점 발리데이션 시 첫 1시간 무료)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Aloha_Tower_%282853393391%29.jpg?width=800","imgQuery":"Aloha Tower Observation Deck Honolulu Chinatown Hawaii","officialUrl":"https://www.alohatower.com/visit/index.html","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aloha+Tower+Marketplace+1+Aloha+Tower+Dr+Honolulu","bullets":["🗼 2026년 10월 15일 재개장: 5년 만의 $850만 리노베이션을 마치고 새 엘리베이터·ADA 경사로를 갖춘 10층 무료 전망대가 다시 열렸습니다","🚢 호놀룰루 항구 파노라마: 피어 9 항구 대형 크루즈선과 다운타운 스카이라인을 360도로 조망(아이들이 배 구경 좋아함)","🏮 차이나타운 낮 산책: 도보 7분 거리에 마우나케아 마켓플레이스·레이 꽃집 거리가 있어 낮 시간대(10–15시)에만 가볍게 구경 권장","⚠️ 방문 전 체크: 100주년 후속 외벽 보수로 간헐적 전망대 휴장 가능성이 있어 방문 당일 확인(808-587-2050) 권장"],"details":["차이나타운은 해 진 뒤 치안이 어수선하므로 아이 동반 가족은 반드시 밝은 낮 시간대에만 방문하세요.","스타 오브 호놀룰루 선셋 크루즈 탑승 부두(Pier 8)가 바로 알로하 타워 마켓플레이스에 있습니다."],"review":"2026년 10월 5년 만에 무료 재개장한 따끈따끈한 명소! 새 엘리베이터로 유모차째 올라가 호놀룰루 항구와 크루즈선을 한눈에 볼 수 있습니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Aloha_Tower_%282853393391%29.jpg?width=800","cap":"호놀룰루 항구의 랜드마크 알로하 타워"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Aloha_Tower_%282853394737%29.jpg?width=800","cap":"알로하 타워 시계탑과 전망대 외관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chinatown_Historic_District_%2812134449233%29.jpg?width=800","cap":"호놀룰루 차이나타운 역사 지구 거리 풍경"}]},{"title":"카카아코 벽화거리 & SALT 앳 아워 카카아코",
      "expTags": ["문화·역사", "무료"],"area":"와이키키·시내","stroller":true,"indoor":false,"badge":"국내 1일차 단골 · 칠드런스센터 차 3분","hours":"벽화거리 상시(낮 방문 권장) / SALT 매장 대체로 09:00–21:00","fee":"벽화 관람 무료 · SALT 유료 주차(매장 발리데이션 할인)","familyCost":"4인 총 입장료: $0 무료 (주차 약 $3–$6 · 카페·식사 별도)","img":"https://ourkakaako.com/wp-content/uploads/2020/12/Hokulea-Malama-Honua3.jpg","imgQuery":"Kakaako Street Art Murals SALT at Our Kakaako Honolulu","officialUrl":"https://saltatkakaako.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=SALT+at+Our+Kakaako+691+Auahi+St+Honolulu","bullets":["🎨 야외 스트리트 아트 갤러리: Cooke·Auahi·Coral St 일대 창고 외벽에 매년 새로 그려지는 초대형 하와이 테마 벽화 포토스팟","☕ SALT 복합 문화공간: 모쿠 키친(해피아워 피자 $12)·ARVO 카페·로컬 부티크와 깔끔한 화장실이 모여 있어 아이와 쉬기 편리","🚗 최고의 묶음 동선: 하와이 칠드런스 디스커버리 센터, H마트 카카아코(지오바니 2층), 하이웨이 인이 모두 차 2–4분 거리","🍼 유모차 & 안전 팁: 일부 골목 인도가 울퉁불퉁하므로 SALT 중심으로 둘러보고, 낮 시간대 방문을 권장합니다"],"details":["하나투어·모두투어·노랑풍선·교원·팜투어 등 거의 모든 국내 패키지가 1일차에 들르는 핫플레이스입니다.","하와이 칠드런스 디스커버리 센터 관람 후 SALT 모쿠 키친 점심·해피아워 + 벽화 사진 코스로 묶으면 완벽합니다."],"review":"단독으로 가기엔 아쉽지만 칠드런스 디스커버리 센터나 H마트 갈 때 바로 옆에서 30분만 걸어도 힙한 가족 인생샷을 남길 수 있습니다.","gallery":[{"src":"https://ourkakaako.com/wp-content/uploads/2020/12/Hokulea-Malama-Honua3.jpg","cap":"카카아코 벽화 거리 대형 스트리트 아트"},{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/MG_1830-768x512.jpg","cap":"파우와우(POW! WOW!) 하와이 카카아코 벽화"},{"src":"https://cdn.sanity.io/images/nxpteyfv/goguides/e96a3db06f6cdc6da3dc767bde7b662b590fa703-1600x1067.jpg?w=1200&h=900&fit=crop&auto=format","cap":"솔트 앳 아워 카카아코(SALT at Our Kakaako) 복합 문화공간"}]},{"title":"쿠알로아 리저널 파크 & 중국인 모자섬 (Mokoliʻi)",
      "expTags": ["자연·전망", "동물·바다", "무료"],"area":"노스쇼어·북부","stroller":true,"indoor":false,"badge":"섬일주 필수 정차 · 무료 주차·피크닉","hours":"매일 07:00–20:00 (무료 주차장 · 화장실·샤워실 완비)","fee":"입장·주차 완전 무료","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 잔디밭 피크닉 최적)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_10_15_31_View_east_from_Kualoa_Point_toward_Mokoli%CA%BBi_%28Chinaman%27s_Hat%29_at_Kualoa_Regional_Park_on_Oahu%2C_Hawaii.jpg?width=800","imgQuery":"Kualoa Regional Park Chinaman Hat Mokolii Island Oahu","officialUrl":"https://www.honolulu.gov/dpr/kualoa-regional-park/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Kualoa+Regional+Park+49-479+Kamehameha+Hwy+Kaneohe","bullets":["👒 중국인 모자섬(모콜리이): 바닷속 삿갓 모양 무인도와 뒤편 코올라우 산맥 절벽을 배경으로 찍는 오아후 대표 가족 인증샷","🧺 넓은 잔디밭 & 잔잔한 해변: 파도가 약하고 평탄한 잔디가 넓어 만 5·2세가 안전하게 뛰어놀고 도시락 피크닉하기 좋음","🚗 쿠알로아 랜치 바로 길 건너: 12/22 PCC 이동 중이나 쿠알로아 랜치·트로피컬 팜스(차 2분) 방문 시 바로 묶어 들르기 최적","🚻 편의시설 완비: 무료 주차장·공중화장실·야외 샤워실이 잘 갖춰져 있고, 공원 내 매점이 없으므로 간식·물은 미리 준비"],"details":["간조 시 섬까지 걸어가거나 카약으로 건너는 코스도 유명하지만, 어린 아이 동반 가족은 해변 산책과 잔디 피크닉만으로 충분합니다.","국내 패키지·섬일주 투어의 90% 이상이 정차하는 핵심 포토 스팟입니다."],"review":"입장료·주차비 0원에 화장실·잔디밭까지 완벽한 동북부 최고의 휴식 포인트. 쿠알로아 랜치나 마카다미아 농장 가는 길에 꼭 들러보세요.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_10_15_31_View_east_from_Kualoa_Point_toward_Mokoli%CA%BBi_%28Chinaman%27s_Hat%29_at_Kualoa_Regional_Park_on_Oahu%2C_Hawaii.jpg?width=800","cap":"쿠알로아 리저널 파크에서 바라본 중국인 모자섬(모콜리이)"},{"src":"https://www.honolulu.gov/dpr/wp-content/uploads/sites/34/2025/02/Kualoa-Regional-Park-from-Kaneohe-Bay-1024x768.jpg","cap":"카네오헤 만 방면에서 본 쿠알로아 리저널 파크"},{"src":"https://hawaii.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fe5vqq5tb%2Fproduction%2F512bbed1e96006c57b48da96c09e74609147afae-1024x661.jpg%3Frect%3D0%2C43%2C1024%2C576%26w%3D1272%26h%3D715&w=3840&q=75","cap":"모콜리이 섬(중국인 모자섬) 해안 풍경"}]},{"title":"트로피컬 팜스 마카다미아 넛 농장 (Tropical Farms)",
      "expTags": ["체험·탈것", "무료"],"area":"노스쇼어·북부","stroller":true,"indoor":true,"badge":"무료 시식·체험 · 쿠알로아 차 2분","hours":"매일 09:00–17:30 (12/25 크리스마스 휴무)","fee":"입장·주차·시식 완전 무료 (생코코넛·기념품 구매 선택)","familyCost":"4인 총 입장료: $0 무료 (시식·커피 무료 · 생코코넛·간식 약 $10–$25)","img":"https://www.to-hawaii.com/wp-content/uploads/2026/05/Tropical-Farms.jpg","imgQuery":"Tropical Farms Macadamia Nuts Kaneohe Oahu Hawaii","officialUrl":"https://macnutfarm.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Tropical+Farms+Macadamia+Nuts+49-227+Kamehameha+Hwy+Kaneohe","bullets":["🥜 무료 시식 & 커피: 코나 커피 무료 시음과 시나몬·마늘양파·코코넛·허니 등 희귀한 맛의 마카다미아 넛을 마음껏 시식","🪨 아이 최애 체험: 야외에서 돌로 직접 생 마카다미아 껍질을 깨보고(무료), 방금 깎아주는 시원한 생코코넛 주스 마시기 체험","🐓 열대 정원 분위기: 야외 정원에 닭들이 돌아다니고 화장실·무료 주차가 완비되어 노스쇼어/PCC 이동 중 화장실·간식 휴게소로 최고","🎁 선물 포인트: 코스트코에 없는 독특한 맛(커피 글레이즈, 마늘양파 등) 소포장 마카다미아 구매 가능"],"details":["쿠알로아 리저널 파크에서 차 2분, 12/22 폴리네시안 문화센터(PCC) 올라가는 길목에 바로 있습니다.","줌줌투어·플래닛투어·북부 셔틀 투어가 모두 정차하는 인기 휴게 명소입니다."],"review":"만 5·2세 아이들이 돌로 마카다미아를 직접 깨며 깔깔 웃는 무료 체험 명소. 동북부 드라이브 중간 화장실·커피 휴식처로 강력 추천합니다.","gallery":[{"src":"https://www.to-hawaii.com/wp-content/uploads/2026/05/Tropical-Farms.jpg","cap":"카네오헤 트로피컬 팜스 마카다미아 넛 농장"},{"src":"https://res.klook.com/image/upload/w_500,h_313,c_fill,q_85/activities/vgzxs5b4zdxttr4bwtwb.jpg","cap":"트로피컬 팜스 마카다미아 넛 시식 및 스토어"}]},{"title":"라니카이 비치 (Lanikai Beach)",
      "expTags": ["동물·바다", "무료"],"area":"동부·카일루아","stroller":false,"indoor":false,"badge":"2026.07 주차 전면금지 주의 · 세계 최고 백사장","hours":"해변 상시 개방 (카일루아 비치 공원 무료 주차 05:00–22:00 이용)","fee":"해변 입장 무료 (단, 주택가 불법주차 시 벌금 $60–$200 주의!)","familyCost":"4인 총 입장료: $0 무료 (카일루아 비치 공원 무료 주차 후 도보 이동)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Lanikai_Beach%2C_Hawaii.JPG?width=800","imgQuery":"Lanikai Beach Mokulua Islands Kailua Oahu Hawaii","officialUrl":"https://www.kailuabeachadventures.com/kailua-currents//new-lanikai-parking-restrictions-what-visitors-need-to-know-before-visiting-in-2026","mapUrl":"https://www.google.com/maps/search/?api=1&query=Kailua+Beach+Park+Boat+Ramp+Parking+Kailua+HI","bullets":["🚨 2026년 7월 1일 신규 주차 규제: Mokulua Dr·Aʻalapapa Dr 전 구간 상시 주차 금지, 골목길도 10–16시 금지(벌금 $60+) — 반드시 카일루아 비치 공원 보트램프 주차장에 무료 주차 후 도보 10–20분 이동","🏝️ 에메랄드 바다 & 쌍둥이 섬: 밀가루처럼 고운 백사장과 잔잔한 바다 너머 모쿨루아 쌍둥이 섬이 떠 있는 오아후 최고 절경 해변","⚠️ 편의시설 없음: 화장실·샤워실·안전요원이 전혀 없으므로 물놀이와 샤워는 카일루아 비치 공원 쪽을 이용하고 라니카이는 사진·산책 위주 추천","👶 아이 동반 팁: 주택 사이 좁은 모래 골목(Beach Access)으로 진입하므로 유모차보다 가벼운 비치백·아기띠가 편합니다"],"details":["Fodor's·카모아·트립스토어가 빠지지 않고 꼽는 동부 하이라이트지만, 2026년 7월부터 단속이 극도로 강화되어 주차 규정을 모르면 바로 딱지를 뗍니다.","12/25 성탄절 카일루아 비치 방문 시 체력이 남으면 보트램프 쪽에서 천천히 걸어가 라니카이 초입만 보고 돌아오면 완벽합니다."],"review":"바다 색감은 오아후 1등이지만 2026년 주차 전면 금지와 화장실 부재 때문에 카일루아 비치에 주차하고 가볍게 산책 겸 다녀오는 전략이 정답입니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Lanikai_Beach%2C_Hawaii.JPG?width=800","cap":"카일루아 라니카이 비치 에메랄드빛 바다"},{"src":"https://lanikai-beach.org/assets/img/lanikai-beach-mokulua-coast-1200.webp","cap":"라니카이 비치와 모쿨루아 쌍둥이 섬 전경"},{"src":"https://images.squarespace-cdn.com/content/v1/5b231afb297114b57e11002d/05658731-32fd-4bff-b4da-62d3754f905a/G0211616.jpg","cap":"라니카이 비치 백사장과 스노클링 해변"}]},{"title":"와이마날로 비치 파크 (Waimanalo Beach Park)",
      "expTags": ["동물·바다", "무료"],"area":"동부·카일루아","stroller":true,"indoor":false,"badge":"Fodor's 추천 · 무료 주차 100면 · 소나무 그늘","hours":"매일 07:00–18:00 (무료 주차장 약 100면 · 안전요원 상주)","fee":"입장·주차 완전 무료","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 화장실·샤워실 완비)","img":"https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=630,fit=cover,quality=85,format=auto/images/jcogs_img/cache/waimanola-beach-oahu-main_-_abcdef_-_4d95f80f1ef633b508e57a2ebc60a6167bfddf39_-_abcdef_-_5122b222e03a94224dcf0843a0057c4471118d46.jpg","imgQuery":"Waimanalo Beach Park Oahu Hawaii turquoise water","officialUrl":"https://www.honolulu.gov/dpr/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Waimanalo+Beach+Park+41-741+Kalanianaole+Hwy+Waimanalo","bullets":["🌲 5km 백사장 & 소나무 그늘: 오아후에서 가장 긴 3마일(약 5km) 백사장 뒤로 아이언우드 숲 그늘이 넉넉해 돗자리 피크닉 천국","🅿️ 넉넉한 무료 주차: 라니카이·카일루아보다 한적하며 포장된 무료 주차장 약 100면과 화장실·샤워실·피크닉 테이블 완비","🚗 동부 최적 경유지: 12/23 씨라이프 파크에서 카일루아 방향 차 10분 거리라 라니카이 주차가 부담스러울 때 최고의 대안 해변","⚠️ 겨울 파도 주의: 카일루아보다 해안 파도(Shorebreak)가 강하므로 아이들은 깊은 입수 대신 백사장 모래놀이·발 담그기 위주 권장"],"details":["평일 오전에는 주차가 매우 여유롭고, 주말에는 오전 09:30 이전에 도착하면 편하게 주차할 수 있습니다.","귀중품은 차에 두지 말고 해변으로 함께 챙겨 나가세요."],"review":"관광객이 적고 아이언우드 나무 그늘과 무료 주차 100면이 넉넉해, 카일루아·라니카이의 혼잡함을 피하고 싶을 때 최고의 로컬 해변입니다.","gallery":[{"src":"https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=630,fit=cover,quality=85,format=auto/images/jcogs_img/cache/waimanola-beach-oahu-main_-_abcdef_-_4d95f80f1ef633b508e57a2ebc60a6167bfddf39_-_abcdef_-_5122b222e03a94224dcf0843a0057c4471118d46.jpg","cap":"와이마날로 비치 파크의 긴 백사장과 터키옥빛 바다"},{"src":"https://www.hawaiiactivities.com/travelguide/wp-content/uploads/waimanalo02.jpg","cap":"아이언우드 나무 그늘과 와이마날로 해변"},{"src":"https://images.squarespace-cdn.com/content/v1/5b231afb297114b57e11002d/1590026127479-MZMAOD5E4A2SAQKJYBHL/SUP+and+kayak.jpg","cap":"와이마날로 해변 해양 액티비티 풍경"}]},{"title":"라니아케아 거북이 비치 & 노스쇼어 겨울 빅웨이브",
      "expTags": ["동물·바다", "무료"],"area":"노스쇼어·북부","stroller":false,"indoor":false,"badge":"12월 겨울 한정 장관 · 거북이 10ft 규정","hours":"해변 상시 개방 (라니아케아 안전요원 08:00–18:30)","fee":"무료 (라니아케아 산쪽 임시 무료 자갈 주차장 · 선셋/파이프라인 무료 주차)","familyCost":"4인 총 입장료: $0 무료 (노스쇼어 드라이브 중 무료 관람)","img":"https://i0.wp.com/wanderlustyle.com/wp-content/uploads/2026/11/laniakea-beach-honu-sea-turtles-north-shore-oahu.jpg","imgQuery":"Laniakea Beach Turtle Beach Banzai Pipeline winter waves Oahu","officialUrl":"https://www.gohawaii.com/islands/oahu/regions/north-shore","mapUrl":"https://www.google.com/maps/search/?api=1&query=Laniakea+Beach+Haleiwa+HI","bullets":["🐢 모래사장 바다거북(호누): 할레이바 타운 북쪽 3km, 거의 매일 야생 푸른바다거북이 일광욕하러 올라오는 명소 (법정 거리 최소 3m/10ft 엄수!)","🌊 12월 한정 10m 겨울 빅웨이브: 12월은 세계 서핑 대회 시즌! 에후카이(반자이 파이프라인)·선셋 비치에서 압도적인 초대형 파도와 프로 서퍼 관람(입수 절대 금지)","🅿️ 2026 주차 현황: 카메하메하 하이웨이 도로 정비 중이라 산쪽(Mauka) 임시 무료 자갈 주차장에 세우고 횡단보도로 안전하게 건너야 합니다","⚠️ 편의시설 없음: 라니아케아에는 화장실·그늘이 없으므로 할레이바 알리이 비치 공원이나 와이메아 베이 화장실을 미리 이용하세요",
        "🐋 12월 혹등고래 무료 스팟: 선셋 비치·파이프라인·와이메아 베이 앞 심해가 겨울 혹등고래 이동 통로라 빅웨이브 구경 중 수평선에서 물기둥·브리칭이 종종 포착됩니다."
      ],"details":["12월 노스쇼어 바다는 파도가 매우 거칠어 수영은 위험하지만, 백사장 위에서 세계 최고 서퍼들이 10m 파도를 타는 모습은 겨울 하와이만의 특권입니다.","라니아케아 주변은 오후 교통 정체가 심하므로 오전–이른 오후 방문을 추천합니다."],"review":"12월 하와이에서만 볼 수 있는 노스쇼어 초대형 파도와 모래사장 위 야생 거북이. 할레이바·와이메아 밸리 드라이브에 꼭 넣어야 할 하이라이트입니다.","gallery":[{"src":"https://i0.wp.com/wanderlustyle.com/wp-content/uploads/2026/11/laniakea-beach-honu-sea-turtles-north-shore-oahu.jpg","cap":"라니아케아 비치(거북이 해변)의 하와이 푸른바다거북"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Surfer_at_Banzai_Pipeline%2C_North_Shore_%28Oahu%29.jpg?width=800","cap":"노스쇼어 반자이 파이프라인의 서퍼와 거대한 파도"},{"src":"https://hiprivatetours.com/images/sunset-beach-winter-waves-guests-shaka-oahu-hawaii-private-circle-island-tour-2026.jpg","cap":"노스쇼어 선셋 비치의 겨울철 높은 파도"}]},{"title":"탄탈루스 전망대 & 누우아누 팔리 전망대",
      "expTags": ["자연·전망"],"area":"와이키키·시내","stroller":true,"indoor":false,"badge":"와이키키 일몰 파노라마 · 주차 차량당 $7","hours":"탄탈루스 동절기 07:00–18:45 / 팔리 매일 06:00–18:00","fee":"비거주자 주차 차량당 $7 (카드 결제 · 입장료 별도 없음)","familyCost":"4인 총 비용: 차량당 주차 $7 (약 1만원 · 전망대 1곳 기준)","img":"https://nextstophawaii.com/wp-content/uploads/2024/05/Tantalus-Lookout-Oahu-Hawaii-1024x683.jpg","imgQuery":"Tantalus Lookout Puu Ualakaa Nuuanu Pali Lookout Oahu","officialUrl":"https://dlnr.hawaii.gov/dsp/parks/oahu/puu-ualakaa-state-wayside/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Puu+Ualakaa+State+Park+Tantalus+Lookout+Honolulu","bullets":["🌇 탄탈루스 전망대(Puʻu ʻUalakaʻa): 와이키키에서 차 20분, 다이아몬드 헤드·와이키키·진주만까지 한눈에 내려다보이는 최고의 일몰 전망대(12월 18:45 게이트 마감)","💨 누우아누 팔리 전망대: 61번 팔리 하이웨이 정상, 코올라우 절벽과 카네오헤·카일루아 평원을 조망(무역풍이 매우 강해 모자·겉옷 필수)","🍼 유모차 접근성: 두 전망대 모두 주차장에서 관람 난간까지 포장 보도로 짧게 연결되어 유모차 그대로 감상 가능","⚠️ 방문 팁: 탄탈루스는 꼬불꼬불한 산길이라 멀미 주의 · 게이트 마감 전(18:30 이전) 출차해야 합니다"],"details":["탄탈루스는 해 질 무렵(17:15–18:15) 방문하면 노을과 호놀룰루 초기 야경을 동시에 볼 수 있어 만족도가 높습니다.","팔리 전망대는 카일루아·뵤도인·호오말루히아 방면 이동 시 61번 도로를 타면 15분 만에 경유할 수 있습니다."],"review":"호놀룰루 전체를 내려다보는 탄탈루스 노을과 코올라우 절벽 바람을 맞는 팔리 전망대. 차량당 $7로 압도적인 파노라마를 만날 수 있습니다.","gallery":[{"src":"https://nextstophawaii.com/wp-content/uploads/2024/05/Tantalus-Lookout-Oahu-Hawaii-1024x683.jpg","cap":"탄탈루스 전망대(푸우 우알라카아)에서 본 호놀룰루·다이아몬드 헤드 전경"},{"src":"https://aloalotravel.com/en/wp-content/uploads/2025/11/tantalus-1-600x338.jpg","cap":"탄탈루스 전망대 파노라마 뷰"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Nuuanu_Pali.jpg?width=800","cap":"누우아누 팔리 전망대에서 바라본 코올라우 산맥 절벽"}]},{"title":"마노아 폭포 트레일 & 리온 수목원 (Manoa Falls)",
      "expTags": ["자연·전망", "무료"],"area":"와이키키·시내","stroller":false,"indoor":false,"badge":"쥬라기공원 열대우림 · 12월 수량 최고","hours":"트레일 일출–일몰 (Paradise Park 주차장 매일 08:00–18:00)","fee":"트레일 입장 무료 · Paradise Park 주차 $7/차량 (리온 수목원 평일 09–15시 예약)","familyCost":"4인 총 비용: 차량당 주차 $7 (트레일 입장 무료)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Manoa_Falls%2C_Hawaii%2C_March_2012.jpg?width=800","imgQuery":"Manoa Falls Trail rainforest Oahu Hawaii","officialUrl":"https://dlnr.hawaii.gov/dsp/hiking/oahu/manoa-falls-trail/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Manoa+Falls+Trail+3860+Manoa+Rd+Honolulu","bullets":["🌿 45m 열대우림 폭포: 숙소에서 차 20분 만에 닿는 울창한 대나무 숲·거대 고사리 정글(왕복 2.6km, 약 1–1.5시간) · 12월 겨울 우기라 폭포 수량 최상","🎒 유모차 불가 · 아기띠 필수: 흙·돌·진흙 구간이 많아 유모차는 불가능하며 만 2세는 아기띠, 만 5세는 미끄럼 방지 운동화 필수","🦟 준비물 체크: 모기 기피제·여벌 양말·신발·물티슈를 차 트렁크에 준비하고 입구 세족 호스로 진흙을 씻고 탑승하세요","🌺 리온 수목원 연계: 바로 옆 하와이 대학교 리온 수목원(평일 09:00–15:00, 사전 예약 권장)은 더 완만한 정원 산책 가능"],"details":["폭우가 쏟아질 때는 계곡 급류(Flash Flood) 위험이 있으므로 날씨가 맑은 날 오전 08:00–10:00 방문을 추천합니다.","폭포 연못은 렙토스피라증 예방을 위해 입수가 금지되어 있으므로 관람만 하세요."],"review":"와이키키에서 차 20분 만에 진짜 쥬라기공원 열대우림을 만나는 코스. 진흙길 대비(아기띠·운동화·모기기피제)만 챙기면 12월 수량이 최고입니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Manoa_Falls%2C_Hawaii%2C_March_2012.jpg?width=800","cap":"열대우림 속 마노아 폭포 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Manoa_Falls_trail.jpg?width=800","cap":"울창한 열대 숲이 이어지는 마노아 폭포 트레일"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Manoa_Falls_Trail_%288330330105%29.jpg?width=800","cap":"마노아 폭포 하이킹 코스 자연 풍경"}]},{"title":"코코 마리나 센터 (Koko Marina Center)",
      "expTags": ["체험·탈것", "무료"],"area":"동부·카일루아","stroller":true,"indoor":false,"badge":"하나우마·씨라이프 길목 · 무료 주차","hours":"매일 10:00–21:00 (식당별 상이 · 코나 브루잉 11:00–20:00)","fee":"입장·주차 완전 무료","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 식사·간식 별도)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Koko_Marina_Boat_Harbor.jpg?width=800","imgQuery":"Koko Marina Center Hawaii Kai Oahu waterfront","officialUrl":"https://www.kokomarinacenter.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Koko+Marina+Center+7192+Kalanianaole+Hwy+Honolulu","bullets":["⛵ 동부 최고의 휴식·식사 거점: 12/23 씨라이프 파크·12/24 하나우마 베이 오가는 길목에 있는 워터프론트 복합몰(넓은 무료 주차장)","🍕 코나 브루잉 & 가족 맛집: 마리나 부두 바로 앞 코나 브루잉 컴퍼니 펍, 레오나즈 말라사다 모바일 트럭, 헤븐리 하와이카이점, Zippy's 인근","🍼 유모차 산책 & 화장실: 잔잔한 마리나 요트를 구경하며 유모차 산책하기 좋고, 깔끔한 화장실과 약국(월그린)이 있어 편리","🎬 우천 대안: 실내 영화관(Consolidated Theatres)과 아케이드·카페가 있어 동부 나들이 중 비가 올 때 쉬어가기 좋습니다"],"details":["참좋은여행 등 국내 패키지와 동부 자유여행자들이 하나우마 베이 스노클링 후 점심·화장실 정차지로 가장 많이 찾는 곳입니다.","바로 앞 마리나에서 제트스키·패들보드 구경하는 것만으로도 아이들이 즐거워합니다."],"review":"하나우마 베이·씨라이프 파크 다녀오는 길에 주차 스트레스 없이 식사·화장실·마리나 산책을 한 번에 해결하는 동부 필수 거점입니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Koko_Marina_Boat_Harbor.jpg?width=800","cap":"하와이 카이 코코 마리나 보트 하버 전경"},{"src":"https://i.ytimg.com/vi/ZNNm8PPeFU4/maxresdefault.jpg","cap":"코코 마리나 센터 워터프론트 쇼핑몰"},{"src":"https://i.ytimg.com/vi/7ql0zb-CJbg/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AHUBoAC4AOKAgwIABABGGUgYShWMA8=&rs=AOn4CLADcBdAlmNBLDsou23E1YppkPnj6A","cap":"코코 마리나 센터 야외 산책로와 마리나 뷰"}]},{"title":"와이켈레 프리미엄 아울렛 (Waikele Premium Outlets)",
      "expTags": ["체험·탈것", "무료"],"area":"중부·서부","stroller":true,"indoor":false,"badge":"국내 패키지 7종 공통 · 오아후 유일 아울렛","hours":"월–목 10:00–19:00 / 금–토 10:00–20:00 / 일 11:00–18:00 (12/25 휴무)","fee":"입장·주차 완전 무료 (H-1 서쪽 Exit 7 · 와이키키 차 30분)","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 쇼핑 예산 별도)","img":"https://aloalotravel.com/en/wp-content/uploads/2025/11/waikele-outlet-12-600x338.jpg","imgQuery":"Waikele Premium Outlets Oahu Hawaii","officialUrl":"https://www.premiumoutlets.com/outlet/waikele","mapUrl":"https://www.google.com/maps/search/?api=1&query=Waikele+Premium+Outlets+94-790+Lumiaina+St+Waipahu","bullets":["🛍️ 50여 개 미국 브랜드 할인: 폴로 랄프로렌·코치·마이클코어스·토리버치·케이트스페이드·크록스·칼빈클라인·샘소나이트·리바이스 등 집중 할인","🚗 서부·중부 연계 최적: 단독 왕복 1시간보다 진주만·돌 플랜테이션·코올리나 라군 다녀오는 길에 H-1 Exit 7로 빠지면 동선 효율 최고","🍩 레오나즈 말라사다 트럭: 바로 길 건너 와이켈레 센터(올드네이비·로우스) 주차장에 레오나즈 말라사다 모바일 트럭 상주","☀️ 야외 몰 주의: 지붕 없는 야외형 아울렛이므로 선크림·모자·물 필수, 사이먼 VIP 클럽 무료 가입 시 추가 쿠폰 활용"],"details":["12월 연말 홀리데이 세일 시즌이라 폴로 키즈·크록스·코치 등 추가 할인 폭이 큽니다(단, 12/25 성탄절 휴무).","오후 15:30–17:30 호놀룰루 방향 H-1 고속도로 정체가 심하므로 오전 10시 오픈런 후 점심 먹고 복귀하는 일정이 가장 쾌적합니다."],"review":"국내 패키지 7종이 모두 넣는 오아후 유일의 프리미엄 아울렛. 서부·중부 드라이브와 묶어 오전 오픈런으로 다녀오면 가성비가 뛰어납니다.","gallery":[{"src":"https://aloalotravel.com/en/wp-content/uploads/2025/11/waikele-outlet-12-600x338.jpg","cap":"와이켈레 프리미엄 아울렛 야외 쇼핑 거리"},{"src":"https://assets.simon.com/htmlcontent/V2_546x250_20250821091210.jpg","cap":"와이켈레 프리미엄 아울렛 공식 안내 이미지"}]},{"title":"펀치볼 태평양 국립묘지 (Punchbowl Crater)",
      "expTags": ["문화·역사", "자연·전망", "무료"],"area":"와이키키·시내","stroller":true,"indoor":false,"badge":"글로벌 3사 공통 · 탄탈루스 길목 무료","hours":"매일 08:00–18:00 (입장·주차 무료)","fee":"무료","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 탄탈루스 전망대 차 10분)","img":"https://pearlharbor.org/wp-content/uploads/2023/03/Punchbowl-Statue.jpg","imgQuery":"National Memorial Cemetery of the Pacific Punchbowl Honolulu","officialUrl":"https://www.cem.va.gov/cems/nchp/NMCP.asp","mapUrl":"https://www.google.com/maps/search/?api=1&query=National+Memorial+Cemetery+of+the+Pacific+2177+Puowaina+Dr+Honolulu","bullets":["🌋 분화구 안의 국립 추모 공원: 태평양 전쟁·한국전쟁·베트남전 참전 용사 약 3만 8천 명이 잠든 경건한 분화구 국립묘지","🗺️ 태평양 전쟁 모자이크 지도: 호놀룰루 메모리얼 여신상 계단 위 회랑에 태평양 전쟁·한국전쟁 작전 대형 타일 지도 전시","🌇 호놀룰루 전망 포인트: 분화구 가장자리 전망대에서 다운타운과 다이아몬드 헤드 조망 가능 · 탄탈루스 전망대와 차 10분 거리","🤫 엄숙한 에티켓 필수: 추모 공간이므로 아이들이 뛰어다니거나 큰 소리를 내지 않도록 주의해야 합니다"],"details":["Trafalgar·Globus·Tauck 글로벌 멀티데이 투어 3사가 모두 포함하는 역사 명소입니다.","어린 아이 중심의 활동적인 코스는 아니지만 탄탈루스 전망대 올라가는 길에 15분 정도 조용히 둘러보기 좋습니다."],"review":"글로벌 투어 3사가 공통 수록하는 분화구 국립묘지. 엄숙한 분위기지만 탄탈루스 전망대 길목에 있어 잠깐 들러 한국전쟁 참전 기념 회랑을 둘러볼 만합니다.","gallery":[{"src":"https://pearlharbor.org/wp-content/uploads/2023/03/Punchbowl-Statue.jpg","cap":"펀치볼 국립 태평양 기념 묘지 호놀룰루 메모리얼 여신상"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/National_Memorial_Cemetery_of_the_Pacific_%28Punchbowl%29%2C_Honolulu%2C_HI_-_World_War_II_maps.jpg?width=800","cap":"펀치볼 기념관 내 태평양 전쟁 모자이크 지도"}]},{"title":"스타 오브 호놀룰루 선셋 디너 크루즈 (Star of Honolulu)",
      "expTags": ["체험·탈것", "동물·바다"],"area":"와이키키·시내","stroller":true,"indoor":true,"badge":"하나투어·Globus 선택관광 · 만 2세 무료","hours":"매일 17:30–19:30 (체크인 16:45 · 알로하 타워 Pier 8 출발)","fee":"Pacific Star 뷔페 성인 $128.88 · 소아(3–11세) $76.96 · 만 2세 이하 무료","familyCost":"4인 총 비용(Pacific Star): 약 $350–$410 (성인2+만5세1+만2세 무료 · 세금 포함)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/The_Star_of_Honolulu_on_dock_%285651303489%29.jpg?width=800","imgQuery":"Star of Honolulu Sunset Dinner Cruise Oahu Hawaii","officialUrl":"https://starofhonolulu.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Star+of+Honolulu+Pier+8+1+Aloha+Tower+Dr+Honolulu","bullets":["🚢 흔들림 적은 대형 4층 크루즈선: 1,500명 정원 안정화 장치 탑재 대형선이라 일반 요트보다 배멀미가 훨씬 적어 유아 동반에 유리","👶 만 2세(연아) 무료 탑승: 3–11세 소아 할인이 적용되고 만 2세 이하는 무료! 로스트비프 뷔페+폴리네시안 쇼가 포함된 Pacific Star가 가족 가성비 최고","🎆 금요일 불꽃놀이 크루즈: 12/18(금)·12/25(금)에는 힐튼 금요 불꽃놀이를 바다 위에서 관람하는 특별 항차(1시간 연장 · 요금 소폭 추가)","🧥 야간 바다 바람: 해 진 뒤 갑판 바람이 쌀쌀하므로 아이들 얇은 긴팔 겉옷을 꼭 챙기세요"],"details":["알로하 타워 마켓플레이스(Pier 8)에서 탑승하며, 와이키키 호텔 셔틀(유료) 또는 렌터카 주차(알로하 타워 주차장) 모두 이용 가능합니다.","12/22 PCC 루아우 쇼와 분위기가 일부 겹치므로, 선셋 크루즈는 여유 있는 날 특별 저녁 옵션으로 고려하면 좋습니다."],"review":"만 2세 무료에 배멀미 걱정이 적은 대형 선셋 크루즈. 바다 위에서 바라보는 와이키키 석양과 금요일 밤 불꽃놀이가 특별한 추억이 됩니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/The_Star_of_Honolulu_on_dock_%285651303489%29.jpg?width=800","cap":"호놀룰루 항구에 정박한 스타 오브 호놀룰루 크루즈선"},{"src":"https://luaus.org/wp-content/uploads/2024/04/Star-Ship-and-Sunset-e1722458837438-1024x597.jpg","cap":"석양을 배경으로 항해하는 스타 오브 호놀룰루 선셋 크루즈"},{"src":"https://starofhonolulu.com/ad/common/img/threeStar.jpg","cap":"스타 오브 호놀룰루 쓰리스타 선셋 디너 & 공연"}]}];
  var v48NewMk = [{"title":"인터내셔널 마켓 플레이스 (무료 훌라 & 반얀트리)",
      "expTags": ["무료공연", "마트·몰"],"stroller":true,"indoor":true,"badge":"숙소 도보 12분 · 월·수·금 18시 무료 훌라","hours":"매일 10:00–21:00 / 무료 훌라 쇼 월·수·금 18:00 (2026.12.31까지 확정)","fee":"입장·훌라 쇼 완전 무료","familyCost":"4인 총 입장료: $0 무료 (무료 훌라 쇼 · 에어컨 휴식 공간)","img":"https://tournethawaii.com/wp-content/uploads/2026/09/international-market-place.jpg","imgQuery":"International Market Place Waikiki Banyan Tree Hula Show","officialUrl":"https://shopinternationalmarketplace.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=International+Market+Place+2330+Kalakaua+Ave+Honolulu","bullets":["🌳 거대 반얀트리 & 트리하우스: 160년 넘은 거대 반얀트리 주변 야외 정원과 물길, 아이들이 좋아하는 트리하우스 포토스팟 완비","🌺 무료 선셋 훌라 쇼: 매주 월·수·금 18:00 칼라카우아 입구 횃불 점화 후 1층 Queen's Court에서 무료 라이브 훌라(O Nā Lani Sunset Stories) 공연","🍼 엄마+아이 최적 휴식처: 1–3층 엘리베이터·깔끔한 화장실·미츠와 마켓(일본 마트)·타깃(인근)까지 유모차로 쾌적하게 이동","📅 학회 기간 추천: 아빠 학회 중 수요일(12/16)이나 금요일(12/18) 저녁 합류 코스로 훌라 보고 3층 그랜드 라나이 식사하면 완벽"],"details":["카모아 가이드북 2종이 와이키키 첫날 산책 코스로 꼽는 핵심 쇼핑·문화 공간입니다.","1층 Queen's Court 무료 훌라 쇼는 시작 15분 전에 가면 앞자리에서 아이들이 잘 볼 수 있습니다."],"review":"숙소에서 유모차로 12분! 거대 반얀트리 구경부터 월·수·금 18시 무료 훌라 쇼까지, 학회 기간 엄마와 아이가 가장 편하게 다녀올 도보 명소입니다.","gallery":[{"src":"https://tournethawaii.com/wp-content/uploads/2026/09/international-market-place.jpg","cap":"와이키키 인터내셔널 마켓 플레이스 중앙 반얀트리 광장"},{"src":"https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=675,fit=cover,quality=85,format=auto/images/jcogs_img/cache/international-market-place-euo-jeffwhyte-main_-_abcdef_-_e6ce9997bdd3cd0c51f5059948b880c1a75a1a13_-_abcdef_-_46a0cef314077bdc7df925280320dc42786ecaff.jpg","cap":"인터내셔널 마켓 플레이스 칼라카우아 애비뉴 입구"}]},{"title":"와이키키 비치 워크 무료 훌라 (Kū Haʻaheo)",
      "expTags": ["무료공연", "마트·몰"],"stroller":true,"indoor":false,"badge":"화요일 16:30 무료 공연 · 학회 첫날 12/15 딱!","hours":"매주 화요일 16:30–18:00 (플라자 야외 무대 · 무료 우쿨렐레 레슨 수시)","fee":"완전 무료","familyCost":"4인 총 입장료: $0 무료 (와이키키 중심 야외 무료 공연)","img":"https://www.waikikibeachwalk.com/getattachment/3a14d926-f95f-451b-967e-10e7fd610336/AuthenticHawaiianMusicWaikiki.jpg.aspx?width=350&height=349","imgQuery":"Waikiki Beach Walk Plaza Ku Haaheo free hula show","officialUrl":"https://www.waikikibeachwalk.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Waikiki+Beach+Walk+226+Lewers+St+Honolulu","bullets":["🎸 화요일 16:30 무료 라이브 훌라: 와이키키 4대 무료 훌라 중 가장 이른 오후 시간대라 아이들 저녁·취침 리듬에 부담 없이 관람 가능","📅 12/15(화) 학회 첫날 추천: 힐튼 하와이안 빌리지(아빠 학회장)와 숙소 중간 지점(루어스 스트리트)이라 학회 끝나는 17:30 아빠와 바로 합류!","🍽️ 인근 맛집 천국: 바로 앞에 이야스메 무수비 비치워크점, 사이드 스트리트 인 비치워크점, 아란치노 비치워크점, 야드하우스 밀집","🍼 평탄한 보행자 광장: 차 없는 야외 플라자라 유모차 세워두고 아이들과 잔디·벤치에서 여유롭게 음악 감상 가능"],"details":["매주 일요일 등 주간 무료 우쿨렐레·훌라 클래스도 열리므로 와이키키 비치 워크 공식 일정을 확인해 두면 좋습니다.","숙소에서 도보 약 18분(유모차 산책) 또는 핑크 트롤리로 편하게 이동 가능합니다."],"review":"화요일 오후 4시 30분이라는 황금 시간대 무료 훌라 쇼! 아빠 학회 첫날(12/15) 끝나고 바로 합류해 저녁까지 해결하기 완벽한 위치입니다.","gallery":[{"src":"https://www.waikikibeachwalk.com/getattachment/3a14d926-f95f-451b-967e-10e7fd610336/AuthenticHawaiianMusicWaikiki.jpg.aspx?width=350&height=349","cap":"와이키키 비치 워크 플라자 무료 훌라 및 하와이안 음악 공연"},{"src":"https://assets.milestoneinternet.com/cdn-cgi/image/f=auto/outrigger-hotels-and-resorts/embassy-suites-by-hilton-waikiki-beach-walk-365460-1/posts/wbw-holiday-mele-photo-by-russell-sumida.jpg?width=400&height=300","cap":"루어스 스트리트 와이키키 비치 워크 플라자 야외 무대"}]},{"title":"카할라 몰 (Kahala Mall · 실내 우천 대피소)",
      "expTags": ["마트·몰"],"stroller":true,"indoor":true,"badge":"숙소 차 10분 · 2,100면 무료 주차 · 완전 실내","hours":"월–토 10:00–21:00 / 일 10:00–18:00 (12/25 휴무)","fee":"입장·주차 완전 무료 (2,100면 무료 주차)","familyCost":"4인 총 입장료: $0 무료 (무료 주차 · 실내 냉방 쾌적)","img":"https://onolicioushawaii.com/wp-content/uploads/2019/07/Kahala-Mall-1.jpg","imgQuery":"Kahala Mall Honolulu indoor shopping Whole Foods","officialUrl":"https://www.kahalamallcenter.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Kahala+Mall+4211+Waialae+Ave+Honolulu","bullets":["☔ 비 오는 날 0순위 실내 대피소: 하와이 최초의 완전 실내 냉방 쇼핑몰이라 알라모아나(야외 복도)보다 비·폭염 시 유모차 이동이 훨씬 쾌적","🥑 홀푸즈 마켓 & 장보기: 하와이 1호점 홀푸즈 마켓이 입점해 있어 유기농 과일·간식·핫바 간편식 장보기와 실내 휴식을 원스톱 해결","🍕 아이 친화 매장: 캘리포니아 피자 키친(CPK), 이야스메 무수비 카할라점, 애플스토어, 메이시스, 영화관, 중앙 무대 라이브 공연","🚗 초근접 & 한적함: 숙소에서 차 10분(우버도 저렴) · 2,100면 무료 주차에 관광객이 적어 엄마 혼자 아이 둘 데리고 가기 부담 제로"],"details":["학회 기간(12/15–18) 비가 오거나 아이들이 더위에 지칠 때 알라모아나보다 훨씬 조용하고 안전하게 2–3시간 보낼 수 있는 로컬 몰입니다.","카할라 호텔 돌고래 라군(차 4분)과 묶어 반나절 코스로 다녀오기에도 딱 좋습니다."],"review":"비 오는 날 알라모아나보다 엄마+아이에게 훨씬 편한 완전 실내 냉방 로컬 몰! 2,100면 무료 주차에 홀푸즈·피자·무수비까지 한 번에 해결됩니다.","gallery":[{"src":"https://onolicioushawaii.com/wp-content/uploads/2019/07/Kahala-Mall-1.jpg","cap":"호놀룰루 카할라 몰 실내 쇼핑 아케이드"},{"src":"https://www.kahalamallcenter.com/wp-content/uploads/2018/08/WFM-Feature3.jpg","cap":"카할라 몰 내 홀푸드 마켓 매장"},{"src":"https://i.ytimg.com/vi/oY1Se3WwD8A/maxresdefault.jpg","cap":"카할라 몰 내부 산책 및 쇼핑 공간"}]}];
  var v48NewEv = [{"title":"KCC 파머스 마켓 (토요일 오전 한정 · 12/19 · 12/26)","stroller":true,"indoor":false,"badge":"숙소 차 5분 · 12/19·12/26 개장 확정","hours":"매주 토요일 07:30–11:00 (12/19 · 12/26 정상 개장 · 65개 부스)","fee":"입장·주차 무료 (KCC Lot C · E 주차장 · 현장 ATM 보유)","familyCost":"4인 아침·간식 예상: $35–$55 (전복구이·토마토 튀김·과일·커피)","img":"https://waikikitrolley.com/wp-content/uploads/kcc-market2-1024x608.webp","imgQuery":"KCC Farmers Market Honolulu Saturday Diamond Head","officialUrl":"https://hfbf.org/farmers-markets/kcc/","mapUrl":"https://www.google.com/maps/search/?api=1&query=KCC+Farmers+Market+4303+Diamond+Head+Rd+Honolulu","bullets":["📅 2026년 12월 일정 확정: 여행 기간 중 토요일인 12/19(토)와 12/26(토) 오전 07:30–11:00 정상 개장(65개 하와이 로컬 농장·먹거리 부스)","🍍 대표 먹거리: 빅아일랜드 전복구이, 프라이드 그린 토마토, 하와이산 파인애플·애플바나나, 생강에일(Pacifikool), 코나 커피·꿀","🚗 초근접 & 주차 팁: 숙소에서 차 5분(다이아몬드 헤드 바로 옆) · 08:30 넘으면 주차 줄이 길어지므로 07:30–08:00 오픈런 강력 추천","💵 준비물: 현금 소액($20–$40) + 젖은 물티슈 + 그늘이 적으므로 아이들 모자·선크림 필수(유모차 이동 가능)"],"details":["12/19(토) 오전 07:30 오픈런으로 아침·과일을 해결하고 하루 일정을 시작하거나, 12/26(토) 마지막 토요일 아침 선물용 하와이 꿀·잼을 사기에 완벽합니다.","주차는 Kapiolani Community College 내 Lot C와 Lot E 무료 주차장을 이용하세요."],"review":"숙소에서 차 5분 거리에서 토요일 아침에만 열리는 하와이 최대 로컬 장터! 12/19 또는 12/26 오전 7시 30분 오픈런으로 꼭 들러볼 가치가 있습니다.","gallery":[{"src":"https://waikikitrolley.com/wp-content/uploads/kcc-market2-1024x608.webp","cap":"다이아몬드 헤드 인근 KCC 파머스 마켓 전경"},{"src":"https://aloalotravel.com/en/wp-content/uploads/2025/11/kcc-1-600x338.jpg","cap":"토요일 아침 활기찬 KCC 파머스 마켓 부스"},{"src":"https://onolicioushawaii.com/wp-content/uploads/2019/07/KCC-Farmers-Market-4.jpg","cap":"KCC 파머스 마켓의 신선한 하와이 로컬 농산물과 먹거리"}]}];
  window.TIPS_DATA.familyCourses = (window.TIPS_DATA.familyCourses || []).concat(v48NewFc);
  window.TIPS_DATA.momKids = (window.TIPS_DATA.momKids || []).concat(v48NewMk);
  window.TIPS_DATA.events = (window.TIPS_DATA.events || []).concat(v48NewEv);
// === V48_EXPLORE_END ===

// === V48_2_DOLE_START ===
  (function () {
    var fc = window.TIPS_DATA && window.TIPS_DATA.familyCourses;
    if (!fc || !fc[12]) return;
    var dole = fc[12];
    dole.officialUrl = 'https://www.doleplantation.com/the-plantation-grille/';
    dole.familyCost = '우리 가족(4인) 예상: 기차 약 $45 + 돌휩·간식 $20–$35 (식사는 노스쇼어 맛집 추천)';
    dole.review = '실제 객관적 후기 요약: 어른끼리는 관광지 느낌이지만, 만 5·2세 동반 노스쇼어 경유지로는 09:30 오픈런 → 무료 파인애플 자라는 정원 → 줄 짧으면 기차(미로 패스) → 돌휩 토핑컵($8.95) 간식 후 1–1.5시간 만에 이동하는 코스가 만족도 최고입니다.';
    dole.bullets = [
      '🌱 파인애플 자라는 모습(무료!): 비지터 센터 뒤 무료 품종 정원에서 땅 위 잎 사이로 솟아 자라는 노란·빨간 파인애플을 코앞에서 관람 (잎이 뾰족하니 눈으로만 보기!)',
      '🚂 기차 솔직 후기(20분 · 성인 $15 / 만5세 $12.85 / 만2세 무료): 09:30–10:00 줄 짧을 때만 추천 · 정오엔 대기>탑승시간이라 길면 패스',
      '🌿 미로 솔직 후기: 그늘 없고 덥고 40분+ 소요(만 6세 이상 적합) — 만 5·2세 가족은 과감히 패스 권장',
      '🍦 돌휩·식사 솔직 후기: #3 파인애플 토핑컵($8.95) 만족도 1위(기본컵도 2인 공유 양) · 식사는 무난한 테마파크 수준이라 점심은 차 15분 할레이바·카후쿠 맛집 추천'
    ];
    dole.details = [
      '운영시간·휴무: 매일 09:30–17:30(어트랙션 티켓 17:00 마감), 크리스마스 당일(12/25) 휴무입니다.',
      '파인애플 자라는 모습 관람 팁: 유료 투어를 안 타도 비지터 센터 뒤쪽 무료 품종 정원(Pineapple Display Garden)에서 아이 눈높이로 여러 품종의 파인애플이 땅에서 자라는 모습을 가까이 보고 사진 찍을 수 있습니다. 잎 가장자리가 톱니처럼 뾰족하니 만지지 않도록 미리 약속하세요.',
      '기차·미로 객관적 후기: 기차(성인 $15 / 4–12세 $12.85 / 4세 미만 무료)는 아이들이 좋아하지만 정오 단체 버스 시간엔 대기가 20–30분 이상 길어지고 돌아오는 길 풍경이 반복돼 오픈런(09:30–10:00)에만 추천합니다. 미로(성인 $10 / 어린이 $8)는 그늘이 거의 없고 비 온 뒤 바닥이 질척여 만 5·2세 동반 시 생략하는 편이 훨씬 쾌적합니다.',
      '돌휩 & 플랜테이션 그릴 솔직 후기: 돌휩은 거의 만장일치 호평이며 기본 컵($7.95)도 양이 넉넉해 2명이 나눠 먹기 충분합니다(#3 생 파인애플 토핑컵 $8.95, #8 기념 시퍼컵 $13.50 인기). 식사류(41종 전체 표 참고)는 무난한 카페테리아 수준이므로 여기선 돌휩·생 파인애플 간식만 즐기고 본 식사는 할레이바·카후쿠 로컬 맛집을 추천합니다.',
      '유모차·편의시설: 비지터 센터·무료 정원은 유모차 이동이 수월하나 기차 탑승 시 유모차는 승강장에 보관합니다. 주차장 옆 레인보우 유칼립투스 나무도 볼거리입니다.'
    ];
    dole.table = {"title":"🍍 플랜테이션 그릴 & 스토어 전체 식품 메뉴판 (공식 최신판 · 41종)","headers":["구분","메뉴명","가격","특징 · 아이 팁"],"rows":[["돌휩 #1","Dole Whip Soft Serve Regular Cone","$7.95","오리지널 파인애플 소프트 콘 (무유제품·비건)"],["돌휩 #2","Dole Whip Soft Serve Regular Cup","$7.95","기본 컵 (양 넉넉해 2인 공유 · 만 2세 흘림 방지)"],["돌휩 #3","Dole Whip Regular Cup w/ Toppings","$8.95","생 파인애플 토핑 추가 (후기 만족도 1위!)"],["돌휩 #4","Dole Whip Soft Serve Waffle Cone","$8.95","바삭한 와플 콘"],["돌휩 #5","Dole Whip Waffle Bowl","$13.95","와플 보울 대용량 (2–3인 공유)"],["돌휩 #6","Dole Whip Pineapple Split","$39.95","초대형 파인애플 보트 스플릿 (4인+ 가족 공유)"],["돌휩 #7","Dole Whip Pineapple Float","$10.95","시원한 파인애플 주스 + 돌휩 플로트"],["돌휩 #8","Dole Whip Sipper Cup Float","$13.50","기념 파인애플 시퍼컵 포함 (아이들 저금통 재활용)"],["과일 #9","Sliced Pineapple (생 파인애플 보울)","$9.95","갓 썬 신선한 농장 생 파인애플"],["스페셜","Chocolate Dipped Regular Cone","$9.75","초콜릿 코팅 레귤러 콘"],["스페셜","Chocolate Dipped Waffle Cone","$10.95","초콜릿 코팅 와플 콘"],["스페셜","Chocolate Covered Pineapple (현장)","$6.95","생 파인애플 초콜릿 코팅 (재고 시 판매)"],["음료","Pineapple Juice (파인애플 주스)","S $3.95 / M $4.95 / L $5.50","농장 대표 상큼한 파인애플 주스"],["음료","Fountain Drinks (탄산음료)","S $3.50 / M $3.95 / L $4.50 / J $4.95","소다·아이스티 4단계 사이즈"],["음료","생수·주스·이온음료","$3.29–$4.50","Dasani $3.29 · Minute Maid $3.95 · Vitamin/Body Armor $4.25 · Monster $4.50"],["샌드위치 콤보","Cheeseburger Combo","$17.95","비프 치즈버거 + 크링클 감자튀김"],["샌드위치 콤보","Teriyaki Burger Combo","$17.95","하와이식 데리야키 버거 + 감자튀김"],["샌드위치 콤보","Teriyaki Chicken Sandwich","$17.95","달콤 짭짤 데리야키 치킨 + 감자튀김 (아이 추천)"],["샌드위치 콤보","Kalua BBQ Pork Combo","$17.95","훈연 칼루아 포크 + 파인애플 + 감자튀김"],["샌드위치 콤보","Pork Cutlet Sandwich","$17.95","바삭한 돈까스 샌드위치 + 감자튀김"],["샌드위치 콤보","Grilled Ham & Cheese Combo","$17.95","구운 햄치즈 토스트 + 감자튀김 (만 5·2세 최애)"],["샌드위치 콤보","Fish & Chips","$17.95","바삭한 대구 생선튀김 + 감자튀김"],["샌드위치 콤보","Pineapple Chili Dog Combo (NEW)","$17.95","파인애플 칠리 핫도그 + 감자튀김"],["앙트레(밥 포함)","Bulgogi Bowl (불고기 볼)","$18.95","한국식 불고기 덮밥 (아이들 호불호 0%)"],["앙트레(밥 포함)","Teriyaki Chicken Plate","$19.95","데리야키 치킨 + 밥 + 마카로니 샐러드"],["앙트레(밥 포함)","Kalua BBQ Pork Plate","$19.95","하와이 전통 훈연 칼루아 포크 플레이트"],["앙트레(밥 포함)","Loco Moco (로코모코)","$19.95","밥 + 비프 패티 2장 + 그레이비 + 계란후라이"],["앙트레(밥 포함)","Kalua Loco Moco (칼루아 로코모코)","$19.95","칼루아 포크 버전 로코모코"],["앙트레(밥 포함)","Pork Cutlet Moco (NEW)","$19.95","돈까스 + 그레이비 + 계란후라이 덮밥"],["앙트레(밥 포함)","Hamburger Steak Plate","$19.95","함박스테이크 그레이비 플레이트"],["앙트레(밥 포함)","Chili Frank Plate","$19.95","비프 핫도그 + 칠리 + 밥 플레이트"],["애피타이저","Hot Dog (오리지널 핫도그)","$6.95","100% 비프 핫도그 (간단 간식)"],["애피타이저","Pineapple Chili Bowl","$9.50","밥 + 비프 칠리 + 다진 생 파인애플"],["애피타이저","Pineapple Chili Dog","$9.95","핫도그 + 칠리 + 생 파인애플 토핑"],["애피타이저","Kalua Quesadilla","$16.95","칼루아 포크·치즈 퀘사디아 + 파인애플 살사"],["사이드","French Fries / Chili Cheese Fries","$7.95 / $10.95","크링클 컷 감자튀김 · 칠리치즈 프라이"],["사이드","Assorted Chips (감자칩)","$2.95","봉지 감자칩 간식"],["피자(14시 이후)","Plantation Cheese Pizza","$12.95","오후 2시 이후 판매 · 치즈 피자 (아이 추천)"],["피자(14시 이후)","Plantation Pepperoni Pizza","$14.95","오후 2시 이후 판매 · 페퍼로니 피자"],["피자(14시 이후)","Plantation Hawaiian Pizza","$14.95","오후 2시 이후 판매 · 파인애플 하와이안 피자"],["스토어 식품","기프트숍 파인애플 스낵·커피·생과일","$6.95–$18.95","초코 파인애플(8oz $18.95) · 초코 마카다미아($10.95) · 파인애플 쿠키($8.95) · 다크초코바($6.95) · 와이알루아 커피 · 생 통파인애플"]]};
    var extra = [{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ananas_comosus,_Dole_Pineapple_Plantation,_Oahu,_Hawaii,_USA2.jpg?width=800","cap":"무료 품종 정원 — 땅 위 잎 사이로 자라는 파인애플"},{"src":"https://ojsfile.ohmynews.com/STD_IMG_FILE/2016/0626/IE001982235_STD.jpg","cap":"#1/#4 돌휩 소프트서브 콘($7.95) · 와플 콘($8.95)"},{"src":"https://i0.wp.com/carltonautstraveltips.com/wp-content/uploads/2021/09/Dole-Plantation-whip-pineapple-astronaut-Hawaii-Oahu-carltonauts-travel-tips.jpg?resize=1024%2C683&ssl=1","cap":"#3 돌휩 레귤러 컵 + 생 파인애플 토핑($8.95)"},{"src":"https://miro.medium.com/0*rgTeJUDE9gE9XB8G.jpg","cap":"#5 돌휩 와플 보울($13.95)"},{"src":"https://preview.redd.it/i-ate-dole-whip-pineapple-split-v0-ub02jryqu6q11.jpg?width=640&crop=smart&auto=webp&s=860c7b7497e72f811ac58329a3d4b6aaef0840a4","cap":"#6 돌휩 파인애플 스플릿($39.95 · 4인+ 초대형)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_16_34_39_A_cup_of_Dole_Whip_at_the_Dole_Plantation_in_Oahu,_Hawaii.jpg?width=800","cap":"#7 돌휩 파인애플 플로트($10.95 · 돌 플랜테이션 실사)"},{"src":"https://i.ebayimg.com/images/g/EYwAAOSwOvZhNi2w/s-l400.jpg","cap":"#8 기념 파인애플 시퍼컵 플로트($13.50)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ananas_comosus_slices.jpg?width=800","cap":"#9 생 슬라이스드 파인애플($9.95)"},{"src":"https://www.doleplantation.com/wp-content/uploads/2026/04/4-choc-covered-pine-1-400x400.jpg","cap":"스페셜·스토어 초콜릿 커버드 파인애플(현장 $6.95 / 8oz $18.95)"},{"src":"https://www.doleplantation.com/wp-content/uploads/2017/07/361861.jpg","cap":"스토어 판매 생 통파인애플(Fresh Whole Pineapple)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pineapple_Juice.jpg?width=800","cap":"파인애플 주스 (S $3.95 / M $4.95 / L $5.50)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800","cap":"앙트레 로코모코($19.95) · 칼루아 로코모코($19.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Wardsplatelunch.jpg?width=800","cap":"앙트레 칼루아 BBQ 포크($19.95) · 테리야키 치킨 플레이트($19.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Korean_Beef_Bulgogi_Rice_Bowl_(34817154336).jpg?width=800","cap":"앙트레 불고기 볼($18.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cheeseburger_with_fries.jpg?width=800","cap":"샌드위치 콤보 치즈버거·테리야키 버거·칼루아 포크($17.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_cheese_sandwich.jpg?width=800","cap":"샌드위치 콤보 구운 햄 & 치즈($17.95 · 아이 추천)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Fish_and_chips.IMG_20200512_143154.jpg?width=800","cap":"샌드위치 콤보 피시 앤 칩스($17.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Mmm...chili_dog_%284245618706%29.jpg?width=800","cap":"파인애플 칠리 핫도그($9.95) · 콤보($17.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chili_con_carne_%284431800858%29.jpg?width=800","cap":"애피타이저 파인애플 칠리 볼($9.50)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hot_dog.jpg?width=800","cap":"애피타이저 오리지널 핫도그($6.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Crinkle_cut_french_fries.jpg?width=800","cap":"사이드 크링클 컷 감자튀김($7.95) · 칠리 치즈 프라이($10.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Quesadilla_2.jpg?width=800","cap":"애피타이저 칼루아 퀘사디아($16.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hawaiian_pizza.jpg?width=800","cap":"14시 이후 피자 하와이안 피자($14.95) · 치즈 피자($12.95)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pepperoni_pizza.jpg?width=800","cap":"14시 이후 피자 페퍼로니 피자($14.95)"}];
    var seen = new Set((dole.gallery || []).map(function (g) { return g && g.src; }));
    dole.gallery = (dole.gallery || []).slice();
    extra.forEach(function (g) {
      if (g && g.src && !seen.has(g.src)) {
        seen.add(g.src);
        dole.gallery.push(g);
      }
    });
  })();
// === V48_2_DOLE_END ===


// === V49_QUICKSTOP_START ===
  (function () {
    var fc = window.TIPS_DATA && window.TIPS_DATA.familyCourses;
    if (!fc) return;
    var quickStopRe = /(호오말루히아|뵤도인|72번 동부 해안 전망대|한국지도마을|다이아몬드 헤드 비치 전망대|호놀룰루 다운타운 역사 지구|알로하 타워|카카아코 벽화거리|쿠알로아 리저널 파크|트로피컬 팜스|라니아케아 거북이 비치|탄탈루스 전망대|코코 마리나 센터|펀치볼 태평양 국립묘지)/;
    fc.forEach(function (it) {
      if (it && quickStopRe.test(it.title || '')) {
        it.quickStop = true;
      }
    });
    var existingTitles = new Set(fc.map(function (it) { return it && it.title; }));
    var additions = [
  {
    "title": "차이나 월스 & 스피팅 케이브 (포트락 절벽 다이빙)",
      "expTags": ["동물·바다", "자연·전망", "무료"],
    "area": "동부·카일루아",
    "stroller": false,
    "indoor": false,
    "quickStop": true,
    "badge": "5–15분 경유 · 클리프 다이빙·일몰 명소",
    "hours": "연중무휴 24시간 (일몰 1시간 전 추천)",
    "fee": "무료 (주택가 노상 무료 주차)",
    "familyCost": "우리 가족(4인) 예상: $0 (무료)",
    "img": "https://images.squarespace-cdn.com/content/v1/5577dc40e4b030467b0e08b6/1489986017921-9DYUSJ6N86R5L7XKCW8L/Screen+Shot+2017-03-03+at+9.01.21+AM.png",
    "imgQuery": "China Walls Spitting Cave Portlock Oahu Hawaii cliff",
    "officialUrl": "https://hawaiiandco.com/en/spitting-cave-china-walls/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Spitting+Cave+Portlock+Honolulu+HI",
    "bullets": [
      "🌊 로컬 클리프 다이빙 1번지: 차이나 월스(3–6m 용암 절벽)에서 일몰 무렵 현지 서퍼·다이버들이 뛰어내리는 박진감 넘치는 장면을 무료 관람",
      "💨 스피팅 케이브(차 2분): 15–21m 해식 동굴에서 거대한 바닷물 물기둥이 뿜어져 나오며 12월엔 먼바다 혹등고래 관찰 가능",
      "⚠️ 안전 필수 주의: 난간·안전요원 전혀 없음 — 만 5·2세는 용암 절벽 끝 접근 금지, 뒤쪽 평평한 공간에서 손잡고 멀리서만 관람",
      "📍 한국지도마을·코코 마리나에서 차 5분 거리라 동부 드라이브 길목 10–15분 경유에 딱 맞음",
        "🐋 12월 혹등고래 무료 스팟: 스피팅 케이브 절벽 아래 수심이 깊어 12월 혹등고래와 바다거북이 가까이 지나갑니다(단, 난간이 없으므로 아이는 반드시 절벽 끝에서 멀리 안고 관람!)."
      ],
    "details": [
      "위치·주차: 호놀룰루 동부 포트락(Portlock) 고급 주택가 안쪽(차이나 월스: 7 Lumahai St 인근 / 스피팅 케이브: 7076 Lumahai St·Hanapepe Pl 인근)에 위치합니다. 전용 주차장이 없으므로 주민 차도(Driveway)를 막지 않도록 노상에 잠시 주차하세요.",
      "차이나 월스(China Walls): 길게 뻗은 평평한 용암 절벽(높이 약 3–6m)으로, 오후 4–6시 일몰 시간대에는 현지인들과 여행객들이 절벽 다이빙과 바디보드를 즐기는 오아후 대표 핫스팟입니다. 12월엔 파도가 강해 물놀이는 금지하고 구경·일몰 감상만 추천합니다.",
      "스피팅 케이브(Spitting Cave): 차이나 월스에서 차로 2분 거리이며, 약 15–21m 높이 절벽 아래 동굴로 파도가 밀려들어갔다가 굉음과 함께 물보라를 뿜어내는 장관을 볼 수 있습니다. 극소수 숙련자만 뛰는 매우 위험한 절벽이므로 구경만 해야 합니다.",
      "아이 동반 주의: 유모차 진입이 어렵고 절벽에 울타리가 전혀 없습니다. 파도가 바위 위까지 덮칠 수 있으니 아이들은 항상 절벽 가장자리에서 충분히 떨어진 안전한 지점에서 손을 꼭 잡고 관람하세요."
    ],
    "review": "동부 드라이브 중 10–15분만 투자해도 하와이 로컬들의 짜릿한 절벽 다이빙과 압도적인 해식 동굴 물기둥을 볼 수 있는 숨은 명소입니다. 아이 동반 시 안전거리만 지키면 어른·아이 모두 강렬한 인상을 받습니다.",
    "gallery": [
      {
        "src": "https://images.squarespace-cdn.com/content/v1/5577dc40e4b030467b0e08b6/1489986017921-9DYUSJ6N86R5L7XKCW8L/Screen+Shot+2017-03-03+at+9.01.21+AM.png",
        "cap": "차이나 월스 일몰 절벽 다이빙 풍경"
      },
      {
        "src": "https://thefroggyadventures.com/wp-content/uploads/2023/04/spitting-caves-oahu-hawaii-water-geyser.jpg",
        "cap": "스피팅 케이브 — 파도가 뿜어내는 바닷물 물기둥"
      }
    ]
  },
  {
    "title": "라이에 포인트 주립 전망대 (Lāʻie Point)",
      "expTags": ["동물·바다", "자연·전망", "무료"],
    "area": "노스쇼어·북부",
    "stroller": true,
    "indoor": false,
    "quickStop": true,
    "badge": "10분 컷 포토스팟 · PCC 차 4분 · 무료 주차",
    "hours": "매일 06:00–19:00",
    "fee": "무료 (소형 무료 주차장)",
    "familyCost": "우리 가족(4인) 예상: $0 (무료)",
    "img": "https://yourhawaiiguide.com/wp-content/uploads/2017/03/Laie-Point_13.jpg",
    "imgQuery": "Laie Point State Wayside Oahu Hawaii sea arch",
    "officialUrl": "https://www.avenlylanetravel.com/laie-point-cliff-jumping/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Laie+Point+State+Wayside+HI",
    "bullets": [
      "🪨 구멍 뚫린 바위섬(Puka): 1946년 쓰나미로 생긴 해식 아치 바위섬과 짙푸른 태평양을 차에서 내리자마자 10초 만에 조망",
      "🤿 오아후 유명 다이빙 절벽: 여름철엔 9–12m 절벽 다이빙 성지(영화 <포겟팅 사라 마샬> 촬영지) — 12월 겨울엔 거친 파도 구경·인증샷 전용",
      "📍 폴리네시안 문화센터(12/22 확정)에서 차 4분! 체크인 전후 10분 들르기 최적",
      "🚗 주차장 바로 앞 평지라 유모차·만 2세도 5분 만에 가족 사진 촬영 가능 (절벽 끝 접근만 주의)",
        "🐋 12월 혹등고래 무료 스팟: 12/22 PCC·노스쇼어 드라이브 중 주차장 바로 앞 탁 트인 수평선을 10–15분 살피면 겨울 혹등고래 물기둥을 만날 수 있습니다."
      ],
    "details": [
      "위치·주차: 라이에 주택가 나우파카 스트리트(Naupaka St) 막다른 끝에 작은 무료 주차장이 있으며, 12/22 확정 일정인 폴리네시안 문화센터(PCC)에서 차로 4분 거리입니다.",
      "볼거리: 바다 한가운데 구멍이 뻥 뚫린 독특한 바위섬(Kukuihoʻolua)과 코올라우 산맥의 북동부 해안선이 한눈에 펼쳐집니다. 5–10분이면 충분히 둘러보는 가성비 최고 드라이브 경유지입니다.",
      "겨울철 안전: 여름 잔잔한 날엔 로컬들이 9–12m 절벽에서 뛰어내리는 명소지만, 12월 겨울에는 북동풍과 높은 너울로 물보라가 강합니다. 다이빙·수영은 절대 피하고 평평한 전망 구역에서만 감상하세요."
    ],
    "review": "12/22 폴리네시안 문화센터 가는 길에 10분만 살짝 빠져나와 들르면 엽서 같은 바다 아치 풍경을 공짜로 얻어가는 알짜 포토스팟입니다.",
    "gallery": [
      {
        "src": "https://yourhawaiiguide.com/wp-content/uploads/2017/03/Laie-Point_13.jpg",
        "cap": "라이에 포인트 주립 전망대 절벽과 바다"
      },
      {
        "src": "https://www.avenlylanetravel.com/wp-content/uploads/2022/05/Laie-Point-Cliff-Jump.jpg",
        "cap": "라이에 포인트 해안 절경과 클리프 포인트"
      }
    ]
  },
  {
    "title": "마카푸우 포인트 도로변 전망대 (Makapuʻu Lookout)",
      "expTags": ["동물·바다", "자연·전망", "무료"],
    "area": "동부·카일루아",
    "stroller": true,
    "indoor": false,
    "quickStop": true,
    "badge": "등산 0분 · 차 5분 컷 · 씨라이프 파크 바로 옆",
    "hours": "연중무휴 (낮 시간 추천)",
    "fee": "무료 (도로변 무료 주차장)",
    "familyCost": "우리 가족(4인) 예상: $0 (무료)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Makapuu_Beach.jpg?width=800",
    "imgQuery": "Makapuu Point Lookout Rabbit Island Oahu Hawaii",
    "officialUrl": "https://www.gohawaii.com/islands/oahu",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Makapuu+Lookout+Waimanalo+HI",
    "bullets": [
      "🚗 등산 없이 5분 컷 절경: 마카푸우 등대 트레일(왕복 1.5시간)을 걷지 않아도 72번 해안도로 전망대에 차 대고 바로 토끼섬(Mānana)·에메랄드 바다 파노라마 감상",
      "🐋 12월 고래 관찰 스팟: 시야가 탁 트여 있어 12월 하순 멀리 혹등고래 물보라를 포착하기 좋은 포인트",
      "📍 12/23 씨라이프 파크 바로 옆(차 1분)! 입장 전후 5–10분 들르기 완벽",
      "🌬️ 난간 있는 포장 전망대라 유모차·아이 안전 (단, 바람이 매우 세니 모자 날림 주의)",
        "🐋 12월 혹등고래 무료 스팟: 트레일을 걷지 않고 도로변 무료 주차장 바로 앞에서 토끼섬 앞바다를 지나는 12월 혹등고래 물기둥을 10–15분간 관찰할 수 있습니다."
      ],
    "details": [
      "위치·주차: 72번 동부 해안도로(Kalanianaʻole Hwy) 마카푸우 고개 정상에 무료 전망대 주차장이 있습니다. 씨라이프 파크 바로 직전·직후에 지나치는 코스입니다.",
      "전망 특징: 발아래로 새하얀 파도가 부서지는 마카푸우 비치, 토끼 모양의 무인도 래빗 아일랜드(Mānana Island), 와이마날로 해안까지 180도 절경이 펼쳐집니다.",
      "가족 팁: 아이들이 낮잠 중이거나 걷기 힘들어할 때 마카푸우 등대 트레일을 대체하는 최고의 드라이브 정차지입니다. 주차장 진입 시 맞은편 차선 확인만 주의하면 5–10분 만에 끝납니다."
    ],
    "review": "트레킹 부담 없이 차에서 내려 단 30초 만에 오아후 동부 최고의 에메랄드 해안과 토끼섬을 한눈에 담을 수 있는 5분 컷 필수 경유지입니다.",
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Makapuu_Beach.jpg?width=800",
        "cap": "마카푸우 도로변 전망대에서 내려다본 해변과 바다"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Makapuu_Point_Lighthouse,_Oahu,_Hawaii_-_panoramio.jpg?width=800",
        "cap": "마카푸우 포인트 해안 절벽 파노라마"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Makapuu_Point_2.jpeg?width=800",
        "cap": "72번 해안도로 마카푸우 포인트 전망"
      }
    ]
  },
  {
    "title": "와이알라에 비치 파크 (카할라 무료 주차 거점)",
      "expTags": ["동물·바다", "무료"],
    "area": "와이키키·시내",
    "stroller": true,
    "indoor": false,
    "quickStop": true,
    "badge": "카할라 무료 주차 꿀팁 · 도보 3분 돌고래 관람",
    "hours": "공원 05:00–22:00 / 무료 주차장 07:00–19:00",
    "fee": "무료 (주차·샤워·화장실 무료)",
    "familyCost": "우리 가족(4인) 예상: $0 (무료)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kahala_Beach_Park_Island_(Unsplash).jpg?width=800",
    "imgQuery": "Waialae Beach Park Kahala Honolulu Hawaii",
    "officialUrl": "https://hilittlebird.com/oahu-for-kids/waialae-beach-park/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waialae+Beach+Park+Honolulu+HI",
    "bullets": [
      "🅿️ 카할라 호텔 무료 주차 비법: 카할라 리조트 주차비 대신 바로 옆 와이알라에 비치 파크(07:00–19:00 무료)에 주차 후 해변 따라 도보 3분이면 무료 돌고래 라군 도착",
      "🌴 한적한 잔디·야자수 그늘: 와이키키보다 훨씬 조용하고 야자수 나무 그늘과 피크닉 테이블이 넉넉해 만 5·2세 간식 타임에 최적",
      "🚿 화장실·야외 샤워기 완비: 동부 드라이브 출발 전이나 복귀 길에 15–20분 가볍게 발만 담그고 쉬어가기 좋음",
      "📍 숙소(애스턴 와이키키 선셋)에서 차 12분 · 카할라 몰(홀푸즈) 차 4분"
    ],
    "details": [
      "위치·주차: 4925 Kahala Ave(더 카할라 호텔 바로 서쪽 인접). 전용 무료 주차장이 07:00–19:00 개방되며, 해변 끝 작은 다리를 건너면 바로 카할라 호텔 야외 정원과 돌고래 라군으로 이어집니다.",
      "아이 동반 포인트: 파도가 잔잔하고 모래사장이 아담해 모래놀이·산책에 좋습니다(바다 바닥 일부에 산호초가 있어 깊은 수영보다는 발 담그기·피크닉 추천). 유모차로 잔디 산책로와 카할라 호텔까지 평탄하게 이동 가능합니다.",
      "동선 활용: 동부 해안(하나우마·씨라이프·카일루아) 다녀오는 길에 카할라 돌고래 구경 + 카할라 몰 장보기를 묶어 20분 코스로 활용하기 좋습니다."
    ],
    "review": "비싼 카할라 호텔 발렛비 없이 무료 주차 후 돌고래 라군 산책과 한적한 바다 피크닉을 20분 만에 해결할 수 있는 와이키키 근교 최고의 숨은 거점입니다.",
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kahala_Beach_Park_Island_(Unsplash).jpg?width=800",
        "cap": "와이알라에 비치 파크 해변과 야자수 피크닉 공간"
      },
      {
        "src": "https://static-new.lhw.com/HotelImages/Final/LW2713/lw2713_157969915_720x450.jpg",
        "cap": "도보 3분 인접 카할라 해변 전경"
      }
    ]
  },
  {
    "title": "푸우 오 마후카 헤이아우 (와이메아 베이 조망 언덕)",
      "expTags": ["문화·역사", "자연·전망", "무료"],
    "area": "노스쇼어·북부",
    "stroller": false,
    "indoor": false,
    "quickStop": true,
    "badge": "10–15분 경유 · 와이메아 빅웨이브 한눈에 · 무료",
    "hours": "매일 09:00–17:30",
    "fee": "무료 (주차 무료)",
    "familyCost": "우리 가족(4인) 예상: $0 (무료)",
    "img": "https://i0.wp.com/wanderlustyle.com/wp-content/uploads/2026/08/puu-o-mahuka-heiau-waimea-bay.jpg?resize=770%2C515&ssl=1",
    "imgQuery": "Puu o Mahuka Heiau Waimea Bay Oahu Hawaii",
    "officialUrl": "https://dlnr.hawaii.gov/dsp/parks/oahu/puu-o-mahuka-heiau-state-historic-site/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Puu+o+Mahuka+Heiau+State+Historic+Site+HI",
    "bullets": [
      "🌊 주차 전쟁 없는 와이메아 베이 조망: 해변 주차가 극심한 12월 겨울 와이메아 베이 빅웨이브를 해발 90m 언덕 위에서 시원하게 내려다보는 숨은 명당",
      "🏛️ 오아후 최대 고대 신전(2에이커): 1600년대 하와이 전통 석조 신전(Heiau) 유적지를 무료로 10–15분 가볍게 관람",
      "📍 푸드랜드 푸푸케아(포케 맛집)·샤크스 코브에서 언덕 위로 차 5분 거리",
      "⚠️ 신성한 유적지 에티켓: 돌담 위에 올라가거나 돌을 만지지 않도록 아이들에게 미리 안내 (유모차는 주차장 주변만 가능)"
    ],
    "details": [
      "위치·주차: 푸푸케아 로드(Pūpūkea Rd)에서 언덕으로 올라 푸우 오 마후카 로드(Puʻu o Mahuka Rd) 끝까지 가면 무료 주차장이 나옵니다. 노스쇼어 푸드랜드·와이메아 밸리에서 차 5–7분 거리입니다.",
      "볼거리: 하와이 주립 사적지로 지정된 오아후 최대 규모 고대 신전이며, 무엇보다 신전 앞 잔디 언덕에서 내려다보는 와이메아 베이의 짙푸른 만과 겨울 대형 파도 전망이 압권입니다.",
      "가족 팁: 화장실·매점이 없으므로 푸드랜드 푸푸케아에서 화장실을 들른 뒤 10–15분만 가볍게 뷰를 감상하고 내려오는 코스가 딱 좋습니다. 바닥이 잔디·돌길이라 아기띠나 도보 이동을 권장합니다."
    ],
    "review": "12월 노스쇼어 해변 주차 전쟁을 피해 차로 5분만 올라오면 와이메아 베이의 거대한 겨울 파도를 엽서처럼 내려다볼 수 있는 숨은 15분 전망 명소입니다.",
    "gallery": [
      {
        "src": "https://i0.wp.com/wanderlustyle.com/wp-content/uploads/2026/08/puu-o-mahuka-heiau-waimea-bay.jpg?resize=770%2C515&ssl=1",
        "cap": "푸우 오 마후카 헤이아우에서 내려다본 와이메아 베이"
      },
      {
        "src": "https://dlnr.hawaii.gov/dsp/wp-content/blogs.dir/34/files/2014/12/iStock_000007208667Medium-6-e1689377886995-1022x260.jpg",
        "cap": "푸우 오 마후카 헤이아우 주립 사적지 전경"
      }
    ]
  },
  {
    "title": "그린 월드 커피 팜 (Green World Coffee Farm)",
      "expTags": ["체험·탈것", "무료"],
    "area": "중부·서부",
    "stroller": true,
    "indoor": true,
    "quickStop": true,
    "badge": "돌 플랜테이션 차 2분 · 무료 시음 · 화장실 최적",
    "hours": "매일 07:00–18:00",
    "fee": "입장·시음 무료 (음료 $5–$8)",
    "familyCost": "우리 가족(4인) 예상: $10–$20 (커피·주스·베이커리)",
    "img": "https://hnmxcwnlwjkvujysblmo.supabase.co/storage/v1/render/image/public/restaurant-images/images/restaurants/greenworldcoffeefarm.webp?width=1200&quality=75&resize=contain",
    "imgQuery": "Green World Coffee Farm Wahiawa Oahu Hawaii",
    "officialUrl": "https://www.greenworldcoffeefarm.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Green+World+Coffee+Farm+Wahiawa+HI",
    "bullets": [
      "☕ 무료 하와이안 커피 시음 & 카페: 노스쇼어 가는 길(돌 플랜테이션 남쪽 차 2분)에서 무료 로스팅 커피 시음 + 아이용 핫초코·스무디·머핀 구매",
      "🌱 무료 커피나무 산책로: 카페 뒤 7에이커 농장에서 빨간 커피 열매가 달린 나무를 아이들과 5–10분 가볍게 구경",
      "🚻 대형 무료 주차장 & 쾌적한 에어컨·화장실: 노스쇼어 왕복 운전 중 15분 휴게소 겸 기념품(코나·마우이 원두) 쇼핑 스팟으로 최고",
      "📍 와이키키에서 차 35분 · 돌 플랜테이션 차 2분 · 할레이바 차 15분"
    ],
    "details": [
      "위치·주차: 71-101 Kamehameha Hwy, Wahiawa. 노스쇼어로 향하는 카메하메하 하이웨이 바로 도로변에 넓은 무료 주차장이 있어 진입·출차가 매우 편합니다.",
      "즐길 거리: 매장 안 무료 시음 코너에서 3–4가지 하와이 원두(코나 블렌드, 바닐라 마카다미아 등)를 맛볼 수 있고, 아이들은 야외 덱과 뒤편 커피나무 밭을 잠시 둘러보기 좋습니다.",
      "가족 팁: 돌 플랜테이션보다 훨씬 덜 붐비고 화장실이 깔끔해 노스쇼어 출발·복귀 길 15분 카페 휴식처로 현지인과 여행객 모두에게 평점이 매우 높습니다."
    ],
    "review": "노스쇼어 드라이브 중 돌 플랜테이션 바로 옆에서 무료 커피 시음, 아이 간식, 쾌적한 화장실, 커피나무 구경까지 15분 만에 해결하는 최고의 로드트립 휴게소입니다.",
    "gallery": [
      {
        "src": "https://hnmxcwnlwjkvujysblmo.supabase.co/storage/v1/render/image/public/restaurant-images/images/restaurants/greenworldcoffeefarm.webp?width=1200&quality=75&resize=contain",
        "cap": "그린 월드 커피 팜 카페 외관"
      },
      {
        "src": "https://thumbs.dreamstime.com/b/plantation-green-world-coffee-farm-wahiawa-island-oahu-hawaii-usa-434024042.jpg",
        "cap": "와히아와 그린 월드 커피나무 농장"
      }
    ]
  },
  {
    "title": "올드 와이알루아 슈가 밀 (커피·수제비누 공장)",
      "expTags": ["체험·탈것", "문화·역사", "무료"],
    "area": "노스쇼어·북부",
    "stroller": true,
    "indoor": true,
    "quickStop": true,
    "badge": "할레이바 차 5분 · 비누 스탬프 체험 · 무료 주차",
    "hours": "매일 09:00–17:00 (토 08:00– / 토요 파머스마켓 08:30–13:00)",
    "fee": "입장·주차 무료 (비누 체험 $5–$10)",
    "familyCost": "우리 가족(4인) 예상: $15–$30 (비누 스탬프·커피·간식)",
    "img": "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/43f5c6f4-552b-4820-b8e1-e035d1fdd77b",
    "imgQuery": "Old Waialua Sugar Mill North Shore Soap Factory Oahu",
    "officialUrl": "https://northshoresoapfactory.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Old+Waialua+Sugar+Mill+HI",
    "bullets": [
      "🧼 노스쇼어 소프 팩토리(아이 최애!): 수제 천연 비누에 거북이·파인애플·알로하 도장을 직접 꾹 눌러 나만의 기념품을 만드는 10분 체험(만 5·2세 강력 추천)",
      "☕ 아일랜드 X 하와이 무료 시음: 오아후 와이알루아산 100% 로컬 커피와 카카오 초콜릿을 무료로 맛보는 공장형 매장",
      "🥖 옛 사탕수수 공장 감성 + 멜레멜레 베이커리: 빈티지 굴뚝 앞 가족 인증샷 + 토요일 오전(08:30–13:00)엔 로컬 파머스 마켓 운영",
      "☔ 실내 매장 위주라 노스쇼어 소나기 피난처 겸 20–30분 경유지로 완벽 (할레이바 타운 차 5분)"
    ],
    "details": [
      "위치·주차: 67-106 Kealohanui St, Waialua. 할레이바 타운에서 서쪽으로 차 5분 거리이며 넓은 무료 주차장을 갖추고 있습니다.",
      "핵심 매장: 1865년 세워진 옛 사탕수수 공장을 개조해 ① 노스쇼어 소프 팩토리(천연 비누·쿠쿠이넛 오일·아이용 비누 스탬프 체험), ② 아일랜드 X 하와이(와이알루아 커피·초콜릿 시음), ③ 서프보드 셰이핑 공방 등이 모여 있습니다.",
      "가족 팁: 유모차 이동이 편하고 실내 공간이 많아 노스쇼어에 갑작스러운 스콜(소나기)이 내릴 때 20–30분 들러 체험과 기념품 쇼핑을 즐기기에 안성맞춤입니다."
    ],
    "review": "할레이바 타운의 혼잡함을 벗어나 5분만 들어오면 아이들이 직접 비누에 도장을 찍어보고 부모는 로컬 커피·초콜릿을 무료 시음하는 알찬 20분 실내 경유지입니다.",
    "gallery": [
      {
        "src": "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/43f5c6f4-552b-4820-b8e1-e035d1fdd77b",
        "cap": "올드 와이알루아 슈가 밀 빈티지 공장 전경"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Emerson_House,_Waialua,_Oahu,_photograph_by_Frank_Davey,_N-0391,_Mission_Houses_Museum_Archives.jpg?width=800",
        "cap": "노스쇼어 소프 팩토리 수제 비누 체험"
      }
    ]
  },
  {
    "title": "H-3 고속도로 절경 드라이브 (코올라우 협곡)",
      "expTags": ["자연·전망", "무료"],
    "area": "동부·카일루아",
    "stroller": true,
    "indoor": true,
    "quickStop": true,
    "badge": "무정차 15분 드라이브 · 미국 최고 절경 고속도로",
    "hours": "연중무휴 24시간 (낮 시간 · 비 온 뒤 폭포 장관)",
    "fee": "무료 (통행료 없음)",
    "familyCost": "우리 가족(4인) 예상: $0 (무료)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/H-3_Viaducts.jpg?width=800",
    "imgQuery": "Interstate H-3 Koolau Mountains Oahu Hawaii scenic drive",
    "officialUrl": "https://hidot.hawaii.gov/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Tetsuo+Harano+Tunnels+Oahu+HI",
    "bullets": [
      "🏔️ 차 안에서 즐기는 쥬라기 공원 뷰: 하와이에서 가장 비싸고 아름다운 고속도로 — 코올라우 산맥의 수직 초록 협곡 사이를 고가도로로 관통하는 15분 무정차 절경",
      "🌧️ 12월 비 온 뒤 극대화: 소나기 직후 양옆 절벽에서 수십 줄기 실폭포가 쏟아지는 장관을 에어컨 켠 차 안에서 편안히 감상",
      "😴 아이 낮잠 타임 활용: 하차·주차 부담 0%! 호오말루히아 식물원·뵤도인 사원·카일루아·쿠알로아 갈 때 H-1→H-3 경로만 선택하면 자동 감상",
      "⚠️ 고속도로 갓길 정차 금지 — 조수석·뒷좌석에서 창밖 영상·사진 촬영 추천 (카네오헤 방향 터널 통과 직후 뷰가 백미!)"
    ],
    "details": [
      "루트 안내: 호놀룰루·와이키키에서 H-1 서쪽 → 할라와(Halawa) 인터체인지에서 H-3 동쪽(Kaneohe 방면)으로 진입하면 할라와 계곡 고가도로와 테츠오 하라노 터널(Tetsuo Harano Tunnels)을 지나 카네오헤 만이 한눈에 펼쳐집니다.",
      "최고의 순간: 서→동(와이키키→카네오헤/카일루아) 방향으로 터널을 빠져나오는 순간, 눈앞에 수직 초록 산맥과 터키색 카네오헤 바다가 동시에 열리며 탄성이 터져 나옵니다.",
      "동선 연계: 호오말루히아 식물원, 뵤도인 사원, 카일루아 비치, 쿠알로아 랜치로 이동할 때 61번(팔리 하이웨이) 대신 H-3를 타면 이동 시간 자체가 하나의 관광 코스가 됩니다."
    ],
    "review": "아이가 차에서 잠들었거나 비가 와도 전혀 문제없는 15분 무정차 최고급 드라이브 코스입니다. 동부·북부 이동 시 꼭 한 번은 H-3 루트로 통과해보세요.",
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/H-3_Viaducts.jpg?width=800",
        "cap": "코올라우 산맥 협곡을 가르는 H-3 고가도로"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_17_38_51_View_west_along_Interstate_H-3_(John_A._Burns_Freeway)_toward_the_eastern_portal_of_the_Tetsuo_Harano_Tunnels_in_Heeia,_Oahu,_Hawaii.jpg?width=800",
        "cap": "H-3 고속도로 하라노 터널과 초록 절벽 절경"
      }
    ]
  },
  {
    "title": "카와이아하오 교회 (산호초 석조 교회)",
      "expTags": ["문화·역사", "무료"],
    "area": "와이키키·시내",
    "stroller": true,
    "indoor": false,
    "quickStop": true,
    "badge": "10분 경유 · 12/24 시청 야경 바로 옆 · 무료",
    "hours": "월–금 07:00–16:00 / 토 07:00–17:00 / 일 07:00–15:00",
    "fee": "외관·정원 관람 무료",
    "familyCost": "우리 가족(4인) 예상: $0 (무료)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kawaiahao_Church,_Honolulu.jpg?width=800",
    "imgQuery": "Kawaiahao Church Honolulu coral stone Hawaii",
    "officialUrl": "https://kawaiahao.org/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kawaiahao+Church+Honolulu+HI",
    "bullets": [
      "🪸 바닷속 산호초 14,000개로 지은 교회: 1842년 하와이 잠수부들이 바다에서 직접 캐낸 산호초 블록으로 쌓아 올린 오아후에서 가장 오래된 석조 교회(\"태평양의 웨스트민스터 사원\")",
      "📍 12/24 호놀룰루 시청 야경 바로 길 건너: 이올라니 궁전·카메하메하 동상·호놀룰루 할레(시청)와 도보 2분 삼각 구도라 다운타운 경유 시 10분이면 완주",
      "👑 루날릴로 왕의 영묘: 교회 앞 정원에 하와이 왕족의 무덤과 유서 깊은 묘지가 고요하게 자리 잡음",
      "🚼 평탄한 다운타운 인도라 유모차로 10분 가볍게 둘러보고 사진 찍기 좋음"
    ],
    "details": [
      "위치·주차: 957 Punchbowl St, Honolulu. 12/24 확정 일정인 호놀룰루 시티 라이츠(호놀룰루 할레) 바로 옆이며, 인근 주청사·시청 공영 주차장(저녁·주말 저렴) 또는 카메하메하 동상 주변 주차 후 도보 2분입니다.",
      "역사 포인트: 벽면 가까이 다가가면 진짜 바다 산호와 조개 화석 질감이 그대로 보이는 독특한 건축물이라 만 5세 아이에게 \"바닷속 산호로 만든 성\"이라고 설명해주면 흥미로워합니다.",
      "관람 팁: 예배·결혼식이 없을 때 정원과 외관을 10분 정도 조용히 둘러보는 것으로 충분하며, 이올라니 궁전·카메하메하 동상과 함께 다운타운 30분 도보 세트로 묶으면 완벽합니다."
    ],
    "review": "12/24 호놀룰루 시청 크리스마스 야경이나 다운타운을 지날 때 단 10분만 발걸음을 옮기면 바닷속 산호초로 쌓은 경이로운 왕실 교회를 무료로 만날 수 있습니다.",
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kawaiahao_Church,_Honolulu.jpg?width=800",
        "cap": "바다 산호초 블록으로 지은 카와이아하오 교회 외관"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kawaiahao_Church,_Honolulu,_in_1857.jpg?width=800",
        "cap": "1857년 카와이아하오 교회 역사 기록 사진"
      }
    ]
  },
  {
    "title": "카후쿠 슈가 밀 & 노스쇼어 과일 가판대",
      "expTags": ["체험·탈것", "무료"],
    "area": "노스쇼어·북부",
    "stroller": true,
    "indoor": false,
    "quickStop": true,
    "badge": "15–20분 간식 경유 · PCC 차 7분 · 무료 주차",
    "hours": "매일 06:00–21:00 (푸드트럭 10:30–17:00 위주)",
    "fee": "입장·주차 무료 (간식 $10–$20)",
    "familyCost": "우리 가족(4인) 예상: $15–$35 (새우·과일·코코넛 간식)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kahuku_Sugar_Mill.jpg?width=800",
    "imgQuery": "Kahuku Sugar Mill Oahu Hawaii fruit stand",
    "officialUrl": "https://www.gohawaii.com/islands/oahu/regions/north-shore",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kahuku+Sugar+Mill+HI",
    "bullets": [
      "🏭 1890년 옛 설탕 공장 굴뚝 포토스팟: 노스쇼어 일주 길목에 서 있는 상징적인 붉은 벽돌 굴뚝 앞에서 5분 인증샷 + 넓은 무료 주차장",
      "🍤 푸드트럭·로컬 맛집 집결지: 지오반니 새우트럭(카후쿠 본점)·세븐 브라더스 버거·카후쿠 팜스 스무디가 도보 2–3분 거리에 밀집",
      "🥥 도로변 열대과일 가판대: 갓 자른 생 코코넛 워터(빨대 꽂아 마시기)·애플 바나나·파파야를 차에서 내려 5분 만에 사 먹는 노스쇼어만의 재미",
      "📍 12/22 폴리네시안 문화센터(PCC)에서 차 7분! 체크인 전 가벼운 점심·간식 정차지로 최적"
    ],
    "details": [
      "위치·주차: 56-565 Kamehameha Hwy, Kahuku. 카메하메하 하이웨이 바로 옆에 넓은 무료 주차장과 화장실, 야외 피크닉 테이블이 마련되어 있습니다.",
      "먹거리·볼거리: 옛 사탕수수 공장 외관 구경 후 바로 옆 푸드트럭 광장(지오반니 갈릭 슈림프, 파니올로 타코 등)과 세븐 브라더스, 길 건너 열대과일 가판대까지 한 번에 둘러볼 수 있습니다.",
      "가족 팁: 12/22 폴리네시안 문화센터(12:30 오픈) 가기 전 11:30경 이곳에 20분 들러 갈릭 슈림프나 버거, 생 코코넛을 즐기고 이동하면 동선과 식사가 완벽하게 해결됩니다."
    ],
    "review": "노스쇼어 북단 드라이브 중 넓은 무료 주차장에 차를 대고 빈티지 공장 인증샷, 새우트럭, 생 코코넛까지 15–20분 만에 즐기는 최고의 간식 경유지입니다.",
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kahuku_Sugar_Mill.jpg?width=800",
        "cap": "카후쿠 슈가 밀 옛 사탕수수 공장 굴뚝"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Shrimp_farm_in_Kahuku_on_the_North_Shore_of_Oahu%2C_Hawaii.jpg?width=800",
        "cap": "카후쿠 지역 노스쇼어 새우 양식장 풍경"
      }
    ]
  }
];
    additions.forEach(function (item) {
      if (!existingTitles.has(item.title)) {
        fc.push(item);
        existingTitles.add(item.title);
      }
    });
  })();
// === V49_QUICKSTOP_END ===

})();


/* === V65_EXPLORE_BEACH_PATCH === */
(function () {
  if (!window.TIPS_DATA) return;
  window.TIPS_DATA.beaches = [
  {
    "id": "beach_kuhio",
    "name": "와이키키·쿠히오 비치",
    "en": "Waikiki · Kuhio Beach",
    "area": "와이키키·남부",
    "fame": "★★★★★",
    "fameScore": 5,
    "fameNote": "세계 대표 해변 와이키키의 가족 물놀이 핵심 구간",
    "decSafety": "매우 안전 (수영 최상)",
    "decLevel": "safe",
    "kidFit": "최상",
    "price": "입장 무료 · 주차 유료(동물원 $1.50/시간, 최대 4시간)",
    "pros": [
      "콘크리트 방파제(The Ponds)가 파도를 이중 차단해 수영장처럼 잔잔함",
      "2510호 숙소에서 도보 5분 컷, 식당·편의점·화장실 즉시 연결"
    ],
    "cons": [
      "12월 연말 성수기 백사장 인파 매우 많음",
      "주변 주차 공간 협소 및 호텔 주차비 높음"
    ],
    "features": "와이키키 남동쪽 끝자락 방파제 보호 구역으로 만 2세 유아 물놀이와 초보 서핑 존이 공존합니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O",
    "lat": 21.2728,
    "lng": -157.8238,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kuhio_Beach_Park.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kuhio+Beach+Park+Honolulu+HI"
  },
  {
    "id": "beach_kahanamoku",
    "name": "듀크 카하나모쿠 라군",
    "en": "Duke Kahanamoku Lagoon",
    "area": "와이키키·남부",
    "fame": "★★★★☆",
    "fameScore": 4.5,
    "fameNote": "힐튼 하와이안 빌리지 앞 유아 특화 인공 해수 라군",
    "decSafety": "매우 안전 (파도 0)",
    "decLevel": "safe",
    "kidFit": "최상",
    "price": "입장 무료(비투숙객 개방) · 힐튼 주차 약 $72/일(보트하버 무료 구역 경쟁 치열)",
    "pros": [
      "바다와 분리된 순환 해수 라군이라 파도·이안류가 전혀 없음",
      "고운 모래와 잔디 그늘, 리조트 식음료·화장실 접근성 우수"
    ],
    "cons": [
      "라군 내부 상주 라이프가드 없음(보호자 밀착 관찰 필수)",
      "힐튼 주차비가 매우 비싸고 자연 바다 대비 물고기 관찰 요소 적음"
    ],
    "features": "아빠 학회(12/15–18) 기간 힐튼 바로 앞이라 점심 합류나 만 2세 첫 모래놀이에 최상입니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X",
    "lat": 21.283,
    "lng": -157.8389,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Duke+Kahanamoku+Lagoon+Honolulu+HI"
  },
  {
    "id": "beach_alamoana",
    "name": "알라모아나 & 매직 아일랜드",
    "en": "Ala Moana Beach Park & Magic Island",
    "area": "와이키키·남부",
    "fame": "★★★★☆",
    "fameScore": 4.5,
    "fameNote": "현지 가족 1순위 도심 해변 공원·일몰·불꽃놀이 명소",
    "decSafety": "매우 안전 (수영 최상)",
    "decLevel": "safe",
    "kidFit": "최상",
    "price": "입장 무료 · 주차 무료(450면 이상 대형 공용 무료 주차장)",
    "pros": [
      "넓은 무료 주차장과 유모차 산책로, 잔디 그늘, 방파제 라군 완비",
      "알라모아나 센터(푸드랜드·니지야·타겟)와 한 동선으로 묶기 최적"
    ],
    "cons": [
      "주말 오후·금요일 불꽃놀이(19:45) 시간대 출차 정체 심함",
      "동부 해변 대비 모래 입자가 다소 굵고 산호 조각 섞여 있음"
    ],
    "features": "외곽 산호초와 매직 아일랜드 방파제가 파도를 완벽히 막아 12월에도 거울처럼 잔잔합니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O(다수)",
    "lat": 21.2856,
    "lng": -157.8474,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Beach_Park%2C_Magic_Island%2C_Honolulu.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Magic+Island+Lagoon+Ala+Moana+Honolulu+HI"
  },
  {
    "id": "beach_kaimana",
    "name": "카이마나 / 산스 수시 비치",
    "en": "Kaimana / Sans Souci Beach",
    "area": "와이키키·남부",
    "fame": "★★★★☆",
    "fameScore": 4,
    "fameNote": "다이아몬드 헤드 자락의 한적한 로컬 감성·몽크물범 해변",
    "decSafety": "안전 (수영 가능)",
    "decLevel": "safe",
    "kidFit": "상",
    "price": "입장 무료 · 주차 무료–유료(카피올라니 공원 노상·미터기 협소)",
    "pros": [
      "와이키키 중심가보다 한적하고 카피올라니 공원 잔디와 바로 연결",
      "수심이 완만하고 바닥이 모래라 유아 물놀이와 아쿠아리움 연계 최적"
    ],
    "cons": [
      "전용 주차장이 없어 오전 피크·주말 주차가 매우 까다로움",
      "몽크물범 휴식 시 보호 펜스로 해변 일부가 통제될 수 있음"
    ],
    "features": "와이키키 아쿠아리움 바로 옆 로컬 가족 해변으로, 하우 트리(Hau Tree) 브런치와 묶기 좋습니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O",
    "lat": 21.2633,
    "lng": -157.8217,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaimana_Beach_Hotel.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kaimana+Beach+Honolulu+HI"
  },
  {
    "id": "beach_hanauma",
    "name": "하나우마 베이",
    "en": "Hanauma Bay Nature Preserve",
    "area": "동부",
    "fame": "★★★★★",
    "fameScore": 5,
    "fameNote": "화산 분화구 해양 보호구역 · 오아후 1위 스노클링 성지",
    "decSafety": "안전 (만 내부 스노클링 OK)",
    "decLevel": "safe",
    "kidFit": "상",
    "price": "성인 $25 · 만 12세 이하 무료(예약 필수) · 주차 $3(현장 결제)",
    "pros": [
      "허리 높이 얕은 물에서도 형형색색 열대어를 바로 코앞에서 관찰",
      "상부 방문자 센터–해변 무료 트램 포함으로 유아 이동 부담 경감"
    ],
    "cons": [
      "48시간 전 오전 7시(HST) 온라인 선착순 예약이 5분 내 마감",
      "매주 월·화요일 정기 휴무 및 12/25 크리스마스 휴무"
    ],
    "features": "외해 파도를 분화구와 산호초가 막아주며 입장 전 9분 환경 교육 영상 시청이 필수입니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 장비대여/스낵바",
    "lat": 21.2687,
    "lng": -157.6931,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hanauma_Bay.JPG?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Hanauma+Bay+Nature+Preserve+HI"
  },
  {
    "id": "beach_kailua",
    "name": "카일루아 비치 파크",
    "en": "Kailua Beach Park",
    "area": "동부",
    "fame": "★★★★★",
    "fameScore": 5,
    "fameNote": "전미 최고 해변 단골 선정 · 에메랄드빛 파우더 백사장",
    "decSafety": "보통–안전 (무역풍 확인)",
    "decLevel": "caution",
    "kidFit": "상",
    "price": "입장 무료 · 주차 무료(공원 내 대형 무료 주차장)",
    "pros": [
      "라니카이급 절경에 화장실·샤워·무료 주차장·라이프가드 모두 완비",
      "밀가루처럼 고운 모래와 완만한 경사로 아이 모래놀이 최상급"
    ],
    "cons": [
      "12월 오후 북동 무역풍이 세지면 모래 날림·파도 상승(오전 추천)",
      "간혹 고깔해파리 주의보 발령 및 주말 오전 10시 이후 주차장 만차"
    ],
    "features": "라니카이 대신 유아 가족의 메인 거점으로 삼고 카일루아 타운 브런치·팬케이크와 묶기 완벽합니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O",
    "lat": 21.3974,
    "lng": -157.7272,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kailua_Beach_lifeguard_tower_at_sunset.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kailua+Beach+Park+HI"
  },
  {
    "id": "beach_lanikai",
    "name": "라니카이 비치",
    "en": "Lanikai Beach",
    "area": "동부",
    "fame": "★★★★★",
    "fameScore": 5,
    "fameNote": "천국의 바다 · 모쿨루아 쌍둥이 섬 배경 오아후 1위 포토스폿",
    "decSafety": "보통–안전 (안전요원 없음)",
    "decLevel": "caution",
    "kidFit": "중",
    "price": "입장 무료 · 전용 주차장 없음(주택가 노상 주차 단속 엄격)",
    "pros": [
      "오아후에서 가장 환상적인 터키옥색 물빛과 모쿨루아 섬 전망",
      "수심이 얕고 고운 백사장으로 오전 짧은 가족 스냅·발 담그기 최고"
    ],
    "cons": [
      "화장실·샤워실·매점·라이프가드가 전혀 없음(가장 가까운 화장실 1.6km)",
      "주택가 좁은 진입로와 극심한 주차난(주말·공휴일 단속 심함)"
    ],
    "features": "유아 가족은 카일루아 비치 파크에서 물놀이하고, 라니카이는 오전 30분 사진·산책 코스로 추천합니다.",
    "facilities": "화장실 X · 야외 샤워 X · 라이프가드 X",
    "lat": 21.3922,
    "lng": -157.715,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Lanikai_Beach.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Lanikai+Beach+Kailua+HI"
  },
  {
    "id": "beach_waimanalo",
    "name": "와이마날로 비치 파크",
    "en": "Waimanalo Beach Park",
    "area": "동부",
    "fame": "★★★★☆",
    "fameScore": 4,
    "fameNote": "오아후 최장 5km+ 백사장과 코올라우 산맥 절벽 뷰",
    "decSafety": "주의 (겨울 파도 강화)",
    "decLevel": "caution",
    "kidFit": "중",
    "price": "입장 무료 · 주차 무료(공원 내 넓은 무료 주차장)",
    "pros": [
      "관광객이 적어 평일 끝없는 백사장과 소나무 그늘을 한적하게 독점",
      "웅장한 코올라우 산맥과 에메랄드 바다 대비가 가족 스냅에 압도적"
    ],
    "cons": [
      "12월 겨울 동부 파도·쇼어브레이크 강화로 유아 입수보다 모래놀이 위주",
      "주차장 차량 털이 주의 구역(차량 내 귀중품 보관 절대 금지)"
    ],
    "features": "동부 72번 해안 드라이브 중간에 도시락 피크닉과 한적한 해변 산책을 즐기기 좋습니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O",
    "lat": 21.3336,
    "lng": -157.6978,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Waimanalo_Beach%2C_Waimanalo_%28503392%29_%2819365571206%29.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waimanalo+Beach+Park+HI"
  },
  {
    "id": "beach_sandy",
    "name": "샌디 비치",
    "en": "Sandy Beach Park",
    "area": "동부",
    "fame": "★★★★☆",
    "fameScore": 4,
    "fameNote": "보디서핑 성지 · 72번 동부 해안 드라이브 대표 경유지",
    "decSafety": "극도 위험 (입수 절대 금지)",
    "decLevel": "danger",
    "kidFit": "관람전용",
    "price": "입장 무료 · 주차 무료(해변 바로 앞 넓은 무료 주차장)",
    "pros": [
      "주차장에서 바로 역동적인 파도와 보디서퍼들의 묘기를 안전하게 관람",
      "할로나 블로우홀·마카푸우 전망대와 72번 드라이브 동선으로 완벽 연계"
    ],
    "cons": [
      "미국 최다 목·척추 부상 해변(Break Neck Beach) · 물가 접근도 위험",
      "그늘이 거의 없고 바람이 강해 모자·선크림 필수"
    ],
    "features": "수영이 아닌 푸드트럭 간식·연날리기·파도 구경 전용 포인트로만 방문하세요.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O",
    "lat": 21.2866,
    "lng": -157.672,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sandy_Beach_Oahu.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sandy+Beach+Park+Honolulu+HI"
  },
  {
    "id": "beach_koolina",
    "name": "코올리나 라군 (4개)",
    "en": "Ko Olina Lagoons",
    "area": "서부",
    "fame": "★★★★★",
    "fameScore": 4.5,
    "fameNote": "디즈니 아울라니·포시즌스 앞 4개 반달형 인공 라군",
    "decSafety": "매우 안전 (사계절 잔잔)",
    "decLevel": "safe",
    "kidFit": "최상",
    "price": "입장 무료(4개 모두 개방) · 공용 무료 주차(라군 4 약 100면 추천)",
    "pros": [
      "석조 방파제가 12월 서부 외해 파도를 완벽 차단해 유아 물놀이 최상",
      "4개 라군이 유모차 해안 산책로로 연결 + 오아후 최고 황금빛 석양"
    ],
    "cons": [
      "라이프가드 없음(보호자 상시 관찰 필수)",
      "무료 주차장이 오전 9시 전후 만차 · 와이키키에서 차로 약 45–60분"
    ],
    "features": "강수량이 적은 맑은 서부 해안으로, 라군 4 공용 주차장(약 100면)을 노리면 가장 여유롭습니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X",
    "lat": 21.3379,
    "lng": -158.1247,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ko_Olina_Lagune.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Ko+Olina+Lagoon+4+Kapolei+HI"
  },
  {
    "id": "beach_laniakea",
    "name": "라니아케아 거북이 비치",
    "en": "Laniakea Beach",
    "area": "노스쇼어",
    "fame": "★★★★☆",
    "fameScore": 4.5,
    "fameNote": "야생 푸른바다거북(호누) 일광욕 관찰 1순위 명소",
    "decSafety": "위험 (겨울 파도·입수 금지)",
    "decLevel": "danger",
    "kidFit": "관람전용",
    "price": "입장 무료 · 주차 무료(국도 건너편 비포장 구역, 횡단 주의)",
    "pros": [
      "야생 바다거북을 법정 안전거리 3m 앞에서 관찰해 아이 반응 폭발적",
      "할레이바 타운에서 차로 5분이라 노스쇼어 드라이브에 자연 연계"
    ],
    "cons": [
      "화장실·샤워·라이프가드 전무 + 혼잡한 2차선 국도 횡단 주의",
      "거북이 구경 차량으로 카메하메하 하이웨이 만성 정체 구간"
    ],
    "features": "수영이 아닌 거북이 관찰 전용 해변입니다. 접촉·먹이 주기 엄금, 자원봉사자 안내선 준수 필수.",
    "facilities": "화장실 X · 야외 샤워 X · 라이프가드 X",
    "lat": 21.618,
    "lng": -158.0864,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Laniakea_Beach%2C_Haleiwa_%28503569%29_%2820215975321%29.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Laniakea+Beach+Haleiwa+HI"
  },
  {
    "id": "beach_waimea",
    "name": "와이메아 베이",
    "en": "Waimea Bay Beach Park",
    "area": "노스쇼어",
    "fame": "★★★★★",
    "fameScore": 5,
    "fameNote": "겨울 9m+ 초대형 빅웨이브 · 에디 아이카우 서핑의 성지",
    "decSafety": "극도 위험 (겨울 빅웨이브 금지)",
    "decLevel": "danger",
    "kidFit": "관람전용",
    "price": "입장 무료 · 주차 무료(44면 소규모, 오전 일찍 만차)",
    "pros": [
      "12월에만 볼 수 있는 압도적 빅웨이브와 프로 서퍼 라이딩 직관",
      "길 건너 와이메아 밸리(식물원·폭포 유모차 산책)와 완벽 연계"
    ],
    "cons": [
      "12월 겨울철 치명적 대형 파도·급경사로 물가 접근·입수 절대 금지",
      "주차장이 44면뿐이라 파도 큰 날엔 주차가 매우 어려움"
    ],
    "features": "여름엔 호수처럼 잔잔하지만 12월엔 완전히 다른 얼굴을 보여줍니다. 반드시 위쪽 안전선 뒤 관람!",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O",
    "lat": 21.6416,
    "lng": -158.0638,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/WaimeaBay.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waimea+Bay+Beach+Park+HI"
  },
  {
    "id": "beach_sunset",
    "name": "선셋 비치",
    "en": "Sunset Beach Park",
    "area": "노스쇼어",
    "fame": "★★★★★",
    "fameScore": 4.5,
    "fameNote": "세계 프로 서핑 대회(트리플 크라운) 무대 · 노스쇼어 일몰 명소",
    "decSafety": "극도 위험 (겨울 대형 파도 금지)",
    "decLevel": "danger",
    "kidFit": "관람전용",
    "price": "입장 무료 · 주차 무료(해변 건너편·도로변 무료 주차)",
    "pros": [
      "약 3km 광활한 백사장과 겨울 빅웨이브·서핑 대회를 한눈에 감상",
      "노스쇼어 푸드트럭(푸푸케아·할레이바)과 석양 감상 코스로 일품"
    ],
    "cons": [
      "12월 4–9m급 거대 파도와 강한 이안류로 입수 절대 불가",
      "대회 기간(12월 중순 Pipe Masters 전후) 교통 정체 극심"
    ],
    "features": "겨울 노스쇼어의 장관을 백사장 위쪽에서 안전하게 감상하고 일몰 사진을 남기는 명소입니다.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O",
    "lat": 21.678,
    "lng": -158.0414,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sunset_at_Sunset_Beach%2C_Pupukea%2C_Oahu%2C_Hawaii.jpg?width=800",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sunset+Beach+Park+Pupukea+HI"
  },
  {
    "id": "beach_sharkscove",
    "name": "샤크스 코브 (푸푸케아)",
    "en": "Shark's Cove (Pupukea)",
    "area": "노스쇼어",
    "fame": "★★★★☆",
    "fameScore": 4.5,
    "fameNote": "여름철 최고 타이드풀 스노클링 · 겨울엔 파도 관람 & 푸드트럭 거점",
    "decSafety": "극도 위험 (겨울 파도·용암바위 금지)",
    "decLevel": "danger",
    "kidFit": "관람전용",
    "price": "입장 무료 · 주차 무료(푸푸케아 비치 파크·푸드랜드 인근)",
    "pros": [
      "길 건너 푸드랜드 푸푸케아(A급 화장실·포케)와 노스쇼어 푸드트럭 집결지",
      "독특한 화산 용암 바위 해안에 부딪히는 겨울 파도 풍경이 장관"
    ],
    "cons": [
      "12월엔 거친 파도가 용암 바위를 덮쳐 스노클링·입수 절대 금지",
      "모래가 적고 날카로운 바위 지형이라 아이와 바위 위 접근 위험"
    ],
    "features": "겨울 여행에서는 입수 대신 푸드랜드 보급 + 푸드트럭 점심 + 해안 전망 휴식처로 활용하세요.",
    "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X",
    "lat": 21.6517,
    "lng": -158.0628,
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shark_S_Cove_On_Oahu_(175842469).jpeg?width=900",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sharks+Cove+Pupukea+HI"
  }
];
  const appendUnique = (arr, items) => {
    if (!Array.isArray(arr)) return;
    items.forEach((it) => { if (!arr.some((x) => x.title === it.title)) arr.push(it); });
  };
  appendUnique(window.TIPS_DATA.events, [
  {
    "title": "로열 하와이안 센터 무료 산타 포토 & 홀리데이 쇼 (12/16 · 12/19)",
    "stroller": true,
    "indoor": false,
    "badge": "12/16(수)·12/19(토) · 사진·쿠키 무료",
    "hours": "산타 포토 수·토 17:30–19:30 / 홀리데이 쇼 토 17:00 (12/19 마감)",
    "fee": "무료 (가족당 인화 사진 1장 + 디지털 파일 + 호놀룰루 쿠키 포함)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Royal_Hawaiian_Center_Waikiki.jpg?width=800",
    "imgQuery": "Royal Hawaiian Center Waikiki Christmas tree Santa",
    "officialUrl": "https://www.royalhawaiiancenter.com/events/weekly-holiday-performance-and-photos-with-santa-2026",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Royal+Hawaiian+Center+The+Royal+Grove",
    "review": "알라모아나 유료 산타 대신 인화 사진 1장, 디지털 사본, 호놀룰루 페퍼민트 쿠키까지 무료로 받는 와이키키 최고의 가족 산타 이벤트입니다.",
    "bullets": [
      "📅 여행 중 가능 날짜: 12/16(수) 또는 12/19(토) 단 2회! (12/19 최종 마감)",
      "⏰ 17:00경 도착해 토요일 홀리데이 공연을 먼저 보고 17:30 산타 포토 줄에 서면 대기 지루함 최소화.",
      "👶 1층 야외 로열 그로브 잔디라 유모차 접근이 편하고 만 2세 아이가 잠시 걸어 다니기 좋습니다."
    ],
    "details": ["인기 무료 행사라 마감 시간 전에 대기열이 조기 종료될 수 있으니 17:00–17:15 도착을 권장합니다."]
  },
  {
    "title": "모올렐로 스튜디오 크리스마스 스펙태큘러 (무료 인공눈·라이트 쇼)",
    "stroller": true,
    "indoor": false,
    "badge": "12/18–22 · 하와이 인공눈 6분 쇼",
    "hours": "스노우&라이트 쇼 금·토 20:15·21:00 / 일(12/20) 19:15·20:00 (12/21–22 연장)",
    "fee": "야외 원더랜드·인공눈 쇼·산타 포토 무료 (뮤지컬·스모어 별도)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Christmas_Tree_%40_Honolulu_City_Lights_(5272804675).jpg?width=800",
    "imgQuery": "Honolulu Christmas snow light show family event",
    "officialUrl": "https://moolelostudios.square.site/christmasspectacular",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sacred+Hearts+Academy+Honolulu",
    "review": "와이키키에서 차로 10분 거리 카이무키(Sacred Hearts Academy)에서 하와이 밤하늘에 인공눈이 6분간 쏟아지는 무료 스노우·라이트 쇼와 스모어 화덕을 즐길 수 있습니다.",
    "bullets": [
      "❄️ 12/20(일) 19:15 타임 강력 추천: 금·토 20:15는 유아 취침 시간과 겹치므로 일요일 이른 타임이 최적.",
      "🎅 야외 원더랜드(개인 카메라 산타 포토, 북극 편지쓰기, 스노우 쇼) 전면 무료 입장.",
      "🚗 숙소에서 차로 약 10분(카이무키), 저녁 식사 후 가볍게 다녀오기 좋습니다."
    ],
    "details": ["오리지널 크리스마스 뮤지컬 관람은 별도 유료 티켓이 필요하며, 야외 눈 쇼와 포토존만 무료로 즐겨도 아이들 만족도가 매우 높습니다."]
  },
  {
    "title": "와이키키 비치 워크 홀리데이 멜레 2026 (12/19–25 매일 횃불 훌라)",
    "stroller": true,
    "indoor": false,
    "badge": "12/19–25 매일 18:00 · 7일 연속 특별공연",
    "hours": "2026-12-19(토)–12-25(금) 매일 18:00–19:00",
    "fee": "무료",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_Walk.jpg?width=800",
    "imgQuery": "Waikiki Beach Walk Holiday Mele hula show",
    "officialUrl": "https://www.waikikibeachwalk.com/Events-And-News/December2026/Holiday-Mele-2026.htm",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waikiki+Beach+Walk+Plaza",
    "review": "크리스마스 카운트다운 7일 동안 매일 다른 하와이 정상급 훌라 할라우와 어린이 훌라 팀이 횃불 아래 크리스마스 특별 공연을 펼칩니다.",
    "bullets": [
      "🔥 딱 1시간(18:00–19:00) 진행이라 저녁 식사 전후 아이 컨디션에 무리 없이 관람 가능.",
      "👶 야외 광장 가장자리에 유모차를 세워두고 편하게 볼 수 있고, 12/25 성탄절 저녁에도 정상 진행!"
    ],
    "details": ["야드하우스·루스 크리스 등 주변 레스토랑 및 12/25 힐튼 불꽃놀이(19:45) 동선과 자연스럽게 이어집니다."]
  },
  {
    "title": "워드 빌리지 알로하 프라이데이 홀리데이 뮤직 & 데코 (12/18 금)",
    "stroller": true,
    "indoor": false,
    "badge": "12/18(금) 17–19시 · 라이브+잔디 놀이터",
    "hours": "라이브 뮤직 12/18(금) 17:00–19:00 / 홀리데이 데코 11/27–1/2 상시",
    "fee": "무료",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ward_Village_Honolulu.jpg?width=800",
    "imgQuery": "Ward Village Victoria Ward Park Honolulu holiday",
    "officialUrl": "https://www.wardvillage.com/holiday-guide/holiday-happenings/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Victoria+Ward+Park+Honolulu",
    "review": "카카아코 빅토리아 워드 파크 잔디 광장에서 금요일 저녁 무료 크리스마스 라이브 음악과 시즌 포토존, 클라이밍 놀이터를 함께 즐길 수 있습니다.",
    "bullets": [
      "🎵 학회 마지막 날 12/18(금) 17:00–19:00 아빠와 합류해 들르거나 힐튼 불꽃놀이(19:45) 전 워밍업으로 딱!",
      "🌿 공원 내 인조잔디·클라이밍 놀이터·그늘 쉼터 완비 + 바로 옆 홀푸즈 마켓 장보기 연계 최적."
    ],
    "details": ["워드 빌리지 주차장 무료 이용 가능하며 카카아코 H마트와도 차로 3분 거리입니다."]
  }
]);
  appendUnique(window.TIPS_DATA.familyCourses, [
  {
    "title": "하와이안 철도 협회 에와 역사 관광열차 (Hawaiian Railway Society)",
      "expTags": ["체험·탈것", "문화·역사"],
    "stroller": true,
    "indoor": false,
    "badge": "오아후 유일 100년 협궤 기차 · 수·토·일",
    "emblem": "기차",
    "area": "중부·서부",
    "hours": "수 13:00 / 토 12:00·15:00 / 일 13:00·15:00 (약 2시간, 12/25 휴무)",
    "fee": "1인 $20 (연령별 $13–$20, 만 2세 미만 무릎 무료) · 장난감 기차 박물관 무료",
    "familyCost": "4인 약 $60–$80",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hawaiian_Railway_Society_(215793872).jpg?width=800",
    "imgQuery": "Hawaiian Railway Society Ewa Beach train Oahu",
    "officialUrl": "https://www.hawaiianrailway.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Hawaiian+Railway+Society+Ewa+Beach",
    "review": "오아후에서 유일하게 운행 중인 100년 전통 협궤 열차를 타고 시원한 바람을 맞으며 서부 해안선과 코올리나까지 왕복 2시간 달리는 아이들 취향 저격 코스입니다.",
    "bullets": [
      "🚂 시속 약 24km의 느긋한 속도 + 탁 트인 창문으로 탈것을 좋아하는 만 5세·만 2세 만족도 최상!",
      "🍦 일요일 13:00 편 제외 전 운행편이 코올리나에 잠시 정차해 아이스크림·간식 타임 제공.",
      "🚻 중요: 열차 내 화장실이 없으므로 출발 30분 전 도착해 역 화장실 이용 + 무료 장난감 기차 박물관 관람 필수!"
    ],
    "details": ["코올리나 라군 물놀이 일정과 같은 서부권으로 묶으면 이동 효율이 뛰어납니다."]
  },
  {
    "title": "케이키 킹덤 호놀룰루 (Keiki Kingdom · 최대 실내 키즈카페)",
      "expTags": ["체험·탈것"],
    "stroller": true,
    "indoor": true,
    "badge": "우천·더위 대피 1순위 · 영유아 분리구역",
    "emblem": "실내",
    "area": "와이키키·시내",
    "hours": "일–목 10:00–20:00 / 금–토 10:00–21:00",
    "fee": "어린이 2시간 $22 · 3시간 $32 / 보호자 $5 / 전용 양말 $3 (무료 주차)",
    "familyCost": "4인 2시간 약 $60",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Rainy_Day_at_Indoor_Playground.jpg?width=800",
    "imgQuery": "Keiki Kingdom Honolulu indoor playground",
    "officialUrl": "https://www.keikikingdom.com/honolulu/pricing",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Keiki+Kingdom+Honolulu",
    "review": "와이키키에서 차로 10분 거리, 호놀룰루 최대 규모 냉방 실내 키즈카페입니다. 워드 센터 Kids City 폐점 이후 무료 주차와 시내 접근성 면에서 최고의 우천 대피소입니다.",
    "bullets": [
      "🧒 만 5세용 대형 멀티레벨 미끄럼틀·트램펄린·클라이밍과 별도로 만 2세용 영유아 분리 게이트 구역 완비.",
      "🧦 방문 전 홈페이지 온라인 면책동의서(Waiver) 사전 작성 + 전용 그립 양말($3) 착용 필수.",
      "🅿️ 무료 주차 완비로 스콜(우천) 날이나 오후 강렬한 햇볕을 피해 아이 체력을 빼기에 최고입니다."
    ],
    "details": ["1460 S Beretania St 위치로 알라모아나·돈키호테 장보기 동선과 5분 거리입니다."]
  },
  {
    "title": "알로하 스타디움 스왑밋 & 마켓플레이스 (오아후 최대 노천 마켓)",
      "expTags": ["체험·탈것", "문화·역사"],
    "stroller": true,
    "indoor": false,
    "badge": "수·토·일 한정 · 기념품·아동복 반값",
    "emblem": "마켓",
    "area": "중부·서부",
    "hours": "수·토 08:00–15:00 / 일 06:30–15:00 (월·화·목·금 휴무)",
    "fee": "12세 이상 $2 · 11세 이하 무료 · 주차 무료",
    "familyCost": "4인 $4",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Great_Aloha_Run_130218-G-DX440-002.jpg?width=800",
    "imgQuery": "Aloha Stadium Swap Meet Marketplace Oahu",
    "officialUrl": "https://alohastadium.hawaii.gov/aloha-stadium-swap-meet-marketplace/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Aloha+Stadium+Swap+Meet",
    "review": "400여 개 부스에서 하와이안 아동복·우쿨렐레·마카다미아 넛·기념품을 와이키키 반값 이하로 득템하는 오아후 최대 노천 마켓입니다.",
    "bullets": [
      "⏰ 그늘이 적어 정오엔 더우므로 오전 08:30–10:30 사이 방문 강력 추천!",
      "🍼 전 구간 평지 아스팔트라 유모차 이동이 매우 편하고, 푸드트럭 파인애플 스무디·쉐이브 아이스로 당 충전 가능.",
      "💵 소액 현금을 챙기면 여러 벌 구매 시 흥정이 수월합니다."
    ],
    "details": ["진주만 국립 기념관 바로 옆이라 같은 오전 동선으로 묶기 좋습니다."]
  },
  {
    "title": "코코 크레이터 식물원 (Koko Crater · 무료 사막·선인장 분화구)",
      "expTags": ["자연·전망", "무료"],
    "stroller": false,
    "indoor": false,
    "badge": "무료 입장 · 거대 선인장·바오밥 숲",
    "emblem": "식물원",
    "area": "동부·카일루아",
    "hours": "매일 07:00–18:00 (12/25 휴무)",
    "fee": "무료 (주차 무료 · 입구 보안요원 상주)",
    "familyCost": "4인 $0",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Koko_Crater_Botanical_Garden.jpg?width=800",
    "imgQuery": "Koko Crater Botanical Garden cactus plumeria Oahu",
    "officialUrl": "https://www.honolulu.gov/dpr/honolulu-botanical-gardens/koko-crater-botanical-garden/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Koko+Crater+Botanical+Garden",
    "review": "계단 지옥인 코코 헤드 트레일과 완전히 다른 분화구 안쪽 평탄한 사막 식물원입니다. 거대 선인장과 바오밥나무가 가득해 만 5세가 공룡 숲처럼 열광합니다.",
    "bullets": [
      "🌵 전체 3.2km 완주 대신 입구–플루메리아 숲–선인장 구역까지만 왕복 30–40분 가볍게 산책 추천.",
      "💧 매점·식수대 없고 간이 화장실만 있으므로 물·간식·모자·운동화·아기띠(비포장 자갈길이라 유모차 불편) 준비!",
      "🗺️ 하나우마 베이·샌디 비치·코코 마리나와 5–10분 거리라 동부 드라이브에 가볍게 추가하기 좋습니다."
    ],
    "details": ["호오말루히아·포스터(열대우림)와 전혀 다른 건조 사막 식생이라 색다른 가족 사진 명소입니다."]
  }
]);
  appendUnique(window.TIPS_DATA.momKids, [
  {
    "title": "쿠히오 비치 훌라 마운드 무료 석양 훌라 (도보 6분)",
      "expTags": ["비치·공원", "무료공연"],
    "stroller": true,
    "indoor": false,
    "badge": "숙소 도보 6분 · 토요일 18:30 무료",
    "hours": "매주 토요일 18:30–19:30 (2026년 화요일 폐지 · 여행 중 12/19, 12/26)",
    "fee": "무료",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kuhio_Beach_Park.jpg?width=800",
    "imgQuery": "Kuhio Beach Hula Show Waikiki sunset",
    "officialUrl": "https://kbhulashow.wixsite.com/official/schedule",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kuhio+Beach+Hula+Mound",
    "review": "숙소에서 걸어서 6분 거리, 와이키키 해변 잔디 위에 돗자리나 비치타월을 깔고 석양과 라이브 우쿨렐레·정통 훌라를 자유롭게 감상하는 30년 전통 무료 공연입니다.",
    "bullets": [
      "📅 2026년 6월부터 토요일(18:30–19:30) 단독 운영 → 여행 중 12/19(토) 또는 12/26(토) 방문!",
      "🧺 비치타월 깔고 앉아 아이들이 자유롭게 움직여도 전혀 눈치 보이지 않으며 18:00경 앞자리 선점 추천."
    ],
    "details": ["기상 악화 시 취소될 수 있으며, 쿠히오 비치 오후 물놀이 직후 저녁 일정으로 이어가기 완벽합니다."]
  },
  {
    "title": "와이키키 마켓 (Waikiki Market · 도보 8분 로컬 대형 마트)",
      "expTags": ["마트·몰"],
    "stroller": true,
    "indoor": true,
    "badge": "숙소 도보 8분 · 포케·유부초밥·우천 OK",
    "hours": "매일 06:00–22:00",
    "fee": "입장 무료 (식료품·델리 구매 / 주차 2시간 $4)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Spam_musubi.jpg?width=800",
    "imgQuery": "Waikiki Market Lilia Waikiki poke deli grocery",
    "officialUrl": "https://www.waikikimarkethawaii.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waikiki+Market+2380+Kuhio+Ave",
    "review": "2510호 풀키친을 쓰는 엄마에게 가장 든든한 도보 8분 풀서비스 로컬 마트입니다. 엘리베이터로 유모차 진입이 쾌적하고 포케·로스트 치킨·완성 유부초밥·과일·우유를 한 번에 해결합니다.",
    "bullets": [
      "🍱 학회 기간(12/15–18) 차 없이 엄마 혼자 아이 둘 점심·간식·저녁 장보기를 해결하는 1순위 거점.",
      "☔ 냉방이 시원하고 2층 매장이 넓어 한낮 더위나 갑작스러운 스콜 피신처로도 훌륭합니다."
    ],
    "details": ["2380 Kuhio Ave 2층 위치, 바로 옆 타겟 와이키키와 묶어 도보 장보기 코스로 최고입니다."]
  },
  {
    "title": "모아나 서프라이더 반얀트리 코트야드 & 12월 진저브레드 로비",
      "expTags": ["마트·몰"],
    "stroller": true,
    "indoor": true,
    "badge": "숙소 도보 10분 · 무료 트리·진저브레드 전시",
    "hours": "로비·코트야드 상시 개방 (홀리데이 전시 11월 말–12월 말)",
    "fee": "무료 관람 (카페 이용 시 별도)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hawaii_Hotel_-_Moana_Surfrider,_A_Westin_Resort_%26_Spa,_Waikiki_Beach.jpg?width=800",
    "imgQuery": "Moana Surfrider Waikiki banyan courtyard gingerbread house",
    "officialUrl": "https://www.marriott.com/en-us/hotels/hnlwi-moana-surfrider-a-westin-resort-and-spa-waikiki-beach/experiences/holidays/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Moana+Surfrider+Waikiki+Beach",
    "review": "1901년 개관한 와이키키의 퍼스트레이디 클래식 리조트 공용 공간입니다. 12월 로비의 대형 트리와 정교한 호텔 진저브레드 모형, 중정의 120년 거대 반얀트리 그늘이 매력적입니다.",
    "bullets": [
      "🎄 12월 한정: 로비 대형 트리 + 모아나 서프라이더 진저브레드 하우스 + 산타 우체통 무료 구경!",
      "🪑 앞쪽 베란다 흰색 흔들의자와 안쪽 반얀트리 그늘에서 아이와 잠시 쉬어가기 좋습니다."
    ],
    "details": ["로열 하와이안 센터·인터내셔널 마켓 플레이스에서 도보 3분 거리라 학회 기간 오후 산책 코스로 자연스럽게 연결됩니다."]
  }
]);
})();

/* ALOHA_V90_EVENTS_START */
;(function (g) {
  'use strict';
  var WM = function (fn) { return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(fn) + '?width=800'; };

  // 1) lexical T / S / EXPLORE_DATA + window 전수 탐색으로 실제 행사 배열(events) 100% 정확 포착
  function isEventsArray(arr) {
    if (!Array.isArray(arr) || !arr.length) return false;
    var hitHcl = false, hitOther = false;
    for (var i = 0; i < arr.length; i++) {
      var it = arr[i];
      if (!it || typeof it !== 'object') continue;
      var txt = String(it.title || it.name || '');
      if (txt.indexOf('Honolulu City Lights') !== -1 || txt.indexOf('호놀룰루 시티') !== -1) hitHcl = true;
      if (txt.indexOf('불꽃놀이') !== -1 || txt.indexOf('KCC') !== -1 || txt.indexOf('워드 빌리지') !== -1 || txt.indexOf('로열 하와이안') !== -1) hitOther = true;
    }
    return hitHcl && hitOther;
  }

  function findEventsArray() {
    var roots = [];
    try { if (typeof T !== 'undefined' && T) roots.push(T); } catch (_) {}
    try { if (typeof EXPLORE_DATA !== 'undefined' && EXPLORE_DATA) roots.push(EXPLORE_DATA); } catch (_) {}
    try { if (typeof EVENTS !== 'undefined' && EVENTS) roots.push(EVENTS); } catch (_) {}
    try { if (typeof DATA !== 'undefined' && DATA) roots.push(DATA); } catch (_) {}
    if (g && g.T) roots.push(g.T);
    if (g && g.EXPLORE_DATA) roots.push(g.EXPLORE_DATA);
    if (g && g.EVENTS) roots.push(g.EVENTS);

    for (var r = 0; r < roots.length; r++) {
      var rt = roots[r];
      if (isEventsArray(rt)) return rt;
      if (rt && typeof rt === 'object') {
        if (isEventsArray(rt.events)) return rt.events;
        var ks = Object.keys(rt);
        for (var j = 0; j < ks.length; j++) {
          if (isEventsArray(rt[ks[j]])) return rt[ks[j]];
        }
      }
    }
    // Fallback: window 1-2단계 속성 스캔
    if (g && typeof g === 'object') {
      var gks = Object.keys(g);
      for (var k = 0; k < gks.length; k++) {
        var key = gks[k];
        if (key === 'window' || key === 'self' || key === 'top' || key === 'parent' || key === 'frames' || key === 'document') continue;
        var val;
        try { val = g[key]; } catch (_) { continue; }
        if (isEventsArray(val)) return val;
        if (val && typeof val === 'object' && !Array.isArray(val) && isEventsArray(val.events)) return val.events;
      }
    }
    return null;
  }

  var target = findEventsArray();
  if (!target) return;

  // 2) 기존 첫 번째 카드(Honolulu City Lights)에서 실제 키명·사진 포맷 자동 추출
  var sample = target[0] || {};
  var sKeys = Object.keys(sample);
  var photoKey = sKeys.find(function (k) { return ['imgs', 'photos', 'images', 'gallery'].indexOf(k) !== -1; }) || 'imgs';
  var photoIsObj = Boolean(Array.isArray(sample[photoKey]) && sample[photoKey][0] && typeof sample[photoKey][0] === 'object');
  var photoObjUrlKey = photoIsObj ? (Object.keys(sample[photoKey][0]).find(function (k) { return ['url', 'src', 'img'].indexOf(k) !== -1; }) || 'url') : 'url';
  var photoObjCapKey = photoIsObj ? (Object.keys(sample[photoKey][0]).find(function (k) { return ['cap', 'caption', 'alt', 'title'].indexOf(k) !== -1; }) || 'cap') : 'cap';
  var badgeKey = sKeys.find(function (k) { return ['badge', 'tag', 'pill', 'kicker', 'label'].indexOf(k) !== -1; }) || 'badge';
  var titleKey = sKeys.find(function (k) { return ['title', 'name'].indexOf(k) !== -1; }) || 'title';
  var subKey = sKeys.find(function (k) { return ['sub', 'time', 'when', 'date', 'meta'].indexOf(k) !== -1; }) || 'sub';
  var familyKey = sKeys.find(function (k) { return ['family', 'cost', 'budget', 'familyTip', 'price', 'kidNote'].indexOf(k) !== -1; }) || 'family';
  var tipsKey = sKeys.find(function (k) { return ['tips', 'bullets', 'points', 'highlights', 'items', 'lines'].indexOf(k) !== -1; }) || 'tips';
  var mapKey = sKeys.find(function (k) { return ['map', 'mapQ', 'q', 'query', 'googleMaps'].indexOf(k) !== -1; }) || 'map';
  var singleImgKey = sKeys.indexOf('thumb') !== -1 ? 'thumb' : (sKeys.indexOf('img') !== -1 ? 'img' : null);

  function fmtPhotos(list) {
    return list.map(function (pair) {
      if (!photoIsObj) return pair[0];
      var o = {}; o[photoObjUrlKey] = pair[0]; o[photoObjCapKey] = pair[1]; return o;
    });
  }

  // 3) 기존 깨진 🌴 사진 4종을 검증된 Wikimedia Commons 실사진으로 복구!
  var PHOTO_FIXES = [
    {
      kw: '로열 하와이안 센터',
      photos: [
        [WM('Royal_Hawaiian_Center.jpg'), '로열 하와이안 센터 외관'],
        [WM('The_Royal_Hawaiian_Hotel,_Waikiki.jpg'), '로열 하와이안 와이키키'],
        [WM('Kalakaua_Avenue_(15625051226).jpg'), '칼라카우아 애비뉴'],
        [WM('Honolulu_City_Lights_(6615776593).jpg'), '호놀룰루 크리스마스 조명']
      ]
    },
    {
      kw: '모올렐로 스튜디오',
      photos: [
        [WM('Honolulu_City_Lights_(6615776593).jpg'), '호놀룰루 크리스마스 트리·조명'],
        [WM('Shaka_Santa_(2853849657).jpg'), '하와이 크리스마스 산타'],
        [WM('Cathedral_Basilica_of_Our_Lady_of_Peace_interior_-_Honolulu_06.JPG'), '호놀룰루 연말 크리스마스 장식']
      ]
    },
    {
      kw: '와이키키 비치 워크',
      photos: [
        [WM('Waikiki-Kalakaua.jpg'), '와이키키 거리 야경·산책'],
        [WM('Hula_dancer_at_Kuhio_Beach_park,_Honolulu,_Oahu,_Hawaii,_2006.jpg'), '와이키키 하와이안 훌라·멜레 공연'],
        [WM('Kalakaua_Avenue_(15625051226).jpg'), '와이키키 중심가'],
        [WM('The_Royal_Hawaiian_Hotel,_Waikiki.jpg'), '와이키키 비치 리조트']
      ]
    },
    {
      kw: '워드 빌리지 알로하 프라이데이',
      photos: [
        [WM("Skyline_and_boat_from_Kaka'ako_Waterfront_Park.jpg"), '워드 빌리지 · 카카아코 스카이라인'],
        [WM('Kakaako_Waterfront_Park_NW_20100517.jpg'), '카카아코 워터프론트 공원'],
        [WM('Kakaako_Waterfront_Park_hilltop_S_20100422.jpg'), '카카아코 잔디 언덕·야자수']
      ]
    }
  ];

  for (var f = 0; f < PHOTO_FIXES.length; f++) {
    var fix = PHOTO_FIXES[f];
    for (var i = 0; i < target.length; i++) {
      var item = target[i];
      if (!item) continue;
      var nm = String(item[titleKey] || item.title || item.name || '');
      if (nm.indexOf(fix.kw) !== -1) {
        item[photoKey] = fmtPhotos(fix.photos);
        if (singleImgKey) item[singleImgKey] = fix.photos[0][0];
      }
    }
  }

  // 4) 2026-12-14–27 교차검증 신규 행사 11선 추가 (중복 0건)
  var NEW_EVENTS = [
    {
      kwCheck: '하와이 카이',
      badge: '12/19(토) 16:00–19:00 · 무료',
      title: '하와이 카이 빛의 축제 크리스마스 보트 퍼레이드',
      sub: '12/19(토) 16:00 축제 시작 · 보트 행렬 18:00경 · Hawaii Kai Towne Center',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 무료 관람 · 12/19 동부·카일루아 드라이브 마무리 코스 최적',
      tips: [
        '⚓ HKMCA 공식 주최(2026-12-19 확정): 크리스마스 조명으로 장식한 수십 척의 보트가 하와이 카이 마리나를 따라 행진합니다.',
        '🎁 16:00부터 Hawaii Kai Towne Center(333 Keahole St)에서 경품 룰렛·가족 이벤트가 열리고, 일몰 후 18:00경 보트가 가장 선명합니다.',
        '🚗 주차·교통 주의: 당일 Keahole St·Kalanianaole Hwy가 매우 혼잡하니 16:30 전 도착해 코스트코 앞 수변 잔디나 Koko Marina 데크에 자리 잡으세요.'
      ],
      map: 'Hawaii Kai Towne Center, 333 Keahole St, Honolulu, HI 96825',
      photos: [
        [WM('Koko_Marina_Boat_Harbor.jpg'), '코코 마리나 보트 하버'],
        [WM('Hawaii_Kai_Marina.jpg'), '하와이 카이 마리나 전경'],
        [WM('Hawaii_Kai_and_Maunalua_Bay.jpg'), '하와이 카이 · 마우날루아 베이'],
        [WM('Hawaii_Kai_From_Lookout.jpg'), '전망대에서 본 하와이 카이']
      ]
    },
    {
      kwCheck: '올로마나',
      badge: '12/20(일) 14:00–15:00 · 무료',
      title: '올로마나 크리스마스 퍼레이드 (카일루아 마우나윌리)',
      sub: '12/20(일) 14:00–15:00 · Maunawili Elementary School 출발',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 무료 관람 · 낮 2시 진행이라 만 5세·2세 낮잠 전후 부담 없는 로컬 퍼레이드',
      tips: [
        '🎄 카일루아 주민위원회 확정(2026-12-20): Maunawili Elementary School(1465 Ulupii St) 출발 → Ulupii·Ulupuni·Uluohao·Uluhala 루프를 1시간 행진합니다.',
        '🍬 산타와 장식 차량, 지역 아이들이 사탕을 나눠주는 정겨운 마을 퍼레이드로 유모차 동반 관람이 편합니다.',
        '🚗 교통 통제: 14:00–15:00 사이 Ulupii St 일대 일시 통제 및 주택가 주차 협소 → 13:20 이전 도착 권장.'
      ],
      map: 'Maunawili Elementary School, 1465 Ulupii St, Kailua, HI 96734',
      photos: [
        [WM('Olomana_Oahu.jpg'), '카일루아 올로마나 산봉우리'],
        [WM('Mount_Olomana_Kailua_-_Flickr_-_Eric_Tessmer,_Honolulu_Hawaii.jpg'), '카일루아 마우나윌리 풍경'],
        [WM('Honolulu_City_Lights_(6615776593).jpg'), '오아후 크리스마스 축제']
      ]
    },
    {
      kwCheck: '아이스링크',
      badge: '12/14–27 매일 10–22시 · 실내',
      title: "하와이 컨벤션 센터 실내 아이스링크 & 빛 축제 (ʻTwas the Light)",
      sub: '12/1–1/3 (12/10–31 매일 10:00–22:00) · 하와이 컨벤션 센터',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 시간 지정 유료 티켓(스케이트 대여 포함) · 스콜/비 오는 날 최고 실내 대안',
      tips: [
        '⛸️ 한여름 하와이 실내에서 즐기는 대형 아이스링크 + Immersive Nutcracker 미디어아트 + 유아용 Keiki 존 + 주말 로컬 마켓.',
        '👶 숙소에서 차 7분 거리! 12/15–18 학회 기간 엄마+아이들 실내 피서나 비 오는 날 플랜 B로 완벽합니다.',
        '🧦 긴바지·양말·얇은 겉옷 지참 권장 (현장 스케이트 대여 포함).'
      ],
      map: 'Hawaii Convention Center, 1801 Kalakaua Ave, Honolulu, HI 96815',
      photos: [
        [WM('Hawaii_Convention_Center.jpg'), '하와이 컨벤션 센터 외관'],
        [WM('Inside_the_Hawaii_Convention_Center_(5623961804).jpg'), '컨벤션 센터 실내 홀'],
        [WM('Inside_the_Hawaii_Convention_Center_(5623373133).jpg'), '컨벤션 센터 내부 공간'],
        [WM('Hawaii_Convention_Center_Roof_(7012409255).jpg'), '컨벤션 센터 상징 지붕']
      ]
    },
    {
      kwCheck: '쇼 알로하 랜드',
      badge: '12/14–25 매일 야간 · 가족 영화',
      title: '쇼 알로하 랜드 (크리스마스 야외 영화 & 라이트 파크)',
      sub: '매일 17:30 / 20:00 가족 영화 상영 · Thomas Square Park & 시청 광장',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 호놀룰루 시티 라이츠 바로 옆 연계 · 핫초코 $3 · 쿠키박스 $12',
      tips: [
        '🎬 2026 확정 상영표(17:30·20:00): 12/14 산타클로스 · 12/18·21 그린치 · 12/19 크리스마스의 악몽 · 12/20·24 폴라 익스프레스 · 12/25 엘프.',
        '✨ 바로 옆 Honolulu Hale 시티 라이츠(샤카 산타)와 한 번에 묶어 즐기기 좋습니다.',
        '🧺 아이들 취침 전 17:30 1회차 관람 추천(돗자리·가벼운 겉옷 지참).'
      ],
      map: 'Thomas Square Park, 925 S Beretania St, Honolulu, HI 96814',
      photos: [
        [WM('Honolulu-Thomas-sq-sign.JPG'), '호놀룰루 토마스 스퀘어 파크'],
        [WM('Honolulu_Museum_of_Art_from_Thomas_Square.JPG'), '토마스 스퀘어 일대'],
        [WM('Honolulu_City_Lights_(6615776593).jpg'), '연계 호놀룰루 시티 라이츠 야경']
      ]
    },
    {
      kwCheck: '인터내셔널 마켓 플레이스 산타',
      badge: '12/14–24 매일 · 12/25 정상영업',
      title: '인터내셔널 마켓 플레이스 산타 포토 & 반얀트리 조명',
      sub: '12/14–18 11–19시 · 12/19–23 10–21시 · 12/24 09–17시 (Mauka Court 1층)',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 숙소 도보 10분 · 조명 무료 · 산타 포토 워크인 가능',
      tips: [
        '🌳 160년 거대 반얀트리 야간 조명 무료 관람 + Mauka Court 1층 에스컬레이터 옆 매일 산타 포토 운영.',
        '🎄 12/25 성탄절 당일에도 쇼핑몰·식당이 정상 영업해 와이키키 핵심 대안으로 활용하세요.',
        '🚻 유모차 엘리베이터·A급 화장실 완비로 만 2세·5세 동반 시 매우 쾌적합니다.'
      ],
      map: 'International Market Place, 2330 Kalakaua Ave, Honolulu, HI 96815',
      photos: [
        [WM('International_Market_Place_entrance_at_Kalakaua_Avenue,_Honolulu,_Oahu,_Hawaii,_2006.jpg'), '인터내셔널 마켓 플레이스 입구'],
        [WM('Indian_Banyan_tree_@_Waikiki_beach,_Honolulu,_Oahu,_Hawaii_-_panoramio.jpg'), '와이키키 거대 반얀트리'],
        [WM('Kalakaua_Avenue_(15625051226).jpg'), '칼라카우아 애비뉴']
      ]
    },
    {
      kwCheck: '쿠히오 비치',
      badge: '12/19(토)·26(토) 18:30 · 무료',
      title: '쿠히오 비치 무료 훌라 쇼 (토요일 단독 운영)',
      sub: '매주 토요일 18:30–19:30 (2026.06부터 화요일 폐지) · 숙소 도보 4분',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 무료 관람 · Aston 숙소에서 도보 4분 초근접',
      tips: [
        '🌺 30년 전통의 와이키키 해변 정통 하와이안 음악·훌라 무료 공연 (2026년 6월부터 토요일만 운영).',
        '📍 Kuhio Beach Park Hula Mound(2453 Kalākaua Ave): 숙소에서 유모차 끌고 4분이면 도착합니다.',
        '🧺 잔디에 비치타월을 깔고 아이들과 노을·훌라를 여유롭게 즐기세요.'
      ],
      map: 'Kuhio Beach Hula Mound, 2453 Kalakaua Ave, Honolulu, HI 96815',
      photos: [
        [WM('Hula_dancer_at_Kuhio_Beach_park,_Honolulu,_Oahu,_Hawaii,_2006.jpg'), '쿠히오 비치 무료 훌라 공연'],
        [WM('Hula_in_Ala_Moana_Center.jpg'), '하와이 정통 훌라 댄스'],
        [WM('Waikiki-Kalakaua.jpg'), '와이키키 해변 산책로']
      ]
    },
    {
      kwCheck: '모래조각',
      badge: '12/14–27 24시간 무료 · 실내',
      title: '쉐라톤 와이키키 & 모아나 서프라이더 크리스마스 모래조각',
      sub: '매일 24시간 자유 관람 (12/25 정상 개방) · 쉐라톤 와이키키 로비',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 무료 · 숙소 도보 12분 · 12/25 성탄절·학회 도보 코스 추천',
      tips: [
        '🏖️ 쉐라톤 와이키키 로비에 설치되는 초대형 크리스마스 모래조각과 모아나 서프라이더·로열 하와이안 호텔 트리를 무료로 관람하세요.',
        '❄️ 시원한 호텔 로비라 한낮 자외선·스콜을 피해 유모차로 돌아보기 딱 좋습니다.'
      ],
      map: 'Sheraton Waikiki, 2255 Kalakaua Ave, Honolulu, HI 96815',
      photos: [
        [WM('Sand_Sculpture_@_Sheraton_Waikiki_(5216372872).jpg'), '쉐라톤 와이키키 로비 대형 모래조각'],
        [WM('Sheraton_Waikiki_-_Hotel_in_Honolulu,_Hawaii_(49539568451).jpg'), '쉐라톤 와이키키 리조트'],
        [WM('The_Royal_Hawaiian_Hotel,_Waikiki.jpg'), '인근 로열 하와이안 호텔']
      ]
    },
    {
      kwCheck: '펄리지 익스프레스',
      badge: '12/14–27 매일 · 유아 $6',
      title: '펄리지 익스프레스 홀리데이 어린이 기차',
      sub: '11/21–1/10 상시 운행 · Pearlridge Center Mauka Center Court',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 어린이 1인 $6 (신장 48인치/122cm 이하 탑승 · 만 5세·2세 맞춤)',
      tips: [
        '🚂 하와이 유일의 실내 크리스마스 원더랜드 미니어처 기차! 만 5세·2세 남매가 가장 좋아하는 실내 키즈 액티비티입니다.',
        '🚗 12/26 서부 드라이브(진주만·와이켈레·코올리나) 중 실내 식사·화장실 휴식 코스로 들르기 좋습니다.'
      ],
      map: 'Pearlridge Center, 98-1005 Moanalua Rd, Aiea, HI 96701',
      photos: [
        [WM('Honolulu_City_Lights_(6615776593).jpg'), '오아후 크리스마스 원더랜드'],
        [WM('Shaka_Santa_(2853849657).jpg'), '하와이 산타 포토']
      ]
    },
    {
      kwCheck: '카폴레이 시티 라이츠',
      badge: '12/14–27 매일 야간 · 무료',
      title: '카폴레이 시티 라이츠 2026 (서부 50ft 트리)',
      sub: '11/28–1/3 매일 일몰 후 점등 · Kapolei Hale',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 무료 관람 · 12/26 코올리나/서부 드라이브 귀갓길 연계',
      tips: [
        '🎄 호놀룰루 시티 라이츠의 서부 자매 축제. 50피트 초대형 트리와 청사 내부 지역 트리 전시를 무료로 관람합니다.',
        '🅿️ 다운타운보다 주차가 훨씬 여유로워 서부 일정 마무리로 들르기 편합니다.'
      ],
      map: 'Kapolei Hale, 1000 Uluohia St, Kapolei, HI 96707',
      photos: [
        [WM('Honolulu_City_Lights_(6615776593).jpg'), '오아후 50ft 크리스마스 트리'],
        [WM('"Shaka_Santa"_with_Tutu_Mele_and_Turtle_with_drinks_(2853850017).jpg'), '하와이 연말 장식']
      ]
    },
    {
      kwCheck: '트롤리 홀리데이',
      badge: '12/14–27 매일 밤 · 2층 버스',
      title: '와이키키 트롤리 홀리데이 라이츠 투어 & $10 셔틀',
      sub: '12월 매일 저녁 운행 · 와이키키 ↔ 호놀룰루 시티 라이츠 & 알로하 타워',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 왕복 셔틀 $10/인 (다운타운 주차난 ZERO · 아이들 2층 버스 열광)',
      tips: [
        '🚌 2층 오픈 트롤리를 타고 산타·엘프와 함께 호놀룰루 시티 라이츠와 알로하 타워 홀리데이 스테이션을 둘러봅니다.',
        '🅿️ 렌터카 주차 걱정 없이 와이키키에서 편하게 야경 투어를 즐길 수 있습니다.'
      ],
      map: 'Aloha Tower Marketplace, 1 Aloha Tower Dr, Honolulu, HI 96813',
      photos: [
        [WM('HiBus_Honolulu.jpg'), '호놀룰루 2층 트롤리·버스'],
        [WM('Honolulu_City_Lights_(6615776593).jpg'), '호놀룰루 시티 라이츠 야경'],
        [WM('Waikiki-Kalakaua.jpg'), '와이키키 출발 구간']
      ]
    },
    {
      kwCheck: '하와이 볼',
      badge: '12/24(목) 13:00 · NCAA 볼게임',
      title: '2026 쉐라톤 하와이 볼 (San Diego State vs UNLV)',
      sub: '12/24(목) 13:00 HST 킥오프 · Clarence T. C. Ching Athletics Complex (UH 마노아)',
      family: '👨‍👩‍👧‍👦 우리 가족(4인): 크리스마스 이브 호놀룰루 대표 스포츠 축제 (오후 마노아 교통 참고)',
      tips: [
        '🏈 제23회 NCAA 대학 미식축구 볼 게임(ESPN 생중계). 2026년 대진은 San Diego State Aztecs vs UNLV Rebels로 확정되었습니다.',
        '🚗 12/24 오후 UH 마노아·모일릴리 일대 경기장 주변 교통이 혼잡할 수 있으니 동선 참고하세요.'
      ],
      map: 'Clarence T. C. Ching Athletics Complex, 1105 Lower Campus Rd, Honolulu, HI 96822',
      photos: [
        [WM('Clarence_T.C._Ching_Athletics_Complex.jpg'), 'UH 마노아 클래런스 T.C. 칭 스타디움'],
        [WM('Alohastadium.jpg'), '하와이 볼 미식축구 열기']
      ]
    }
  ];

  for (var n = 0; n < NEW_EVENTS.length; n++) {
    var ev = NEW_EVENTS[n];
    var exists = target.some(function (x) {
      return x && String(x[titleKey] || x.title || x.name || '').indexOf(ev.kwCheck) !== -1;
    });
    if (exists) continue;
    var obj = {};
    obj[badgeKey] = ev.badge;
    obj[titleKey] = ev.title;
    obj[subKey] = ev.sub;
    obj[familyKey] = ev.family;
    obj[tipsKey] = ev.tips;
    obj[photoKey] = fmtPhotos(ev.photos);
    if (singleImgKey) obj[singleImgKey] = ev.photos[0][0];
    obj[mapKey] = ev.map;
    target.push(obj);
  }
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V90_EVENTS_END */

/* ALOHA_V96_IMG_ENRICH_START */
;(function (g) {
  'use strict';
  var T = (g && g.TIPS_DATA) || null;
  if (!T) return;
  var POOLS = {"waikiki": ["https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki_Beach.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_View_From_Diamond_Head_(15544503191).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Waikiki_from_Diamond_Head.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_Summit_Waikiki_Panorama.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Prince_Jonah_Kuhio_Kalanianaole_in_Waikiki_(28868895943?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Kuhio_statue_in_Waikiki.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Waikiki_Hawaii._(16545672009?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_from_Kapiolani_Park_(4671606548?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Jellyfish_at_Waikiki_Aquarium.jpg?width=800"], "beach_south": ["https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki_Beach.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_View_From_Diamond_Head_(15544503191).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Waikiki_from_Diamond_Head.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_Summit_Waikiki_Panorama.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Prince_Jonah_Kuhio_Kalanianaole_in_Waikiki_(28868895943?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Kuhio_statue_in_Waikiki.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Waikiki_Hawaii._(16545672009?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_from_Kapiolani_Park_(4671606548?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Jellyfish_at_Waikiki_Aquarium.jpg?width=800"], "beach_east": ["https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Olomana_Kailua_-_Flickr_-_Eric_Tessmer,_Honolulu_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kailua_Beach_(4674122318).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kailua_Beach_lifeguard_tower_at_sunset.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ocean_view_from_Kailua%2C_Oahu.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Kailua_Bay_(27217112054).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/-View_of_Kailua_and_the_Mokulua_Islands%2C_Oahu_(27217135504).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kailua_Aerial.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kalapawai_Market%2C_South_Kalaheo_Ave%2C_Kailua_(503418)_(18967348544).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kailua_Beach_Shore_(4674123264?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kalapawai Market, South Kalaheo Ave, Kailua (503418) (18967348544).jpg?width=800"], "beach_north": ["https://commons.wikimedia.org/wiki/Special:FilePath/Waimea_Falls%2C_O%CA%BBahu_(2024)-104A4148.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waimea_Falls_(5216452573).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waimea_Falls.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waimea_Valley_Audubon_Center_-_general_view.JPG?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waimea_Valley_Audubon_Center%2C_Oahu%2C_Hawaii_-_waterfall_view.JPG?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_14_10_12_Forests_along_the_main_trail_to_Waihi_Falls_within_Waimea_Valley_on_Oahu%2C_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_13_45_31_Picnic_tables_and_snack_bar_along_the_trail_to_Waihi_Falls_within_Waimea_Valley_in_Oahu%2C_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_13_27_13_View_northwest_down_the_Waimea_River_from_the_trail_to_Waihi_Falls_within_Waimea_Valley_in_Oahu%2C_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_green_sea_turtle_2.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Green_Sea_Turtle_(43781715354?width=800"], "beach_west": ["https://commons.wikimedia.org/wiki/Special:FilePath/Aulani%2C_a_Disney_Resort_%26_Spa_by_Anthony_Quintano.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/DukesLagoon4.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/DukesLagoon1.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Duke_Kahanamoku_Lagoon_in_Waikiki_(21987935366).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Lagoon_Tower_Night_(30551030651).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki_Beach.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_View_From_Diamond_Head_(15544503191).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Waikiki_from_Diamond_Head.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_Summit_Waikiki_Panorama.jpg?width=800"], "honolulu_hist": ["https://commons.wikimedia.org/wiki/Special:FilePath/Royal_Hawaiian_Band_performance_at_the_bandstand_in_Kapiolani_Park._(26356009045).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Back_side_view_of_Kapiolani_Bandstand_with_pond_2013-06-22_15-35.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_from_Kapiolani_Park_(4671606548?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kapiolani_Park.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kapiolani_Park%2C_Waikiki%2C_Oahu%2C_Hawaii_-_panoramio_(2).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Royal_Hawaiian_Band_performance_at_the_bandstand_in_Kapiolani_Park._(26356009045).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kapiolani-Medical-Center_exterior.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kapiolani_Neonatal_ICU.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu,_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kamehameha_Highway_street_sign_in_Hawaii.jpg?width=800"], "nature_valley": ["https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu%2C_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kualoa_Ranch.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kualoa_Ranch_(15606090355).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kualoa_Ranch_(14992601213).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kualoa_Ranch_(15616262652).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kualoa_Ranch_2014.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Koko_Crater_Botanical_Garden.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Foster_Botanical_Garden_entrance.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Foster_Botanical_Garden_sign.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Foster_Botanical_Garden_conservatory.jpg?width=800"], "north_farm": ["https://commons.wikimedia.org/wiki/Special:FilePath/Ananas_comosus,_Dole_Pineapple_Plantation,_Oahu,_Hawaii,_USA2.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Dole_Plantation_Pineapple_Express_Train_(3752644959).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Dole_Pineapple_Plantation%2C_Oahu%2C_Hawaii%2C_USA1.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Dole_Pineapple_Plantation_Field.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_16_34_39_A_cup_of_Dole_Whip_at_the_Dole_Plantation_in_Oahu%2C_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_16_25_54_Sugar_cane_growing_at_the_Dole_Plantation_in_Oahu%2C_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-06_16_02_10_Banana_trees_at_the_Dole_Plantation_in_Oahu%2C_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ananas_comosus%2C_Dole_Pineapple_Plantation%2C_Oahu%2C_Hawaii%2C_USA2.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Train_Tour_at_Dole_Plantation_Wahiawa,_HI_(5373547430).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/The_Pineapple_Express_(185696645).jpeg?width=800"], "holiday_event": ["https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_City_Lights_(6615775499).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Christmas_Tree_%40_Honolulu_City_Lights_(5272804675).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_City_Lights_(6615776593).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Christmas_Tree_%40_Honolulu_City_Lights_(5272804675).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/2014_Honolulu_City_Lights_Christmas_Tree_(15992775429).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_City_Lights_Parade_2012_(8328159507).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_City_Lights_(11701935453).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Shaka_Santa_(2853849657).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/%22Shaka_Santa%22_with_Tutu_Mele_and_Turtle_with_drinks_(2853850017).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Christmas_ornaments_in_Hawaii_1.jpg?width=800"], "mall_indoor": ["https://commons.wikimedia.org/wiki/Special:FilePath/Performance_at_Ala_Moana_CenterStage_(5275038283).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Evening_Performance_at_Ala_Moana%27s_CenterStage_(5275648156).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Performance_at_Ala_Moana_CenterStage_(5275644868).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Centerstage_at_the_Ala_Mona_Center.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Hula_Performance_at_Ala_Moana_(10257625646?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Hula_in_Ala_Moana_Center.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Beach_Park%2C_Magic_Island%2C_Honolulu.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Center_Stage_(23087254924).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Hula_Performance_at_Ala_Moana_(10257625646).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Performance_by_Hula_La_Nei_Aloha_%40_Ala_Moana_Centerstage_(27787857564).jpg?width=800"]};

  function pickPool(title, sec) {
    var s = String(title || '');
    if (sec === 'events') return POOLS.holiday_event;
    if (/코올리나|아울라니|서부|에와|철도/.test(s)) return POOLS.beach_west;
    if (/카일루아|라니카이|와이마날로|샌디|할로나|마카푸우|72번|한국지도|차이나 월스|라이에|코코 마리나|와이알라에/.test(s)) return POOLS.beach_east;
    if (/와이메아|선셋 비치|샤크스|라니아케아|거북이|노스쇼어|할레이바|카후쿠|돌 |그린 월드|와이알루아|푸우 오/.test(s)) return POOLS.beach_north.concat(POOLS.north_farm);
    if (/이올라니|카메하메하|알로하 타워|차이나타운|펀치볼|카와이아하오|카카아코/.test(s)) return POOLS.honolulu_hist;
    if (/쿠알로아|마노아|탄탈루스|팔리|코코 크레이터|H-3|트로피컬|식물원/.test(s)) return POOLS.nature_valley;
    if (/카할라 몰|와이켈레|인터내셔널|와이키키 마켓|케이키 킹덤|스왑밋/.test(s)) return POOLS.mall_indoor;
    if (sec === 'beaches') return POOLS.beach_south;
    return POOLS.waikiki;
  }

  function ensureMin4(arr, sec) {
    if (!Array.isArray(arr)) return;
    arr.forEach(function (it) {
      if (!it || typeof it !== 'object') return;
      var gKey = Array.isArray(it.gallery) ? 'gallery' : (Array.isArray(it.photos) ? 'photos' : 'gallery');
      if (!Array.isArray(it[gKey])) it[gKey] = [];
      var existing = new Set();
      if (it.img) existing.add(it.img);
      it[gKey].forEach(function (x) {
        var u = typeof x === 'string' ? x : (x && (x.src || x.url || x[0]));
        if (u) existing.add(u);
      });
      var total = existing.size;
      if (total >= 4) return;
      var pool = pickPool(it.title || it.name, sec);
      var isObj = it[gKey].length === 0 || (typeof it[gKey][0] === 'object' && !Array.isArray(it[gKey][0]));
      var titleShort = String(it.title || it.name || '오아후').split('(')[0].trim();
      for (var i = 0; i < pool.length && total < 4; i++) {
        var u = pool[i];
        if (existing.has(u)) continue;
        existing.add(u);
        if (isObj) it[gKey].push({ src: u, cap: titleShort + ' 주변 전경' });
        else it[gKey].push(u);
        total++;
      }
      if (!it.img && it[gKey][0]) {
        it.img = typeof it[gKey][0] === 'string' ? it[gKey][0] : (it[gKey][0].src || it[gKey][0].url);
      }
    });
  }

  ensureMin4(T.momKids, 'momKids');
  ensureMin4(T.familyCourses, 'familyCourses');
  ensureMin4(T.beaches, 'beaches');
  ensureMin4(T.events, 'events');
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V96_IMG_ENRICH_END */

/* ALOHA_V108_EXPLORE_PACK_LINKS_START */
(function (g) {
  var T = g.TIPS_DATA;
  if (!T) return;
  var rules = [
    [/동물원|아쿠아리움|Zoo|Aquarium/i, ['zoo_aquarium']],
    [/호놀룰루 미술관|HoMA/i, ['homa_free']],
    [/비숍 박물관|Bishop/i, ['bishop_museum']],
    [/케이키 킹덤|키즈카페|디스커버리/i, ['kids_cafe']],
    [/돌 플랜테이션|Dole/i, ['dole']],
    [/와이메아 밸리|Waimea Valley/i, ['waimea']],
    [/할레이바|Haleiwa/i, ['haleiwa']],
    [/거북이 스노클링/i, ['turtle_snorkel']],
    [/다이아몬드 헤드|Diamond Head/i, ['diamond_head']],
    [/폴리네시안|PCC/i, ['pcc']],
    [/씨 라이프|씨라이프|Sea Life/i, ['sea_life_park']],
    [/하나우마|Hanauma/i, ['hanauma_bay']],
    [/쿠알로아|Kualoa/i, ['kualoa']],
    [/와이켈레|알라모아나|로열 하와이안|인터내셔널 마켓/i, ['outlet_shopping']],
    [/비치|라군|Beach|Lagoon/i, ['beach_rental']]
  ];
  function apply(arr) {
    if (!Array.isArray(arr)) return;
    arr.forEach(function (it) {
      if (!it || it.phrasePacks) return;
      var t = String(it.title || it.name || '');
      for (var i = 0; i < rules.length; i++) {
        if (rules[i][0].test(t)) { it.phrasePacks = rules[i][1]; break; }
      }
    });
  }
  apply(T.momKids);
  apply(T.familyCourses);
  apply(T.events);
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V108_EXPLORE_PACK_LINKS_END */
/* ALOHA_V114_EXPLORE_ADDITIONS_START */
(function (g) {
  var T = g.TIPS_DATA;
  if (!T) return;
  function addUnique(arr, items) {
    if (!Array.isArray(arr)) return;
    var existing = new Set(arr.map(function (x) { return x && x.title; }));
    items.forEach(function (it) {
      if (!existing.has(it.title)) arr.push(it);
    });
  }
  addUnique(T.familyCourses, [
  {
    "title": "와이키키 트롤리 핑크라인 (2층 오픈톱 버스 체험)",
      "expTags": ["체험·탈것"],
      "area": "와이키키·시내",
    "stroller": true,
    "indoor": false,
    "badge": "JCB 카드 가족 4명 무료 · 숙소 도보 2분 정류장",
    "hours": "매일 10:00–19:15 (약 15분 간격 · 1바퀴 약 60분)",
    "fee": "만 3세 이상 $6(1일 무제한) · 만 3세 미만 무료 · JCB 제시 시 가족 4명 전원 $0!",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/WAIKIKI_TROLLEY,_PINK_LINE(1)_JCB,.jpg?width=800",
    "imgQuery": "Waikiki Trolley Pink Line double decker open top bus Honolulu",
    "officialUrl": "https://waikikitrolley.com/ko/routes/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waikiki+Trolley+Pink+Line+Twin+Fin+Hotel+Honolulu",
    "review": "렌터카가 있더라도 아이들에게 하와이 2층 오픈톱 버스 체험을 시켜주기에 최고의 가성비 코스입니다. 학회 날 오전 도보 출근 후 오후 힐튼·알라모아나에서 타고 숙소 앞으로 복귀하는 조합이 완벽합니다.",
    "bullets": [
      "💳 JCB 실물 카드 최강 혜택: 탑승 시 기사에게 JCB 로고 카드 제시 + 'Family' 한마디면 본인+성인 1명+만 11세 이하 어린이 2명 = 우리 가족 4명 전원 무료($0)!",
      "💵 현금 $18 바로 탑승 가능!: 정류장에서 트롤리가 오면 탈 때 기사에게 현금 $18($6×3명, 30개월 둘째 무료)을 직접 내고 바로 탈 수 있습니다! 결제 시 기사가 주는 종이 1일권(3장)을 보관하면 당일(19:15까지) 몇 번이든 재승선 무제한!",
      "🪙 현금 결제 핵심 팁 (Exact Change): 기사에게 잔돈이 부족할 수 있으므로 $20 대신 딱 맞게($10+$5+$1×3장 = $18) 준비하세요. 카드 결제를 원하면 공식 홈페이지(waikikitrolley.com) 모바일 구매 후 화면 제시 또는 와이키키 쇼핑 플라자 1층 부스(08–17시) 이용!",
      "📍 숙소 초근접 정류장: 차는 숙소 무료 주차장에 두고 도보 2–3분 거리 트윈 핀 호텔(3번) 또는 힐튼 와이키키 비치(4번)에서 탑승. 2층 맨 앞자리를 노리면 와이키키 쇼핑 플라자(1번, 도보 10분) 출발 추천.",
      "🚌 다른 노선 할인 노하우: 올라인 패스(1+1일 $64/$35)는 공홈 코드 'EXPLORE10' 10% 할인, 단일 노선(블루·레드·그린·옐로우)은 JCB 코드 'JCB10' 10% 할인.",
      "👶 유모차 주의: 무릎에 올릴 크기(60×45×30cm) 이하 접이식만 반입 가능하며 대형 유모차는 거절될 수 있음. 2층 오픈톱은 바람·햇볕 대비 끈 달린 모자·선크림 필수(음식물 반입 금지)."
    ],
    "details": [
      "운행 시작이 오전 10시이므로 오전 8시 30분 학회 출근용으로는 탈 수 없고, 오후 복귀나 낮 시간대 와이키키↔알라모아나 왕복 체험용으로 적합합니다.",
      "차를 가져가야 하는 날이라면 알라모아나 센터 무료 주차장(오전 10시 전후 진입 권장)에 대고 10번 정류장에서 1바퀴(약 60분) 순환 체험 후 쇼핑·장보기를 묶는 방법도 좋습니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/WAIKIKI_TROLLEY,_PINK_LINE(1)_JCB,.jpg?width=800",
        "cap": "와이키키 트롤리 핑크라인 2층 오픈톱 버스 (JCB 무료 탑승)"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/WAIKIKI_TROLLEY,_PINK_LINE(2),.jpg?width=800",
        "cap": "칼라카우아 거리를 달리는 핑크라인 트롤리"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Trolley_(3).jpg?width=800",
        "cap": "와이키키 클래식 개방형 트롤리 외관"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Hawaiian_Village.jpg?width=800",
        "cap": "핑크라인 주요 경유지 힐튼 하와이안 빌리지·알라모아나 구간"
      }
    ],
    "phrasePacks": [
      "waikiki_trolley"
    ]
  },
  {
    "title": "캐피톨 모던 (하와이 주립 미술관 · 완전 무료)",
      "expTags": ["문화·역사", "무료"],
      "area": "와이키키·시내",
    "stroller": true,
    "indoor": true,
    "badge": "무료 입장 · 다운타운 우천·더위 대피소 · 조각 정원",
    "hours": "월–토 10:00–16:00 (금요일 야간 개장 17:00–21:00 · 일요일 휴관)",
    "fee": "전원 무료 (기부 자율)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/'Old_Hawaii'_by_John_Kelly,_drypoint_etching,_Hawaii_State_Art_Museum.JPG?width=800",
    "imgQuery": "Capitol Modern Hawaii State Art Museum Honolulu No 1 Capitol District",
    "officialUrl": "https://www.capitolmodern.org/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Capitol+Modern+250+S+Hotel+St+Honolulu",
    "review": "이올라니 궁전·호놀룰루 시청(시티 라이트) 바로 길 건너편에 있는 완전 무료 주립 미술관입니다. 에어컨이 시원하고 엘리베이터·화장실·조각 정원이 쾌적해 다운타운 산책 중 아이들과 쉬어가기 딱 좋습니다.",
    "bullets": [
      "🎟️ 4인 가족 완전 무료: 하와이 로컬 현대미술·조각·공예 전시를 예약 없이 무료로 관람.",
      "👶 유모차·더위 대피 최적: 1층 야외 조각 정원과 2층 실내 갤러리가 엘리베이터로 연결되어 유모차 이동이 매우 편함.",
      "🎄 시티 라이트 연계 동선: 오후 3시경 다운타운 역사 지구 + 캐피톨 모던 관람 후 해 질 녘 호놀룰루 시청 크리스마스 조명으로 도보 5분 이동!"
    ],
    "details": [
      "주소: 250 S Hotel St, Honolulu (No. 1 Capitol District Building 2층). 주차는 인근 Aliʻi Place 또는 시청 지하 공영주차장 이용.",
      "매월 첫째·셋째 금요일 저녁에는 무료 라이브 음악·가족 체험 이벤트가 열립니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/'Old_Hawaii'_by_John_Kelly,_drypoint_etching,_Hawaii_State_Art_Museum.JPG?width=800",
        "cap": "하와이 주립 미술관(캐피톨 모던) 대표 소장 판화"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/'Banyan_-_Study',_etching_by_--Huc-Mazelet_Luquiens--,_1922,_--Hawaii_State_Art_Museum--.JPG?width=800",
        "cap": "하와이 반얀트리 에칭 소장품"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hala_brushes_(pandanus_keys),_Hawaii_State_Art_Museum.JPG?width=800",
        "cap": "하와이 전통 공예 전시품"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kahelelani_(Niihau)_shell_lei,_Hawaii_State_Art_Museum_I.JPG?width=800",
        "cap": "니하우 셸 레이 전시"
      }
    ],
    "phrasePacks": [
      "homa_free"
    ]
  },
  {
      "title": "12월 겨울 혹등고래 관찰 크루즈 후보 4선 (실제 운항 확인)",
      "expTags": [
          "동물·바다",
          "체험·탈것"
      ],
      "area": "와이키키·시내",
      "stroller": false,
      "indoor": false,
      "badge": "12월 실제 운항 검증 · 미목격 시 무료 재탑승 · Star of Honolulu 12월 미운항",
      "hours": "12/15–26 일정 중 운항 (오전 08:00 / 낮 11:30 / 오후 15:00·16:30)",
      "fee": "Pink Sails $47(선셋 $57) · Holokai $50/$30 · Majestic(12/26) $79/$39.50 · Hawaii Nautical $99.95~",
      "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Humpback_whale_tail_flukes_off_the_coast_coast_of_Maui%2C_Hawaii.jpg/960px-Humpback_whale_tail_flukes_off_the_coast_coast_of_Maui%2C_Hawaii.jpg",
      "imgQuery": "Oahu Waikiki humpback whale watching catamaran cruise December",
      "officialUrl": "https://www.pinksailswaikiki.com/tours-cruise-packages/whale-watching",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pink+Sails+Waikiki+1+Holomoana+St+Honolulu",
      "spotCardsTitle": "⛵ 12월 실제 운항 크루즈 후보 4선 · 선착장·주차장 & 예약",
      "spotCards": [
          {
              "rank": "후보 1",
              "name": "Pink Sails Waikiki (가성비 1위)",
              "tags": [
                  "12/15–4/15 운항",
                  "만 3세 이하 무료",
                  "무료 재탑승 보장"
              ],
              "desc": "65ft 2층 파워 카타마란(스낵 포함). 12월 시즌 초반 부담 없이 타기 가장 좋은 가성비 1위 선사입니다.",
              "price": "주간(2시간) 4세 이상 $47 / 선셋(16:30–일몰) $57 / 만 3세 이하 무료",
              "parking": "알라와이 보트 하버 (1 Holomoana St · 선착장 바로 옆 공영 주차 $1/시간 · 숙소에서 트롤리/도보 가능)",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pink+Sails+Waikiki+1+Holomoana+St+Honolulu+HI",
              "mapLabel": "📍 선착장·주차장 (동일) ↗",
              "officialUrl": "https://www.pinksailswaikiki.com/tours-cruise-packages/whale-watching"
          },
          {
              "rank": "후보 2",
              "name": "Majestic by Atlantis Cruises (대형선 · 유모차 OK)",
              "tags": [
                  "12/26(토) 단 하루 가능",
                  "150ft 대형선",
                  "유모차 OK",
                  "무료 재탑승"
              ],
              "desc": "Seakeeper 흔들림 방지 장치와 실내 냉방 라운지를 갖춘 3층 대형 크루즈선. 우리 일정 중 12/26(토) 개막일에 딱 하루 탑승 가능합니다.",
              "price": "성인 $79 / 소아(3–12세) $39.50 / 만 2세 이하 무료 (11:30–14:00, 2.5시간)",
              "parking": "Pier 6 승선 · 주차는 Harbor Square Garage(700 Richards St · 주말 종일 $5, 도보 5분) 또는 Piers 5–6 유료 주차",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Aloha+Tower+Marketplace+Pier+6+301+Aloha+Tower+Dr+Honolulu+HI",
              "mapLabel": "📍 Pier 6 선착장 ↗",
              "extraMaps": [
                  {
                      "label": "🅿️ Harbor Square 주차장($5) ↗",
                      "url": "https://www.google.com/maps/search/?api=1&query=Harbor+Square+Parking+700+Richards+St+Honolulu+HI"
                  }
              ],
              "officialUrl": "https://www.majestichawaii.com/whalewatch"
          },
          {
              "rank": "후보 3",
              "name": "Hawaii Nautical (힐튼 선착장 바로 출발)",
              "tags": [
                  "12월–4월 운항",
                  "부두 승선(안 젖음)",
                  "음료 무료",
                  "1회 무료 재탑승"
              ],
              "desc": "65ft 럭셔리 카타마란 Spirit of Aloha 2. 힐튼 선착장에서 부두로 편하게 승선하며 토요일 오전 8시는 베이글·아이스커피가 포함됩니다.",
              "price": "성인 $99.95~ / 어린이 $69.95~ / 만 3세 이하 무료 (08:00 2시간 · 15:00 1.5시간)",
              "parking": "Port Hilton (252 Paoa Pl) 승선 · 차량 이용 시 Hale Koa Parking Garage(도보 5분) 또는 알라와이 하버 주차",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Port+Hilton+252+Paoa+Pl+Honolulu+HI",
              "mapLabel": "📍 Port Hilton 선착장 ↗",
              "extraMaps": [
                  {
                      "label": "🅿️ 할레코아 주차장 ↗",
                      "url": "https://www.google.com/maps/search/?api=1&query=Hale+Koa+Parking+Garage+Honolulu+HI"
                  }
              ],
              "officialUrl": "https://hawaiinautical.com/oahu/waikiki/waikiki-deluxe-whale-watch-sail/"
          },
          {
              "rank": "후보 4",
              "name": "Holokai Catamaran & 서부 Ocean Joy",
              "tags": [
                  "12/1–3/31 운항",
                  "만 3세 이하 무료",
                  "비치 승선 젖음 주의"
              ],
              "desc": "Holokai는 와이키키 비치(아웃리거 리프 앞)에서 매일 15:00 출발(오픈바·재탑승 보장, 단 맨발 승선으로 젖음). 아울라니 날 연계 시 서부 코올리나 출발 Ocean Joy(식사 포함)도 가능합니다.",
              "price": "Holokai 성인 $50 / 소아 $30 / 만 3세 이하 무료 (15:00–16:30)",
              "parking": "Holokai: Outrigger Reef(도보/트롤리 추천) / Ocean Joy: Ko Olina Marina(마리나 유료 주차장 바로 앞)",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Holokai+Catamaran+2169+Kalia+Rd+Honolulu+HI",
              "mapLabel": "📍 Holokai 체크인 ↗",
              "extraMaps": [
                  {
                      "label": "📍 코올리나 마리나 (주차 동일) ↗",
                      "url": "https://www.google.com/maps/search/?api=1&query=Ko+Olina+Marina+92-100+Waipahe+Pl+Kapolei+HI"
                  }
              ],
              "officialUrl": "https://www.sailholokai.com/adventures-cruises/whale-watching-sail/"
          }
      ],
      "bullets": [
          "🚫 미운항 주의: Star of Honolulu 고래 크루즈는 2027년 1월 2일–3월 20일만 운항하므로 12월 일정에는 탈 수 없습니다.",
          "🎯 12월 현실 조언: 시즌 초반이라 복불복 성격이 있습니다. 12/20 거북이 투어 배를 이미 타므로, 여유가 남을 때 후반부(12/24–26)에 Pink Sails($47) 정도만 가볍게 결정하는 편을 추천합니다."
      ],
      "details": [
          "준비물: 바닷바람이 쌀쌀할 수 있어 아이들 얇은 바람막이, 선크림, 어른용 멀미약(출발 30분 전 복용)을 챙기세요."
      ],
      "review": "실제 공식 사이트에서 2026년 12월 운항이 확인된 4개 선사만 추렸습니다. 재탑승이 어려운 일정이라면 무리하게 예약하기보다 무료 육지 스팟 6선 도전을 먼저 추천합니다.",
      "gallery": [
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Humpback_whale_tail_flukes_off_the_coast_coast_of_Maui%2C_Hawaii.jpg/960px-Humpback_whale_tail_flukes_off_the_coast_coast_of_Maui%2C_Hawaii.jpg",
              "cap": "겨울 하와이 바다를 찾는 북태평양 혹등고래 꼬리지느러미"
          },
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/HIHWNMS_-_Humpback_Whale_%2828354953931%29.jpg/960px-HIHWNMS_-_Humpback_Whale_%2828354953931%29.jpg",
              "cap": "수면 위로 힘차게 도약하는 혹등고래 (브리칭)"
          },
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Diamond_Head.jpg/960px-Diamond_Head.jpg",
              "cap": "와이키키 앞바다 카타마란에서 바라보는 다이아몬드 헤드 전경"
          },
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Whale_tail_%282347257666%29.jpg/960px-Whale_tail_%282347257666%29.jpg",
              "cap": "12월 하순(12/22–26) 배치 시 조우 확률 상승 · 미목격 재탑승 보장 활용"
          }
      ],
      "phrasePacks": [
          "whale_watch"
      ]
  },
  {
      "title": "무료 육지 혹등고래 관찰 명소 6선 (실제 후기·성공 팁)",
      "expTags": [
          "동물·바다",
          "자연·전망",
          "무료"
      ],
      "area": "동부·카일루아",
      "stroller": true,
      "indoor": false,
      "quickStop": true,
      "badge": "전 구간 무료 · 뱃멀미·비용 ZERO · 주차장/위치 지도 · 상세 연계",
      "hours": "마카푸우 트레일 07:00–18:45 · 도로변 전망대 24시간 (오전 07–10시 추천)",
      "fee": "입장·주차 전 구간 무료 (쌍안경·편광 선글라스 지참 추천)",
      "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/View_from_makapu%E2%80%99u_lighthouse_point.jpg/960px-View_from_makapu%E2%80%99u_lighthouse_point.jpg",
      "imgQuery": "Makapuu Point Lighthouse Trail Lanai Lookout Oahu shore whale watching",
      "officialUrl": "https://dlnr.hawaii.gov/dsp/hiking/oahu/makapuu-point-lighthouse-trail/",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Makapuu+Point+Lighthouse+Trail+Parking+Lot+Honolulu",
      "spotCardsTitle": "🐋 무료 관찰 스팟 6선 · 주차장/위치 지도 & 상세페이지",
      "spotCards": [
          {
              "rank": "1위",
              "name": "마카푸우 등대 트레일 (2번째 전망대)",
              "tags": [
                  "오아후 육지 1위",
                  "유모차 OK",
                  "주차장→전망대 도보 1.6km"
              ],
              "desc": "오아후 최고 높이 해안 절벽 아래 깊은 카이위 해협이 지나 실제 혹등고래 목격 후기 최다! 고래 안내판이 설치된 2번째 전망대가 핵심 포인트입니다(왕복 3.2km 아스팔트 포장 · 그늘·화장실 없음).",
              "parking": "Makapuʻu Point Lighthouse Trail Parking Lot (무료 전용 주차장 · 오전 9시 전 도착 권장, 이후 만차 잦음)",
              "bestTime": "일출 직후–오전 10시(잔잔한 바다) 또는 정오(편광 선글라스 착용 시 수중 윤곽 포착)",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Makapuu+Point+Lighthouse+Trail+Parking+Lot+Honolulu+HI",
              "mapLabel": "🅿️ 트레일 주차장 지도 ↗",
              "extraMaps": [
                  {
                      "label": "📍 2번째 고래 전망대 위치 ↗",
                      "url": "https://www.google.com/maps/search/?api=1&query=Makapuu+Point+Lighthouse+Overlook+Honolulu+HI"
                  }
              ],
              "detailTitle": "마카푸우 등대 트레일",
              "detailLabel": "📖 마카푸우 트레일 상세 →"
          },
          {
              "rank": "2위",
              "name": "라나이 룩아웃 (Lānaʻi Lookout)",
              "tags": [
                  "하이킹 0분",
                  "주차장=전망대 동일",
                  "유모차 가족 최강"
              ],
              "desc": "하나우마 베이 지나 72번 도로변 무료 전망대. 걷지 않고 차에서 내려 15분만 수평선을 봐도 혹등고래 물기둥 목격 후기가 많은 유아 동반 최강 스팟입니다.",
              "parking": "Lānaʻi Lookout Parking Lot (8102 Kalanianaʻole Hwy · 주차장 바로 앞이 전망대 · 무료 단기 정차)",
              "bestTime": "오전 8–11시 (12/23 씨라이프 파크 이동 길에 바로 경유 추천)",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Lanai+Lookout+8102+Kalanianaole+Hwy+Honolulu+HI",
              "mapLabel": "📍 라나이 룩아웃 (주차장 동일) ↗",
              "detailTitle": "72번 동부 해안 전망대 (할로나 블로우홀 · 샌디 비치)",
              "detailLabel": "📖 72번 동부 전망대 상세 →"
          },
          {
              "rank": "3위",
              "name": "할로나 블로우홀 전망대 (Hālona Blowhole)",
              "tags": [
                  "하이킹 0분",
                  "주차장=전망대 동일",
                  "42면 무료 주차"
              ],
              "desc": "라나이 룩아웃에서 차로 2분 거리. 용암 분수(블로우홀)와 카이위 해협을 지나는 혹등고래 물기둥을 한자리에서 함께 볼 수 있습니다.",
              "parking": "Hālona Blowhole Lookout Parking (Kalanianaʻole Hwy · 42면 무료 주차장 바로 앞 전망대 · 차 안 귀중품 금지)",
              "bestTime": "오전 8–11시 (파도 칠 때 블로우홀 + 고래 동시 관람)",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Halona+Blowhole+Lookout+Parking+Honolulu+HI",
              "mapLabel": "📍 할로나 블로우홀 (주차장 동일) ↗",
              "detailTitle": "72번 동부 해안 전망대 (할로나 블로우홀 · 샌디 비치)",
              "detailLabel": "📖 할로나 블로우홀 상세 →"
          },
          {
              "rank": "4위",
              "name": "마카푸우 포인트 도로변 전망대 (Scenic Overlook)",
              "tags": [
                  "하이킹 0분",
                  "주차장=전망대 동일",
                  "씨라이프 파크 바로 앞"
              ],
              "desc": "트레일을 걷지 않고 도로변 전망대 주차장에서 바로 토끼섬(Manana Island) 앞바다 수평선을 관찰합니다. 12/23 씨라이프 파크 직전·직후 10분 정차 최적!",
              "parking": "Makapuʻu Point Lookout (Kalanianaʻole Hwy · 도로변 소규모 무료 전망 주차장 바로 앞)",
              "bestTime": "오전 9–11시 (12/23 씨라이프 파크 동선 연계)",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Makapuu+Lookout+Kalanianaole+Hwy+Waimanalo+HI",
              "mapLabel": "📍 도로변 전망대 (주차장 동일) ↗",
              "detailTitle": "마카푸우 포인트 도로변 전망대 (Makapuʻu Lookout)",
              "detailLabel": "📖 도로변 전망대 상세 →"
          },
          {
              "rank": "5위",
              "name": "다이아몬드 헤드 로드 전망대 (Amelia Earhart)",
              "tags": [
                  "숙소 차 5분",
                  "주차장=전망대 동일",
                  "선셋 명소"
              ],
              "desc": "숙소(애스턴 선셋)에서 가장 가까운 무료 혹등고래 스팟. 서퍼들과 석양을 보며 수평선 물기둥 목격 후기가 꾸준히 올라옵니다.",
              "parking": "Diamond Head Beach Lookout / Amelia Earhart Monument (Diamond Head Rd 도로변 무료 노상 주차 바로 앞)",
              "bestTime": "오전 7–9시 또는 일몰 17:00–18:00",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diamond+Head+Beach+Lookout+Diamond+Head+Rd+Honolulu+HI",
              "mapLabel": "📍 다이아몬드헤드 전망대 (주차 동일) ↗",
              "detailTitle": "다이아몬드 헤드 비치 전망대 & 카할라 호텔 돌고래 라군",
              "detailLabel": "📖 다이아몬드헤드 전망대 상세 →"
          },
          {
              "rank": "6위",
              "name": "노스쇼어(선셋·라이에) & 스피팅 케이브",
              "tags": [
                  "겨울 이동 통로",
                  "무료",
                  "스피팅케이브 난간 없음 주의"
              ],
              "desc": "노스쇼어 심해가 겨울 혹등고래 이동 통로라 빅웨이브 구경 중 수평선에서 자주 포착됩니다. 스피팅 케이브(포트락)도 수심이 깊어 잘 보이나 주차 후 도보 3–5분 진입·절벽 난간 없음(아이 반드시 멀리서 안고 관람!).",
              "parking": "선셋 비치 무료 주차장(동일) / 라이에 포인트 소형 무료 주차장(동일) / 스피팅 케이브(Lumahai St 노상 주차 후 도보 3–5분)",
              "bestTime": "12/22 PCC·노스쇼어 드라이브 중 오전–낮 시간대",
              "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sunset+Beach+Park+Parking+Haleiwa+HI",
              "mapLabel": "📍 선셋 비치 (주차 동일) ↗",
              "extraMaps": [
                  {
                      "label": "📍 라이에 포인트 (주차 동일) ↗",
                      "url": "https://www.google.com/maps/search/?api=1&query=Laie+Point+State+Wayside+Laie+HI"
                  },
                  {
                      "label": "🅿️ 스피팅케이브 주차(Lumahai St) ↗",
                      "url": "https://www.google.com/maps/search/?api=1&query=Lumahai+St+Portlock+Honolulu+HI"
                  },
                  {
                      "label": "📍 스피팅케이브 절벽 위치 ↗",
                      "url": "https://www.google.com/maps/search/?api=1&query=Spitting+Cave+Honolulu+HI"
                  }
              ],
              "extraDetails": [
                  {
                      "label": "📖 노스쇼어 빅웨이브 상세 →",
                      "title": "라니아케아 거북이 비치 & 노스쇼어 겨울 빅웨이브"
                  },
                  {
                      "label": "📖 라이에 포인트 상세 →",
                      "title": "라이에 포인트 주립 전망대 (Lāʻie Point)"
                  },
                  {
                      "label": "📖 스피팅 케이브 상세 →",
                      "title": "차이나 월스 & 스피팅 케이브 (포트락 절벽 다이빙)"
                  }
              ]
          }
      ],
      "bullets": [
          "🐋 생태·시간대 핵심: 어미·새끼 혹등고래는 아침에 얕은 연안에 머물다 낮에 선박을 피해 깊은 바다로 이동합니다. 무역풍이 약한 오전 07:00–10:30이 최고입니다.",
          "💨 풍속 10 mph 법칙: 풍속 13–18 mph 이상(보퍼트 4+)이면 흰 파도 거품(whitecaps) 때문에 탐지율이 급감합니다. 풍속 10 mph 이하 잔잔한 오전이 황금 조건!",
          "⏱️ 15분 관찰 법칙: 성체 혹등고래는 10–15분 잠수 후 3–4m 수직 물기둥(spout)을 뿜습니다. 한 자리에서 최소 15분 천천히 수평선을 스캔하세요.",
          "📱 쌍안경 없어도 OK: 고래는 맨눈으로 물기둥을 먼저 찾는 게 훨씬 빠릅니다! 발견 후 스마트폰 5–10배 줌 + 편광 선글라스로 확대하세요(현지 월마트·타겟 $10–$20 소형 8x21 쌍안경 구매도 가능).",
          "🚗 12/23 황금 동선: 씨라이프 파크 이동 길(72번 도로)에 라나이 룩아웃 → 할로나 블로우홀 → 마카푸우 전망대 순으로 10–15분씩 들르면 무료 고래 투어가 완성됩니다."
      ],
      "details": [
          "예보 재확인 팁: 12/20(일) 저녁쯤 현지 날씨 앱에서 12/22–26 중 오전 풍속 10 mph 이하인 날을 최종 확인하세요.",
          "확률 참고: 12월 오아후 육지 관찰은 공식 통계가 없어 NOAA 시즌 밀도·보퍼트 1–2 탐지 조건·15–30분 스캔 기준의 경험적 추정치입니다.",
          "안전 수칙: 12월 동부·북부 해안은 겨울 너울 파도가 크므로 절벽 끝·마카푸우 타이드풀 폐쇄 구역으로 절대 내려가지 마세요.",
          "차량 보안: 할로나 블로우홀·라나이 룩아웃·선셋 비치 주차장에서는 트렁크 포함 차 안에 가방·귀중품을 절대 남기지 마세요."
      ],
      "review": "12월은 고래 시즌 초반이라 비싼 배를 타기 부담스러울 때, 뱃멀미·비용 ZERO로 도전하기 가장 좋은 실제 목격 검증 무료 스팟 6곳입니다. 특히 12/23 씨라이프 파크 동선(72번 도로)과 완벽하게 겹칩니다.",
      "gallery": [
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/View_from_makapu%E2%80%99u_lighthouse_point.jpg/960px-View_from_makapu%E2%80%99u_lighthouse_point.jpg",
              "cap": "오아후 육지 고래 관찰 1위 · 마카푸우 등대 트레일 전망"
          },
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/HI_Oahu_Lanai_Lookout2.jpg/960px-HI_Oahu_Lanai_Lookout2.jpg",
              "cap": "하이킹 없이 차 바로 앞 · 라나이 룩아웃(카이위 해협 조망)"
          },
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/HI_Oahu_Halona_Blowhole_Lookout1.jpg/960px-HI_Oahu_Halona_Blowhole_Lookout1.jpg",
              "cap": "72번 해안도로 42면 무료 주차 · 할로나 블로우홀 전망대"
          },
          {
              "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Humpback_whale_tail_flukes_off_the_coast_coast_of_Maui%2C_Hawaii.jpg/960px-Humpback_whale_tail_flukes_off_the_coast_coast_of_Maui%2C_Hawaii.jpg",
              "cap": "바람 약한 오전 15분 스캔 + 쌍안경으로 물기둥·꼬리 포착"
          }
      ],
      "table": {
          "title": "📅 12/15–26 날씨·풍속 기준 추천 관찰일 & 추정 확률 (12/10 예보)",
          "headers": [
              "날짜 · 추천 시간",
              "예보 날씨 · 풍속",
              "추천 위치 & 추정 확률"
          ],
          "rows": [
              [
                  "🌟 1순위 · 12/23(수) 07:30–10:00",
                  "맑음(강수 4%) · 5 mph 초약풍",
                  "72번 동부(라나이·할로나·마카푸우) · 합산 약 60–75% (씨라이프 동선)"
              ],
              [
                  "🥈 2순위 · 12/22(화) 08:30–10:30",
                  "맑음(강수 7%) · 6 mph 초약풍",
                  "노스쇼어(라이에 포인트·선셋 비치) · 약 30–45% (PCC 동선)"
              ],
              [
                  "🥉 3순위 · 12/19(토) 07:30–09:30",
                  "대체로 맑음 · 6 mph 초약풍",
                  "다이아몬드헤드 로드 전망대 또는 72번 동부 · 약 25–40%"
              ],
              [
                  "🟢 후반부 · 12/24(목)–26(토)",
                  "14일 예보 외 · 고래 밀도 최고치",
                  "12/20 저녁 현지 풍속 10 mph 이하 오전 확인 시 50–70% 기대"
              ],
              [
                  "❌ 비추천 · 12/15–18 / 20–21",
                  "강풍 16–25 mph · 소나기/파도",
                  "흰 파도 거품 심해 육지 관찰 어려움 (학회·실내/투어 일정 집중)"
              ]
          ]
      }
  },
  {
    "title": "아울라니 디즈니 캐릭터 조식(마카히키) & 미키 쉐이브 아이스",
      "expTags": ["체험·탈것"],
      "area": "중부·서부",
    "stroller": true,
    "indoor": true,
    "badge": "미키·미니·스티치 포토 · 비투숙객 예약 가능 · 5·2세 최애",
    "hours": "마카히키 캐릭터 조식 매일 07:00–11:00 / 파파루아 쉐이브 아이스 11:00–17:00",
    "fee": "캐릭터 조식 성인 약 $55 / 어린이(3–9세) 약 $32 / 만 2세 무료 · 쉐이브 아이스 약 $6–$8",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016_Aulani_01.JPG?width=800",
    "imgQuery": "Aulani Disney Resort Makahiki character breakfast Mickey shave ice Ko Olina",
    "officialUrl": "https://www.disneyaulani.com/dining/table-service/makahiki-restaurant/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Aulani+Disney+Resort+92-1185+Aliinui+Dr+Kapolei",
    "review": "코올리나 아울라니에 숙박하지 않아도 공식 앱·웹으로 마카히키 캐릭터 조식을 예약해 미키·미니·구피·스티치와 사진 찍고, 식사 후 미키 귀 모양 쉐이브 아이스와 코올리나 잔잔한 라군 물놀이를 즐길 수 있습니다.",
    "bullets": [
      "🐭 캐릭터 포토타임: 입구에서 미키와 웰컴 포토를 찍고 식사 중 미니·플루토·스티치 등이 테이블로 찾아와 만 5세·2세 아이들이 열광합니다.",
      "🍧 파파루아(Pāpālua) 미키 쉐이브 아이스: 수영장 구역 밖 산책로에서도 비투숙객 구매 가능! 미키 귀 토핑 추가 필수.",
      "🅿️ 비투숙객 주차 팁: 마카히키 식사 금액($50 이상) 충족 시 최대 4시간 무료 주차 밸리데이션 제공(예약 확인 필수). 무료 주차 시 코올리나 라군 4번 공영주차장도 활용 가능.",
      "🛍️ 칼레파스 스토어(Kālepa's Store): 하와이 아울라니 한정 올루멜(ʻOlu Mel) 거북이 인형과 더피 굿즈 쇼핑 성지!"
    ],
    "details": [
      "캐릭터 조식은 방문 30일 전 오픈과 동시에 빠르게 마감되므로, 아울라니 공식 사이트에서 수시로 취소표를 확인하면 12월에도 잡을 수 있습니다.",
      "코올리나 라군 1–4번 해변은 비투숙객도 무료 이용 가능하며 방파제 덕에 파도가 거의 없어 영유아 물놀이에 최상입니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/2016_Aulani_01.JPG?width=800",
        "cap": "디즈니 아울라니 리조트 메인 건물 및 열대 정원"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_view_of_Disneys_Aulani_resort_and_Ko_Olina_Lagoon.jpg?width=800",
        "cap": "아울라니 리조트와 잔잔한 코올리나 라군 항공 전경"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Aulani,_a_Disney_Resort_%26_Spa_by_Anthony_Quintano.jpg?width=800",
        "cap": "아울라니 리조트 석양 전경"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/2016_Aulani_02.JPG?width=800",
        "cap": "아울라니 리조트 로비·산책로 분위기"
      }
    ],
    "phrasePacks": [
      "aulani_disney"
    ]
  }
]);
  addUnique(T.events, [
  {
    "title": "카카아코 파머스 마켓 (토요일 08:00–12:00 · 12/19 · 12/26)",
    "stroller": true,
    "indoor": false,
    "badge": "토요일 오전 한정 · 워드 빌리지 무료 주차 · 유모차 쾌적",
    "hours": "매주 토요일 08:00–12:00 (여행 중 12/19 · 12/26 단 2회!)",
    "fee": "입장·주차 무료 (먹거리 $5–$15)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/SALT_at_Our_Kakaako_Venue,_Honolulu,_Oahu,_Hawaii.jpg?width=800",
    "imgQuery": "Kakaako Farmers Market Ward Village Honolulu Saturday morning",
    "officialUrl": "https://www.farmloversmarkets.com/kakaako-farmers-market",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kakaako+Farmers+Market+919+Ala+Moana+Blvd+Honolulu",
    "review": "요즘 현지인과 가족 여행객 모두 KCC보다 주차·분위기·유모차 이동성이 좋다고 꼽는 오아후 최고 인기 토요 마켓입니다. 12/26(토) 오전 마켓 구경 후 12:45 비숍 박물관으로 이어가는 동선이 완벽합니다.",
    "bullets": [
      "🅿️ KCC보다 압도적으로 편한 주차: 바로 옆 워드 빌리지(Ward Village) 대형 주차장 무료 이용 가능!",
      "🥐 필수 먹거리: 오모스비(수제 주먹밥)·딘앤델루카 팝업·신선한 애플바나나/파파야·로컬 코나 아이스커피·마카다미아 허니.",
      "👶 유모차·화장실 쾌적: 아스팔트 평지에 통로가 넓고 바로 옆 홀푸즈 마켓·빅토리아 워드 파크 잔디 놀이터와 연결돼 아이 컨디션 관리에 최고입니다."
    ],
    "details": [
      "위치: 919 Ala Moana Blvd (워드 빌리지 마우카/마카이 양쪽 구역에 100여 개 로컬 부스 운영).",
      "인기 베이커리·오모스비는 오전 10시 전에 품절되므로 08:30–09:30 도착을 추천합니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/SALT_at_Our_Kakaako_Venue,_Honolulu,_Oahu,_Hawaii.jpg?width=800",
        "cap": "카카아코·워드 빌리지 감각적인 로컬 거리"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kakaako_Waterfront,_Honolulu,_Hawaii.jpg?width=800",
        "cap": "카카아코 해안 및 도심 전경"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ae'o,_another_tower_nearing_completion,_Kakaako,_Honolulu,_Hawaii.jpg?width=800",
        "cap": "홀푸즈 마켓이 있는 워드 빌리지 중심가"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/801_South_Towers_and_Keola_Lai_from_Kawaiaha%CA%BBo_Church,_Kakaako,_Honolulu,_HI.jpg?width=800",
        "cap": "카카아코 스카이라인"
      }
    ],
    "phrasePacks": [
      "mart_poke"
    ]
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V114_EXPLORE_ADDITIONS_END */
/* ALOHA_V129_EXPLORE_TIERS_AND_ADDITIONS_START */
(function () {
  if (typeof window === 'undefined' || !window.TIPS_DATA) return;
  const T = window.TIPS_DATA;

  // 1) 신규 해변 추가: 쿠일리마 코브 (12월 노스쇼어 유일 유아 안전 라군)
  if (Array.isArray(T.beaches) && !T.beaches.some((b) => b.id === 'beach_kuilima')) {
    T.beaches.push({
  "id": "beach_kuilima",
  "name": "쿠일리마 코브 (터틀베이)",
  "en": "Kuilima Cove (Turtle Bay)",
  "area": "노스쇼어",
  "fame": "★★★★☆",
  "fameScore": 4.3,
  "fameNote": "12월 겨울에도 유아 입수 가능한 노스쇼어 유일 보호 라군",
  "decSafety": "안전 (암초 보호 · 부표 안쪽)",
  "decLevel": "safe",
  "kidFit": "최상",
  "price": "입장 무료 · 리조트 북쪽 끝 공용 무료 주차 약 20–30면(만차 시 유료)",
  "pros": [
    "외곽 암초가 겨울 북쪽 너울을 차단해 12월 노스쇼어에서 유일하게 만 5세·2세 입수·스노클링 가능",
    "완만한 모래 바닥 진입로와 공용 화장실·야외 민물 샤워기 구비",
    "리츠칼튼 터틀베이 리조트 인접으로 식사·카페·휴식 연계 편리"
  ],
  "cons": [
    "무료 공용 주차(Beach Access)가 약 20–30면으로 적어 주말·연휴 오전 조기 만차",
    "카운티 라이프가드 미상주 — 대형 너울 시 좌측 수로(channel) 해류 주의, 부표 안쪽에서만 활동 필수"
  ],
  "features": "겨울 노스쇼어 유일 안전 라군 · 초급 스노클링·열대어 · 화장실·샤워 · 무료 공용 주차(협소)",
  "facilities": "공용 화장실 · 야외 민물 샤워기 · 리조트 내 레스토랑·상점 도보 인접",
  "lat": 21.706,
  "lng": -157.9982,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kuilima_Cove_Sunrise_(174126043).jpeg?width=800",
  "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kuilima+Cove+Turtle+Bay+Oahu",
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kuilima_Cove_Sunrise_(174126043).jpeg?width=800",
      "cap": "외곽 암초가 파도를 막아주는 쿠일리마 코브 전경"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Turtle_Bay_Resort_%283971016828%29.jpg?width=800",
      "cap": "쿠일리마 코브 바로 옆 터틀베이 리조트 해안"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/A_Sea_Turtle_in_Hawaii.jpg?width=800",
      "cap": "맑은 날 코브 안에서 만날 수 있는 하와이 바다거북(10ft 거리 유지)"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_swimming,_Hawaii.jpg?width=800",
      "cap": "완만한 모래 바닥과 얕은 스노클링 구역"
    }
  ]
});
  }

  // 2) 신규 가족 코스 2곳 추가 (키즈 시티 어드벤처 신점 / 아틀란티스 잠수함 주의 참고용)
  if (Array.isArray(T.familyCourses)) {
    const addFC = [
  {
    "title": "키즈 시티 어드벤처 호놀룰루 (알라모아나 신점)",
    "area": "와이키키·시내",
    "expTags": [
      "체험·탈것",
      "실내"
    ],
    "stroller": true,
    "indoor": true,
    "quickStop": false,
    "badge": "2026 가을 알라모아나 확장 이전 · 무료 주차 · 우천 대피",
    "hours": "월–목 10:00–20:00 · 금 10:00–21:00 · 토 09:00–21:00 · 일 09:00–20:00",
    "fee": "만 1–13세 1시간 $24 / 2시간 $30 · 성인 $8 · 만 3세 이상 전용 그립양말 $3 (2세는 선택)",
    "familyCost": "우리 가족(4인) 2시간 예상: 약 $85 (어린이 $30×2 + 성인 $8×2 + 양말 $3×3)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Rainy_Day_at_Indoor_Playground.jpg?width=800",
    "officialUrl": "https://www.kidscityhawaii.com/kids-city-adventure",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kids+City+Adventure+Ala+Moana+Center+Honolulu",
    "review": "기존 워드센터 지점이 2026년 6월 폐점하고 가을에 알라모아나 센터 Mauka Wing 2층(Target 옆)으로 42,000+ sq ft 초대형 확장 이전했습니다. 칠드런스 디스커버리 센터 월요일 휴관이나 장시간 우천 시 무료 주차·식사·쇼핑을 한 번에 해결하는 최강 실내 대안입니다.",
    "bullets": [
      "🆕 2026 가을 알라모아나 확장 신점: 1450 Ala Moana Blvd Ste. 1401 (Mauka Wing 2층, Target 인근 주차장 이용 시 바로 연결).",
      "👶 만 5세·2세 동시 만족: 토들러 전용 존부터 대형 미끄럼틀·트램펄린·실내 집라인·카페까지 구비되어 케이키 킹덤과 양대 산맥.",
      "🧦 그립 양말 규정: 만 3세 이상(아빠·엄마·연석)은 전용 그립 양말($3) 필수, 만 2세(연아)는 맨발 또는 그립 양말 선택 가능.",
      "🅿️ 알라모아나 센터 무료 주차 + 마카이 마켓 푸드코트·푸드랜드 장보기와 원스톱 연계 가능."
    ],
    "details": [
      "온라인 사전 예약 시 워크인보다 할인 적용되는 경우가 있으므로 방문 전 공식 사이트(kidscityhawaii.com) 확인 권장.",
      "연휴·크리스마스 주간에는 영업시간 변동 가능성이 있어 출발 전 공식 시간표 체크 권장."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Rainy_Day_at_Indoor_Playground.jpg?width=800",
        "cap": "비 오는 날·무더위 완벽 대피 대형 실내 키즈 놀이터"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Centerstage_at_the_Ala_Mona_Center.jpg?width=800",
        "cap": "2026 가을 확장 이전한 알라모아나 센터 전경"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Center_Stage_(23087254924).jpg?width=800",
        "cap": "알라모아나 센터 무료 주차 및 쇼핑·식사 원스톱 연계"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Beach_Park%2C_Magic_Island%2C_Honolulu.jpg?width=800",
        "cap": "놀이터 전후로 연계하기 좋은 길 건너 알라모아나 비치"
      }
    ]
  },
  {
    "title": "아틀란티스 잠수함 와이키키 (Atlantis Submarines)",
    "area": "와이키키·시내",
    "expTags": [
      "동물·바다",
      "체험·탈것"
    ],
    "stroller": false,
    "indoor": true,
    "quickStop": false,
    "warn": true,
    "badge": "힐튼 출발 유명 잠수함 · 신장 91cm 제한·고비용 주의",
    "hours": "매일 다회 운항 (약 1시간 40분 소요 · 사전 예약 필수)",
    "fee": "성인 약 $155–$175 / 어린이(신장 36인치·91cm 이상) 약 $65–$75",
    "familyCost": "우리 가족(4인) 예상: 약 $420–$480 (단, 30개월 여아 신장 91cm 미만 시 탑승 불가!)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Hawaiian_Village.jpg?width=800",
    "officialUrl": "https://www.atlantisadventures.com/waikiki/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Atlantis+Submarines+Waikiki+Hilton+Hawaiian+Village",
    "review": "힐튼 하와이안 빌리지 선착장에서 출발해 수심 30m 난파선·산호초를 보는 유명 액티비티지만, 안전 규정상 신장 36인치(약 91cm) 이상만 탑승 가능해 만 2세(30개월) 연아 양이 아슬아슬하거나 거부될 수 있고 4인 $420+로 가성비가 낮아 이번 여행에서는 보류를 권장합니다.",
    "bullets": [
      "⚠️ 신장 36인치(91cm) 엄격 제한: 잠수함 내부 사다리를 스스로 오르내려야 하므로 키 미달 시 현장 탑승 불가.",
      "💸 높은 4인 비용: 4인 합산 $420–$480 수준으로, 이미 확정된 거북이 스노클링(12/20)·씨라이프 파크(12/23)·하나우마 베이(12/24)와 해양 체험 중복.",
      "🐠 현실적 대안: 무료 알로힐라니 오셔나리움(도보 5분)이나 와이키키 아쿠아리움($29)이 2세 동반 가성비·만족도 훨씬 우수."
    ],
    "details": [
      "향후 아이들이 모두 만 4–5세 이상(신장 100cm+)이 되었을 때 재방문 코스로 남겨두는 것이 합리적입니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Hawaiian_Village.jpg?width=800",
        "cap": "아틀란티스 잠수함 셔틀 보트 출발지 힐튼 하와이안 빌리지"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/A_Sea_Turtle_in_Hawaii.jpg?width=800",
        "cap": "와이키키 해저 인공 어초 및 바다거북 서식 구역"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_green_sea_turtle_2.jpg?width=800",
        "cap": "하와이 근해 산호초 해양 생물"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_Hawaii.jpg?width=800",
        "cap": "와이키키 해안 전경"
      }
    ]
  }
];
    addFC.forEach((item) => {
      if (!T.familyCourses.some((x) => x.title === item.title)) T.familyCourses.push(item);
    });
  }

  // 3) 엄마+아이 #6 로열 하와이안 센터: 목요일 11:30 무료 케이키 훌라(만 5–10세) 정보 보강
  if (Array.isArray(T.momKids)) {
    const rhc = T.momKids.find((x) => (x.title || '').includes('로열 하와이안 센터'));
    if (rhc && Array.isArray(rhc.bullets) && !rhc.bullets.some((b) => b.includes('케이키 훌라'))) {
      rhc.bullets.push('🌺 목요일 11:30–12:30 무료 케이키 훌라 레슨(만 5–10세 전용 · The Royal Grove · 예약 불가 선착순): 학회 기간 12/17(목) 연석이가 직접 참여하기 딱 좋은 무료 체험! (우쿨렐레·레이 만들기는 만 10세 이상)');
      if (Array.isArray(rhc.details)) {
        rhc.details.push('로열 하와이안 센터 평일 11:30–12:30 무료 문화 클래스: 월 우쿨렐레 / 화 훌라 / 수 라우할라 위빙 / 목 케이키 훌라(만 5–10세) / 금 레이 만들기 (전 클래스 선착순 현장 대기).');
      }
    }
  }

  // 4) 탐험 전 항목 4단계 등급(S/A/B/C) · 3축 점수(가성비/명성/가족적합) · 판정 사유 주입
  const TIER_MAP = {"momKids": {"쿠히오 비치 방파제 (Kuhio Beach)": ["S", 5, 5, 5, "숙소 도보 9분·무료·방파제 안쪽 파도 0에 가까워 5세·2세 물놀이 최상"], "힐튼 듀크 카하나모쿠 라군": ["S", 5, 5, 5, "파도 없는 인공 라군 무료 개방 + 학회장 바로 앞이라 아빠 합류 동선 최고"], "카피올라니 공원 & 와이키키 센터": ["A", 5, 4, 5, "숙소 도보권 무료 대형 잔디·놀이터·그늘 풍부, 일요 무료 밴드 공연"], "알로힐라니 리조트 오셔나리움 (Alohilani Oceanarium)": ["S", 5, 4, 5, "숙소 도보 5분 실내 무료 대형 수족관, 더위·소나기 대피 및 2세 집중력 최고"], "와이키키-카파훌루 공공 도서관 (Waikiki-Kapahulu Library)": ["A", 5, 3, 5, "숙소 도보 10분 완전 무료 에어컨 실내, 어린이 그림책·화장실 쾌적"], "로열 하와이안 센터 · 쉐라톤 모래조각 · 핑크 팰리스 산책": ["A", 5, 5, 4, "무료 모래조각·문화클래스·그늘 산책로, 유모차 이동과 식사 연계 편리"], "하와이 미 육군 박물관 & 포트 드루시 비치 공원": ["A", 5, 4, 4, "무료 실내 박물관(헬기·탱크 전시) + 넓은 공원, 5세 남아 흥미 높음"], "하얏트 리젠시 와이키키 파머스 마켓 & 폭포 아트리움": ["B", 4, 4, 4, "숙소 도보 9분 월·수 오후 마켓, 규모는 아담해 산책 겸 간식 코스로 적합"], "산스 수시 / 카이마나 비치 (Sans Souci Beach)": ["A", 5, 4, 4, "로컬 가족 해변·잔잔한 수심·몽크실 관찰 가능, 단 모래사장 유모차 진입 제한"], "알라모아나 센터 무료 훌라 쇼 & 매직 아일랜드 라군": ["S", 5, 5, 5, "무료 주차·매일 15시 무료 훌라·잔잔한 라군·푸드코트·수유실 원스톱"], "인터내셔널 마켓 플레이스 (무료 훌라 & 반얀트리)": ["A", 5, 4, 5, "숙소 도보 12분 반얀트리·월수금 무료 훌라, 엘리베이터·화장실 매우 쾌적"], "와이키키 비치 워크 무료 훌라 (Kū Haʻaheo)": ["A", 5, 4, 4, "화요일 16:30 무료 공연으로 학회 첫날(12/15) 일정에 딱 맞는 알짜 코스"], "카할라 몰 (Kahala Mall · 실내 우천 대피소)": ["A", 5, 4, 5, "차 10분·2,100면 무료 주차·완전 실내, 비 오는 날 유모차 산책·식사 최적"], "쿠히오 비치 훌라 마운드 무료 석양 훌라 (도보 6분)": ["A", 5, 5, 4, "숙소 도보 6분 토요일 18:30 석양 무료 훌라, 돗자리 피크닉 분위기 최상"], "와이키키 마켓 (Waikiki Market · 도보 8분 로컬 대형 마트)": ["A", 4, 4, 5, "숙소 도보 8분 실내 마트, 포케·유부초밥·과일 조달 및 우천 대피 실용성 최상"], "모아나 서프라이더 반얀트리 코트야드 & 12월 진저브레드 로비": ["B", 5, 4, 4, "숙소 도보 10분 무료 12월 진저브레드 로비 구경, 20–30분 짧은 산책용"]}, "familyCourses": {"거북이 스노클링 (12/20 확정)": ["S", 4, 5, 5, "12/20 확정 핵심 액티비티·숙소 앞 픽업·장비 포함, 하와이 바다거북 체험 최상"], "다이아몬드 헤드 (12/21 확정)": ["S", 5, 5, 4, "12/21 확정 오아후 상징 코스·4인 $25 초가성비(아기띠 필수)"], "폴리네시안 문화센터 + HĀ 쇼 (12/22 확정)": ["S", 4, 5, 5, "12/22 확정 무료 주차·6개 섬 체험 + 저녁 HĀ 쇼, 5세·2세 모두 몰입도 최상"], "씨라이프 파크 (12/23 확정)": ["S", 4, 5, 5, "12/23 확정 돌핀 알로하 체험·동남부 절경, 만 5세·2세 만족도 최상위"], "하와이 칠드런스 디스커버리 센터": ["A", 4, 4, 5, "카카아코 최고 실내 키즈 박물관(4인 $60), 우천·더위 대피 및 5·2세 취향 저격"], "비숍 박물관 (Bishop Museum)": ["S", 5, 5, 5, "숙소 키로 성인1+자녀 전원 무료(4인 $34–39), 화산·공룡·천문관 5세 최애"], "와이키키 아쿠아리움": ["B", 4, 4, 4, "숙소 도보 16분·4인 $29 가성비 좋으나 규모가 아담해 1시간 컷 가벼운 코스"], "포스터 식물원 (Foster Botanical)": ["B", 5, 3, 4, "4인 $10(만 5세 이하 무료) 가성비 우수하나 다운타운 일정 여유 있을 때 선택"], "호놀룰루 동물원 (Honolulu Zoo)": ["S", 4, 5, 5, "숙소 도보 7분·완벽 평지 유모차 코스·4인 $55, 5세·2세 만족도 검증된 필수 코스"], "호오말루히아 식물원": ["S", 5, 5, 5, "입장·주차 무료 + 코올라우 산맥 압도적 절경, 차로 이동하며 사진·피크닉 최상"], "쿠알로아 랜치 (Movie Sites)": ["A", 3, 5, 4, "쥬라기공원 촬영지 명성 최상·전 연령 버스 가능하나 4인 약 $167로 비용 고려 필요"], "하나우마 베이 스노클링": ["S", 5, 5, 4, "만 12세 이하 무료(4인 $53)·12/24 예정 오아후 1티어 스노클링(이틀 전 07시 예약)"], "돌 플랜테이션 (파인애플 기차)": ["B", 3, 5, 4, "유명도 높고 5세가 기차를 좋아하지만 관광지 물가·혼잡도 있어 노스쇼어 경유 시 선택"], "와이메아 밸리 (식물원+폭포)": ["A", 3, 5, 5, "포장 길이라 유모차로 폭포까지 이동 가능·12월 매일 개장(4인 $70)"], "뵤도인 사원 (Byodo-In)": ["A", 4, 5, 4, "코올라우 절벽 배경·종 치기·잉어 먹이주기로 5세·2세 흥미 높음(4인 $38)"], "카일루아 비치 파크": ["S", 5, 5, 5, "입장·주차 무료·에메랄드 백사장·화장실/샤워 완비, 12/25 성탄절 최적 코스"], "마카푸우 등대 트레일": ["S", 5, 5, 5, "무료 포장 트레일(유모차 OK) + 12월 육지 혹등고래 관찰 1순위 명소"], "진주만 국립 기념관": ["B", 5, 5, 2, "역사적 명성·가성비($11) 최상이나 가방 반입 금지·엄숙한 분위기로 2세 동반 피로도 높음"], "호놀룰루 미술관 (Honolulu Museum of Art)": ["B", 5, 4, 3, "숙소 키 혜택(4인 $25)과 실내 쾌적함은 좋으나 만 5세·2세 흥미는 호불호"], "할레이바 타운 (Haleiwa Town)": ["A", 5, 5, 4, "노스쇼어 대표 서핑 마을·무료 산책, 마츠모토·쿠아아이나 맛집 동선 핵심"], "코올리나 라군 4곳 & 아울라니 산책 (Ko Olina)": ["S", 5, 5, 5, "입장·주차 무료·4개 인공 라군 파도 0, 서부 유아 물놀이 1순위"], "72번 동부 해안 전망대 (할로나 블로우홀 · 샌디 비치)": ["A", 5, 5, 4, "입장·주차 무료 15분 컷 동부 해안 절경 + 12월 고래 관찰 스팟"], "한국지도마을 전망대 (하와이 카이 룩아웃)": ["B", 5, 3, 4, "무료 5분 포토스팟, 동부 해안 드라이브 중 지나가다 잠깐 들르는 용도"], "다이아몬드 헤드 비치 전망대 & 카할라 호텔 돌고래 라군": ["A", 5, 5, 5, "등반 없이 절경 + 카할라 호텔 돌고래 무료 관람, 5·2세 만족도·가성비 최상"], "호놀룰루 다운타운 역사 지구 (이올라니 궁전 · 카메하메하)": ["A", 4, 5, 3, "미국 유일 왕궁·동상 무료 외관 산책, 12/24 시청 야경 직전 연계 최적"], "알로하 타워 10층 전망대 & 차이나타운": ["B", 5, 4, 3, "2026.10 재개장 무료 전망대는 매력적이나 차이나타운 치안·혼잡으로 낮 시간 단기 추천"], "카카아코 벽화거리 & SALT 앳 아워 카카아코": ["A", 5, 5, 4, "무료 벽화 산책 + 칠드런스센터 차 3분 연계, 모쿠키친·카페 동선 우수"], "쿠알로아 리저널 파크 & 중국인 모자섬 (Mokoliʻi)": ["A", 5, 4, 5, "무료 주차·넓은 잔디 피크닉·화장실 완비, 북동부 드라이브 휴식 거점 최고"], "트로피컬 팜스 마카다미아 넛 농장 (Tropical Farms)": ["A", 5, 4, 5, "입장·주차·시식 완전 무료, 쿠알로아 차 2분·마카다미아 깨기 체험 아이 호응 좋음"], "라니카이 비치 (Lanikai Beach)": ["C", 3, 5, 2, "세계 최고 백사장이지만 2026.07 주택가 주차 전면 금지·안전요원 없음 → 유아 동반 접근 비효율(카일루아 추천)"], "와이마날로 비치 파크 (Waimanalo Beach Park)": ["B", 5, 4, 3, "무료 주차·소나무 그늘 훌륭하나 12월 겨울 파도 강화로 유아 입수 주의 필요"], "라니아케아 거북이 비치 & 노스쇼어 겨울 빅웨이브": ["A", 5, 5, 4, "12월 겨울 한정 노스쇼어 빅웨이브 장관 + 거북이 무료 관람(입수 금지·관람 전용)"], "탄탈루스 전망대 & 누우아누 팔리 전망대": ["B", 4, 5, 3, "전망은 일품이나 차량 주차 $7·강풍(팔리)·어두운 산길(탄탈루스 야간) 주의 필요"], "마노아 폭포 트레일 & 리온 수목원 (Manoa Falls)": ["C", 4, 4, 2, "12월 우기 진흙길·모기·유모차 불가로 2세 아기띠 등반 피로도 매우 높음(와이메아 밸리 대체 추천)"], "코코 마리나 센터 (Koko Marina Center)": ["B", 5, 3, 5, "하나우마·씨라이프 길목 무료 주차·화장실·코나 브루잉 식사 경유 거점으로 실용적"], "와이켈레 프리미엄 아울렛 (Waikele Premium Outlets)": ["C", 4, 4, 2, "쇼핑 목적 외 관광 재미 낮고 시내에서 차 30분 소요(쇼핑 탭에서 별도 관리 권장)"], "펀치볼 태평양 국립묘지 (Punchbowl Crater)": ["B", 5, 4, 3, "무료·탄탈루스 길목 경유지이나 아이 흥미 요소 적어 드라이브스루 적합"], "스타 오브 호놀룰루 선셋 디너 크루즈 (Star of Honolulu)": ["C", 2, 5, 3, "4인 약 $350–$410 고비용 + 12월 고래 투어 미운항, 유아 저녁 컨디션 대비 가성비 낮음"], "차이나 월스 & 스피팅 케이브 (포트락 절벽 다이빙)": ["C", 5, 4, 1, "난간 없는 절벽·강한 너울로 만 5세·2세 안전 위험 높음(부모 단독 또는 사진만 주의)"], "라이에 포인트 주립 전망대 (Lāʻie Point)": ["B", 5, 4, 4, "PCC 차 4분·무료 10분 컷 해안 아치 절경 포토스팟"], "마카푸우 포인트 도로변 전망대 (Makapuʻu Lookout)": ["A", 5, 4, 5, "등산 0분·무료 주차 5분 컷, 씨라이프 파크 바로 옆 + 12월 고래 관찰 가능"], "와이알라에 비치 파크 (카할라 무료 주차 거점)": ["A", 5, 3, 5, "카할라 돌고래 관람 시 비싼 호텔 주차비를 아끼는 핵심 무료 주차 꿀팁"], "푸우 오 마후카 헤이아우 (와이메아 베이 조망 언덕)": ["B", 5, 3, 4, "무료 10분 경유, 와이메아 겨울 빅웨이브를 안전하게 내려다보는 숨은 전망대"], "그린 월드 커피 팜 (Green World Coffee Farm)": ["A", 5, 4, 5, "돌 플랜테이션 차 2분·무료 시음·깨끗한 화장실, 노스쇼어 40분 주행 중간 휴식 최적"], "올드 와이알루아 슈가 밀 (커피·수제비누 공장)": ["B", 5, 3, 4, "할레이바 차 5분·무료 주차·비누 스탬프 체험, 노스쇼어 여유 시 경유 적합"], "H-3 고속도로 절경 드라이브 (코올라우 협곡)": ["A", 5, 5, 5, "무료·무정차 15분 이동만으로 미국 최고 절경 감상, 카일루아·북부 왕복 시 필수 경로"], "카와이아하오 교회 (산호초 석조 교회)": ["B", 5, 4, 3, "무료 10분 외관 경유, 12/24 시청 야경 바로 옆 연계 코스"], "카후쿠 슈가 밀 & 노스쇼어 과일 가판대": ["B", 4, 4, 4, "PCC 차 7분·무료 주차 15분 간식 경유(지오바니 새우트럭·열대과일)"], "하와이안 철도 협회 에와 역사 관광열차 (Hawaiian Railway Society)": ["A", 4, 4, 5, "오아후 유일 100년 협궤 기차·만 5세 남아 취향 저격(수·토·일 한정, 서부 코올리나 연계)"], "케이키 킹덤 호놀룰루 (Keiki Kingdom · 최대 실내 키즈카페)": ["A", 4, 4, 5, "4인 $60·무료 주차·영유아 분리구역 완비, 우천·더위 대피 1순위 실내 놀이터"], "알로하 스타디움 스왑밋 & 마켓플레이스 (오아후 최대 노천 마켓)": ["B", 5, 4, 3, "4인 $4 초가성비 기념품 쇼핑이나 햇볕 강하고 넓어 유아 체력 소모 유의(수·토·일)"], "코코 크레이터 식물원 (Koko Crater · 무료 사막·선인장 분화구)": ["B", 5, 4, 3, "무료 주차·거대 선인장 이색 풍경이나 그늘 적어 오전 이른 시간 단기 산책 적합"], "와이키키 트롤리 핑크라인 (2층 오픈톱 버스 체험)": ["S", 5, 5, 5, "JCB 카드 제시 시 4인 무료! 숙소 도보 2분 정류장·2층 오픈톱으로 5·2세 열광"], "캐피톨 모던 (하와이 주립 미술관 · 완전 무료)": ["B", 5, 3, 4, "완전 무료 다운타운 실내 대피소·조각 정원, 이올라니 궁전 인근 휴식용"], "12월 겨울 혹등고래 관찰 크루즈 후보 4선 (실제 운항 확인)": ["B", 3, 4, 3, "12월 실운항 검증 완료이나 거북이 스노클링(12/20)과 해상 일정 중복·뱃멀미 고려 필요"], "무료 육지 혹등고래 관찰 명소 6선 (실제 후기·성공 팁)": ["S", 5, 5, 5, "비용·뱃멀미 $0으로 12월 한정 혹등고래 관찰, 마카푸우·동부 일정과 완벽 결합"], "아울라니 디즈니 캐릭터 조식(마카히키) & 미키 쉐이브 아이스": ["B", 3, 5, 5, "5·2세 최애 디즈니 캐릭터이나 4인 조식 $160+ 고비용·예약 필수(미키 빙수만 들르기 가성비 우수)"], "키즈 시티 어드벤처 호놀룰루 (알라모아나 신점)": ["A", 4, 4, 5, "2026 가을 알라모아나 확장 이전·무료 주차·초대형 실내 놀이터, 월요일·우천 대피 최강"], "아틀란티스 잠수함 와이키키 (Atlantis Submarines)": ["C", 2, 5, 2, "유명도는 최상이나 신장 91cm 제한(2세 탑승 불확실) + 4인 $420+ 고비용 → 보류 권장"]}, "beaches": {"와이키키·쿠히오 비치": ["S", 5, 5, 5, "숙소 도보권·방파제 안쪽 파도 잔잔·무료, 5세·2세 데일리 물놀이 1순위"], "듀크 카하나모쿠 라군": ["S", 5, 5, 5, "파도 0 인공 라군·무료 개방·학회장 바로 앞, 2세 유아 안전도 최상"], "알라모아나 & 매직 아일랜드": ["S", 5, 5, 5, "대형 무료 주차 450면+·잔잔한 라군·쇼핑몰/화장실 바로 앞 원스톱"], "카이마나 / 산스 수시 비치": ["A", 5, 4, 4, "한적한 로컬 가족 해변·수영 안전·몽크실 출몰, 주차 협소만 유의"], "하나우마 베이": ["S", 5, 5, 4, "오아후 1티어 스노클링·만 12세 이하 무료·주차 $3(예약 필수)"], "카일루아 비치 파크": ["S", 5, 5, 5, "무료 대형 주차·세계적 백사장·화장실/샤워 완비, 동부 대표 가족 해변"], "라니카이 비치": ["C", 3, 5, 2, "풍경은 5점이나 2026 주차 전면 금지·화장실/안전요원 전무 → 유아 동반 비추"], "와이마날로 비치 파크": ["B", 5, 4, 3, "무료 주차·소나무 그늘 좋으나 12월 겨울 파도 강화로 얕은 모래놀이 위주"], "샌디 비치": ["C", 5, 4, 1, "극도 위험 쇼어브레이크(입수 절대 금지), 전망대 관람 전용"], "코올리나 라군 (4개)": ["S", 5, 5, 5, "사계절 파도 0 인공 라군·무료 공용 주차, 서부 유아 물놀이 최상"], "라니아케아 거북이 비치": ["A", 5, 5, 4, "겨울 입수 금지지만 바다거북 무료 관찰 명성 최상(횡단 안전 주의)"], "와이메아 베이": ["B", 5, 5, 3, "겨울 빅웨이브 관람 명소이나 44면 소규모 주차 만차 심함(입수 금지)"], "선셋 비치": ["B", 5, 5, 3, "겨울 대형 파도·서핑 대회 관람 전용 무료 주차 해변(입수 금지)"], "샤크스 코브 (푸푸케아)": ["C", 5, 4, 1, "여름엔 스노클링 명소이나 12월 겨울엔 거친 파도·용암바위로 입수 절대 금지"], "쿠일리마 코브 (터틀베이)": ["A", 5, 4, 5, "12월 겨울 노스쇼어에서 암초로 보호되어 유아 입수 가능한 유일한 무료 라군(무료 주차 조기 만차만 주의)"]}, "events": {"Honolulu City Lights (호놀룰루 시청)": ["S", 5, 5, 5, "12월 하와이 필수 무료 야경·시영 주차 무료·거대 산타·트리 5·2세 환호"], "힐튼 금요일 밤 불꽃놀이 (12/18 · 12/25)": ["S", 5, 5, 5, "확정 일정·매주 금 19:45 무료 불꽃놀이, 학회 마무리(12/18)와 성탄절(12/25) 하이라이트"], "알라모아나 센터 산타 포토 & 홀리데이 쇼": ["A", 5, 5, 5, "50ft 빅 산타 무료 인증샷·무료 주차·실내 쇼핑 연계 최상"], "12/24–25 크리스마스 마트·명소 휴무 총정리": ["S", 5, 5, 5, "성탄절 헛걸음 방지를 위한 필독 운영 체크 가이드"], "KCC 파머스 마켓 (토요일 오전 한정 · 12/19 · 12/26)": ["S", 5, 5, 4, "숙소 차 5분·무료 주차·하와이 대표 토요 먹거리 마켓"], "로열 하와이안 센터 무료 산타 포토 & 홀리데이 쇼 (12/16 · 12/19)": ["S", 5, 4, 5, "인화 사진+디지털 파일+호놀룰루 쿠키까지 전부 무료! 12/16 학회 중 방문 강추"], "모올렐로 스튜디오 크리스마스 스펙태큘러 (무료 인공눈·라이트 쇼)": ["A", 5, 4, 5, "하와이에서 무료 인공눈 6분 쇼·산타 포토(12/18–22 한정)"], "와이키키 비치 워크 홀리데이 멜레 2026 (12/19–25 매일 횃불 훌라)": ["A", 5, 4, 5, "12/19–25 매일 18시 무료 특별 횃불 훌라, 도보 산책 연계 우수"], "워드 빌리지 알로하 프라이데이 홀리데이 뮤직 & 데코 (12/18 금)": ["A", 5, 4, 5, "12/18 금 17–19시 무료 라이브+잔디 놀이터, 힐튼 불꽃놀이 전 코스 적합"], "하와이 카이 빛의 축제 크리스마스 보트 퍼레이드": ["A", 5, 4, 5, "12/19 토 16–19시 무료 크리스마스 조명 보트 퍼레이드, 아이 시선 집중"], "올로마나 크리스마스 퍼레이드 (카일루아 마우나윌리)": ["B", 5, 3, 4, "12/20 일 카일루아 로컬 퍼레이드, 당일 선셋 거북이 스노클링과 시간 조율 필요"], "하와이 컨벤션 센터 실내 아이스링크 & 빛 축제 (ʻTwas the Light)": ["B", 3, 4, 4, "완전 실내·12/14–27 매일 운영이나 유료 티켓 비용 대비 선택형 코스"], "쇼 알로하 랜드 (크리스마스 야외 영화 & 라이트 파크)": ["B", 3, 4, 4, "야간 라이트·가족 영화이나 외곽 이동·입장료 고려 시 여유 있을 때 선택"], "인터내셔널 마켓 플레이스 산타 포토 & 반얀트리 조명": ["A", 5, 4, 5, "숙소 도보권·12/25 정상영업·반얀트리 조명 산책 무료"], "쿠히오 비치 무료 훌라 쇼 (토요일 단독 운영)": ["A", 5, 5, 5, "숙소 도보 6분·12/19·26 토요일 18:30 무료 석양 훌라"], "쉐라톤 와이키키 & 모아나 서프라이더 크리스마스 모래조각": ["A", 5, 5, 5, "24시간 무료 실내 로비 전시, 와이키키 산책 중 언제든 들르기 좋음"], "펄리지 익스프레스 홀리데이 어린이 기차": ["A", 5, 4, 5, "유아 $6 초가성비 실내 홀리데이 기차, 5세·2세 최애(서부/진주만 동선 연계)"], "카폴레이 시티 라이츠 2026 (서부 50ft 트리)": ["B", 5, 3, 4, "무료 50ft 트리이나 서부 위치라 코올리나 방문 날 저녁에만 연계 추천"], "와이키키 트롤리 홀리데이 라이츠 투어 & $10 셔틀": ["B", 4, 4, 4, "시청 야경까지 2층 버스 이동 재미 있으나 렌터카 보유 시 자차 무료 주차가 유리"], "2026 쉐라톤 하와이 볼 (San Diego State vs UNLV)": ["C", 3, 4, 2, "12/24 13시 대학 풋볼 경기·소음과 3시간+ 관람으로 2세 동반 비효율(하나우마 일정과 중복)"], "카카아코 파머스 마켓 (토요일 08:00–12:00 · 12/19 · 12/26)": ["S", 5, 5, 5, "워드 빌리지 무료 주차·유모차 평지·오모스비/과일 1티어, 12/26 비숍 박물관 전 완벽 동선"]}};
  ['momKids', 'familyCourses', 'beaches', 'events'].forEach((sec) => {
    const arr = T[sec];
    const map = TIER_MAP[sec] || {};
    if (!Array.isArray(arr)) return;
    arr.forEach((it) => {
      const key = it.title || it.name || '';
      const rec = map[key];
      if (rec) {
        it.tier = rec[0];
        it.tierScores = { value: rec[1], fame: rec[2], family: rec[3] };
        it.tierReason = rec[4];
      }
    });
  });
})();
/* ALOHA_V129_EXPLORE_TIERS_AND_ADDITIONS_END */

/* ALOHA_V130_EXPLORE_ADDITIONS_START */
(function(){
  const T = window.TIPS_DATA;
  if (!T) return;
  if (Array.isArray(T.familyCourses)) {
    const addFC = [
  {
    "title": "태양의 서커스 '아우아나' (Cirque du Soleil 'Auana · 와이키키)",
    "expTags": [
      "문화·역사",
      "실내"
    ],
    "area": "와이키키·시내",
    "stroller": true,
    "indoor": true,
    "badge": "하와이 최초 상설 태양의 서커스 · 80분 완전 실내 쇼 · 만 2세 무료",
    "hours": "수–일 17:30 · 20:00 (1일 2회, 약 80분 노인터미션 · 월·화 휴무)",
    "fee": "3세 이상 최저 약 $85–$110+ (만 2세 이하 보호자 무릎 무료 · 4인 최저 약 $255–$302+)",
    "img": "https://news.outrigger.com/wp-content/uploads/2024/12/Auana-Cast-Creators-and-Executives_Marco-Garcia-Getty-Images-for-Cirque-du-Soleil-Auana-World-Premiere-scaled.jpg",
    "imgQuery": "Cirque du Soleil Auana Outrigger Waikiki Beachcomber",
    "officialUrl": "https://www.cirquedusoleil.com/auana",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=OUTRIGGER+Waikiki+Beachcomber+2300+Kalakaua+Ave+Honolulu",
    "review": "하와이 역사상 최초의 태양의 서커스(Cirque du Soleil) 상설 공연으로, 숙소에서 도보 12분 거리 아웃리거 와이키키 비치콤버 전용 극장에서 펼쳐집니다. 하와이 신화·훌라·아크로바틱·코미디가 80분 동안 쉬지 않고 이어져 5세 남아가 넋을 놓고 보며, 만 2세 이하는 무료이고 17:30 이른 회차가 있어 유아 가족의 저녁 메인 쇼로 손색없습니다.",
    "bullets": [
      "🎪 5세·2세 관람 팁: 취침 시간을 고려해 **17:30 첫 공연**을 예매하세요! 80분 짧은 러닝타임이라 지루할 틈이 없습니다.",
      "🧥 준비물 & 반입 규정: 극장 냉방이 강해 얇은 겉옷 필수, 북소리가 큰 장면 대비 유아 귀마개 추천. 대형 백팩 반입 금지(8.5×5×2인치 이하 소형 가방만 허용).",
      "🚶 도보 이동 권장: 숙소 도보 12분(호텔 주차 $55–$65 유료라 도보 추천). 2층 마우이 브루잉 해피아워(15–17시) 식사 후 관람하면 완벽한 저녁 코스!"
    ],
    "details": [
      "위치: 2300 Kalākaua Ave, Honolulu, HI 96815 (OUTRIGGER Waikiki Beachcomber Hotel 내 전용 극장).",
      "공식 사이트에서 좌석 등급별 가격 확인 및 예매(4매 이상 Family Pack 최대 15% 할인 제공)."
    ],
    "gallery": [
      {
        "src": "https://news.outrigger.com/wp-content/uploads/2024/12/Auana-Cast-Creators-and-Executives_Marco-Garcia-Getty-Images-for-Cirque-du-Soleil-Auana-World-Premiere-scaled.jpg",
        "cap": "OUTRIGGER Waikiki Beachcomber 극장 Cirque du Soleil 'Auana 출연진 공식 사진"
      },
      {
        "src": "https://news.outrigger.com/wp-content/uploads/2025/08/CDSTile.jpg",
        "cap": "태양의 서커스 'Auana 하와이 상설 공연 공식 비주얼"
      },
      {
        "src": "https://blog.cirquedusoleil.com/-/media/blog/2026/02/auana/auana-overview-hero-tile-567x685.jpg",
        "cap": "하와이 전통 패들을 활용한 'Auana 아티스트 공연 장면"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 4,
      "fame": 5,
      "family": 5
    },
    "tierReason": "하와이 최초 상설 태양의 서커스·80분 완전 실내·17:30 회차·만 2세 무료"
  },
  {
    "title": "하와이 글래스 바텀 보트 (Hawaii Glass Bottom Boats · 케왈로 베이신)",
    "expTags": [
      "동물·바다",
      "체험·탈것"
    ],
    "area": "와이키키·시내",
    "stroller": false,
    "indoor": false,
    "badge": "힐튼 차 5분 · 1시간 유리바닥 보트 · 선내 화장실 · 만 2세 무료",
    "hours": "매일 08:15–16:00 수시 출항 (1시간 코스 · 출항 15–30분 전 체크인)",
    "fee": "3세 이상 $37–$43.18 · 만 2세 이하 무료 (4인 약 $111–$130 / 엄마+아이2 약 $74–$86)",
    "img": "https://images.trvl-media.com/localexpert/4853625/522d1f27-1298-4c71-8065-97f0c6d4e92e.jpg?impolicy=resizecrop&rw=1005&rh=565",
    "imgQuery": "Hawaii Glass Bottom Boats Haleiwa Queen Kewalo Basin",
    "officialUrl": "https://www.hawaiiglassbottomboats.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Hawaii+Glass+Bottom+Boats+Kewalo+Basin+Harbor+Honolulu",
    "review": "구글 평점 4.9점의 검증된 1시간 유리바닥 보트 투어입니다. 만 2세 여아도 신장 제한·물젖음 걱정 없이 투명 바닥으로 산호초·열대어·바다거북을 내려다볼 수 있고, 12월에는 먼바다 혹등고래까지 덤으로 만날 확률이 높습니다. 선내 화장실과 그늘막 갑판이 완비돼 아빠 학회 기간(12/15–18) 엄마+아이 2명 코스로도 최적입니다.",
    "bullets": [
      "🐢 아틀란티스 잠수함 완벽 대안: 잠수함(4인 $420+·91cm 제한) 대비 1/4 비용으로 2세 무료 탑승 + 1시간 짧은 운항이라 뱃멀미 부담 적음.",
      "🚽 유아 편의: 50ft 쌍동선 내 **선상 화장실 완비** + 갑판 3/4 그늘막·안전 난간 설치(유모차는 차량 보관 또는 접어 보관).",
      "🚗 접근성: 힐튼 하와이안 빌리지에서 차 5분(Kewalo Basin Harbor Slip F21, 미터 주차 시간당 약 $1)."
    ],
    "details": [
      "주소: 1025 Ala Moana Blvd Slip F21, Honolulu, HI 96814 (GPS는 1009 Ala Moana Blvd 입력).",
      "파도가 잔잔한 오전 08:45–11:15 출항 회차가 시야가 가장 맑고 쾌적합니다."
    ],
    "gallery": [
      {
        "src": "https://images.trvl-media.com/localexpert/4853625/522d1f27-1298-4c71-8065-97f0c6d4e92e.jpg?impolicy=resizecrop&rw=1005&rh=565",
        "cap": "다이아몬드 헤드 앞바다를 운항하는 Haleiwa Queen 글래스 바텀 보트"
      },
      {
        "src": "https://www.hawaiidiscount.com/Content/Files/hawaii-glass-Bottom-Boat-Tour-daytime.jpg",
        "cap": "선내 투명 유리 바닥 뷰포트로 산호초와 열대어 관찰"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Starr-170706-0470-Scaevola_taccada-aerial_view-Kewalo_Basin_harbor_Honolulu-Oahu_%2836060446400%29.jpg",
        "cap": "승선지 호놀룰루 케왈로 베이슨 하버(Kewalo Basin Harbor) 항공 전경"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 5,
      "family": 5
    },
    "tierReason": "힐튼 차 5분·1시간 짧은 운항·선내 화장실·만 2세 무료로 잠수함 완벽 대안"
  },
  {
    "title": "스위트 랜드 팜 (Sweet Land Farm · 와이알루아 염소 체험 농장)",
    "expTags": [
      "동물·바다",
      "체험·탈것",
      "자연·전망"
    ],
    "area": "노스쇼어·북부",
    "stroller": false,
    "indoor": false,
    "badge": "농장 입장 무료 · 염소 먹이주기($6)·젖짜기 투어(4인 $55) · 목–토 운영",
    "hours": "목–토 09:00–14:00 (일–수 휴무 · 가이드 투어 금·토 10:00 / 11:45 현장 접수)",
    "fee": "입장·주차 무료(건초 먹이 $6 · 키즈 젤라토 $3) / 가이드 투어 4인 $55(성인 $20×2 + 5세 $15 + 2세 무료)",
    "img": "https://www.sweetlandfarmhawaii.com/wp-content/uploads/2020/12/Kids8-scaled.jpg",
    "imgQuery": "Sweet Land Farm Waialua Oahu goats farm tour",
    "officialUrl": "https://www.sweetlandfarmhawaii.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sweet+Land+Farm+65-1031A+Kaukonahua+Rd+Waialua",
    "review": "기존 목록에 없던 '직접 만지는 동물 체험 농장'입니다. 돌 플랜테이션과 할레이바 타운 사이에 있어 노스쇼어 드라이브 중 들르기 딱 좋고, 아기 염소 먹이 주기($6)와 금·토 가이드 투어(염소 젖 짜기 체험, 2세 무료), 농장 스토어 산양유 젤라토($3)까지 5세·2세 모두 열광하는 알짜 코스입니다.",
    "bullets": [
      "🐐 체험 포인트: 무료 입장 구역에서 건초($6)만 사서 먹이를 줘도 충분하며, 금·토 10:00/11:45 투어(15분 전 현장 접수)에 참여하면 직접 염소 젖 짜기까지 체험!",
      "🍦 필수 간식: 농장 스토어의 신선한 산양유 젤라토(키즈 $3)와 수제 치즈 시식이 인기 만점.",
      "👟 유아 팁: 비포장 흙길이라 유모차보다 운동화+아기띠 권장, 깨끗한 화장실과 손 씻는 세면대·무료 주차 완비."
    ],
    "details": [
      "주소: 65-1031A Kaukonahua Rd, Waialua, HI 96791.",
      "목–토 09:00–14:00만 운영하므로(일–수 휴무) 노스쇼어 방문 요일을 목·금·토로 맞출 때 연계하세요."
    ],
    "gallery": [
      {
        "src": "https://www.sweetlandfarmhawaii.com/wp-content/uploads/2020/12/Kids8-scaled.jpg",
        "cap": "스위트 랜드 팜의 귀여운 아기 염소들"
      },
      {
        "src": "https://www.sweetlandfarmhawaii.com/wp-content/uploads/2020/12/Mountaints4-scaled.jpg",
        "cap": "와이아나에 산맥을 배경으로 펼쳐진 와이알루아 목초지"
      },
      {
        "src": "https://www.sweetlandfarmhawaii.com/wp-content/uploads/2022/03/farmstore.jpg",
        "cap": "산양유 젤라토와 치즈를 판매하는 스위트 랜드 팜 스토어"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "입장 무료·염소 먹이주기/젖짜기 체험·산양유 젤라토·노스쇼어 동물 체험 유일"
  },
  {
    "title": "호놀룰루 스카이라인 무인 고가 경전철 (Honolulu Skyline 2단계)",
    "expTags": [
      "체험·탈것",
      "자연·전망"
    ],
    "area": "중부·서부",
    "stroller": true,
    "indoor": true,
    "badge": "2025.10 공항·진주만 2단계 개통 · 맨 앞 통유리 뷰 · 만 5세 이하 무료(4인 $10)",
    "hours": "매일 04:00–22:30 (연중무휴 · 04:00–20:30 10분 간격 / 20:30–22:30 15분 간격)",
    "fee": "성인 2시간 패스 $3 × 2 + HOLO 카드 $2×2 = 4인 왕복 $10 (유료 성인 1명당 만 5세 이하 1명 무료!)",
    "img": "https://www.honolulu.gov/dts/wp-content/uploads/sites/45/2025/08/DJI_0591-1-scaled.jpg",
    "imgQuery": "Honolulu Skyline Segment 2 automated rail Lelepaua station",
    "officialUrl": "https://www.honolulu.gov/dts/skyline/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Halawa+Aloha+Stadium+Skyline+Station+Honolulu",
    "review": "2025년 10월 진주만–호놀룰루 공항(Lelepaua)–칼리히(Kahauiki) 2단계 구간이 개통된 미국 최초의 완전 무인 고가 경전철입니다. 운전석이 없는 맨 앞칸 통유리 창가에서 진주만 바다와 공항 활주로 이착륙 비행기를 고가 위에서 내려다볼 수 있어 기차를 좋아하는 5세 남아에게 $10로 최고의 선물이 됩니다.",
    "bullets": [
      "🚆 5세 남아 초강추 뷰: Hālawa(Aloha Stadium) 역에 무료 Park-and-Ride 주차 후, **맨 앞칸 통유리**에 앉아 공항역(Lelepaua)–칼리히(Kahauiki) 왕복 30분 체험!",
      "💵 초가성비 팁: 유료 성인 1명당 만 5세 이하 1명 무료(성인2+5세+2세 → 아이 2명 모두 무료!). 역사 키오스크에서 물리 HOLO 카드 구매 필수(현금 승차 불가).",
      "👶 유모차·우천 완벽: 전 역사 엘리베이터·유모차 그대로 탑승·역사 화장실 구비, 바로 인근 펄리지 익스프레스 실내 기차와 묶으면 비 오는 날 최강 기차 데이!"
    ],
    "details": [
      "추천 출발역: Hālawa (Aloha Stadium) 역 (99-232 Kamehameha Hwy, Aiea, HI 96701 · 무료 주차).",
      "연계 코스: 알로하 스타디움 스왑밋(수·토·일) 또는 펄리지 익스프레스(차 5분) + 카메하메하 베이커리."
    ],
    "gallery": [
      {
        "src": "https://www.honolulu.gov/dts/wp-content/uploads/sites/45/2025/08/DJI_0591-1-scaled.jpg",
        "cap": "호놀룰루 스카이라인 2단계 고가 노선 주행 항공 사진(DTS 공식)"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Skyline_Lelepaua_Station_with_eastbound_train_2025-11-24.jpg",
        "cap": "호놀룰루 국제공항 Lelepaua 역으로 진입하는 무인 경전철"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Skyline_Kahauiki_Station_platform_2025-11-24.jpg",
        "cap": "2단계 동쪽 종점 Kahauiki(칼리히 환승센터) 역 승강장"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "만 5세 이하 무료(왕복 $10)·무인 맨 앞 통유리 공항/진주만 뷰·유모차/우천 완벽"
  },
  {
    "title": "치프스 루아우 (Chief's Luau · 카폴레이 정통 불쇼·루아우)",
    "expTags": [
      "문화·역사",
      "체험·탈것"
    ],
    "area": "중부·서부",
    "stroller": true,
    "indoor": false,
    "badge": "오아후 최다 리뷰 정통 루아우 · 만 0–4세 무료 · 불쇼·코미디·문화체험",
    "hours": "월·수·목·금·일 17:15 체크인 · 17:30–20:30 (화·토 휴무)",
    "fee": "Aloha 등급 성인 $144–$153 · 5–12세 $108 · 만 4세 이하 무료 (4인 약 $396–$413 + 주차 $13)",
    "img": "https://assets.milestoneinternet.com/cdn-cgi/image/f=auto/c-m-marketing-solutions-llc-parent/roberts-hawaii/siteimages/luau/overview/chiefs-luau-cast-group-in-roberts-hawaii-honolulu-hi-usa.jpg?width=1000&height=577",
    "imgQuery": "Chiefs Luau Wet n Wild Hawaii Kapolei fire knife dance",
    "officialUrl": "https://www.chiefsluau.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Chiefs+Luau+400+Farrington+Hwy+Kapolei",
    "review": "세계 파이어 나이프 댄스 챔피언 '치프 시엘루'가 이끄는 오아후 대표 정통 저녁 루아우입니다. 야자잎 머리띠 만들기·불 피우기 같은 사전 문화체험과 유쾌한 코미디, 압도적인 불쇼 피날레까지 알차며 **만 4세 이하 무료**라 2세 여아 비용 부담 없이 온 가족이 정통 하와이안 뷔페와 쇼를 즐길 수 있습니다.",
    "bullets": [
      "🔥 5세 남아 하이라이트: 식사 전 폴리네시안 문화체험(머리띠·코코넛 까기) + 피날레 파이어 나이프 불쇼!",
      "🚗 퇴근 정체 주의: 카폴레이(Wet'n'Wild Hawaii 부지)까지 평일 오후 H-1 서쪽 정체가 심하므로 15:45 이전 와이키키 출발 권장(현장 주차 $13).",
      "👶 유아 편의: 유모차 접근 가능·유아용 의자 구비·대형 화장실 완비(단, 이미 12/22 PCC+HĀ 쇼가 확정되어 있으므로 루아우를 추가하고 싶을 때 선택)."
    ],
    "details": [
      "주소: 400 Farrington Hwy, Kapolei, HI 96707 (Wet'n'Wild Hawaii 전용 루아우 구역).",
      "코올리나 라군 또는 와이켈레 서부 일정과 같은 날 저녁으로 묶으면 이동 효율이 가장 좋습니다."
    ],
    "gallery": [
      {
        "src": "https://assets.milestoneinternet.com/cdn-cgi/image/f=auto/c-m-marketing-solutions-llc-parent/roberts-hawaii/siteimages/luau/overview/chiefs-luau-cast-group-in-roberts-hawaii-honolulu-hi-usa.jpg?width=1000&height=577",
        "cap": "치프 시엘루와 폴리네시안 댄서 출연진 공식 홍보 사진"
      },
      {
        "src": "https://i.ytimg.com/vi/MbT1yhNLv5s/maxresdefault.jpg",
        "cap": "치프스 루아우 피날레 파이어 나이프 댄스(Fire-Knife Dance)"
      },
      {
        "src": "https://i0.wp.com/www.hawaiiactivities.com/travelguide/wp-content/uploads/chiefs_luau_01_family.jpg?resize=840%2C630&ssl=1",
        "cap": "치프스 루아우 입구 레이 환영 및 가족 방문 모습"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 5,
      "family": 4
    },
    "tierReason": "오아후 최다 리뷰 정통 루아우·불쇼/코미디 최상·만 0–4세 무료(서부 동선 연계)"
  }
];
    addFC.forEach((item) => {
      if (!T.familyCourses.some((x) => x.title === item.title)) T.familyCourses.push(item);
    });
  }
  if (Array.isArray(T.beaches)) {
    const addB = [
  {
    "id": "beach_kaiona",
    "name": "카이오나 비치 파크 (와이마날로)",
    "en": "Kaiona Beach Park (Waimanalo)",
    "area": "동부·카일루아",
    "fame": "★★★★☆",
    "fameScore": 4.4,
    "fameNote": "고대 돌담 양어장(Pahonu Pond)이 만들어낸 와이마날로 최강 유아 천연 풀장",
    "decSafety": "안전 (산호초·돌담 보호 · 안전요원 미상주)",
    "decLevel": "safe",
    "kidFit": "최상",
    "price": "입장·주차 무료 (약 21면 소규모 주차장)",
    "pros": [
      "공원 남쪽 고대 하와이 양어장(Pahonu Pond) 돌담과 외해 산호초가 겨울 무역풍 파도를 막아 유아 천연 풀장 형성",
      "와이마날로 비치 파크보다 수심이 얕고 잔잔하며, 평탄한 잔디·나무 그늘·화장실·야외 샤워기 완비",
      "12/23 씨라이프 파크에서 차로 3분 거리라 동부 일정에 자연스럽게 연계 가능"
    ],
    "cons": [
      "안전요원(라이프가드) 미상주 — 보호자 밀착 주시 및 비 온 직후 탁수·고깔해파리 확인 필수",
      "주차장(약 21면)이 작아 주말엔 조기 만차(도로 건너편 주차 시 고속도로 횡단 주의)"
    ],
    "features": "고대 돌담 유아 천연 풀장 · 에메랄드 수면 · 잔디 그늘 · 화장실·샤워 · 무료 주차",
    "facilities": "공중화장실 · 야외 민물 샤워기 · 피크닉 테이블 · 나무 그늘 잔디밭",
    "lat": 21.3259,
    "lng": -157.6828,
    "img": "https://www.to-hawaii.com/wp-content/uploads/2026/04/Kaiona-Beach-Park.jpg",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kaiona+Beach+Park+41-575+Kalanianaole+Hwy+Waimanalo",
    "gallery": [
      {
        "src": "https://www.to-hawaii.com/wp-content/uploads/2026/04/Kaiona-Beach-Park.jpg",
        "cap": "코올라우 산맥과 잔잔한 에메랄드빛 수면의 카이오나 비치 파크"
      },
      {
        "src": "https://hilittlebird.com/wp-content/uploads/2020/05/02-14540-post/kaiona-beach-waimanalo-oahu_0808.jpg",
        "cap": "고운 백사장과 얕은 연안 수심의 카이오나 비치"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/92/Waimanalo_Beach_Park.JPG",
        "cap": "카이오나 비치로 이어지는 와이마날로 만 동부 해안선"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "고대 돌담 방파제로 겨울철에도 와이마날로에서 가장 잔잔한 유아 천연 풀장(무료)"
  },
  {
    "id": "beach_pokai",
    "name": "포카이 베이 비치 파크 (서부 와이아나에)",
    "en": "Pōkaʻī Bay Beach Park (Waianae)",
    "area": "중부·서부",
    "fame": "★★★★☆",
    "fameScore": 4.3,
    "fameNote": "방파제 보호 무파도 백사장 + 안전요원 + 어린이 놀이터 완비 서부 명소",
    "decSafety": "안전 (방파제 보호 · 라이프가드 상주)",
    "decLevel": "safe",
    "kidFit": "최상",
    "price": "입장·주차 무료 (공영 주차장)",
    "pros": [
      "남쪽 방파제와 외해 산호초가 겨울 서부 너울을 완벽 차단해 수영장처럼 잔잔한 백사장 유지",
      "안전요원(라이프가드) 상주 + 백사장 바로 옆 어린이 놀이터·그늘 피크닉 테이블·화장실·샤워 완비",
      "해변 옆 반도의 고대 유적 Kuʻilioloa Heiau 산책과 서부 일몰 감상까지 한 번에 가능"
    ],
    "cons": [
      "와이키키에서 차로 약 45–50분 소요(코올리나·서부 일정과 묶어 낮 시간 방문 권장)",
      "서부 해안 특성상 차량 내 귀중품·가방 노출 절대 금지(트렁크 포함 비우기 권장)"
    ],
    "features": "방파제 무파도 만 · 라이프가드 상주 · 어린이 놀이터 · 화장실·샤워 · 무료 주차",
    "facilities": "라이프가드 타워 · 어린이 놀이터 · 공중화장실 · 야외 샤워기 · 피크닉 테이블",
    "lat": 21.444,
    "lng": -158.1921,
    "img": "https://upload.wikimedia.org/wikipedia/commons/3/35/Pokai_Bucht_auf_Oahu.jpg",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pokai+Bay+Beach+Park+Waianae+Oahu",
    "gallery": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Pokai_Bucht_auf_Oahu.jpg",
        "cap": "방파제와 와이아나에 산맥에 둘러싸인 잔잔한 포카이 베이 전경"
      },
      {
        "src": "https://www.to-hawaii.com/wp-content/uploads/2026/04/Pokai-Bay-Beach-Park.jpg",
        "cap": "부드러운 모래사장과 평온한 수면의 포카이 베이 비치 파크"
      },
      {
        "src": "https://www.surf-forecast.com/system/images/14142/large/Pokai-Bay.jpg",
        "cap": "서쪽 해안에서 바라본 포카이 베이 만과 완만한 수면"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "방파제 무파도 백사장 + 라이프가드 + 어린이 놀이터까지 완비된 서부 가족 해변"
  },
  {
    "id": "beach_waialae",
    "name": "와이알라에 비치 파크 (카할라 · 해변 교차 연동)",
    "en": "Waialae Beach Park (Kahala)",
    "area": "와이키키·시내",
    "fame": "★★★★☆",
    "fameScore": 4.2,
    "fameNote": "숙소 차 12분 잔잔한 산호초 해변 + 카할라 호텔 돌고래 라군 무료 주차 거점",
    "decSafety": "안전 (산호초 보호 · 아쿠아슈즈 필수 · 안전요원 미상주)",
    "decLevel": "safe",
    "kidFit": "좋음",
    "price": "입장·주차 무료 (소규모 무료 주차장)",
    "pros": [
      "외해 산호초 덕분에 파도가 매우 잔잔하고 수심이 얕아 유아 발 담그기·야자수 잔디 산책에 최적",
      "평탄한 야자수 공원과 흰색 다리까지 유모차 이동이 매끄럽고 공중화장실(06:00–23:00)·샤워·그늘 테이블 구비",
      "바로 옆 더 카할라 호텔 돌고래 라군(무료 관람)과 도보 3분 연결 — 호텔 비싼 주차비 절약 핵심!"
    ],
    "cons": [
      "물속 바닥에 산호 조각과 암초가 많아 아쿠아슈즈 필수(본격 수영보다 발 담그기·산책용)",
      "안전요원 미상주 및 중앙 개울(Waialae Stream) 유입부 주의, 무료 주차장 규모 협소"
    ],
    "features": "잔잔한 산호초 연안 · 카할라 돌고래 인접 · 유모차 평지 · 화장실·샤워 · 무료 주차",
    "facilities": "공중화장실(06:00–23:00) · 야외 샤워기 · 지붕 있는 피크닉 테이블 · 야자수 잔디밭",
    "lat": 21.2697,
    "lng": -157.7776,
    "img": "https://upload.wikimedia.org/wikipedia/commons/1/15/Kahala_Beach_Park_Island_%28Unsplash%29.jpg",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waialae+Beach+Park+4925+Kahala+Ave+Honolulu",
    "gallery": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Kahala_Beach_Park_Island_%28Unsplash%29.jpg",
        "cap": "와이알라에 비치 파크 동쪽 끝 인공섬과 잔잔한 라군"
      },
      {
        "src": "https://www.to-hawaii.com/wp-content/uploads/2026/04/Waialae-Beach-Park.jpg",
        "cap": "야자수가 늘어선 와이알라에 비치 파크 해변과 카할라 연안"
      },
      {
        "src": "https://alisonbellphotographer.com/wp-content/uploads/2023/08/waialae-beach-park-1-1024x683.jpg",
        "cap": "와이알라에 비치 파크의 야자수 그늘과 평탄한 잔디·모래 해변"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "숙소 차 12분 무료 주차 + 잔잔한 얕은 물가 + 카할라 돌고래 라군 도보 3분 연계"
  },
  {
    "id": "beach_kualoa",
    "name": "쿠알로아 리저널 파크 해변 (모자섬 · 해변 교차 연동)",
    "en": "Kualoa Regional Park Beach (Mokoliʻi)",
    "area": "동부·카일루아",
    "fame": "★★★★☆",
    "fameScore": 4.5,
    "fameNote": "800m 방파 산호초의 잔잔한 터키석빛 물가 + 150에이커 무료 피크닉 잔디",
    "decSafety": "안전 (방파 산호초 보호 · 아쿠아슈즈 필수 · 모자섬 횡단 금지)",
    "decLevel": "safe",
    "kidFit": "최상",
    "price": "입장·주차 무료 (매일 07:00–20:00 게이트 운영)",
    "pros": [
      "해안 800m 앞 대형 방파 산호초가 파도를 막아 터키석빛 얕은 물가가 길게 이어져 유아 발 담그기 최적",
      "150에이커 평탄한 잔디밭·대형 무료 주차장·공중화장실·야외 샤워기·피크닉 테이블 완비(유모차·웨건 최상)",
      "오전 햇빛에 빛나는 쿠알로아 절벽과 중국인 모자섬(Mokoliʻi) 배경의 오아후 최고 가족 사진 명소"
    ],
    "cons": [
      "썰물 때 산호초·바위가 드러나 아쿠아슈즈 필수, 안전요원 미상주",
      "모자섬 쪽 모래톱 해협은 조류가 강해 유아 동반 절대 진입 금지(오후 잔디밭 모기 기피제 권장)"
    ],
    "features": "방파 산호초 잔잔한 수심 · 모자섬 절경 · 대형 잔디 피크닉 · 화장실·샤워 · 무료 주차",
    "facilities": "대형 무료 공영 주차장 · 공중화장실 · 야외 샤워기 · 피크닉 테이블 · 바비큐 구역",
    "lat": 21.5115,
    "lng": -157.838,
    "img": "https://upload.wikimedia.org/wikipedia/commons/b/b0/2021-10-06_10_14_33_View_east_from_Kualoa_Point_toward_Mokoli%CA%BBi_%28Chinaman%27s_Hat%29_at_Kualoa_Regional_Park_on_Oahu%2C_Hawaii.jpg",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kualoa+Regional+Park+49-479+Kamehameha+Hwy+Kaneohe",
    "gallery": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b0/2021-10-06_10_14_33_View_east_from_Kualoa_Point_toward_Mokoli%CA%BBi_%28Chinaman%27s_Hat%29_at_Kualoa_Regional_Park_on_Oahu%2C_Hawaii.jpg",
        "cap": "쿠알로아 리저널 파크 해변에서 바라본 모콜리이(중국인 모자섬)"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/View_of_the_water_from_Kualoa_Regional_Park_%2816788040928%29.jpg",
        "cap": "넓은 잔디밭과 잔잔한 카네오헤 만 수평선 전경"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Kualoa_Regional_Park.jpg",
        "cap": "쿠알로아 산맥 절벽을 등진 가족 피크닉 공원 구역"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "방파 산호초의 얕은 에메랄드 물가 + 대형 무료 주차·잔디 피크닉·화장실 완비"
  }
];
    addB.forEach((item) => {
      if (!T.beaches.some((x) => (x.id && x.id === item.id) || x.name === item.name)) T.beaches.push(item);
    });
  }
  if (Array.isArray(T.events)) {
    const addEv = [
  {
    "title": "호놀룰루 동물원 연말 홀리데이 위켄드 (12/19 기차·산타 & 12/20·26·27)",
    "stroller": true,
    "indoor": false,
    "badge": "12/19(토) 케이키 기차·산타·공예 · 숙소 도보 7분 · 2세 무료",
    "hours": "12/14부터 09:00 조기 개장(09:00–16:00 · 12/25 휴관) / 메인 행사: 12/19(토) 10:00–14:00",
    "fee": "동물원 입장료에 행사 포함 — 4인 $67 (성인 $25×2 + 5세 $17 + 2세 무료 · 현장 구매)",
    "img": "https://www.honolulu.gov/mayor/wp-content/uploads/sites/12/2026/12/Animal.jpg",
    "imgQuery": "Honolulu Zoo Festive Holiday Weekends Mele Kalikimaka Saturday 2026",
    "officialUrl": "https://www.honolulu.gov/mayor/honolulu-zoo-to-open-at-9-a-m-for-the-busy-holiday-season/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Honolulu+Zoo+151+Kapahulu+Ave+Honolulu",
    "review": "숙소에서 도보 7분 거리 호놀룰루 동물원이 2026년 12월 14일부터 09:00 조기 개장하며 연말 주말 특별 행사를 엽니다. 특히 **12/19(토) Mele Kalikimaka Saturday**에는 Keiki Kalikimaka Express 기차, 산타 포토, 공예 부스, 캔디케인 무료 증정, 동물 선물 증정까지 모두 입장료에 포함되어 5세·2세 최고의 주말 오전 코스입니다.",
    "bullets": [
      "🚂 12/19(토) 메인 타임테이블: 10:00–12:00 케이키 기차(Great Lawn) · 10:00–14:00 공예/색칠 부스 · 10:30 코뿔소 & 13:15 땅돼지 선물 증정 · 12:00–14:00 산타 포토(Preis Building).",
      "🎁 동물 크리스마스 선물 증정: 12/20(일) 10:15 혹멧돼지·11:30 마라부황새 / 12/26(토) 10:30 개코원숭이·13:30 염소·돼지 / 12/27(일) 10:30 오랑우탄·11:30 앵무새.",
      "👶 유아 황금 동선: 09:00 개장 직후 Keiki Zoo(염소 먹이주기·놀이터) → 10:00 기차 → 10:30 코뿔소 선물 → 길 건너 테디스 비거 버거 점심!"
    ],
    "details": [
      "위치: Honolulu Zoo, 151 Kapahulu Ave, Honolulu, HI 96815 (숙소 도보 7분 / 주차 시 $1.50/시간).",
      "12/25 크리스마스 당일은 휴관하며, 평탄한 포장 도로로 유모차 이동과 가족 화장실 이용이 매우 편합니다."
    ],
    "gallery": [
      {
        "src": "https://www.honolulu.gov/mayor/wp-content/uploads/sites/12/2026/12/Animal.jpg",
        "cap": "호놀룰루 시장실 2026년 12월 동물원 연말 선물 증정 공식 사진"
      },
      {
        "src": "https://www.honolulu.gov/mayor/wp-content/uploads/sites/12/2026/12/DSC06820-scaled.jpg",
        "cap": "호놀룰루 동물원 2026년 12월 연말 조기 개장 공식 보도 사진"
      },
      {
        "src": "https://www.honolulu.gov/des/wp-content/uploads/sites/23/2022/08/37467-Honolulu-Zoo-entrance.jpg",
        "cap": "호놀룰루 동물원 정문 입구 전경"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "숙소 도보 7분·12/19 기차+산타+공예+동물 선물 모두 입장료 포함·2세 무료"
  },
  {
    "title": "알로힐라니 오셔나리움 스쿠버 산타 & 12/25 산타 포토 (무료)",
    "stroller": true,
    "indoor": true,
    "badge": "숙소 도보 5분 · 완전 무료 실내 · 12/14–24 수중 산타 & 12/25 아침 산타",
    "hours": "12/14–24 수중 먹이주기 매일 10:30–10:45 & 14:30 / 포토 12/19·20·22·24 14:00–14:30 / 12/25(금) 09:00–10:00 산타 포토",
    "fee": "무료 ($0 · 12/25 선착순 어린이 선물 증정 포함)",
    "img": "https://www.alohilaniresort.com/wp-content/uploads/2024/10/Scuba-Claus-Matt-Leong_2800x1600-scaled-rJaFSK.tmp_.jpg",
    "imgQuery": "Alohilani Resort Waikiki SCUBA Santa Oceanarium holiday 2026",
    "officialUrl": "https://www.alohilaniresort.com/waikiki-events/category/holiday/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Alohilani+Resort+Waikiki+Beach+2490+Kalakaua+Ave+Honolulu",
    "review": "숙소에서 도보 5분 거리 알로힐라니 리조트 로비 대형 3층 수족관에 12월 한정 '스쿠버 산타(SCUBA Santa)'가 잠수해 열대어와 가오리에게 먹이를 줍니다! 매일 10:30·14:30 약 15분간 무료 관람할 수 있어 2세·5세 집중력에 딱 맞고, 12/25 크리스마스 아침 09:00–10:00에는 산타 포토·선물 행사도 열립니다.",
    "bullets": [
      "🎅 수중 산타 관람(12/14–24 매일): 10:30–10:45 / 14:30 로비 오셔나리움 정면 유리 앞(10:15 도착 추천).",
      "📸 포토 세션: SCUBA Santa 포토는 12/19·20·22·24 14:00–14:30(2층 Seascape Terrace), **12/25(금) 크리스마스 당일 09:00–10:00** Longboard Club 산타 포토·선물(방문 전 프런트에 비투숙객 입장 확인 권장).",
      "☔ 숙소 5분 실내 대피: 비 오거나 더울 때 엘리베이터·쾌적한 호텔 화장실·1층 Kai Coffee까지 원스톱!"
    ],
    "details": [
      "위치: ʻAlohilani Resort Waikiki Beach, 2490 Kalākaua Ave, Honolulu, HI 96815 (숙소 도보 5분).",
      "12/21–25 로비 Letters to Santa·핫초코, 12/24 15:00–16:00 아카펠라 캐롤 공연도 함께 진행됩니다."
    ],
    "gallery": [
      {
        "src": "https://www.alohilaniresort.com/wp-content/uploads/2024/10/Scuba-Claus-Matt-Leong_2800x1600-scaled-rJaFSK.tmp_.jpg",
        "cap": "알로힐라니 리조트 공식 SCUBA Santa 수중 산타 먹이주기"
      },
      {
        "src": "https://www.alohilaniresort.com/wp-content/uploads/2023/09/@hovinhkoa-entrance_2800x1600-compress-scaled.jpg",
        "cap": "알로힐라니 리조트 와이키키 비치 입구 및 외관"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Alohilani-Resort-Waikiki.jpg",
        "cap": "쿠히오 비치 맞은편 알로힐라니 리조트 전경"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "숙소 도보 5분·완전 무료 실내 수중 산타 + 12/25 크리스마스 아침 산타 행사"
  },
  {
    "title": "후킬라우 마켓플레이스 크리스마스 축제 (PCC 입구 · 12/17–23 무료)",
    "stroller": true,
    "indoor": false,
    "badge": "12/22 PCC 확정 일정 직결 · 18:00–20:00 무료 산타·조명·미니기차",
    "hours": "2026-12-17(목)–12-23(수) 18:00–20:00 (수·일 정규 휴무일 특별개장 여부 808-369-4171 확인)",
    "fee": "입장·주차·산타·미니기차·스캐빈저 헌트 전부 무료 ($0 · PCC 본관 티켓 불필요)",
    "img": "https://hukilaumarketplace.com/wp-content/uploads/2026/12/2026-Christmas-at-the-Hukilau-Marketplace-Banner.webp",
    "imgQuery": "Christmas at the Hukilau Marketplace Polynesian Cultural Center 2026",
    "officialUrl": "https://hukilaumarketplace.com/event/christmas-at-the-hukilau-marketplace/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Hukilau+Marketplace+55-370+Kamehameha+Hwy+Laie",
    "review": "**12/22(화) 확정된 폴리네시안 문화센터(PCC)** 바로 입구 광장에서 12/17–23 저녁 18:00–20:00 열리는 무료 크리스마스 축제입니다. 화려한 조명, 산타 만남, 어린이 미니 기차, 보물찾기, 라이브 공연이 모두 무료라 12/22 PCC 관람 후 HĀ 쇼 전후 잠깐 들르기 완벽합니다.",
    "bullets": [
      "🎄 12/22 PCC 황금 연계: 12/22(화) PCC 일정이 정확히 행사 기간(12/17–23) 안에 포함! 별도 이동 없이 저녁 조명·미니기차·산타까지 보너스로 즐기세요.",
      "🍔 먹거리 & 주차: 세븐 브라더스 버거·푸드트럭(말라사다·빙수)·Pounders 레스토랑 밀집, 무료 주차장+무료 셔틀+청결한 화장실 완비.",
      "👶 유모차 최상: 평탄한 야외 광장으로 유모차 주행이 매우 편합니다."
    ],
    "details": [
      "위치: Hukilau Marketplace, 55-370 Kamehameha Hwy, Lāʻie, HI 96762.",
      "12/22(화)은 정규 영업일(월·화·목·금·토)과도 일치해 100% 정상 운영됩니다."
    ],
    "gallery": [
      {
        "src": "https://hukilaumarketplace.com/wp-content/uploads/2026/12/2026-Christmas-at-the-Hukilau-Marketplace-Banner.webp",
        "cap": "2026 Christmas at the Hukilau Marketplace 공식 와이드 배너"
      },
      {
        "src": "https://hukilaumarketplace.com/wp-content/uploads/2026/12/Christmas-at-the-Hukilau-Marketplace-768x994.png",
        "cap": "2026 후킬라우 마켓플레이스 크리스마스 공식 행사 포스터"
      },
      {
        "src": "https://hukilaumarketplace.com/wp-content/uploads/2023/12/DSC08339-Edit-2-1024x683.jpg",
        "cap": "후킬라우 마켓플레이스 야외 광장 및 상점가 전경"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "12/22 PCC 확정 일정 직결·입장/주차/산타/미니기차 전부 무료"
  },
  {
    "title": "알로하 카이 크리스마스 루아우 (씨라이프 파크 · 12/20까지 아동 무료)",
    "stroller": true,
    "indoor": false,
    "badge": "12/14·16·17·20 성인1당 아동1 무료 · 파크 입장 포함 · 만 3세 이하 무료",
    "hours": "12/14·16·17·20·21·23·24·27 운영 · 16:00 체크인 – 20:30 종료",
    "fee": "브론즈 4인: 12/14–20 프로모션 $299.98 (12/21–27 $425.97) + 주차 $18+tax(카드 전용)",
    "img": "https://cdn.sanity.io/images/2l5jptr8/production/e0763e4bcc6ba694033768b43883e7a6fc781dd3-2400x1200.jpg",
    "imgQuery": "Aloha Kai Christmas Luau Sea Life Park Hawaii oceanfront",
    "officialUrl": "https://www.sealifeparkhawaii.com/aloha-kai-luau/packages/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sea+Life+Park+Hawaii+41-202+Kalanianaole+Hwy+Waimanalo",
    "review": "마카푸우 해안 절벽과 마나나 섬을 배경으로 열리는 씨라이프 파크의 크리스마스 시즌 루아우입니다. 특히 12/20까지(12/14·16·17·20) 유료 성인 1명당 아동 1명 무료 프로모션이 적용돼 5세 아이 요금($125.99)을 통째로 아낄 수 있고, 파크 1일–10일 입장권이 패키지에 포함됩니다.",
    "bullets": [
      "💰 12/20 이전 초특가: 12/14·16·17·20 예약 시 5세 무료 + 2세(0–3세) 무료 → 4인 $299.98로 오아후 주요 루아우 중 최강 가성비!",
      "🐬 12/23 확정 일정 참고: 12/23(수) 씨라이프 파크 돌핀 알로하가 이미 확정되어 있으니, 루아우까지 원한다면 12/23 저녁 연계 또는 12/20 이전 할인일 활용.",
      "🧥 현장 팁: 주차비 $18+tax는 **카드·애플페이 전용(현금 불가)**, 바닷바람 대비 얇은 겉옷·유모차 지참."
    ],
    "details": [
      "위치: Sea Life Park Hawaii, 41-202 Kalanianaʻole Hwy, Waimānalo, HI 96795.",
      "12/24 크리스마스 이브 및 12/25 당일에도 운영해 연휴 저녁 식사+공연 대안으로 훌륭합니다."
    ],
    "gallery": [
      {
        "src": "https://cdn.sanity.io/images/2l5jptr8/production/e0763e4bcc6ba694033768b43883e7a6fc781dd3-2400x1200.jpg",
        "cap": "씨라이프파크 공식 Aloha Kai Lūʻau 오션프런트 석양과 마나나 섬"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Sea_Life_Park_Hawaii_%2816102122019%29.jpg",
        "cap": "코올라우 산맥 아래 씨라이프파크 하와이 전경"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Makapuu_Point_Lighthouse_-_Hawaii_%286748327465%29.jpg",
        "cap": "인접 마카푸우 포인트 동부 해안 풍경"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 4,
      "family": 5
    },
    "tierReason": "12/20까지 아동 무료(4인 $300)·파크 입장 포함·동부 오션프런트 크리스마스 루아우"
  },
  {
    "title": "카일루아 목요 파머스마켓(12/17) & 알로하 홈 마켓(12/20 · 무료)",
    "stroller": true,
    "indoor": false,
    "badge": "KCC·카카아코(토)와 안 겹치는 목·일 마켓 · 무료 주차 · 지붕 구역 우천 OK",
    "hours": "목요 파머스마켓: 12/17(목) 16:00–19:00 / 알로하 홈 마켓: 12/20(일) 09:00–14:00",
    "fee": "입장·주차 무료 (12/20 산타 포토 선택 시 $20 · Keiki 마켓 전 품목 $10 미만)",
    "img": "https://alohahomemarket.com/wp-content/uploads/2021/07/Home-Slider-3.jpg",
    "imgQuery": "Kailua Thursday Farmers Market Aloha Home Market December 2026",
    "officialUrl": "https://hfbf.org/farmers-markets/kailua/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kailua+Town+Center+609+Kailua+Rd+Kailua",
    "review": "토요일 오전에 몰려 있는 KCC·카카아코 마켓과 겹치지 않는 카일루아의 알짜 목요일 저녁·일요일 오전 마켓입니다. 목요 파머스마켓(12/17)은 주차장 지붕 아래 부스가 절반이라 비가 와도 쾌적하며, 일요 알로하 홈 마켓(12/20)은 어린이 전용 Keiki 마켓($10 미만)과 산타 포토가 열립니다.",
    "bullets": [
      "🌮 12/17(목) 16:00–19:00 카일루아 파머스마켓: Kailua Town Center(609 Kailua Rd) 무료 주차 · 33개 로컬 푸드 부스(크레페·BBQ·베이커리) · 19시 칼마감이므로 16:30–17:30 방문 추천.",
      "🎁 12/20(일) 09:00–14:00 알로하 홈 마켓: 340 Uluniu St · 산타 포토(10:00–11:30 / 12:30–14:00) + 어린이 수공예 Keiki 마켓 + 유기동물 입양 행사.",
      "🏖️ 동선 팁: 두 곳 모두 카일루아 비치 파크 차 5분, 인근 타겟·홀푸즈 화장실 이용 편리."
    ],
    "details": [
      "목요 파머스마켓: 609 Kailua Rd (Kailua Town Center Longs 뒤편 무료 주차장).",
      "일요 알로하 홈 마켓: 340 Uluniu St, Kailua, HI 96734 (인접 카일루아 타운 무료 주차장 이용)."
    ],
    "gallery": [
      {
        "src": "https://alohahomemarket.com/wp-content/uploads/2021/07/Home-Slider-3.jpg",
        "cap": "알로하 홈 마켓 공식 야외 마켓 부스 및 방문객 전경"
      },
      {
        "src": "https://hfbf.org/wp-content/uploads/2021/09/IMG_4948-823x1024.jpg",
        "cap": "하와이 팜 뷰로 카일루아 목요 파머스 마켓 공식 현장 사진"
      },
      {
        "src": "https://alohahomemarket.com/wp-content/uploads/2021/07/AHM-vendor.jpg",
        "cap": "알로하 홈 마켓 로컬 아티즌 수공예 부스"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "토요 마켓과 안 겹치는 목·일 무료 마켓·무료 주차·지붕 구역 우천 대응·Keiki 마켓"
  },
  {
    "title": "로열 하와이안 밴드 무료 콘서트 (이올라니 궁전 · 12/18 금 12:00)",
    "stroller": true,
    "indoor": false,
    "badge": "12/18(금) 단 1회 정오 무료 공연 · 반얀트리 잔디 피크닉 · 유모차 자유",
    "hours": "2026-12-18(금) 12:00–13:00 (매주 금요일 정오 1시간 야외 공연 · 기상 변동 가능)",
    "fee": "야외 잔디밭 콘서트 완전 무료 ($0 · 궁전 부지 주차 2시간 $4)",
    "img": "https://www.iolanipalace.org/wp-content/uploads/2016/07/royal-hawaiian-band-header.jpg",
    "imgQuery": "Royal Hawaiian Band Free Concert Iolani Palace lawn Honolulu",
    "officialUrl": "https://www.iolanipalace.org/events/royal-hawaiian-band-concerts/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Iolani+Palace+364+S+King+St+Honolulu",
    "review": "1836년 카메하메하 3세가 창설한 미국 유일의 시립 풀타임 관악단 '로열 하와이안 밴드'의 무료 야외 콘서트입니다. 12/18(금) 정오 이올라니 궁전 반얀트리 그늘 아래 돗자리를 펴고 피크닉하듯 즐길 수 있어 2세 아이가 자유롭게 움직여도 눈치 보지 않는 고품격 무료 문화 체험입니다.",
    "bullets": [
      "🎺 12/18(금) 학회 마지막 날 낮 추천: 11:30 도착해 궁전 부지 주차장(2시간 $4) 주차 후, 반얀트리 그늘에 돗자리 펴고 포장 점심 피크닉!",
      "🎄 도보 5분 연계: 공연 직후 길 건너 카메하메하 대왕 동상 + 호놀룰루 시청(Honolulu City Lights 낮 실내 트리 전시)까지 한 번에 산책.",
      "👶 유아 팁: 야외 정원은 개인 유모차 자유 이동·부지 내 공중화장실 구비(궁전 내부 투어 시만 무료 대여 유모차로 교체)."
    ],
    "details": [
      "위치: ʻIolani Palace Grounds (대관식 정자 앞 잔디밭), 364 S King St, Honolulu, HI 96813.",
      "궁전 내 식당이 없으므로 인근에서 무스비·포케·샌드위치를 미리 포장해 오세요."
    ],
    "gallery": [
      {
        "src": "https://www.iolanipalace.org/wp-content/uploads/2016/07/royal-hawaiian-band-header.jpg",
        "cap": "이올라니 궁전 공식 Royal Hawaiian Band 공연 사진"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Royal_Hawaiian_Band_-_panoramio.jpg",
        "cap": "이올라니 궁전 정원에서 연주하는 Royal Hawaiian Band 현장"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Iolani_Palace_-_Honolulu_01.jpg",
        "cap": "호놀룰루 이올라니 궁전 정면 외관"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 4
    },
    "tierReason": "1836년 전통 하와이 왕실 관악단 무료 야외 피크닉 콘서트·시청 트리 도보 연계"
  }
];
    addEv.forEach((item) => {
      if (!T.events.some((x) => x.title === item.title)) T.events.push(item);
    });
  }
  // 기존 엄마+아이 알로힐라니 오셔나리움: 2026 SCUBA Santa 정확 일정 보강
  if (Array.isArray(T.momKids)) {
    const alo = T.momKids.find((x) => (x.title || '').includes('알로힐라니'));
    if (alo && Array.isArray(alo.bullets) && !alo.bullets.some((b) => b.includes('12/25'))) {
      alo.bullets.push('🎅 2026 SCUBA Santa 확정: 12/14–24 매일 10:30·14:30 수중 산타 먹이주기, 12/19·20·22·24 14:00–14:30 2층 포토, 12/25(금) 09:00–10:00 Longboard Club 무료 산타 포토·선물!');
    }
  }
})();
/* ALOHA_V130_EXPLORE_ADDITIONS_END */
/* ALOHA_V138_ALL_OAHU_BEACHES_START */
(function () {
  const T = window.TIPS_DATA;
  if (!T || !Array.isArray(T.beaches)) return;
  const AREA_FIX = {
    '동부·카일루아': '동부',
    '중부·서부': '서부',
    '와이키키·시내': '와이키키·남부'
  };
  T.beaches.forEach((b) => {
    if (b && AREA_FIX[b.area]) b.area = AREA_FIX[b.area];
  });
  const EXTRA_BEACHES = [{"id": "beach_makapuu", "name": "마카푸우 비치 파크", "en": "Makapuʻu Beach Park", "area": "동부", "fame": "★★★★★", "fameScore": 4.7, "fameNote": "씨라이프 파크 바로 맞은편·웅장한 용암 절벽과 토끼섬(Manana) 뷰의 동부 대표 해변", "decSafety": "주의–위험 (겨울 강한 쇼어브레이크)", "decLevel": "danger", "kidFit": "관람·모래놀이", "price": "입장·주차 무료 (공용 무료 주차장)", "pros": ["씨라이프 파크(12/23 확정) 바로 맞은편이라 동부 드라이브·등대 트레일과 완벽 연계", "에메랄드빛 파도와 검은 용암 절벽, 앞바다 토끼섬 풍경이 오아후 동부 최상급", "무료 주차장·화장실·야외 샤워기·라이프가드 상주 등 기본 편의시설 완비"], "cons": ["12월 겨울철엔 오아후 대표 바디보드 성지답게 해안 파도(쇼어브레이크)가 매우 강해 유아 입수 부적합", "천연 나무 그늘이 거의 없어 한낮엔 햇볕 차단이 필요함"], "features": "씨라이프 파크 맞은편 · 토끼섬 절경 · 바디보드 명소 · 무료 주차 · 화장실/샤워", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 무료 주차", "lat": 21.3111, "lng": -157.6601, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A182%2C%20Oahu%2C%20Hawaii%2C%20USA%2C%20southeast%20coast%20from%20Makapu%27u%20point%2C%202007.JPG?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Makapuu+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/A182%2C%20Oahu%2C%20Hawaii%2C%20USA%2C%20southeast%20coast%20from%20Makapu%27u%20point%2C%202007.JPG?width=800", "cap": "마카푸우 비치 파크 (Makapuʻu Beach Park)"}], "tier": "A", "tierScores": {"value": 5, "fame": 5, "family": 3}, "tierReason": "동부 대표 절경 해변이자 씨라이프 파크 맞은편 — 12월은 유아 입수보다 모래놀이·사진 관람 추천"}, {"id": "beach_halona_cove", "name": "할로나 비치 코브 (이터니티 비치)", "en": "Halona Beach Cove (Eternity Beach)", "area": "동부", "fame": "★★★★★", "fameScore": 4.7, "fameNote": "영화 〈지상에서 영원으로〉·〈캐리비안의 해적〉 촬영지인 용암 협곡 속 에메랄드 미니 비치", "decSafety": "위험 (겨울 강한 너울·라이프가드 없음)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료 (할로나 블로우홀 전망대 주차장 공유)", "pros": ["할로나 블로우홀 전망대 바로 아래 숨어 있는 극적인 협곡 비치 풍경", "전망대 위에서 내려다보는 것만으로도 5분 컷 인생샷 가능"], "cons": ["해변으로 내려가는 길이 가파른 바위 비탈이라 유모차·2세 동반 하강 위험", "라이프가드·화장실·샤워 전무, 12월 겨울 너울이 협곡으로 몰려 입수 금지 권장"], "features": "할로나 블로우홀 바로 아래 영화 촬영지 협곡 비치(전망대 위 관람 추천)", "facilities": "화장실 X · 샤워 X · 라이프가드 X · 무료 전망대 주차", "lat": 21.281705, "lng": -157.677583, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Eternity%20Beach%20Oahu-Janine-Sprout.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Halona+Beach+Cove+(Eternity+Beach)+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Eternity%20Beach%20Oahu-Janine-Sprout.jpg?width=800", "cap": "할로나 비치 코브 (이터니티 비치) (Halona Beach Cove (Eternity Beach))"}], "tier": "B", "tierScores": {"value": 5, "fame": 5, "family": 2}, "tierReason": "세계적 영화 촬영지 절경이나 급경사 바위길·겨울 너울로 유아 동반 시 위쪽 전망대 관람만 추천"}, {"id": "beach_bellows", "name": "벨로스 필드 비치 파크", "en": "Bellows Field Beach Park", "area": "동부", "fame": "★★★★★", "fameScore": 4.6, "fameNote": "울창한 아이언우드 소나무 그늘과 고운 밀가루 백사장으로 사랑받는 동부 주말 한정 명소", "decSafety": "보통 (무역풍 파도 확인 · 라이프가드 주말 상주)", "decLevel": "caution", "kidFit": "상", "price": "입장·주차 무료 (금 12:00–일 20:00 및 연방 공휴일만 일반 개방!)", "pros": ["백사장 바로 뒤로 울창한 소나무 그늘과 피크닉 테이블이 넓게 펼쳐져 가족 피크닉 최상", "모래가 매우 곱고 경사가 완만해 파도가 잔잔한 날 유아 모래놀이·발 담그기 좋음"], "cons": ["미 공군 기지 구역이라 월–목 및 금요일 오전엔 일반인 출입 불가(금 12시–일요일·공휴일만 개방)", "12월 동풍이 강한 날엔 잔파도와 고깔해파리 유입 확인 필요"], "features": "주말·공휴일 한정 개방 · 소나무숲 그늘 · 고운 백사장 · 무료 주차", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O(개방 시) · 무료 주차", "lat": 21.357512, "lng": -157.708954, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bellows%20Air%20Force%20Station%2C%20Oahu%2C%20Hawaii.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bellows+Field+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bellows%20Air%20Force%20Station%2C%20Oahu%2C%20Hawaii.jpg?width=800", "cap": "벨로스 필드 비치 파크 (Bellows Field Beach Park)"}], "tier": "A", "tierScores": {"value": 5, "fame": 5, "family": 4}, "tierReason": "그늘·백사장·시설 모두 최상급이나 금요일 정오–일요일·공휴일 한정 개방 일정 확인 필수"}, {"id": "beach_kalama", "name": "칼라마 비치 파크", "en": "Kalama Beach Park", "area": "동부", "fame": "★★★★☆", "fameScore": 4.2, "fameNote": "카일루아 비치 북쪽으로 이어지는 한적한 로컬 가족 해변", "decSafety": "보통–안전 (무역풍 확인)", "decLevel": "safe", "kidFit": "상", "price": "입장·주차 무료 (주택가 소규모 공원 주차장)", "pros": ["카일루아 비치와 같은 에메랄드빛 고운 백사장이면서 인파가 훨씬 한적함", "넓은 잔디 공원과 화장실·야외 샤워기 구비"], "cons": ["주차 면수가 적어 주말 오전엔 금방 만차되며, 상주 라이프가드가 없음"], "features": "카일루아 북쪽 한적한 연장선 · 고운 백사장 · 잔디 공원 · 무료 주차", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.404621, "lng": -157.739731, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kailua%20Beach%20Houses%2C%20Oahu%2C%20Hawaii.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kalama+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kailua%20Beach%20Houses%2C%20Oahu%2C%20Hawaii.jpg?width=800", "cap": "칼라마 비치 파크 (Kalama Beach Park)"}], "tier": "B", "tierScores": {"value": 5, "fame": 4, "family": 4}, "tierReason": "카일루아 비치가 붐빌 때 대체하기 좋은 한적한 로컬 가족 해변"}, {"id": "beach_kahana_bay", "name": "카하나 베이 비치 파크", "en": "Kahana Bay Beach Park", "area": "동부", "fame": "★★★★☆", "fameScore": 4.3, "fameNote": "코올라우 녹색 협곡이 반원형으로 감싸는 고요한 말발굽 만 해변", "decSafety": "안전 (만 내부 잔잔 · 수질 확인)", "decLevel": "safe", "kidFit": "상", "price": "입장·주차 무료", "pros": ["깊숙한 말발굽 만 구조라 겨울철에도 파도가 매우 잔잔하고 수심이 얕음", "아후푸아아 오 카하나 주립공원 열대 계곡 배경과 나무 그늘이 일품"], "cons": ["강물이 흘러드는 만이라 비 온 직후엔 물이 탁할 수 있고 모기 기피제 필요"], "features": "말발굽형 잔잔한 만 · 열대 계곡 절경 · 나무 그늘 · 83번 해안도로 경유지", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.554181, "lng": -157.870469, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hawaii%20-%20Kahana%20Bay%20-%20NARA%20-%2023938761%20%28cropped%29.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kahana+Bay+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hawaii%20-%20Kahana%20Bay%20-%20NARA%20-%2023938761%20%28cropped%29.jpg?width=800", "cap": "카하나 베이 비치 파크 (Kahana Bay Beach Park)"}], "tier": "B", "tierScores": {"value": 5, "fame": 4, "family": 4}, "tierReason": "PCC 가는 83번 동부 해안도로 길목의 잔잔한 피크닉·사진 스팟"}, {"id": "beach_kaaawa", "name": "카아아와 비치 파크", "en": "Kaʻaʻawa Beach Park", "area": "동부", "fame": "★★★☆☆", "fameScore": 3.8, "fameNote": "83번 해안도로변 쿠알로아 북쪽의 아담한 로컬 피크닉 해변", "decSafety": "보통 (산호초·무역풍 확인)", "decLevel": "caution", "kidFit": "중", "price": "입장·주차 무료", "pros": ["쿠알로아 랜치 바로 북쪽 도로변이라 동부 드라이브 중 잠깐 쉬어가기 편함", "화장실·샤워기·피크닉 테이블 구비"], "cons": ["백사장이 좁고 도로가 가까우며 산호초가 많아 아쿠아슈즈 필요"], "features": "83번 해안도로변 아담한 로컬 비치 · 드라이브 중간 휴식 스팟", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.551225, "lng": -157.847997, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaaawa%20Beach%20walk.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kaaawa+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaaawa%20Beach%20walk.jpg?width=800", "cap": "카아아와 비치 파크 (Kaʻaʻawa Beach Park)"}], "tier": "C", "tierScores": {"value": 5, "fame": 3, "family": 3}, "tierReason": "목적지보다는 83번 해안 드라이브 중 짧은 휴식·화장실 경유용"}, {"id": "beach_punaluu", "name": "푸날루우 비치 파크", "en": "Punaluʻu Beach Park", "area": "동부", "fame": "★★★★☆", "fameScore": 4.0, "fameNote": "외해 산호초가 파도를 막아주는 동부 83번 도로변의 잔잔한 로컬 비치", "decSafety": "안전 (산호초 보호 · 아쿠아슈즈 권장)", "decLevel": "safe", "kidFit": "상", "price": "입장·주차 무료", "pros": ["넓은 산호초 대지 안쪽이라 수심이 얕고 파도가 온순함", "PCC(라이에) 남쪽 10분 거리로 무료 주차·화장실·잔디밭 구비"], "cons": ["바닥에 산호 조각이 섞여 있어 유아 아쿠아슈즈 필수, 라이프가드 미상주"], "features": "산호초 보호 얕은 해변 · 83번 도로변 무료 주차 · 잔디 공원", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.577466, "lng": -157.882838, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Lanikai%20Beach%2002.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Punaluu+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Lanikai%20Beach%2002.jpg?width=800", "cap": "푸날루우 비치 파크 (Punaluʻu Beach Park)"}], "tier": "B", "tierScores": {"value": 5, "fame": 4, "family": 4}, "tierReason": "동부 83번 도로 북상 중 잠시 발 담그고 쉬기 좋은 무료 로컬 해변"}, {"id": "beach_hauula", "name": "하우울라 비치 파크", "en": "Hauʻula Beach Park", "area": "동부", "fame": "★★★☆☆", "fameScore": 3.7, "fameNote": "폴리네시안 문화센터(PCC) 남쪽 5분 거리의 로컬 캠핑·피크닉 해변", "decSafety": "보통 (산호초·무역풍 확인)", "decLevel": "caution", "kidFit": "중", "price": "입장·주차 무료", "pros": ["PCC 방문 전후로 잠시 들러 바다를 보며 휴식하기 좋은 위치", "나무 그늘과 피크닉 테이블·화장실 구비"], "cons": ["해변 폭이 좁고 산호초가 많아 본격적인 수영보다는 산책·피크닉 위주"], "features": "PCC 인근 로컬 해변 공원 · 무료 주차 · 피크닉 그늘", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.6142, "lng": -157.9131, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hauula%20Oahu.JPG?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Hauula+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hauula%20Oahu.JPG?width=800", "cap": "하우울라 비치 파크 (Hauʻula Beach Park)"}], "tier": "C", "tierScores": {"value": 5, "fame": 3, "family": 3}, "tierReason": "PCC 인근 짧은 휴식용 로컬 해변(본격 해수욕은 말라에카하나·카일루아 추천)"}, {"id": "beach_malaekahana", "name": "말라에카하나 비치", "en": "Malaekahana Beach", "area": "동부", "fame": "★★★★★", "fameScore": 4.6, "fameNote": "라이에·카후쿠 사이 1.6km 길게 뻗은 고운 백사장과 고트 아일랜드(Mokuʻauia) 전망의 숨은 보석", "decSafety": "안전–보통 (산호초 보호 · 라이프가드 없음)", "decLevel": "safe", "kidFit": "상", "price": "입장·주차 무료 (주립 레크리에이션 구역 무료 주차장)", "pros": ["외해 산호초가 겨울 북동풍 파도를 완화해 주며 모래가 곱고 수심이 완만함", "PCC·카후쿠 새우트럭에서 차 5분 거리, 나무 그늘과 넓은 백사장으로 한적한 가족 산책 최상"], "cons": ["상주 라이프가드가 없어 보호자 밀착 관찰 필요(앞바다 고트 아일랜드 도보 횡단은 유아 금지)"], "features": "1.6km 고운 백사장 · 고트 아일랜드 전망 · 나무 그늘 · PCC 차 5분", "facilities": "화장실 O · 야외 샤워 O · 피크닉 테이블 · 라이프가드 X · 무료 주차", "lat": 21.662301, "lng": -157.934858, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oahu%27s%20North%20Shore%20-%20M%C4%81laekahana%20Beach%20%2850101493026%29.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Malaekahana+Beach+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Oahu%27s%20North%20Shore%20-%20M%C4%81laekahana%20Beach%20%2850101493026%29.jpg?width=800", "cap": "말라에카하나 비치 (Malaekahana Beach)"}], "tier": "A", "tierScores": {"value": 5, "fame": 4, "family": 5}, "tierReason": "12/22 PCC·카후쿠 동선에서 가장 한적하고 고운 백사장을 즐길 수 있는 북동부 숨은 명소"}, {"id": "beach_fort_derussy", "name": "포트 드루시 비치 파크", "en": "Fort DeRussy Beach Park", "area": "와이키키·남부", "fame": "★★★★★", "fameScore": 4.7, "fameNote": "와이키키에서 가장 넓고 쾌적한 백사장·대형 잔디 공원이 어우러진 가족 명소", "decSafety": "매우 안전 (수영 최상)", "decLevel": "safe", "kidFit": "최상", "price": "입장 무료 · 공원 주차장 유료(숙소·힐튼에서 도보권)", "pros": ["힐튼 라군과 할레쿨라니 사이에 위치해 와이키키 중앙보다 훨씬 넓고 여유로운 백사장", "뒤편 넓은 잔디밭·야자수 그늘·미 육군 박물관(무료 실내)과 바로 연결되어 5·2세 동반 최상"], "cons": ["쿠히오 방파제보다는 잔파도가 약간 있는 편(일반 와이키키 수준)"], "features": "와이키키 최광폭 백사장 · 대형 잔디 그늘 · 육군 박물관 인접 · 힐튼 학회장 도보 3분", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 배구 코트", "lat": 21.27964, "lng": -157.83425, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2025-02-05%20Waik%C4%ABk%C4%AB%2002.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Fort+DeRussy+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/2025-02-05%20Waik%C4%ABk%C4%AB%2002.jpg?width=800", "cap": "포트 드루시 비치 파크 (Fort DeRussy Beach Park)"}], "tier": "S", "tierScores": {"value": 5, "fame": 5, "family": 5}, "tierReason": "와이키키에서 가장 여유로운 백사장과 넓은 잔디 그늘 — 힐튼 학회 합류 동선에 완벽"}, {"id": "beach_diamond_head_beach", "name": "다이아몬드 헤드 비치 파크", "en": "Diamond Head Beach Park", "area": "와이키키·남부", "fame": "★★★★☆", "fameScore": 4.4, "fameNote": "다이아몬드 헤드 등대 아래 절벽 전망과 서퍼·윈드서퍼가 어우러진 남부 해안 공원", "decSafety": "주의 (산호초·조류 강함 · 관람 위주)", "decLevel": "caution", "kidFit": "관람전용", "price": "입장·주차 무료 (도로변 전망대 무료 주차)", "pros": ["와이키키에서 차 5분, 등대 아래 탁 트인 남부 바다와 서퍼들을 내려다보는 절경", "12월 겨울철 운이 좋으면 먼바다 혹등고래 분수도 관찰 가능"], "cons": ["해변으로 내려가는 경사로가 길고 수중 산호초·조류가 강해 유아 수영 부적합"], "features": "다이아몬드 헤드 등대 아래 절벽 해변 · 무료 전망대 주차 · 서핑 관람", "facilities": "야외 샤워 O · 화장실 X · 라이프가드 X · 무료 주차", "lat": 21.25495, "lng": -157.80711, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond%20Head%20Beach%20%285214944699%29.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diamond+Head+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond%20Head%20Beach%20%285214944699%29.jpg?width=800", "cap": "다이아몬드 헤드 비치 파크 (Diamond Head Beach Park)"}], "tier": "B", "tierScores": {"value": 5, "fame": 4, "family": 3}, "tierReason": "유아 수영보다는 카할라·동부 드라이브 출발 시 5분 전망 관람 스팟으로 적합"}, {"id": "beach_cromwells", "name": "크롬웰스 / 카알라와이 비치", "en": "Cromwell's / Kaʻalawai Beach", "area": "와이키키·남부", "fame": "★★★★☆", "fameScore": 4.1, "fameNote": "블랙 포인트 고급 주택가 아래 숨겨진 한적한 백사장과 암반 해수 풀", "decSafety": "보통 (산호초·암반 주의 · 라이프가드 없음)", "decLevel": "caution", "kidFit": "중", "price": "입장 무료 · 주택가 노상 주차(협소)", "pros": ["관광객이 적어 조용한 분위기와 맑은 바닷물"], "cons": ["주차가 매우 협소하고 좁은 계단·골목 접근, 화장실·샤워·라이프가드 전무로 유아 동반 불편"], "features": "블랙 포인트 로컬 숨은 비치 · 조용한 백사장", "facilities": "화장실 X · 샤워 X · 라이프가드 X", "lat": 21.25665, "lng": -157.79936, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Cromwell's+/+Kaalawai+Beach+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800", "cap": "크롬웰스 / 카알라와이 비치 (Cromwell's / Kaʻalawai Beach)"}], "tier": "C", "tierScores": {"value": 4, "fame": 4, "family": 2}, "tierReason": "로컬·성인용 숨은 비치 — 유아 동반 시 인근 카이마나·와이알라에 비치가 훨씬 편리"}, {"id": "beach_maunalua_bay", "name": "마우날루아 베이 비치 파크", "en": "Maunalua Bay Beach Park", "area": "와이키키·남부", "fame": "★★★★☆", "fameScore": 4.0, "fameNote": "하와이 카이 입구의 탁 트인 만과 선셋·보트 선착장 공원", "decSafety": "보통 (얕은 산호초·보트 통행 주의)", "decLevel": "caution", "kidFit": "관람·피크닉", "price": "입장·주차 무료 (넓은 공용 무료 주차장)", "pros": ["코코 헤드와 다이아몬드 헤드 방면 일몰 전망이 뛰어나고 주차가 매우 넉넉함", "코코 마리나·코스트코 하와이카이 인근이라 동부 이동 중 잠깐 쉬기 좋음"], "cons": ["보트 램프와 얕은 산호·해초 지대라 해수욕보다는 산책·피크닉·수상 스포츠 출발지 성격"], "features": "하와이 카이 무료 주차 공원 · 일몰 명소 · 보트/제트스키 출발지", "facilities": "화장실 O · 야외 샤워 O · 넓은 무료 주차 · 라이프가드 X", "lat": 21.283741, "lng": -157.71732, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Maunalua%20Bay%20%285721372240%29.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Maunalua+Bay+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Maunalua%20Bay%20%285721372240%29.jpg?width=800", "cap": "마우날루아 베이 비치 파크 (Maunalua Bay Beach Park)"}], "tier": "C", "tierScores": {"value": 5, "fame": 4, "family": 3}, "tierReason": "해수욕보다는 하와이 카이 드라이브 중 일몰 감상·피크닉 휴식 거점"}, {"id": "beach_haleiwa_alii", "name": "할레이바 알리이 비치 파크", "en": "Haleʻiwa Aliʻi Beach Park", "area": "노스쇼어", "fame": "★★★★★", "fameScore": 4.6, "fameNote": "할레이바 타운 바로 옆·겨울 서핑 대회 개최지이자 라니아케아 대체 거북이 출몰 해변", "decSafety": "위험 (겨울 파도 강함 · 관람·모래놀이 위주)", "decLevel": "danger", "kidFit": "관람·모래놀이", "price": "입장·주차 무료 (대형 무료 주차장)", "pros": ["라니아케아 거북이 비치와 달리 넓은 무료 주차장·화장실·샤워·라이프가드·잔디 그늘 완벽 구비", "할레이바 타운에서 차 2분 거리이며 해변에서 바다거북을 만날 확률도 높음"], "cons": ["12월 겨울철엔 노스쇼어 대형 너울이 밀려오므로 유아 입수는 피하고 잔디·백사장 관람 권장"], "features": "할레이바 대표 대형 비치 공원 · 무료 주차 · 화장실/샤워 · 바다거북 출몰", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 대형 무료 주차", "lat": 21.5932, "lng": -158.10865, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa%20Beach%20%2827239854774%29.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Haleiwa+Alii+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa%20Beach%20%2827239854774%29.jpg?width=800", "cap": "할레이바 알리이 비치 파크 (Haleʻiwa Aliʻi Beach Park)"}], "tier": "A", "tierScores": {"value": 5, "fame": 5, "family": 4}, "tierReason": "라니아케아 정체·화장실 부재 시 최고의 노스쇼어 플랜B 가족 해변 공원(12월 관람·모래놀이)"}, {"id": "beach_haleiwa_park", "name": "할레이바 비치 파크", "en": "Haleʻiwa Beach Park", "area": "노스쇼어", "fame": "★★★★☆", "fameScore": 4.2, "fameNote": "할레이바 항구 북쪽·넓은 잔디밭과 카약·SUP 대여가 유명한 로컬 가족 공원", "decSafety": "주의 (겨울 너울 확인 · 만 안쪽 비교적 온순)", "decLevel": "caution", "kidFit": "중", "price": "입장·주차 무료", "pros": ["할레이바 보트 하버 방파제 안쪽이라 다른 노스쇼어 해변보다 파도가 다소 완만함", "넓은 무료 주차장·화장실·야외 샤워·피크닉 그늘 완비"], "cons": ["12월 대형 너울 경보 시엔 만 안쪽도 조류가 생길 수 있어 현장 라이프가드 깃발 확인 필수"], "features": "할레이바 항구 북쪽 공원 · 넓은 무료 주차 · 카약/SUP 거점", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 무료 주차", "lat": 21.598602, "lng": -158.10318, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa%20Beach%20Park%20%2827817714346%29.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Haleiwa+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa%20Beach%20Park%20%2827817714346%29.jpg?width=800", "cap": "할레이바 비치 파크 (Haleʻiwa Beach Park)"}], "tier": "B", "tierScores": {"value": 5, "fame": 4, "family": 4}, "tierReason": "할레이바 타운 방문 시 편하게 주차하고 바다를 보며 휴식하기 좋은 로컬 공원"}, {"id": "beach_ehukai_pipeline", "name": "반자이 파이프라인 (에후카이 비치 파크)", "en": "Banzai Pipeline (Ehukai Beach Park)", "area": "노스쇼어", "fame": "★★★★★", "fameScore": 5.0, "fameNote": "세계에서 가장 유명한 겨울 빅웨이브 서핑 성지 — 12월 파이프 마스터스 무대", "decSafety": "극도 위험 (겨울 빅웨이브 · 입수 절대 금지)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료 (서핑 대회 기간 조기 만차 주의)", "pros": ["12월 하와이 여행에서만 직관할 수 있는 세계 최고 프로 서퍼들의 거대 튜브 파도 장관", "백사장이 넓고 화장실·야외 샤워·라이프가드 상주(관람석처럼 백사장 위에서 안전하게 관람)"], "cons": ["12월 파도가 집채만 해 입수 절대 금지(해안선 가까이 서는 것도 주의)", "대회 기간엔 주차장 만차 및 카메하메하 하이웨이 정체 극심"], "features": "세계 최고 서핑 성지 · 12월 빅웨이브 직관 · 무료 주차 · 화장실/샤워", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 무료 주차", "lat": 21.662347, "lng": -158.053987, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sunset_at_Sunset_Beach%2C_Pupukea%2C_Oahu%2C_Hawaii.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Banzai+Pipeline+(Ehukai+Beach+Park)+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sunset_at_Sunset_Beach%2C_Pupukea%2C_Oahu%2C_Hawaii.jpg?width=800", "cap": "반자이 파이프라인 (에후카이 비치 파크) (Banzai Pipeline (Ehukai Beach Park))"}], "tier": "A", "tierScores": {"value": 5, "fame": 5, "family": 3}, "tierReason": "12월 노스쇼어 방문 시 세계 최고 빅웨이브를 무료 직관하는 필수 관람 스팟(입수 절대 금지)"}, {"id": "beach_chuns_reef", "name": "춘스 리프 비치", "en": "Chun's Reef Beach", "area": "노스쇼어", "fame": "★★★★☆", "fameScore": 4.2, "fameNote": "라니아케아와 와이메아 사이·서핑 레슨과 바다거북 출몰로 알려진 노스쇼어 해변", "decSafety": "위험 (겨울 파도 강함 · 입수 금지)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료 (도로변 비포장 주차)", "pros": ["라니아케아보다 비교적 한산하게 노스쇼어 겨울 파도와 서퍼들을 구경 가능"], "cons": ["화장실·샤워·라이프가드 전무, 12월 겨울철엔 유아 입수 불가"], "features": "라니아케아 북쪽 서핑·거북이 스팟 · 12월 관람 전용", "facilities": "화장실 X · 샤워 X · 라이프가드 X · 도로변 무료 주차", "lat": 21.62352, "lng": -158.08112, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Chuns%20Reef%20Beach.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Chun's+Reef+Beach+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Chuns%20Reef%20Beach.jpg?width=800", "cap": "춘스 리프 비치 (Chun's Reef Beach)"}], "tier": "C", "tierScores": {"value": 5, "fame": 4, "family": 2}, "tierReason": "편의시설이 없어 유아 동반 시 할레이바 알리이·와이메아 베이 관람을 우선 추천"}, {"id": "beach_kawela_bay", "name": "카웰라 베이", "en": "Kawela Bay", "area": "노스쇼어", "fame": "★★★★☆", "fameScore": 4.4, "fameNote": "터틀베이 바로 서쪽·울창한 반얀트리 숲길 너머로 펼쳐지는 고요한 반달 만", "decSafety": "보통–안전 (만 내부 보호 · 라이프가드 없음)", "decLevel": "safe", "kidFit": "상", "price": "입장·주차 무료 (과일 가판대 인근 지정 주차 후 도보 5–8분)", "pros": ["깊은 만 구조와 외해 암초 덕분에 12월 노스쇼어에서도 물결이 비교적 잔잔한 숨은 명소", "영화 〈헝거게임〉·〈로스트〉 촬영지인 거대 반얀트리 숲길 산책 분위기가 환상적"], "cons": ["화장실·샤워·라이프가드 전무, 비포장 흙길이라 유모차보다 아기띠·도보 추천"], "features": "터틀베이 인근 숨은 반달 만 · 거대 반얀트리 숲길 · 한적한 자연 비치", "facilities": "화장실 X · 샤워 X · 라이프가드 X · 무료 지정 주차", "lat": 21.695635, "lng": -158.007463, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kuilima_Cove_Sunrise_(174126043).jpeg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kawela+Bay+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kuilima_Cove_Sunrise_(174126043).jpeg?width=800", "cap": "카웰라 베이 (Kawela Bay)"}], "tier": "B", "tierScores": {"value": 5, "fame": 4, "family": 4}, "tierReason": "터틀베이·쿠일리마 코브 방문 시 함께 둘러보기 좋은 한적한 숲길·잔잔한 만"}, {"id": "beach_mokuleia", "name": "모쿨레이아 비치 파크", "en": "Mokuleʻia Beach Park", "area": "노스쇼어", "fame": "★★★★☆", "fameScore": 4.1, "fameNote": "할레이바 서쪽 딜링햄 비행장 맞은편·끝없이 이어지는 한적한 백사장", "decSafety": "위험 (겨울 북서 너울·라이프가드 없음)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료", "pros": ["관광객이 거의 없는 고요한 긴 해변과 머리 위로 날아오르는 글라이더 풍경"], "cons": ["12월 겨울 북서 너울과 산호초로 입수 부적합, 라이프가드 미상주"], "features": "할레이바 서쪽 한적한 해변 · 글라이더 전망 · 무료 주차", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.580963, "lng": -158.205512, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2023-04-19%2C%20Mokul%C4%93%CA%BBia%20Beach%20Park%2C%20Mokul%C4%93ia%2C%20Hawaii%2C%2002.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Mokuleia+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/2023-04-19%2C%20Mokul%C4%93%CA%BBia%20Beach%20Park%2C%20Mokul%C4%93ia%2C%20Hawaii%2C%2002.jpg?width=800", "cap": "모쿨레이아 비치 파크 (Mokuleʻia Beach Park)"}], "tier": "C", "tierScores": {"value": 5, "fame": 4, "family": 2}, "tierReason": "노스쇼어 서쪽 끝 드라이브 여유 시 들르는 한적한 산책·관람 해변"}, {"id": "beach_yokohama", "name": "요코하마 베이 (케아와울라 비치)", "en": "Yokohama Bay (Keawaʻula Beach)", "area": "서부", "fame": "★★★★★", "fameScore": 4.6, "fameNote": "오아후 서쪽 포장도로 끝자락·와이아나에 절벽과 청록빛 바다가 만나는 야생 절경", "decSafety": "극도 위험 (겨울 강한 쇼어브레이크 · 입수 금지)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료 (주립공원 무료 주차장)", "pros": ["개발되지 않은 오아후 원시 해안 절경과 12월 먼바다 혹등고래·스피너 돌고래 관찰 명소", "화장실·야외 샤워·라이프가드 상주 및 넓은 무료 주차장 구비"], "cons": ["와이키키에서 편도 70–85분 장거리이며, 12월 겨울 파도·쇼어브레이크가 매우 강해 유아 입수 절대 금지", "주변 식당·상점·그늘이 전혀 없고 차량 귀중품 보관 주의 필수"], "features": "오아후 서쪽 끝 야생 절경 · 돌고래/고래 관찰 · 무료 주차 · 화장실/샤워", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 무료 주차", "lat": 21.5488, "lng": -158.242, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/On%20the%20trail%20%40%20Yokohama%20Bay%20to%20Kaena%20Point%2C%20Oahu%2C%20Hawaii%20-%20panoramio.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Yokohama+Bay+(Keawaula+Beach)+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/On%20the%20trail%20%40%20Yokohama%20Bay%20to%20Kaena%20Point%2C%20Oahu%2C%20Hawaii%20-%20panoramio.jpg?width=800", "cap": "요코하마 베이 (케아와울라 비치) (Yokohama Bay (Keawaʻula Beach))"}], "tier": "B", "tierScores": {"value": 5, "fame": 5, "family": 2}, "tierReason": "압도적 서부 절경 명소이나 장거리 운전·강한 겨울 파도로 유아 동반 시 코올리나/포카이 베이 우선 권장"}, {"id": "beach_makua", "name": "마쿠아 비치", "en": "Makua Beach", "area": "서부", "fame": "★★★★☆", "fameScore": 4.3, "fameNote": "웅장한 마쿠아 계곡 절벽 아래 펼쳐지는 서부 야생 백사장·돌고래 출몰 명소", "decSafety": "위험 (겨울 파도 강함 · 라이프가드 없음)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료 (도로변 비포장 주차)", "pros": ["웅장한 산악 절벽을 등진 드넓은 백사장 풍경과 오전 중 스피너 돌고래 관찰 가능"], "cons": ["화장실·샤워·라이프가드·그늘 전무, 겨울철 강한 파도로 유아 입수 불가"], "features": "마쿠아 계곡 절벽 배경 · 야생 백사장 · 돌고래 관람", "facilities": "화장실 X · 샤워 X · 라이프가드 X", "lat": 21.536083, "lng": -158.230771, "img": "https://upload.wikimedia.org/wikipedia/commons/3/35/Pokai_Bucht_auf_Oahu.jpg", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Makua+Beach+Oahu+HI", "gallery": [{"src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Pokai_Bucht_auf_Oahu.jpg", "cap": "마쿠아 비치 (Makua Beach)"}], "tier": "C", "tierScores": {"value": 5, "fame": 4, "family": 2}, "tierReason": "요코하마 베이 가는 길에 차창·짧은 포토스팟으로 감상하기 좋은 야생 해변"}, {"id": "beach_makaha", "name": "마카하 비치 파크", "en": "Makaha Beach Park", "area": "서부", "fame": "★★★★☆", "fameScore": 4.4, "fameNote": "서부 오아후를 대표하는 황금빛 백사장과 겨울 빅웨이브 서핑 명소", "decSafety": "극도 위험 (겨울 대형 파도 · 입수 금지)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료", "pros": ["넓고 고운 황금빛 백사장과 선명한 에메랄드 바다, 라이프가드·화장실·샤워 구비"], "cons": ["12월 겨울철엔 서부 대표 빅웨이브가 밀려와 해안 쇼어브레이크가 매우 위험함"], "features": "서부 대표 서핑 비치 · 황금빛 백사장 · 무료 주차 · 화장실/샤워", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 무료 주차", "lat": 21.4764, "lng": -158.2204, "img": "https://upload.wikimedia.org/wikipedia/commons/3/35/Pokai_Bucht_auf_Oahu.jpg", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Makaha+Beach+Park+Oahu+HI", "gallery": [{"src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Pokai_Bucht_auf_Oahu.jpg", "cap": "마카하 비치 파크 (Makaha Beach Park)"}], "tier": "C", "tierScores": {"value": 5, "fame": 4, "family": 2}, "tierReason": "겨울엔 위험한 서핑 파도로 관람 전용(서부 유아 물놀이는 코올리나·포카이 베이 추천)"}, {"id": "beach_electric", "name": "일렉트릭 비치 (카헤 포인트 비치 파크)", "en": "Electric Beach (Kahe Point Beach Park)", "area": "서부", "fame": "★★★★★", "fameScore": 4.6, "fameNote": "발전소 온수 배출구 주변으로 수백 마리 열대어·바다거북·돌고래가 모이는 스노클링 성지", "decSafety": "주의–위험 (깊은 수심·조류 강함 · 성인 상급자용)", "decLevel": "danger", "kidFit": "관람전용", "price": "입장·주차 무료 (코올리나 차 5분)", "pros": ["오아후에서 해양 생물 밀도가 손꼽히는 스노클링 포인트(성인 수영 상급자 기준)", "코올리나 라군에서 북쪽으로 차 5분 거리, 무료 주차·화장실·샤워 구비"], "cons": ["입수 지점 파도·수심·조류가 강하고 라이프가드가 없어 5·2세 유아 입수 절대 불가", "주차장 차량 털이 주의 구역(귀중품 보관 금지)"], "features": "오아후 최정상 스노클링 포인트(상급자) · 코올리나 차 5분 · 무료 주차", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.3531, "lng": -158.1304, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ko_Olina_Lagune.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Electric+Beach+(Kahe+Point+Beach+Park)+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ko_Olina_Lagune.jpg?width=800", "cap": "일렉트릭 비치 (카헤 포인트 비치 파크) (Electric Beach (Kahe Point Beach Park))"}], "tier": "B", "tierScores": {"value": 5, "fame": 5, "family": 2}, "tierReason": "성인 스노클링 명소로 유명하나 조류·수심이 강해 유아 동반 가족은 바로 옆 코올리나 라군 강력 추천"}, {"id": "beach_white_plains", "name": "화이트 플레인스 비치", "en": "White Plains Beach", "area": "서부", "fame": "★★★★☆", "fameScore": 4.3, "fameNote": "카폴레이·에와 남쪽·완만하고 긴 파도로 하와이 초보 서핑 레슨 1순위로 꼽히는 해변", "decSafety": "보통–안전 (완만한 남쪽 파도 · 라이프가드 상주)", "decLevel": "safe", "kidFit": "상", "price": "입장·주차 무료 (대형 무료 주차장)", "pros": ["남향 해변이라 12월 겨울에도 북서 너울 영향을 덜 받아 파도가 온순하고 일정함", "넓은 무료 주차장·화장실·샤워·라이프가드·피크닉 파빌리온 완비"], "cons": ["와이키키에서 차 40분 거리로 서부(하와이안 철도·코올리나) 일정에 묶을 때만 효율적"], "features": "초보 서핑 성지 · 12월 비교적 온순한 남향 해변 · 무료 주차 · 라이프가드", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 O · 대형 무료 주차", "lat": 21.3035, "lng": -158.0452, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Barbers%20Point%20Beach%20Park%2C%20July%202010%20-%20panoramio.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=White+Plains+Beach+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Barbers%20Point%20Beach%20Park%2C%20July%202010%20-%20panoramio.jpg?width=800", "cap": "화이트 플레인스 비치 (White Plains Beach)"}], "tier": "B", "tierScores": {"value": 5, "fame": 4, "family": 4}, "tierReason": "서부 에와 기차·카폴레이 일정과 연계하기 좋은 온순한 무료 가족 해변"}, {"id": "beach_ewa_beach", "name": "에와 비치 파크", "en": "Ewa Beach Park", "area": "서부", "fame": "★★★☆☆", "fameScore": 3.8, "fameNote": "바다 건너 호놀룰루 스카이라인과 다이아몬드 헤드가 한눈에 보이는 에와 로컬 해변 공원", "decSafety": "안전 (잔잔한 남향 해안 · 해초/산호 확인)", "decLevel": "safe", "kidFit": "중", "price": "입장·주차 무료", "pros": ["와이키키와 다이아몬드 헤드를 서쪽에서 바라보는 색다른 뷰와 넓은 잔디 공원", "하와이안 철도(에와)에서 차 10분 거리, 무료 주차·화장실 구비"], "cons": ["연안에 해초와 산호 조각이 섞여 있어 수영보다는 산책·피크닉 위주"], "features": "호놀룰루·다이아몬드헤드 원경 뷰 · 넓은 잔디 공원 · 무료 주차", "facilities": "화장실 O · 야외 샤워 O · 라이프가드 X · 무료 주차", "lat": 21.313649, "lng": -157.99178, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ewa%20Aerial.jpg?width=800", "mapUrl": "https://www.google.com/maps/search/?api=1&query=Ewa+Beach+Park+Oahu+HI", "gallery": [{"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ewa%20Aerial.jpg?width=800", "cap": "에와 비치 파크 (Ewa Beach Park)"}], "tier": "C", "tierScores": {"value": 5, "fame": 3, "family": 3}, "tierReason": "에와 기차 체험 후 잠시 바다 뷰 피크닉을 즐기기 좋은 로컬 공원"}];
  EXTRA_BEACHES.forEach((item) => {
    if (!T.beaches.some((x) => x.id === item.id || x.name === item.name)) {
      T.beaches.push(item);
    }
  });
})();
/* ALOHA_V138_ALL_OAHU_BEACHES_END */
