(function () {
  const M = 'https:' + '//maps.google.com/?q=';
  window.TIPS_DATA = {
    events: [
      {
        title: 'Honolulu City Lights (호놀룰루 시청)',
        when: '12월 매일 08:00–22:00 (무료)',
        desc: '호놀룰루 시청(Honolulu Hale) 앞 초대형 크리스마스 트리와 샤카 산타(Shaka Santa)·투투 멜레(Tūtū Mele) 조형물. 저녁 점등 시간대 가족 산책·사진 명소.',
        mapUrl: M + 'Honolulu+Hale+530+S+King+St+Honolulu'
      },
      {
        title: '힐튼 하와이안 빌리지 금요일 불꽃놀이',
        when: '12/18(금), 12/25(금) 19:45 (무료)',
        desc: '매주 금요일 밤 와이키키 해변 위로 올라가는 불꽃놀이. 12/18(학회 마지막 날 저녁) 또는 12/25(성탄절 밤) 가족 관람 추천.',
        mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu'
      },
      {
        title: '알라모아나 센터 산타 포토 & 크리스마스 쇼',
        when: '12/24(목)까지 운영 (Centerstage)',
        desc: '센터스테이지 홀리데이 공연 및 산타 포토. 일반 쇼핑객 주차 무료.',
        mapUrl: M + 'Ala+Moana+Center+Honolulu'
      },
      {
        title: '12/24–12/25 크리스마스 마트·명소 휴무 주의',
        when: '12/24 조기 마감 · 12/25 전면 휴무 다수',
        desc: '12/24 코스트코(17:00)·월마트(18:00)·타겟(20:00) 조기 마감, 12/25 코스트코·월마트·타겟·하나우마 베이 휴무. 12/23까지 식재료 사전 구매 필수(25일엔 월그린/CVS/세븐일레븐 일부만 영업).',
        mapUrl: M + 'Walmart+Honolulu+Keeauamoku'
      }
    ],
    activities: [
      {
        slotGroup: '12/15–18 낮 (엄마+연석·연아)',
        title: '호놀룰루 동물원 (Honolulu Zoo)',
        meta: '숙소 도보 5분 · 입장 10:00–15:00(16:00 마감)',
        desc: '성인 $21 / 3–12세 $13 / 만 2세 이하 무료. 자차 이동 시 맞은편 Waikiki Shell 주차장 무료 주차 가능.',
        mapUrl: M + 'Honolulu+Zoo+Waikiki'
      },
      {
        slotGroup: '12/15–18 낮 (엄마+연석·연아)',
        title: '와이키키 아쿠아리움 (Waikiki Aquarium)',
        meta: '카피올라니 공원 옆 · 소요 60–90분',
        desc: '하와이 몽크실, 산호초, 대왕조개 전시. 실내·야외가 컴팩트해 유모차 동반(만 2세·5세)으로 부담 없음.',
        mapUrl: M + 'Waikiki+Aquarium+Honolulu'
      },
      {
        slotGroup: '빈 날 (12/19, 12/24, 12/26)',
        title: '하나우마 베이 스노클링',
        meta: '수–일 06:45–16:00 (월·화·12/25 휴무)',
        desc: '비거주자 $25(만 12세 이하 무료), 주차 $3(현금). 방문 48시간 전 하와이 시각 07:00 온라인 예약 필수(예: 12/19 방문은 12/17 07:00 예약).',
        mapUrl: M + 'Hanauma+Bay+Nature+Preserve'
      },
      {
        slotGroup: '빈 날 (12/19, 12/24, 12/26)',
        title: '쿠알로아 랜치 Movie Sites 투어',
        meta: '90분 빈티지 버스 투어 · 전 연령 가능',
        desc: '성인 ~$63 / 3–12세 ~$42 / 0–2세 무료. 버스 탑승 위주라 만 2세·5세 아이와 함께 쥬라기공원 촬영지 관람하기 좋음.',
        mapUrl: M + 'Kualoa+Ranch+Kaneohe+HI'
      }
    ],
    restaurants: [
      {
        area: '와이키키·카파훌루',
        name: '마루가메 우동 (Marugame Udon Waikiki)',
        hours: '매일 10:00–23:00',
        note: '2310 Kuhio Ave. 아이들이 먹기 좋은 우동·튀김, 회전 빠르고 가격 합리적.',
        mapUrl: M + '2310+Kuhio+Ave+Honolulu+HI'
      },
      {
        area: '와이키키·카파훌루',
        name: '스테이크 섁 (Steak Shack)',
        hours: '일–목 10:30–19:00 · 금–토 10:30–19:30',
        note: '2161 Kalia Rd. 해변 앞 가성비 스테이크·치킨 플레이트. 금요일 불꽃놀이 전 포장 추천.',
        mapUrl: M + '2161+Kalia+Rd+Honolulu+HI'
      },
      {
        area: '와이키키·카파훌루',
        name: '레인보우 드라이브인 (Rainbow Drive-In)',
        hours: '매일 07:00–21:00 (12/24 18:00 마감 · 12/25 휴무)',
        note: '3308 Kanaina Ave. 하와이 로컬 로코모코·믹스 플레이트. 숙소에서 차량 5분.',
        mapUrl: M + '3308+Kanaina+Ave+Honolulu+HI'
      },
      {
        area: '와이키키·카파훌루',
        name: '츠루톤탄 (Tsurutontan Waikiki)',
        hours: '매일 11:30–21:00',
        note: '로열하와이안센터 B동 3층. 키즈 우동 세트($12.95) 구비.',
        mapUrl: M + 'Tsurutontan+Royal+Hawaiian+Center'
      },
      {
        area: '알라모아나·카카아코',
        name: '지오바니 새우트럭 카카아코점',
        hours: '일–목 11:00–20:00 · 금–토 11:00–21:00',
        note: '458 Keawe St 2층. 노스쇼어까지 못 가도 실내에서 갈릭 쉬림프 식사 가능.',
        mapUrl: M + '458+Keawe+St+Honolulu+HI'
      },
      {
        area: '알라모아나·카카아코',
        name: '알라모아나 센터 푸드코트 (Makai Market)',
        hours: '센터 운영시간 내 · 일반 주차 무료',
        note: '학회장(힐튼) 인근. 온 가족이 각자 원하는 메뉴를 고르기 좋고 유모차 이동 편리.',
        mapUrl: M + 'Ala+Moana+Center+Honolulu'
      },
      {
        area: '노스쇼어·PCC 방면',
        name: '지오바니 새우트럭 카후쿠 / 할레이바',
        hours: '카후쿠 10:30–18:30 · 할레이바 10:30–17:00',
        note: '야외 테이블이라 아이 동반 부담 적음(카후쿠 주차 $2). 12/22 PCC 또는 12/26 드라이브 연계.',
        mapUrl: M + '56-505+Kamehameha+Hwy+Kahuku+HI'
      }
    ],
    drivingCards: [
      {
        title: 'HNL 공항 Hertz Gold Plus 픽업·반납',
        warn: false,
        items: [
          '<strong>위치:</strong> HNL 통합 렌터카 센터(CONRAC, 300 Rodgers Blvd, 05:30–23:59). 터미널 2 수하물 수취대 26·31번 맞은편 횡단보도 도보 또는 셔틀 이용.',
          '<strong>Gold+ 이용:</strong> Gold Board/Booth에서 배정 스톨 확인(첫 대여·해외 면허 확인 필요 시 대면 확인). <strong>배우자 무료 추가 운전자</strong> 적용(배우자 유효 면허·본인 명의 신용카드 지참).',
          '<strong>반납 & 유예:</strong> 유예 시간 <strong>29분</strong>(30분 초과 시 추가 요금). 반납 직전 공항 옆 Texaco(986 Valkenburgh St) 또는 Costco Iwilei 주유 추천.'
        ]
      },
      {
        title: '셀프 주유 & 한국 카드 ZIP 코드 오류 대처',
        warn: false,
        items: [
          '<strong>유종:</strong> 렌터카는 일반 휘발유 <strong>Regular (87)</strong> 선택.',
          '<strong>ZIP 오류 시:</strong> 무인 주유기에서 한국 카드 ZIP 코드가 거절되면 주유기 번호(Pump #) 확인 후 <strong>실내 카운터(Pay Inside)</strong>에서 "$40 on Pump 5"처럼 선결제하세요(남은 차액 자동 취소). 비접촉(Tap to Pay) 터치 결제도 일부 통과됩니다.'
        ]
      },
      {
        title: '하와이 교통법규 & 차량 도난 예방',
        warn: true,
        items: [
          '<strong>카시트 의무 (HRS §291-11.5):</strong> 만 2세(연아)는 <strong>하네스 카시트</strong> 필수, 만 5세(연석)는 <strong>부스터 시트</strong> 필수.',
          '<strong>휴대폰 금지 (HRS §291C-137):</strong> 신호 대기 중에도 조작 금지(벌금 $347, 스쿨존 $447). 보행 중 횡단보도 휴대폰 사용도 금지.',
          '<strong>차량 도난 예방 (HPD):</strong> 실내에 물건을 절대 두지 말고, 관광지 도착 후 트렁크에 넣지 말고 <strong>출발 전 미리 트렁크에 보관</strong>하세요.'
        ]
      }
    ],
    parkingTable: [
      { place: 'Aston Waikiki Sunset (숙소)', fee: '무료 (2026.09.01–)', note: '차량 높이 6ft(약 183cm) 이하, 선착순, 게이트 카드 반납', url: M + '229+Paoakalani+Ave+Honolulu+HI+96815' },
      { place: '알라모아나 센터', fee: '무료 (일반 쇼핑객)', note: '일부 유료 구역 표지 주의, 야간 방치 금지', url: M + 'Ala+Moana+Center+Honolulu' },
      { place: '로열 하와이안 센터', fee: '$4/30분 ($25 구매 시 1시간 무료)', note: '2026.08.25부터 티켓리스(번호판 인식)', url: M + 'Royal+Hawaiian+Center+Honolulu' },
      { place: '알라와이 보트 하버', fee: '유료 $1/h (레크리에이션 6h 무료)', note: '단속 매우 엄격 — 위반 시 즉시 견인($165+)', url: M + 'Ala+Wai+Small+Boat+Harbor+Honolulu' },
      { place: '다이아몬드 헤드', fee: '차량 $10 + 입장 1인 $5', note: '사전 예약 필수, 예약 시작 30분 경과 시 입장 불가', url: M + 'Diamond+Head+State+Monument+Honolulu' },
      { place: '하나우마 베이', fee: '차량 $3 (현금) + 입장 $25', note: '48시간 전 07:00 예약 필수, 만차 시 주차 불가', url: M + 'Hanauma+Bay+Nature+Preserve' },
      { place: '라니카이 비치', fee: '순환도로 주차 전면 금지', note: '2026.07부터 Mokulua·Aalapapa Dr 금지 → 카일루아 파크 주차', url: M + 'Kailua+Beach+Park+HI' }
    ],
    hotelInfo: [
      { title: '무료 셀프 주차 & 높이 제한', desc: '2026년 9월 1일부터 무료 셀프 주차 지원. 단, 높이 6ft(약 183cm) 이하 차량만 진입 가능하며 자리 선착순(게이트 카드 보증금/체크아웃 반납).' },
      { title: '6층 수영장 & 가스 바베큐 그릴', desc: '수영장 09:00–21:00 운영, 6층 데크 무료 가스 바베큐 그릴 이용 가능. (참고: 2026년 12월 말까지 6층 일부 리노베이션 공사 진행 중이나 수영장·바베큐 구역은 정상 개방)' },
      { title: '어메니티 피(Amenity Fee) & 비치타월', desc: '1박 $35+세금(약 $41.55)에 비치타월 대여, Wi-Fi, 객실 내 커피 등이 포함됩니다.' },
      { title: '침구·타월 교체 & 쓰레기·세탁', desc: '7박 이상 투숙 시 중간 청소(Mid-stay) 1회 제공. 추가 타월은 프런트 요청, 쓰레기는 각 층 쓰레기 슈트(Trash Chute) 이용, 각 층 유료 세탁실(앱/코인) 및 5층 Sunset Mini Mart 구비.' },
      { title: '유아용품 & 전기포트 요청', desc: '아기 침대(Pack \'n Play)와 전기포트는 프런트 요청 시 제공됩니다.' }
    ],
    phrases: [
      { ko: '체크인 & 무료 주차 게이트 카드 요청', en: 'Hi, I have a reservation under Sekyu Oh for Room 2510. Could I also get a parking gate card for self-parking?' },
      { ko: '아기 침대(Pack \'n Play) & 전기포트 요청', en: 'Could we have a Pack \'n Play crib and an electric kettle sent to Room 2510, please?' },
      { ko: '비치타월 대여/교환 요청', en: 'Hello, where can we get or exchange beach towels for the pool and beach?' },
      { ko: '추가 수건·침구 교체 요청', en: 'Could we get some fresh bath towels and bed linens for Room 2510, please?' },
      { ko: '6층 바베큐 그릴 이용 방법 문의', en: 'Excuse me, how do we use the BBQ grills on the 6th floor? Do we need to reserve a time or get a key?' },
      { ko: '쓰레기 슈트 위치 문의', en: 'Where is the trash chute on the 25th floor?' },
      { ko: '객실 설비(에어컨/와이파이/주방) 문제 시', en: 'Excuse me, there is an issue with the A/C (or Wi-Fi) in Room 2510. Could someone take a look?' }
    ],
    packing: [
      { id: 'pk-1', cat: '서류·필수', text: '여권 (만 2세 연아 무료입장·항공 증빙용 실물/사본 필수)', note: 'PCC·항공·투어 현장 확인용' },
      { id: 'pk-2', cat: '서류·필수', text: '국제운전면허증 + 한국 면허증 + 본인/배우자 신용카드', note: 'Hertz Gold+ 픽업 및 배우자 무료 추가 운전자용' },
      { id: 'pk-3', cat: '안전·법규', text: 'Reef-Safe 미네랄 선크림 (Zinc Oxide / Titanium Dioxide)', note: '옥시벤존·옥티녹세이트 금지 규정 대응' },
      { id: 'pk-4', cat: '안전·법규', text: '만 2세 카시트 & 만 5세 부스터 시트 (또는 Hertz 예약 확인)', note: '하와이 주법 HRS §291-11.5 의무 착용' },
      { id: 'pk-5', cat: '물놀이·날씨', text: '아이들 래쉬가드·아쿠아슈즈·튜브/구명조끼·수중관찰어항', note: '12월 기온 26–27°C, 바람·소나기 대비 얇은 겉옷/우비' },
      { id: 'pk-6', cat: '숙소·자취', text: '지퍼백·보냉백·일회용 수세미·주방가위·바베큐용 쌈장/소스', note: '2510호 풀키친·6층 바베큐·도시락(스팸무스비 등) 활용' },
      { id: 'pk-7', cat: '기내·건강', text: '유아 해열제/상비약·기내용 헤드폰·태블릿 오프라인 콘텐츠', note: 'KE051/KE052 야간 비행 대비' }
    ]
  };
})();
