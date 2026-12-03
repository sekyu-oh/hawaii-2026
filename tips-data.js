(function () {
  const M = 'https:' + '//maps.google.com/?q=';
  const W = 'https:' + '//commons.wikimedia.org/wiki/Special:FilePath/';
  window.TIPS_DATA = {
    momKids: [
      {
        title: '쿠히오 비치 방파제 (Kuhio Beach)',
        badge: '숙소 도보 3분 · 무료',
        hours: '상시 개방 (연중무휴 · 12/25 개방)',
        fee: '전 연령 무료',
        img: W + 'Kuhio_Beach_Park.jpg?width=640',
        mapUrl: M + 'Kuhio+Beach+Park+Waikiki',
        bullets: ['방파제가 파도를 막아줘 만 2·5세 물놀이 최상', '숙소(2510호)에서 가장 가까운 해변 스팟'],
        details: [
          'Aston Waikiki Sunset에서 도보 3–5분 거리로 아침이나 오후에 잠깐 들르기 좋습니다.',
          '인공 방파제 안쪽은 풀장처럼 잔잔해 어린아이 모래놀이·물놀이에 안성맞춤입니다.',
          '2026년 12/14–27은 하와이 박스 해파리 주의 기간(12/2–6, 12/31–1/4) 밖이라 비교적 안심됩니다.'
        ]
      },
      {
        title: '호놀룰루 동물원 (Honolulu Zoo)',
        badge: '도보 5분 · 만 2세 무료',
        hours: '매일 10:00–16:00 (입장 15:00 마감 · 12/25 휴무)',
        fee: '성인 $21 · 만 5세 $13 · 만 2세 무료',
        img: W + 'Honolulu_Zoo.jpg?width=640',
        mapUrl: M + 'Honolulu+Zoo+Waikiki',
        bullets: ['숙소 도보 5–8분, 운전 부담 제로', '평지 포장길 + 어린이 동물원·놀이터'],
        details: [
          '자차 이용 시 맞은편 Waikiki Shell 주차장 무료 주차 가능.',
          '소요시간 약 2–2.5시간. 10시 오픈 직후가 덜 덥고 동물들이 활발합니다.'
        ]
      },
      {
        title: '와이키키 아쿠아리움',
        badge: '우천 추천 · 만 2세 무료',
        hours: '매일 09:00–16:30 (17:00 마감 · 12/25 휴무)',
        fee: '성인 $12 · 만 5세 $5 · 만 2세 무료',
        img: W + 'Waikiki_Aquarium_%287733361682%29.jpg?width=640',
        mapUrl: M + 'Waikiki+Aquarium+Honolulu',
        bullets: ['숙소 도보 15–20분 · 소요 1–1.5시간', '하와이 몽크물범·산호초·대왕조개 전시'],
        details: [
          '규모가 아담해 30개월 연아도 지치지 않고 관람하기 좋습니다.',
          '실내·야외 수조가 이어져 소나기가 와도 무리 없고, 바로 옆 카피올라니 공원과 묶기 좋습니다.'
        ]
      },
      {
        title: '힐튼 듀크 카하나모쿠 라군',
        badge: '아빠 학회장 앞 · 무료',
        hours: '연중무휴 상시 개방 (비투숙객 무료)',
        fee: '입장 무료 (수상 장비 대여 별도)',
        img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
        mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
        bullets: ['파도 없는 인공 해수 라군 → 유아 물놀이 최적', '아빠 점심(12:00–13:30) 합류 동선 최고'],
        details: ['라군 외곽 산책로로 유모차 이동이 편하고 화장실·샤워 접근성이 뛰어납니다.']
      },
      {
        title: '하와이 칠드런스 디스커버리 센터',
        badge: '우천 최적 · 화–금 오전만',
        emblem: '실내',
        hours: '화–금 09:00–13:00 · 토–일 10:00–15:00 (월·12/24–25 휴무)',
        fee: '만 1세 이상 전원 $15',
        mapUrl: M + 'Hawaii+Childrens+Discovery+Center+Honolulu',
        bullets: ['완전 실내 체험형 박물관 (만 2·5세 만족도 최상)', '평일 13시 마감 → 오전 09:30 방문 필수'],
        details: [
          '와이키키에서 차량·우버 약 15분(카카아코).',
          '역할놀이 마을·인체 탐험·열대우림(12:30 종료) 구역이 두 아이 연령에 딱 맞습니다.'
        ]
      },
      {
        title: '비숍 박물관 (Bishop Museum)',
        badge: '우천 추천 · 만 2세 무료',
        hours: '매일 09:00–17:00 (12/24–25 휴무)',
        fee: '성인 ~$34–39 · 만 5세 ~$26–31 · 만 2세 무료 · 주차 $10',
        img: W + 'Bishop_museum.jpg?width=640',
        mapUrl: M + 'Bishop+Museum+Honolulu',
        bullets: ['화산 폭발 시연(사이언스 센터) → 만 5세 인기', '엘리베이터·유모차 이동 쾌적 · 구내 카페 보유'],
        details: ['하와이 최대 자연사·문화 박물관으로 비 오는 날 반나절 코스로 훌륭합니다.']
      },
      {
        title: '포스터 식물원 (Foster Botanical)',
        badge: '평지 산책 · 가성비',
        hours: '매일 09:00–16:00 (12/25 휴무)',
        fee: '성인 $5 · 6–12세 $1 · 5세 이하 무료(현장 확인)',
        img: W + 'Foster_Botanical_Garden_conservatory.jpg?width=640',
        mapUrl: M + 'Foster+Botanical+Garden+Honolulu',
        bullets: ['다운타운 인근 14에이커 평지 열대 식물원', '나비 정원·온실·거대 열대수 (모기기피제 지참)'],
        details: ['와이키키에서 차량·우버 약 15분. 대부분 평지라 유모차 산책이 수월합니다.']
      },
      {
        title: '카피올라니 공원 & 와이키키 센터',
        badge: '도보권 · 무료',
        hours: '공원 05:00–24:00 · 쇼핑센터 10:00–21:00',
        fee: '입장 무료',
        img: W + 'International_Marketplace_-_Waikiki_%2811678675015%29.jpg?width=640',
        mapUrl: M + 'International+Market+Place+Waikiki',
        bullets: ['카피올라니 잔디 피크닉 + 반얀트리 구경', '로열 하와이안 센터 무료 훌라·수유실 완비'],
        details: ['숙소 도보 10–15분. 엘리베이터·화장실이 쾌적하고 12월 산타 포토 이벤트가 열립니다.']
      }
    ],
    familyCourses: [
      {
        title: '호오말루히아 식물원',
        badge: '전 연령 무료 · 목/12.25 휴무',
        hours: '금–수 09:00–16:00 (매주 목·12/25 휴무)',
        fee: '입장·주차 전 연령 무료',
        img: W + 'Hoomaluhia_Botanical_Garden_-_Open_Area.jpg?width=640',
        mapUrl: M + 'Hoomaluhia+Botanical+Garden+Kaneohe',
        bullets: ['코올라우 절벽 아래 400에이커 드라이브 식물원', '수·토요일 호수 무료 낚시 체험(장비 대여)'],
        details: ['12/24(목)·12/25(금) 모두 휴무이므로 12/19(토) 또는 12/26(토) 방문 추천. 모기기피제 필수.']
      },
      {
        title: '쿠알로아 랜치 (Movie Sites)',
        badge: '만 2세 무료 · 90분 버스',
        hours: '매일 07:30–18:00 (12/25 휴무)',
        fee: '성인 $59.95 · 만 5세 $39.95 (+세금) · 만 2세 무료',
        img: W + '2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu%2C_Hawaii.jpg?width=640',
        mapUrl: M + 'Kualoa+Ranch+Kaneohe+HI',
        bullets: ['빈티지 버스 탑승 → 걷기 부담 없는 쥬라기공원 투어', '사전 예약 필수 (12/19·12/24·12/26 가능)'],
        details: ['전 연령 탑승 가능하며, 우천 시에도 정상 운영됩니다. 얇은 겉옷 지참 권장.']
      },
      {
        title: '하나우마 베이 스노클링',
        badge: '12세 이하 무료 · 48h전 예약',
        hours: '수–일 06:45–16:00 (월·화·12/25 휴무)',
        fee: '성인 $25 · 만 5·2세 무료 · 주차 $3(현금)',
        img: W + 'Hanauma_Bay%2C_Oahu%2C_Hawaii%2C_USA2.jpg?width=640',
        mapUrl: M + 'Hanauma+Bay+Nature+Preserve',
        bullets: ['방문 48시간 전 07:00 HST 온라인 선착순 예약 필수', '얕은 물가 열대어 관찰 (수중관찰어항 추천)'],
        details: [
          '12/19(토) 방문 → 12/17(목) 07:00 HST 예약 / 12/26(토) 방문 → 12/24(목) 07:00 HST 예약.',
          '주차비 $3은 현금만 가능하며, 만차 시 진입이 제한되므로 이른 타임 추천.'
        ]
      },
      {
        title: '돌 플랜테이션 (파인애플 기차)',
        badge: '만 2세 무료 · 노스쇼어',
        hours: '매일 09:30–17:30 (12/24 16시 · 12/25 휴무)',
        fee: '입장 무료 · 기차 성인 $15 / 만 5세 $12.85 / 만 2세 무료',
        img: W + 'Dole_Pineapple_Plantation%2C_Oahu%2C_Hawaii%2C_USA1.jpg?width=640',
        mapUrl: M + 'Dole+Plantation+Wahiawa+HI',
        bullets: ['20분 파인애플 익스프레스 미니 기차 (아이들 최애)', '돌 휩 아이스크림 + 잉어 먹이 주기'],
        details: ['기차 티켓은 현장 선착순 구매이며, 12/26 노스쇼어 가는 길 오전 방문 추천.']
      },
      {
        title: '와이메아 밸리 (식물원+폭포)',
        badge: '유모차 가능 · 만 2세 무료',
        hours: '12월 매일 09:00–16:00 (12/24 15시 · 12/25 휴무)',
        fee: '성인 $26 · 만 5세 $18 · 만 2세 무료 (셔틀 별도)',
        img: W + 'Waimea_Valley_Audubon_Center%2C_Oahu%2C_Hawaii_-_waterfall_view.JPG?width=640',
        mapUrl: M + 'Waimea+Valley+Haleiwa+HI',
        bullets: ['폭포까지 왕복 1.5마일 전 구간 포장길 (유모차 OK)', '라이프가드 상주 폭포 물놀이 (구명조끼 무료)'],
        details: ['아이들이 힘들어하면 유료 셔틀(편도 $10)을 이용할 수 있습니다.']
      },
      {
        title: '뵤도인 사원 (Byodo-In)',
        badge: '잉어 먹이·범종 체험',
        hours: '매일 08:30–16:30 (12/24 12시 · 12/25 휴무)',
        fee: '성인 $10 · 만 2–12세 $6 · 주차 $6',
        img: W + 'Byodo-In_Temple_%283%29.JPG?width=640',
        mapUrl: M + 'Byodo-In+Temple+Kaneohe+HI',
        bullets: ['코올라우 산맥 배경의 일본 사원과 고요한 연못', '잉어·거북이 먹이 주기 및 범종 타종 체험'],
        details: ['쿠알로아·호오말루히아와 같은 동부 라인이라 묶어 둘러보기 좋습니다(약 50분).']
      },
      {
        title: '카일루아 비치 파크',
        badge: '12/25 개방 · 무료',
        hours: '04:00–24:00 (주차장 05:00–22:00 · 연중무휴)',
        fee: '입장·주차 전 연령 무료',
        img: W + 'Kailua_Beach_lifeguard_tower_at_sunset.jpg?width=640',
        mapUrl: M + 'Kailua+Beach+Park+HI',
        bullets: ['고운 백사장 + 잔잔한 바다 → 유아 모래놀이 최상', '크리스마스(12/25) 정상 개방 + 무료 주차·샤워실'],
        details: ['라니카이 비치는 2026.07부터 주차 금지이므로 카일루아 비치 파크에 주차하세요.']
      },
      {
        title: '마카푸우 등대 트레일',
        badge: '12/25 개방 · 고래 관찰',
        hours: '12월 07:00–18:45 (연중무휴)',
        fee: '입장·주차 전 연령 무료',
        img: W + 'Makapu%27u_Lighthouse_from_hiking_trail.JPG?width=640',
        mapUrl: M + 'Makapuu+Point+Lighthouse+Trail',
        bullets: ['왕복 2마일 아스팔트 포장길 (유모차 가능)', '12월 혹등고래 회유 시즌 — 전망대 고래 관찰'],
        details: ['그늘·식수대가 없으니 모자·선크림·물을 충분히 챙겨 오전/늦은 오후에 방문하세요.']
      },
      {
        title: '진주만 국립 기념관',
        badge: '가방 반입 금지 · 예약 필수',
        hours: '매일 07:00–17:00 (12/25 휴무)',
        fee: '방문자센터 무료 · 보트 예약 $1/인(전 연령) · 주차 $7',
        img: W + 'USS_Arizona_Memorial_%2810764991403%29.jpg?width=640',
        mapUrl: M + 'Pearl+Harbor+National+Memorial',
        bullets: ['USS 애리조나 기념관 해군 보트 탑승 체험', '유모차 가능, 단 불투명 가방 반입 엄격 금지'],
        details: ['만 2세 포함 전 연령 티켓을 recreation.gov에서 사전 예약해야 합니다.']
      }
    ],
    events: [
      {
        title: 'Honolulu City Lights (호놀룰루 시청)',
        badge: '12월 매일 · 무료',
        when: '12월 매일 08:00–22:00',
        img: W + 'Honolulu_City_Lights_(6615776593).jpg?width=640',
        mapUrl: M + 'Honolulu+Hale+530+S+King+St+Honolulu',
        bullets: ['초대형 트리 + 샤카 산타(Shaka Santa) 조형물', '저녁 점등 시간대 가족 산책·사진 명소'],
        details: ['호놀룰루 시청(Honolulu Hale) 앞 광장. 저녁 식사 후 가볍게 들르기 좋습니다.']
      },
      {
        title: '힐튼 금요일 밤 불꽃놀이 (12/18 · 12/25)',
        badge: '일정표 반영 · 무료',
        when: '12/18(금), 12/25(금) 19:45',
        img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
        mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
        bullets: ['12/18(학회 마지막 날) & 12/25(성탄절 밤) 2회 관람 가능', '와이키키 해변·힐튼 라군에서 19:15경 자리 잡기'],
        details: ['Steak Shack 포장 후 해변에서 먹으며 관람하면 아이들도 지루해하지 않습니다.']
      },
      {
        title: '알라모아나 센터 산타 포토 & 홀리데이 쇼',
        badge: '12/24까지 · 무료 주차',
        when: '12/24(목) 18:00 마감 · 12/25 휴무',
        img: W + 'Jollibee_Ala_Moana_Center.jpg?width=640',
        mapUrl: M + 'Ala+Moana+Center+Honolulu',
        bullets: ['센터스테이지 무료 크리스마스 공연·산타 포토', '12/26부터 박싱데이 세일 시작'],
        details: ['12/23까지 월–토 10:00–21:00, 일 10:00–20:00 운영합니다.']
      },
      {
        title: '12/24–25 크리스마스 마트·명소 휴무 총정리',
        badge: '필독 · 12/23 장보기',
        emblem: '12/25',
        warn: true,
        when: '12/24 조기 마감 · 12/25 대부분 휴무',
        mapUrl: M + 'Walmart+Honolulu+Keeauamoku',
        bullets: ['12/24: 코스트코 17시 · 월마트/알라모아나 18시 마감', '12/25: 코스트코·월마트·타겟·유료 관광지 휴무'],
        details: ['12/23(수) 씨라이프 파크 후 이틀 치 식재료를 미리 확보하세요.', '12/25 급한 물품은 일부 월그린·CVS·ABC스토어에서 구매 가능.']
      }
    ],
    restaurants: [
      {
        area: '와이키키·카파훌루', name: '마루가메 우동 와이키키',
        hours: '매일 10:00–23:00', badge: '아이 최애 · 가성비',
        img: W + 'Marukame_Udon_-_Waikiki_Location_(15521068978).jpg?width=640',
        mapUrl: M + '2310+Kuhio+Ave+Honolulu+HI',
        bullets: ['순한 국물 우동·튀김 + 하이체어 완비', '피크타임 대기 김 → 오픈 직후·포장 추천'],
        details: ['주소: 2310 Kuhio Ave, Ste 124 (숙소 도보권). 만 2·5세 모두 실패 없는 메뉴.']
      },
      {
        area: '와이키키·카파훌루', name: '스테이크 섁 (Steak Shack)',
        hours: '일–목 10:30–19:00 · 금·토 19:30', badge: '해변 앞 · 불꽃놀이 포장', emblem: '스테이크',
        mapUrl: M + '2161+Kalia+Rd+Honolulu+HI',
        bullets: ['가성비 스테이크·치킨 플레이트 (야외/포장)', '금요일 힐튼 불꽃놀이 전 포장 식사 최적'],
        details: ['주소: 2161 Kalia Rd, Suite 105. 해변 바로 앞이라 아이 동반 부담 없음.']
      },
      {
        area: '와이키키·카파훌루', name: '레인보우 드라이브인',
        hours: '매일 07:00–21:00 (12/24 18시 · 12/25 휴무)', badge: '로코모코 · 온라인 픽업',
        img: W + 'Rainbow_Drive-In_(7442048154).jpg?width=640',
        mapUrl: M + '3308+Kanaina+Ave+Honolulu+HI',
        bullets: ['믹스 플레이트·로코모코 (숙소 차량 5분)', '온라인 사전 주문 후 픽업·야외석 편리'],
        details: ['주소: 3308 Kanaina Ave. 밥·마카로니 샐러드를 감자튀김으로 변경 가능.']
      },
      {
        area: '와이키키·카파훌루', name: '츠루톤탄 와이키키',
        hours: '매일 11:30–21:30', badge: '키즈 메뉴 · 쾌적한 실내', emblem: '우동',
        mapUrl: M + 'Tsurutontan+Royal+Hawaiian+Center',
        bullets: ['로열 하와이안 센터 B동 3층 실내 매장', '전용 Hawaii Kids Menu 운영'],
        details: ['주소: 2233 Kalakaua Ave, B310. 명란·치킨 우동, 돈부리 인기.']
      },
      {
        area: '와이키키·카파훌루', name: '레오나즈 베이커리 본점',
        hours: '매일 05:30–19:00', badge: '말라사다 · 포장 전용',
        img: W + 'Leonard%27s_malasadas.jpg?width=640',
        mapUrl: M + '933+Kapahulu+Ave+Honolulu+HI+96816',
        bullets: ['갓 튀긴 오리지널·커스터드·하우피아 말라사다', '전용 주차장 보유 · 차 안·해변 간식 최고'],
        details: ['주소: 933 Kapahulu Ave. 오전 일찍 가면 대기가 짧습니다.']
      },
      {
        area: '와이키키·카파훌루', name: '듀크스 와이키키 (Duke\'s)',
        hours: '매일 07:00–24:00 (12/24–25 정상 영업)', badge: '12/25 영업 · 키즈메뉴',
        img: W + 'Entrance_of_Outrigger_Waikiki_Beach_Resort.jpg?width=640',
        mapUrl: M + 'Dukes+Waikiki+Honolulu',
        bullets: ['오션프런트 명소 · 만 10세 이하 키즈 메뉴', '12/24–25 성탄절 식사 시 사전 예약 필수'],
        details: ['주소: 2335 Kalakaua Ave #116 (아웃리거 리조트). 프레시 피시·훌라 파이 유명.']
      },
      {
        area: '와이키키·카파훌루', name: '아일랜드 빈티지 커피',
        hours: '매일 05:00–22:00', badge: '아사이볼 · 새벽 5시 오픈',
        img: W + 'The_small_acai_bowl..in_a_cup.jpg?width=640',
        mapUrl: M + 'Island+Vintage+Coffee+Royal+Hawaiian+Center',
        bullets: ['오리지널 아사이볼·포케볼·와규 로코모코', '새벽 5시 오픈 → 시차 적응·온라인 픽업 유리'],
        details: ['주소: 로열 하와이안 센터 2층 (#C215).']
      },
      {
        area: '알라모아나·카카아코', name: '릴리하 베이커리 알라모아나',
        hours: '일–목 07:00–20:00 · 금·토 21:00 (12/25 휴무)', badge: '코코퍼프 · 하이체어', emblem: '베이커리',
        mapUrl: M + 'Liliha+Bakery+Ala+Moana+Center',
        bullets: ['코코 퍼프, 팬케이크, 갈릭 볶음밥', 'Macy\'s 3층 위치 · 예약 및 포장 편리'],
        details: ['12/25 알라모아나 휴무 시 와이키키 비치워크·IMP 지점 영업 여부 확인.']
      },
      {
        area: '알라모아나·카카아코', name: '지오바니 새우트럭 카카아코',
        hours: '일–목 11:00–20:00 · 금·토 21:00', badge: '실내 냉방 · 하프 플레이트', emblem: '슈림프',
        mapUrl: M + '458+Keawe+St+Honolulu+HI',
        bullets: ['H마트 2층 푸드홀 · 주차 1시간 무료', '아이용 하프($9.50)·핫도그($6) 주문 가능'],
        details: ['시원한 실내에서 갈릭 슈림프를 즐길 수 있어 노스쇼어 대안으로 좋습니다.']
      },
      {
        area: '알라모아나·카카아코', name: '알라모아나 마카이 마켓 푸드코트',
        hours: '월–토 10:00–21:00 · 일 20:00 (12/25 휴무)', badge: '유모차 편함 · 무료 주차',
        img: W + 'Jollibee_Ala_Moana_Center.jpg?width=640',
        mapUrl: M + 'Ala+Moana+Center+Honolulu',
        bullets: ['아시안·로컬·버거 다양 → 가족 취향별 선택', '힐튼 학회장 인근 · 일반 주차 무료'],
        details: ['12/24은 09:00–18:00 단축 영업, 12/25는 센터 전체 휴무.']
      },
      {
        area: '알라모아나·카카아코', name: '하이웨이 인 카카아코',
        hours: '월–토 09:30–20:00(금토 20:30) · 일 15:00', badge: '하와이 전통식 · 키즈메뉴',
        img: W + 'Hawaiian_plate_lunch_lau-lau,_Kalua_pork,_lomi-lomi_salmon,_rice,_noodles._(9667786041).jpg?width=640',
        mapUrl: M + 'Highway+Inn+Kakaako+Honolulu',
        bullets: ['칼루아 피그·라우라우 + 전용 Keiki Menu', '12/24 15시 마감 · 12/25 휴무 · 주차 1.5h 무료'],
        details: ['주소: 680 Ala Moana Blvd #105 (SALT 680). 화요일 Keiki Eat Free 운영.']
      },
      {
        area: '알라모아나·카카아코', name: '니코스 피어 38 (Nico\'s)',
        hours: '월–토 06:30–21:00 · 일 10:00–21:00 (12/25 휴무)', badge: '부두 뷰 · 피시앤칩스',
        img: W + 'Loco_Moco.jpg?width=640',
        mapUrl: M + 'Nicos+Pier+38+Honolulu',
        bullets: ['푸리카케 아히·포케·피시앤칩스 + 키즈메뉴', '항구 배 구경 가능한 야외 부두석·하이체어'],
        details: ['주소: 1129 N Nimitz Hwy. 예약 불가 선착순. 공항·진주만 동선에 추천.']
      },
      {
        area: '다이아몬드헤드·동부', name: '파이오니어 살룬 몬사라트',
        hours: '매일 11:00–20:00', badge: '일식 플레이트 · 온라인 포장',
        img: W + 'Wardsplatelunch.jpg?width=640',
        mapUrl: M + '3046+Monsarrat+Ave+Honolulu+HI',
        bullets: ['갈릭 아히·모찌코 치킨·리브아이 플레이트', '다이아몬드 헤드 하산 후 포장·피크닉 최적'],
        details: ['주소: 3046 Monsarrat Ave. 온라인 사전 주문으로 대기 절감.']
      },
      {
        area: '다이아몬드헤드·동부', name: '다이아몬드 헤드 마켓 & 그릴',
        hours: '마켓 07:30–20:00 · 그릴 11:00–20:00', badge: '블루베리 스콘 · 키키 쉐이브', emblem: '스콘',
        mapUrl: M + '3158+Monsarrat+Ave+Honolulu+HI',
        bullets: ['명물 블루베리 크림치즈 스콘 + 그릴 플레이트', '주의: 매장 내 화장실 없음 (공원 미리 이용)'],
        details: ['주소: 3158 Monsarrat Ave. 쉐이브 아이스 키키 사이즈($7) 인기.']
      },
      {
        area: '다이아몬드헤드·동부', name: '부츠 앤 키모스 (카일루아)',
        hours: '월·목·금 08:00–13:00 · 토·일 14:00 (화·수 휴무)', badge: '마카다미아 팬케이크', emblem: '브런치',
        mapUrl: M + '1020+Keolu+Dr+Kailua+HI',
        bullets: ['바나나 마카다미아 넛 팬케이크 + 키즈메뉴', '대기 매우 김 → 온라인 픽업 주문 강력 추천'],
        details: ['주소: 1020 Keolu Dr, Suite D1. 화·수 정기휴무 및 12/25 휴무 주의.']
      },
      {
        area: '다이아몬드헤드·동부', name: '칼라파와이 마켓 (카일루아/와이마날로)',
        hours: '매일 06:00–20:00 (델리 06:30–18:00)', badge: '비치 피크닉 · 무료 주차', emblem: '델리',
        mapUrl: M + '306+S+Kalaheo+Ave+Kailua+HI',
        bullets: ['샌드위치·포케·피자·커피 + 화장실·야외석', '카일루아 비치 도보권 & 씨라이프 파크 인근'],
        details: ['카일루아 비치점(306 S Kalaheo Ave)과 와이마날로점(41-865 Kalanianaole Hwy) 모두 편리.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '지오바니 새우트럭 (카후쿠/할레이바)',
        hours: '카후쿠 10:30–18:30 · 할레이바 10:30–17:00', badge: '갈릭 슈림프 · 현금 권장', emblem: '슈림프',
        mapUrl: M + '56-505+Kamehameha+Hwy+Kahuku+HI',
        bullets: ['스캠피 $18.50 · 아이용 하프($9.50)·핫도그($6)', '야외 피크닉 테이블 · 물티슈 필수 지참'],
        details: ['카후쿠점은 PCC 인근(주차 $2), 할레이바점은 노스쇼어 투어 동선에 맞습니다.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '마츠모토 쉐이브 아이스',
        hours: '매일 10:00–18:00 (12/25 휴무)', badge: '노스쇼어 필수 디저트',
        img: W + 'Matsumoto_Shave_Ice_(4571070822).jpg?width=640',
        mapUrl: M + '66-111+Kamehameha+Hwy+Haleiwa+HI',
        bullets: ['연유·아이스크림·팥 토핑 쉐이브 아이스', '할레이바 스토어 롯츠 내 주차·화장실 편리'],
        details: ['주소: 66-111 Kamehameha Hwy #605. 12/25 휴무이므로 12/26 방문 추천.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '테즈 베이커리 (Ted\'s Bakery)',
        hours: '매일 08:00–18:30', badge: '초콜릿 하우피아 파이',
        img: W + 'TED%E2%80%99S_Bakery.jpg?width=640',
        mapUrl: M + '59-024+Kamehameha+Hwy+Haleiwa+HI',
        bullets: ['초콜릿 하우피아 파이 + 버거·플레이트 런치', '선셋 비치 인근 드라이브 포장 추천'],
        details: ['주소: 59-024 Kamehameha Hwy. 식사와 디저트를 한 번에 해결 가능.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '쿠아 아이나 버거 (할레이바)',
        hours: '평일 11:00–17:00 · 주말 11:00–20:00 (12/25 휴무)', badge: '아보카도 버거 · 감자튀김', emblem: '버거',
        mapUrl: M + '66-160+Kamehameha+Hwy+Haleiwa+HI',
        bullets: ['라바록 그릴 버거 + 얇고 바삭한 슈스트링 프라이', '전화(808-637-6067) 사전 포장 가능'],
        details: ['주소: 66-160 Kamehameha Hwy, Ste C. 12/25 휴무.']
      }
    ],
    drivingCards: [
      {
        title: 'HNL 공항 Hertz Gold+ 픽업·반납',
        badge: '300 Rodgers Blvd · 29분 유예', emblem: 'Hertz',
        bullets: ['수하물 26·31번 맞은편 횡단보도(또는 무료 셔틀) → CONRAC', '배우자(서윤경) 무료 추가 운전자 (본인 카드·면허 지참)', '반납 전 Texaco(986 Valkenburgh St) Full 주유'],
        details: [
          '영업시간: 매일 05:30–23:59 (300 Rodgers Blvd, Honolulu).',
          'Gold+ 회원은 Gold Board/Booth에서 배정 스톨 확인 후 출차 (첫 대여·해외면허는 대면 확인 가능).',
          '반납 유예 시간 29분(30분 초과 시 추가 요금). 반납 후 1층 엘리베이터 부근 무료 터미널 셔틀 탑승.'
        ],
        mapUrl: M + '300+Rodgers+Blvd+Honolulu+HI+96819'
      },
      {
        title: '셀프 주유 & 한국 카드 ZIP 오류 대처',
        badge: 'Regular 87 · 실내 선결제',
        img: W + 'Gas-pump-Indiana-USA.jpg?width=640',
        bullets: ['렌터카 유종은 가장 저렴한 Regular (87) 선택', 'ZIP 거절 시 → 실내 카운터에서 "$40 on Pump 5" 선결제', '비접촉(Tap to Pay) 터치 결제 시 ZIP 생략되는 주유기 다수'],
        details: [
          '무인 주유기에서 미국 5자리 ZIP 코드를 요구해 한국 카드가 거절되는 것은 정상입니다.',
          '주유기 번호(Pump #) 확인 후 편의점 카운터(Pay Inside)에서 넉넉히 선결제하면 덜 들어간 차액은 자동 취소됩니다.',
          '코스트코 이윌레이점(525 Alakawa St) 주유소가 가장 저렴하며 공항까지 4.5마일이라 Full 게이지가 유지됩니다.'
        ],
        mapUrl: M + '986+Valkenburgh+St+Honolulu+HI+96818'
      },
      {
        title: '하와이 교통법규 & 차량 도난 예방',
        badge: '카시트 필수 · 벌금 $347', emblem: '법규', warn: true,
        bullets: ['만 2세(연아) 하네스 카시트 · 만 5세(연석) 부스터 시트 의무', '운전 중(신호 대기 포함) 휴대폰 조작 금지 (벌금 $347)', '도난 예방: 출발 전 미리 트렁크에 짐 넣기'],
        details: [
          'HRS §291-11.5: 만 2–4세 미만은 하네스 카시트, 만 4–10세 미만(145cm 미만)은 부스터 시트 필수.',
          'HRS §291C-137: 신호 대기 중에도 휴대폰 조작 시 $347(스쿨존 $447) 벌금. 보행자도 횡단보도 휴대폰 금지.',
          '적색 신호 우회전: No Turn on Red 표지 없으면 완전 정지 후 보행자 양보하고 우회전 가능.',
          'HPD 도난 예방: 관광지 도착 후 보는 눈 앞에서 트렁크로 옮기지 말고, 호텔 출발 전 미리 트렁크에 보관하세요.'
        ]
      }
    ],
    parkingTable: [
      { place: 'Aston Waikiki Sunset', fee: '무료 (2026.09.01–)', note: '높이 6ft(183cm) 이하, 선착순, 게이트 카드 반납', url: M + '229+Paoakalani+Ave+Honolulu+HI+96815' },
      { place: '알라모아나 센터', fee: '무료 (일반 쇼핑객)', note: '유료 구역 표지 주의, 야간 방치 금지', url: M + 'Ala+Moana+Center+Honolulu' },
      { place: '로열 하와이안 센터', fee: '$4/30분 ($25시 1h무료)', note: '2026.08.25부터 티켓리스(번호판 인식)', url: M + 'Royal+Hawaiian+Center+Honolulu' },
      { place: '알라와이 보트 하버', fee: '유료 $1/h (일부 6h무료)', note: '단속 매우 엄격 — 위반 시 즉시 견인($165+)', url: M + 'Ala+Wai+Small+Boat+Harbor+Honolulu' },
      { place: '다이아몬드 헤드', fee: '차량 $10 + 입장 $5', note: '사전 예약 필수, 시작 30분 경과 시 거절', url: M + 'Diamond+Head+State+Monument+Honolulu' },
      { place: '하나우마 베이', fee: '차량 $3(현금)+입장 $25', note: '48h전 07:00 예약 필수, 만차 시 주차 불가', url: M + 'Hanauma+Bay+Nature+Preserve' },
      { place: '라니카이 비치', fee: '순환도로 주차 금지', note: '2026.07부터 전면 금지 → 카일루아 파크 주차', url: M + 'Kailua+Beach+Park+HI' }
    ],
    safetyTips: [
      {
        title: '12월 노스쇼어 겨울 큰 파도 & 거북이 규정',
        badge: '해변 안전 · 필수', emblem: '파도', warn: true,
        bullets: ['12월 노스쇼어는 15–25ft 겨울 파도 시즌 → 아이들 입수 금지', '야생 바다거북(Honu)은 최소 10ft(약 3m) 거리 유지'],
        details: [
          '겨울철 와이메아 베이·선셋 비치·반자이 파이프라인은 큰 파도 서핑 구경 명소입니다. 마른 모래 위쪽에서 안전하게 감상하세요.',
          'NOAA 권고에 따라 야생 바다거북은 만지거나 가까이 가지 말고 최소 3m 이상 떨어져 관찰하세요.'
        ]
      },
      {
        title: '2026년 12월 박스 해파리 캘린더 (안심 구간)',
        badge: '12/14–27 안전 구간', emblem: '해파리',
        bullets: ['2026년 12월 주의 기간: 12/2–6 및 12/31–1/4', '우리 여행 기간(12/14–27)은 피크 주의 기간 밖!'],
        details: [
          '하와이 박스 해파리는 보름달 8–12일 후 남쪽 해변(와이키키·하나우마)에 유입되는 경향이 있습니다.',
          '우리 일정은 피크 구간을 벗어나지만, 해변 입수 전 라이프가드 안내판과 깃발을 한 번 더 확인하세요.'
        ]
      },
      {
        title: '하나우마 베이 48시간 전 예약 실전 타임라인',
        badge: '07:00 HST 오픈',
        img: W + 'Hanauma_Bay%2C_Oahu%2C_Hawaii%2C_USA2.jpg?width=640',
        bullets: ['12/19(토) 방문 목표 → 12/17(목) 07:00 HST 클릭', '12/26(토) 방문 목표 → 12/24(목) 07:00 HST 클릭'],
        details: [
          '월·화·12/25(성탄절)은 휴무입니다.',
          '만 12세 이하(연석·연아)는 무료이지만 온라인 예약 인원에는 반드시 포함해 등록해야 합니다.',
          '주차비 $3은 현장 현금만 가능하니 1달러 지폐를 챙겨가세요.'
        ]
      },
      {
        title: 'Reef-Safe 미네랄 선크림 & 12월 날씨 팁',
        badge: '평균 26°C · 스콜 대비',
        img: W + 'Sunbum_sunscreen_spf_30.jpg?width=640',
        bullets: ['옥시벤존·옥티녹세이트 금지 → Zinc/Titanium 무기자차', '낮 26–27°C / 밤 21°C, 스콜·바람 대비 얇은 겉옷·우산'],
        details: [
          '스프레이 선크림은 바람에 날려 비권장 — 아이 얼굴용 무기자차 스틱 + 바디 로션 조합이 편합니다.',
          '12월 호놀룰루 바닷물 수온은 25–26°C로 물놀이하기 좋지만, 물 밖 바람이 쌀쌀할 수 있어 판초 타월이 유용합니다.'
        ]
      }
    ],
    hotelInfo: [
      {
        title: '무료 셀프 주차 & 높이 제한',
        badge: '2026.09.01부터 무료', emblem: '주차',
        bullets: ['2–5층 빈 자리 선착순 무료 주차', '차량 높이 6ft(약 183cm) 이하만 진입 가능'],
        details: ['체크인 시 주차 게이트 카드를 수령하며, 체크아웃 시 반드시 반납해야 보증금이 환불됩니다.']
      },
      {
        title: '6층 수영장 & 무료 가스 바베큐 그릴',
        badge: '수영장 09:00–21:00', emblem: 'BBQ',
        bullets: ['6층 데크 온수 수영장 + 투숙객 무료 가스 바베큐 그릴', '12월 말까지 6층 일부 공사(평일 08–17시) 중이나 수영장·BBQ 정상 개방'],
        details: ['코스트코 스테이크를 사 와 6층 그릴에서 구워 먹으면 식비를 크게 아낄 수 있습니다.', '공용 그릴 위생을 위해 쿠킹호일과 주방가위를 챙겨가면 아주 편합니다.']
      },
      {
        title: '어메니티 피 & 비치타월·유아용품',
        badge: '$35+세금/박 · 아기침대 무료', emblem: '편의',
        bullets: ['어메니티 피(약 $41.55/박)에 비치타월·Wi-Fi·커피 포함', 'Pack \'n Play(아기침대)·전기포트 프런트 요청 가능'],
        details: ['비치타월은 프런트/데스크에서 대여 및 교환 가능합니다.', '5층 Sunset Mini Mart(08:00–20:00)에서 급한 간식·생필품 구매 가능.']
      },
      {
        title: '침구·타월 교체 · 쓰레기 · 세탁실',
        badge: '7박+ 중간 청소 · 각 층 세탁실', emblem: '생활',
        bullets: ['7박 이상 투숙 시 중간 청소(Mid-stay) 1회 제공', '쓰레기는 각 층 쓰레기 슈트(Trash Chute) 이용', '각 층 유료 세탁기·건조기(앱/쿼터 동전)'],
        details: ['추가 수건·침구 교체는 [영어카드] 탭 문장을 프런트에 보여주세요.', '쿼터 동전(25센트)·캡슐세제·빨래망을 준비하면 4–5일치 옷으로 13박을 보낼 수 있습니다.']
      }
    ],
    phrases: [
      { ko: '체크인 & 무료 주차 게이트 카드 요청', en: 'Hi, I have a reservation under Sekyu Oh for Room 2510. Could I also get a parking gate card for self-parking?' },
      { ko: '아기 침대(Pack \'n Play) & 전기포트 요청', en: 'Could we have a Pack \'n Play crib and an electric kettle sent to Room 2510, please?' },
      { ko: '비치타월 대여/교환 요청', en: 'Hello, where can we get or exchange beach towels for the pool and beach?' },
      { ko: '추가 수건·침구 교체 요청', en: 'Could we get some fresh bath towels and bed linens for Room 2510, please?' },
      { ko: '6층 바베큐 그릴 이용 방법 문의', en: 'Excuse me, how do we use the BBQ grills on the 6th floor? Do we need to reserve a time or get a key?' },
      { ko: '쓰레기 슈트 위치 문의', en: 'Where is the trash chute on the 25th floor?' },
      { ko: '주유소 실내 카운터 선결제 (ZIP 오류 시)', en: 'Hi, could I put $40 on Pump number 5 with this card, please?' },
      { ko: '객실 설비(에어컨/와이파이/주방) 문제 시', en: 'Excuse me, there is an issue with the A/C (or Wi-Fi) in Room 2510. Could someone take a look?' }
    ],
    packing: [
      { id: 'pk-1', cat: '서류·차량', text: '4인 여권 + ESTA 승인서 (연아 만 2세 무료 증빙 필수)', note: 'PCC·항공·동물원 현장 확인용 실물/사본' },
      { id: 'pk-2', cat: '서류·차량', text: '한국 면허증 + 국제운전면허증 + 본인/배우자 신용카드', note: 'Hertz Gold+ 픽업 및 배우자 무료 추가 운전자용' },
      { id: 'pk-3', cat: '서류·차량', text: '만 2세 카시트 & 만 5세 휴대용 부스터 + 소액 현금($1/$5)', note: 'HRS §291-11.5 의무 · 팁/세탁기 쿼터/하나우마 주차($3)' },
      { id: 'pk-4', cat: '서류·차량', text: '차량용 휴대폰 거치대 · 고속 시거잭 충전기 · 햇빛가리개', note: '운전 중 휴대폰 조작 금지(벌금 $347) 대비 필수' },
      { id: 'pk-5', cat: '물놀이', text: 'Reef-Safe 미네랄 선크림 (선스틱 + 바디 로션)', note: 'Zinc Oxide/Titanium Dioxide 성분 (옥시벤존·옥티녹세이트 금지)' },
      { id: 'pk-6', cat: '물놀이', text: '4인 긴팔 래쉬가드 · 아쿠아슈즈 · 턱끈 모자', note: '산호초 발 보호 및 강한 자외선 차단' },
      { id: 'pk-7', cat: '물놀이', text: '연석(5세) 아동 스노클링 세트 & 연아(2세) 수중관찰어항·방수기저귀', note: '만 2세 얼굴 안 담그고 물고기 보기 + 수영장 필수' },
      { id: 'pk-8', cat: '물놀이', text: '스마트폰 방수팩 · 허리 방수파우치 · 경량 비치매트 · 베이비파우더', note: '차 키 보관용 허리 파우치 & 모래털이용 베이비파우더 꿀팁' },
      { id: 'pk-9', cat: '날씨·아이·기내', text: '얇은 가디건/바람막이 · 경량 우산 2개 · 유아 우비 · 운동화', note: '12월 기온 26°C, 저녁 바람·스콜 소나기 및 다이아몬드 헤드 대비' },
      { id: 'pk-10', cat: '날씨·아이·기내', text: '기내 유아 헤드폰 · 태블릿(오프라인 영상) · 간식 · 여벌 옷', note: 'KE051/KE052 8–9시간 야간 비행 대비' },
      { id: 'pk-11', cat: '날씨·아이·기내', text: '교차복용 유아 해열제 2종 · 체온계 · 상비약 · 모기기피제', note: '식물원·저녁 야외 활동 시 이카리딘/피카리딘 기피제 필수' },
      { id: 'pk-12', cat: '숙소·바베큐', text: '접이식 보냉백 + 아이스팩 · 대형 지퍼백 · 주방가위', note: '스테이크·아이 반찬 자르기 및 해변 간식·젖은 수영복 보관' },
      { id: 'pk-13', cat: '숙소·바베큐', text: '쿠킹호일 · 일회용 수세미/행주 · 휴대용 아이 식판·수저', note: '6층 공용 바베큐 그릴 위생용 쿠킹호일 필수 꿀템' },
      { id: 'pk-14', cat: '숙소·바베큐', text: '햇반 · 김 · 튜브 쌈장/간장 · 해물/채소 라면 (육류 성분 금지!)', note: '미국 세관(CBP) 육류 육수·건더기 포함 라면/카레 반입 금지, 전원 신고 필수' },
      { id: 'pk-15', cat: '숙소·바베큐', text: '캡슐 세탁세제 · 건조기 시트 · 빨래망 2–3개 · 접이식 빨래집게', note: '각 층 코인/앱 세탁실 활용 → 4–5일치 옷으로 13박 해결' },
      { id: 'pk-16', cat: '현지 마트 구매', text: '[코스트코] 바베큐용 스테이크 · 포케 · 로티세리 치킨 · 과일·생수', note: '525 Alakawa St (공항 픽업 직후 경유, 한국 회원카드 사용 가능, 12/25 휴무)' },
      { id: 'pk-17', cat: '현지 마트 구매', text: '[월마트] 모래놀이 세트 · 비치체어/우산 · 부기보드 · 마카다미아', note: '700 Keeaumoku St (귀국 전 나눔/폐기, 12/24 18시 마감 · 12/25 휴무)' },
      { id: 'pk-18', cat: '현지 마트 구매', text: '[타겟 와이키키] 30개월 기저귀 · 방수기저귀 · Reef-Safe 선크림', note: '2345 Kuhio Ave (숙소 도보 5–7분, 매일 07:00–23:00)' }
    ]
  };
})();
  window.TIPS_DATA = {
    momKids: [
      {
        title: '호놀룰루 동물원 (Honolulu Zoo)',
        badge: '도보 5분 · 만 2세 무료',
        hours: '매일 10:00–16:00 (입장 15:00 마감 · 12/25 휴무)',
        fee: '성인 $21 · 만 5세 $13 · 만 2세 무료',
        img: W + 'Honolulu_Zoo.jpg?width=640',
        mapUrl: M + 'Honolulu+Zoo+Waikiki',
        bullets: ['숙소에서 도보 5–8분, 운전 부담 제로', '평지 포장길 + 어린이 동물원·놀이터'],
        details: [
          'Aston Waikiki Sunset에서 카피올라니 공원 쪽으로 걸어서 바로 도착합니다.',
          '자차 이동 시 맞은편 Waikiki Shell 주차장에 무료 주차 가능합니다.',
          '소요시간 약 2–2.5시간. 오전 10시 오픈 직후가 덜 덥고 동물들이 활발합니다.'
        ]
      },
      {
        title: '와이키키 아쿠아리움',
        badge: '우천 추천 · 만 2세 무료',
        hours: '매일 09:00–16:30 (17:00 마감 · 12/25 휴무)',
        fee: '성인 $12 · 만 5세 $5 · 만 2세 무료',
        img: W + 'Waikiki_Aquarium_%287733361682%29.jpg?width=640',
        mapUrl: M + 'Waikiki+Aquarium+Honolulu',
        bullets: ['숙소 도보 15–20분 · 소요 1–1.5시간', '하와이 몽크물범·산호초·대왕조개 전시'],
        details: [
          '규모가 아담해 30개월 연아와 만 5세 연석이가 지치지 않고 관람하기 좋습니다.',
          '실내 수조와 야외 수조가 이어져 소나기가 내릴 때도 무리 없이 둘러볼 수 있습니다.',
          '관람 후 바로 옆 카피올라니 공원에서 간식 피크닉으로 묶기 좋습니다.'
        ]
      },
      {
        title: '힐튼 듀크 카하나모쿠 라군',
        badge: '아빠 학회장 앞 · 무료',
        hours: '연중무휴 상시 개방 (비투숙객 무료)',
        fee: '전 연령 무료 (물놀이 장비 대여 별도)',
        img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
        mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
        bullets: ['파도 없는 인공 해수 라군 → 유아 물놀이 최적', '아빠 점심(12:00–13:30) 합류 동선 최고'],
        details: [
          '파도가 전혀 없어 만 2세·만 5세 아이들이 모래놀이와 물놀이를 안전하게 즐길 수 있습니다.',
          '라군 외곽 산책로로 유모차 이동이 편하고, 화장실·샤워 시설 접근성도 좋습니다.',
          '아빠 학회(12/15–18) 점심이나 종료 후 바로 만나기 가장 편한 장소입니다.'
        ]
      },
      {
        title: '하와이 칠드런스 디스커버리 센터',
        badge: '우천 최적 · 화–금 오전만',
        hours: '화–금 09:00–13:00 · 토–일 10:00–15:00 (월·12/24–25 휴무)',
        fee: '만 1세 이상 전원 $15',
        img: W + 'Kakaako_Waterfront_Park_NW_20100517.jpg?width=640',
        mapUrl: M + 'Hawaii+Childrens+Discovery+Center+Honolulu',
        bullets: ['완전 실내 체험형 박물관 (만 2·5세 만족도 최상)', '평일 13시 마감이라 오전 09:30 방문 필수'],
        details: [
          '와이키키에서 차량·우버 약 15분 거리(카카아코).',
          '역할놀이 마을, 인체 탐험, 열대우림 구역 등 만 2세·만 5세 눈높이에 딱 맞습니다.',
          '평일은 13:00에 문을 닫으므로(Rainforest는 12:30 종료) 09:30–12:30 코스로 잡으세요.'
        ]
      },
      {
        title: '비숍 박물관 (Bishop Museum)',
        badge: '우천 추천 · 만 2세 무료',
        hours: '매일 09:00–17:00 (12/24–25 휴무)',
        fee: '성인 ~$34–39 · 만 5세 ~$26–31 · 만 2세 무료 · 주차 $10',
        img: W + 'Bishop_museum.jpg?width=640',
        mapUrl: M + 'Bishop+Museum+Honolulu',
        bullets: ['화산 폭발 시연(사이언스 센터) → 만 5세 인기', '실내 엘리베이터·유모차 이동 쾌적'],
        details: [
          '하와이 최대 자연사·폴리네시아 문화 박물관으로 비 오는 날 반나절 코스로 훌륭합니다.',
          '구내 카페(Tūtū\'s Place, 10:30–15:30)에서 간단히 점심 해결이 가능합니다.'
        ]
      },
      {
        title: '포스터 식물원 (Foster Botanical Garden)',
        badge: '평지 산책 · 가성비',
        hours: '매일 09:00–16:00 (12/25 휴무)',
        fee: '성인 $5 · 6–12세 $1 · 5세 이하 무료(현장 확인)',
        img: W + 'Foster_Botanical_Garden_conservatory.jpg?width=640',
        mapUrl: M + 'Foster+Botanical+Garden+Honolulu',
        bullets: ['다운타운 인근 14에이커 평지 열대 식물원', '나비 정원·온실·거대 열대수 (소요 1–1.5시간)'],
        details: [
          '와이키키에서 차량·우버 약 15분. 대부분 평지라 유모차 산책이 수월합니다.',
          '나무 그늘이 많고 모기가 있을 수 있어 어린이용 모기기피제를 꼭 챙기세요.'
        ]
      },
      {
        title: '카피올라니 공원 & 와이키키 쇼핑센터',
        badge: '도보권 · 무료',
        hours: '공원 05:00–24:00 · 쇼핑센터 10:00–21:00',
        fee: '입장 무료',
        img: W + 'International_Marketplace_-_Waikiki_%2811678675015%29.jpg?width=640',
        mapUrl: M + 'International+Market+Place+Waikiki',
        bullets: ['카피올라니 공원 잔디 피크닉 + 반얀트리 구경', '로열 하와이안 센터 무료 훌라·수유실 완비'],
        details: [
          '인터내셔널 마켓 플레이스와 로열 하와이안 센터는 숙소에서 도보 10–15분 거리입니다.',
          '엘리베이터·화장실이 쾌적하고, 12월에는 산타 포토와 무료 문화 공연이 수시로 열립니다.'
        ]
      }
    ],
    familyCourses: [
      {
        title: '호오말루히아 식물원',
        badge: '전 연령 무료 · 목/12.25 휴무',
        hours: '금–수 09:00–16:00 (매주 목요일·12/25 휴무)',
        fee: '입장·주차 전 연령 무료',
        img: W + 'Hoomaluhia_Botanical_Garden_-_Open_Area.jpg?width=640',
        mapUrl: M + 'Hoomaluhia+Botanical+Garden+Kaneohe',
        bullets: ['코올라우 절벽 아래 400에이커 드라이브 식물원', '수·토요일 호수 무료 낚시 체험(장비 대여)'],
        details: [
          '12/24(목)은 정기휴무, 12/25(금)은 성탄 휴무이므로 12/19(토)이나 12/26(토) 방문을 추천합니다.',
          '차로 돌면서 포토존에 내려 산책하기 좋아 아이들이 덜 힘듭니다. 모기기피제 필수.'
        ]
      },
      {
        title: '쿠알로아 랜치 (Movie Sites 투어)',
        badge: '만 2세 무료 · 90분 버스',
        hours: '매일 07:30–18:00 (12/25 휴무)',
        fee: '성인 $59.95 · 만 5세 $39.95 (+세금) · 만 2세 무료',
        img: W + '2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu%2C_Hawaii.jpg?width=640',
        mapUrl: M + 'Kualoa+Ranch+Kaneohe+HI',
        bullets: ['빈티지 버스 탑승 → 걷기 부담 없는 쥬라기공원 투어', '사전 예약 필수 (12/19·12/24·12/26 가능)'],
        details: [
          '전 연령 탑승 가능하며, 90분간 카아아바 계곡의 영화 촬영지와 2차대전 벙커를 관람합니다.',
          '우천 시에도 정상 운영되므로 얇은 우비나 바람막이를 챙기면 좋습니다.'
        ]
      },
      {
        title: '하나우마 베이 스노클링',
        badge: '12세 이하 무료 · 48h전 예약',
        hours: '수–일 06:45–16:00 (월·화·12/25 휴무)',
        fee: '성인 $25 · 만 5·2세 무료 · 주차 $3(현금)',
        img: W + 'Hanauma_Bay%2C_Oahu%2C_Hawaii%2C_USA2.jpg?width=640',
        mapUrl: M + 'Hanauma+Bay+Nature+Preserve',
        bullets: ['방문 48시간 전 07:00 HST 온라인 선착순 예약 필수', '얕은 물가에서도 열대어 관찰 (수중관찰어항 추천)'],
        details: [
          '예: 12/19(토) 방문은 12/17(목) 07:00 HST, 12/26(토) 방문은 12/24(목) 07:00 HST에 예약 오픈.',
          '주차비 $3은 현장 현금만 가능하며, 예약이 있어도 주차장 만차 시 진입이 제한될 수 있어 이른 시간대 권장.',
          'Reef-Safe 미네랄 선크림·아쿠아슈즈 필수, 입장 전 9분 교육 영상 시청.'
        ]
      },
      {
        title: '돌 플랜테이션 (파인애플 기차)',
        badge: '만 2세 무료 · 노스쇼어',
        hours: '매일 09:30–17:30 (12/24 16:00 마감 · 12/25 휴무)',
        fee: '입장 무료 · 기차 성인 $15 / 만 5세 $12.85 / 만 2세 무료',
        img: W + 'Dole_Pineapple_Plantation%2C_Oahu%2C_Hawaii%2C_USA1.jpg?width=640',
        mapUrl: M + 'Dole+Plantation+Wahiawa+HI',
        bullets: ['20분 파인애플 익스프레스 미니 기차 (아이들 최애)', '돌 휩 아이스크림 + 잉어 먹이 주기 + 미로'],
        details: [
          '노스쇼어(할레이바) 가는 길에 들르기 딱 좋은 코스입니다(12/26 추천).',
          '기차 티켓은 현장 선착순 구매이며, 오전 중 방문해야 대기가 짧습니다.'
        ]
      },
      {
        title: '와이메아 밸리 (식물원 + 폭포)',
        badge: '유모차 가능 · 만 2세 무료',
        hours: '12월 매일 09:00–16:00 (12/24 15:00 마감 · 12/25 휴무)',
        fee: '성인 $26 · 만 5세 $18 · 만 2세 무료 (셔틀 별도)',
        img: W + 'Waimea_Valley_Audubon_Center%2C_Oahu%2C_Hawaii_-_waterfall_view.JPG?width=640',
        mapUrl: M + 'Waimea+Valley+Haleiwa+HI',
        bullets: ['폭포까지 왕복 1.5마일 전 구간 포장길 (유모차 OK)', '라이프가드 상주 폭포 물놀이 (구명조끼 무료 대여)'],
        details: [
          '식물원과 하와이 전통 문화 유적지를 따라 걷다 보면 폭포가 나옵니다.',
          '아이들이 걷기 힘들어하면 유료 셔틀(편도 $10)을 탈 수 있어 부담이 적습니다.'
        ]
      },
      {
        title: '뵤도인 사원 (Byodo-In Temple)',
        badge: '잉어 먹이·범종 체험',
        hours: '매일 08:30–16:30 (12/24 12:00 마감 · 12/25 휴무)',
        fee: '성인 $10 · 만 2–12세 $6 · 주차 $6',
        img: W + 'Byodo-In_Temple_%283%29.JPG?width=640',
        mapUrl: M + 'Byodo-In+Temple+Kaneohe+HI',
        bullets: ['코올라우 산맥 배경의 일본 사원과 연못', '잉어·거북이 먹이 주기 및 대형 범종 타종 체험'],
        details: [
          '쿠알로아 랜치나 호오말루히아 식물원과 같은 동부 라인이라 묶기 좋습니다.',
          '관람 소요시간은 약 45–60분으로 가볍게 들르기 좋습니다.'
        ]
      },
      {
        title: '카일루아 비치 파크',
        badge: '12/25 개방 · 무료',
        hours: '04:00–24:00 (주차장 05:00–22:00 · 연중무휴)',
        fee: '입장·주차 전 연령 무료',
        img: W + 'Kailua_Beach_lifeguard_tower_at_sunset.jpg?width=640',
        mapUrl: M + 'Kailua+Beach+Park+HI',
        bullets: ['고운 백사장 + 잔잔한 바다 → 유아 모래놀이 최상', '크리스마스(12/25) 정상 개방 + 무료 주차·샤워실'],
        details: [
          '라니카이 비치는 2026년 7월부터 순환도로 주차가 전면 금지되었으므로, 카일루아 비치 파크에 주차하고 이용하세요.',
          '인근 칼라파와이 마켓에서 샌드위치·포케를 포장해 피크닉하기 좋습니다.'
        ]
      },
      {
        title: '마카푸우 등대 트레일',
        badge: '12/25 개방 · 유모차 가능',
        hours: '12월 07:00–18:45 (연중무휴)',
        fee: '입장·주차 전 연령 무료',
        img: W + 'Makapu%27u_Lighthouse_from_hiking_trail.JPG?width=640',
        mapUrl: M + 'Makapuu+Point+Lighthouse+Trail',
        bullets: ['왕복 2마일 아스팔트 포장길 (유모차 가능)', '12월 혹등고래 회유 시즌 — 전망대 고래 관찰'],
        details: [
          '그늘과 식수대가 없으므로 모자, 선크림, 시원한 물을 충분히 챙겨 오전이나 늦은 오후에 방문하세요.',
          '씨라이프 파크 바로 인근이라 12/23 오후나 12/25 크리스마스 산책 코스로 제격입니다.'
        ]
      },
      {
        title: '진주만 국립 기념관 (Pearl Harbor)',
        badge: '가방 반입 금지 · 사전 예약',
        hours: '매일 07:00–17:00 (12/25 휴무)',
        fee: '방문자센터 무료 · 보트 예약 $1/인(전 연령) · 주차 $7',
        img: W + 'USS_Arizona_Memorial_%2810764991403%29.jpg?width=640',
        mapUrl: M + 'Pearl+Harbor+National+Memorial',
        bullets: ['USS 애리조나 기념관 해군 보트 탑승 체험', '유모차 반입 가능, 단 일반 가방 반입 엄격 금지'],
        details: [
          '만 2세 포함 전 연령 티켓을 recreation.gov에서 사전 예약해야 합니다.',
          '기저귀 가방 등 불투명 가방은 반입 불가하므로 투명 파우치만 챙기거나 입구 유료 보관소를 이용하세요.'
        ]
      }
    ],
    events: [
      {
        title: '힐튼 금요일 밤 불꽃놀이 (12/18 · 12/25)',
        when: '12/18(금), 12/25(금) 19:45 · 무료',
        img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
        mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
        bullets: ['일정표에 2건 모두 반영 완료!', '와이키키 해변·힐튼 라군에서 무료 관람'],
        details: [
          '12/18(금)은 아빠 학회 마지막 날 저녁, 12/25(금)은 크리스마스 당일 밤입니다.',
          '19:15–19:25 전후 미리 해변에 자리 잡으면 시야가 좋습니다.'
        ]
      },
      {
        title: 'Honolulu City Lights (호놀룰루 시청)',
        when: '12월 매일 08:00–22:00 · 무료',
        img: W + 'Waikiki_Beach_Honolulu._(53114898286).jpg?width=640',
        mapUrl: M + 'Honolulu+Hale+530+S+King+St+Honolulu',
        bullets: ['초대형 트리 + 샤카 산타(Shaka Santa) 조형물', '저녁 점등 시간대 가족 사진 명소'],
        details: [
          '호놀룰루 시청(Honolulu Hale) 앞 광장이 크리스마스 트리와 조명으로 꾸며집니다.',
          '저녁 식사 후 가볍게 들러 산책하고 사진 찍기 좋습니다.'
        ]
      },
      {
        title: '알라모아나 센터 산타 포토 & 홀리데이 쇼',
        when: '12/24(목)까지 운영 · 일반 주차 무료',
        img: W + 'Jollibee_Ala_Moana_Center.jpg?width=640',
        mapUrl: M + 'Ala+Moana+Center+Honolulu',
        bullets: ['센터스테이지 무료 크리스마스 공연·산타 포토', '12/24 18:00 마감 · 12/25 센터 전체 휴무'],
        details: [
          '12/23까지 월–토 10:00–21:00, 일 10:00–20:00 운영합니다.',
          '12/25는 휴무, 12/26부터 박싱데이 세일이 시작됩니다.'
        ]
      },
      {
        title: '12/24–12/25 크리스마스 마트·명소 휴무 총정리',
        when: '12/24 조기 마감 · 12/25 전면 휴무 다수',
        mapUrl: M + 'Walmart+Honolulu+Keeauamoku',
        bullets: ['12/24: 코스트코 17시 · 월마트/알라모아나 18시 마감', '12/25: 코스트코·월마트·타겟·주요 유료 관광지 휴무'],
        details: [
          '12/23(수) 씨라이프 파크 이후 24–25일 이틀 치 식재료와 간식을 미리 구매해 두세요.',
          '12/25 당일 급한 물품은 일부 월그린·CVS·세븐일레븐·ABC스토어에서 구매 가능합니다.'
        ]
      }
    ],
    restaurants: [
      {
        area: '와이키키·카파훌루', name: '마루가메 우동 와이키키',
        hours: '매일 10:00–23:00', badge: '아이 최애 · 가성비',
        img: W + 'Marukame_Udon_-_Waikiki_Location_(15521068978).jpg?width=640',
        mapUrl: M + '2310+Kuhio+Ave+Honolulu+HI',
        bullets: ['순한 국물 우동·튀김 + 하이체어 완비', '피크타임 대기 길어 오픈 직후·포장 추천'],
        details: ['주소: 2310 Kuhio Ave, Ste 124 (숙소 도보권).', '만 2세·만 5세 모두 실패 없는 메뉴 구성입니다.']
      },
      {
        area: '와이키키·카파훌루', name: '스테이크 섁 (Steak Shack)',
        hours: '일–목 10:30–19:00 · 금·토 10:30–19:30', badge: '해변 앞 · 불꽃놀이 포장',
        mapUrl: M + '2161+Kalia+Rd+Honolulu+HI',
        bullets: ['가성비 스테이크·치킨 플레이트 (야외/포장)', '금요일 힐튼 불꽃놀이 전 포장 식사 최적'],
        details: ['주소: 2161 Kalia Rd, Suite 105.', '해변 바로 앞이라 아이들이 편하게 먹을 수 있습니다.']
      },
      {
        area: '와이키키·카파훌루', name: '레인보우 드라이브인',
        hours: '매일 07:00–21:00 (12/24 18시 · 12/25 휴무)', badge: '로컬 로코모코 · 온라인 픽업',
        img: W + 'Rainbow_Drive-In_(7442048154).jpg?width=640',
        mapUrl: M + '3308+Kanaina+Ave+Honolulu+HI',
        bullets: ['믹스 플레이트·로코모코 (숙소 차량 5분)', '온라인 사전 주문 후 픽업·야외석 편리'],
        details: ['주소: 3308 Kanaina Ave.', '밥·마카로니 샐러드를 감자튀김 등으로 변경할 수 있습니다.']
      },
      {
        area: '와이키키·카파훌루', name: '츠루톤탄 와이키키',
        hours: '매일 11:30–21:30', badge: '키즈 메뉴 · 쾌적한 실내',
        mapUrl: M + 'Tsurutontan+Royal+Hawaiian+Center',
        bullets: ['로열 하와이안 센터 B동 3층 실내 매장', '전용 Hawaii Kids Menu 운영'],
        details: ['주소: 2233 Kalakaua Ave, B310.', '명란·치킨 우동, 돈부리 등 어른과 아이 모두 만족도가 높습니다.']
      },
      {
        area: '와이키키·카파훌루', name: '레오나즈 베이커리 본점',
        hours: '매일 05:30–19:00', badge: '말라사다 도넛 · 포장 전용',
        img: W + 'Leonard%27s_malasadas.jpg?width=640',
        mapUrl: M + '933+Kapahulu+Ave+Honolulu+HI+96816',
        bullets: ['갓 튀긴 오리지널·커스터드·하우피아 말라사다', '차 안·해변 간식으로 최고 (전용 주차장 보유)'],
        details: ['주소: 933 Kapahulu Ave.', '오전 일찍이나 오후 애매한 시간대에 가면 대기가 짧습니다.']
      },
      {
        area: '와이키키·카파훌루', name: '듀크스 와이키키 (Duke\'s)',
        hours: '매일 07:00–24:00 (12/24–25 정상 영업)', badge: '12/25 영업 · 키즈메뉴',
        img: W + 'Entrance_of_Outrigger_Waikiki_Beach_Resort.jpg?width=640',
        mapUrl: M + 'Dukes+Waikiki+Honolulu',
        bullets: ['오션프런트 명소 · 만 10세 이하 키즈 메뉴 완비', '12/24–25 크리스마스 식사 시 사전 예약 필수'],
        details: ['주소: 2335 Kalakaua Ave #116 (아웃리거 리조트).', '프레시 피시, 훌라 파이, 조식 뷔페가 유명합니다.']
      },
      {
        area: '와이키키·카파훌루', name: '아일랜드 빈티지 커피',
        hours: '매일 05:00–22:00', badge: '아사이볼 · 새벽 5시 오픈',
        img: W + 'The_small_acai_bowl..in_a_cup.jpg?width=640',
        mapUrl: M + 'Island+Vintage+Coffee+Royal+Hawaiian+Center',
        bullets: ['오리지널 아사이볼·포케볼·와규 로코모코', '새벽 5시 오픈 → 시차 적응·온라인 픽업 유리'],
        details: ['주소: 로열 하와이안 센터 2층 (#C215).']
      },
      {
        area: '알라모아나·카카아코', name: '릴리하 베이커리 알라모아나',
        hours: '일–목 07:00–20:00 · 금·토 21:00 (12/25 휴무)', badge: '코코퍼프 · 하이체어',
        mapUrl: M + 'Liliha+Bakery+Ala+Moana+Center',
        bullets: ['코코 퍼프, 팬케이크, 갈릭 볶음밥', 'Macy\'s 3층 위치 · 예약 및 포장 편리'],
        details: ['12/25 알라모아나 휴무 시 와이키키 비치워크·IMP 지점 영업 여부를 확인하세요.']
      },
      {
        area: '알라모아나·카카아코', name: '지오바니 새우트럭 카카아코',
        hours: '일–목 11:00–20:00 · 금·토 21:00', badge: '실내 냉방 · 하프 플레이트',
        mapUrl: M + '458+Keawe+St+Honolulu+HI',
        bullets: ['H마트 2층 푸드홀 · 주차 1시간 무료', '아이용 하프($9.50)·핫도그($6) 주문 가능'],
        details: ['노스쇼어까지 안 가도 시원한 실내에서 갈릭 슈림프를 즐길 수 있습니다.']
      },
      {
        area: '알라모아나·카카아코', name: '알라모아나 마카이 마켓 푸드코트',
        hours: '월–토 10:00–21:00 · 일 20:00 (12/25 휴무)', badge: '유모차 편함 · 무료 주차',
        img: W + 'Jollibee_Ala_Moana_Center.jpg?width=640',
        mapUrl: M + 'Ala+Moana+Center+Honolulu',
        bullets: ['아시안·로컬·버거 다양 → 가족 취향별 선택', '힐튼 학회장 인근, 일반 주차 무료'],
        details: ['12/24은 09:00–18:00 단축 영업, 12/25는 센터 전체 휴무입니다.']
      },
      {
        area: '알라모아나·카카아코', name: '하이웨이 인 카카아코',
        hours: '월–토 09:30–20:00(금토 20:30) · 일 15:00', badge: '하와이 전통식 · 키즈메뉴',
        img: W + 'Hawaiian_plate_lunch_lau-lau,_Kalua_pork,_lomi-lomi_salmon,_rice,_noodles._(9667786041).jpg?width=640',
        mapUrl: M + 'Highway+Inn+Kakaako+Honolulu',
        bullets: ['칼루아 피그·라우라우 + 전용 Keiki Menu', '12/24 15시 마감 · 12/25 휴무 · 주차 1.5h 무료'],
        details: ['주소: 680 Ala Moana Blvd #105 (SALT 680). 화요일 Keiki Eat Free 프로모션 운영.']
      },
      {
        area: '알라모아나·카카아코', name: '니코스 피어 38 (Nico\'s)',
        hours: '월–토 06:30–21:00 · 일 10:00–21:00 (12/25 휴무)', badge: '부두 뷰 · 피시앤칩스',
        img: W + 'Loco_Moco.jpg?width=640',
        mapUrl: M + 'Nicos+Pier+38+Honolulu',
        bullets: ['푸리카케 아히·포케·피시앤칩스 + 키즈메뉴', '항구 배 구경 가능한 야외 부두석·하이체어'],
        details: ['주소: 1129 N Nimitz Hwy. 예약 불가 선착순. 공항·진주만 이동 동선에 들르기 좋습니다.']
      },
      {
        area: '다이아몬드헤드·동부', name: '파이오니어 살룬 몬사라트',
        hours: '매일 11:00–20:00', badge: '일식 플레이트 · 온라인 포장',
        img: W + 'Wardsplatelunch.jpg?width=640',
        mapUrl: M + '3046+Monsarrat+Ave+Honolulu+HI',
        bullets: ['갈릭 아히·모찌코 치킨·리브아이 플레이트', '다이아몬드 헤드 하산 후 포장·피크닉 최적'],
        details: ['주소: 3046 Monsarrat Ave. 온라인 사전 주문으로 대기 시간을 줄일 수 있습니다.']
      },
      {
        area: '다이아몬드헤드·동부', name: '다이아몬드 헤드 마켓 & 그릴',
        hours: '마켓 07:30–20:00 · 그릴 11:00–20:00', badge: '블루베리 스콘 · 키키 쉐이브아이스',
        mapUrl: M + '3158+Monsarrat+Ave+Honolulu+HI',
        bullets: ['명물 블루베리 크림치즈 스콘 + 그릴 플레이트', '주의: 매장 내 화장실 없음 (공원 미리 이용)'],
        details: ['주소: 3158 Monsarrat Ave. 쉐이브 아이스 키키 사이즈($7)가 아이들에게 인기입니다.']
      },
      {
        area: '다이아몬드헤드·동부', name: '부츠 앤 키모스 (카일루아)',
        hours: '월·목·금 08:00–13:00 · 토·일 14:00 (화·수 휴무)', badge: '마카다미아 팬케이크 · 온라인 픽업',
        mapUrl: M + '1020+Keolu+Dr+Kailua+HI',
        bullets: ['바나나 마카다미아 넛 팬케이크 + 키즈메뉴', '대기 매우 김 → 온라인 픽업 주문 강력 추천'],
        details: ['주소: 1020 Keolu Dr, Suite D1 (인챈티드 레이크). 화·수 정기휴무 및 12/25 휴무 주의.']
      },
      {
        area: '다이아몬드헤드·동부', name: '칼라파와이 마켓 (카일루아/와이마날로)',
        hours: '매일 06:00–20:00 (델리 06:30–18:00)', badge: '비치 피크닉 · 무료 주차',
        mapUrl: M + '306+S+Kalaheo+Ave+Kailua+HI',
        bullets: ['샌드위치·포케·피자·커피 + 화장실·야외석', '카일루아 비치 도보권 & 씨라이프 파크 인근'],
        details: ['카일루아 비치점(306 S Kalaheo Ave)과 와이마날로점(41-865 Kalanianaole Hwy) 2곳 모두 동선상 유용합니다.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '지오바니 새우트럭 (카후쿠/할레이바)',
        hours: '카후쿠 10:30–18:30 · 할레이바 10:30–17:00', badge: '갈릭 슈림프 · 현금 권장',
        mapUrl: M + '56-505+Kamehameha+Hwy+Kahuku+HI',
        bullets: ['스캠피 $18.50 · 아이용 하프($9.50)·핫도그($6)', '야외 피크닉 테이블 · 물티슈 필수 지참'],
        details: ['카후쿠점은 PCC 인근(주차 $2), 할레이바점은 노스쇼어 투어 동선에 맞습니다.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '마츠모토 쉐이브 아이스',
        hours: '매일 10:00–18:00 (12/25 휴무)', badge: '노스쇼어 필수 디저트',
        img: W + 'Matsumoto_Shave_Ice_(4571070822).jpg?width=640',
        mapUrl: M + '66-111+Kamehameha+Hwy+Haleiwa+HI',
        bullets: ['연유·아이스크림·팥 토핑 쉐이브 아이스', '할레이바 스토어 롯츠 내 주차·화장실 편리'],
        details: ['주소: 66-111 Kamehameha Hwy #605. 12/25는 공식 휴무이므로 12/26 방문 추천.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '테즈 베이커리 (Ted\'s Bakery)',
        hours: '매일 08:00–18:30', badge: '초콜릿 하우피아 파이',
        img: W + 'TED%E2%80%99S_Bakery.jpg?width=640',
        mapUrl: M + '59-024+Kamehameha+Hwy+Haleiwa+HI',
        bullets: ['초콜릿 하우피아 파이 + 버거·플레이트 런치', '선셋 비치 인근 드라이브 포장 추천'],
        details: ['주소: 59-024 Kamehameha Hwy. 식사와 디저트를 한 번에 해결할 수 있습니다.']
      },
      {
        area: '노스쇼어·PCC 방면', name: '쿠아 아이나 버거 (할레이바)',
        hours: '평일 11:00–17:00 · 주말 11:00–20:00 (12/25 휴무)', badge: '아보카도 버거 · 바삭 감자튀김',
        mapUrl: M + '66-160+Kamehameha+Hwy+Haleiwa+HI',
        bullets: ['라바록 그릴 버거 + 얇고 바삭한 슈스트링 프라이', '전화(808-637-6067) 사전 포장 가능'],
        details: ['주소: 66-160 Kamehameha Hwy, Ste C. 12/25 휴무, 방문 전 화요일 영업 여부 확인 권장.']
      }
    ],
    drivingCards: [
      {
        title: 'HNL 공항 Hertz Gold+ 픽업·반납',
        badge: '300 Rodgers Blvd · 29분 유예',
        warn: false,
        bullets: ['수하물 26·31번 맞은편 횡단보도(또는 무료 셔틀) → CONRAC', '배우자(서윤경) 무료 추가 운전자 (본인 카드·면허 지참)', '반납 전 Texaco(986 Valkenburgh St) Full 주유'],
        details: [
          '영업시간: 매일 05:30–23:59 (300 Rodgers Blvd, Honolulu).',
          'Gold+ 회원은 Gold Board/Booth에서 배정 스톨 확인 후 출차 (첫 대여·해외 면허는 대면 확인 가능).',
          '반납 유예 시간은 29분이며 30분 초과 시 추가 요금이 부과됩니다.',
          '반납 후 CONRAC 1층 엘리베이터 부근에서 터미널행 무료 전기 셔틀 탑승.'
        ],
        mapUrl: M + '300+Rodgers+Blvd+Honolulu+HI+96819'
      },
      {
        title: '셀프 주유 & 한국 카드 ZIP 오류 대처',
        badge: 'Regular 87 · 실내 선결제',
        warn: false,
        img: W + 'Gas-pump-Indiana-USA.jpg?width=640',
        bullets: ['유종은 가장 저렴한 Regular (87) 선택', 'ZIP 코드 거절 시 → 실내 카운터에서 "$40 on Pump 5" 선결제', '비접촉(Tap to Pay) 결제 시 ZIP 생략되는 주유기 다수'],
        details: [
          '무인 주유기에서 미국 5자리 ZIP 코드를 요구해 한국 카드가 거절되는 것은 정상입니다.',
          '주유기 번호(Pump #)를 외운 뒤 편의점 카운터(Pay Inside)에서 넉넉히 선결제하고 주유하면, 덜 들어간 차액은 자동 취소됩니다.',
          '코스트코 이윌레이점(525 Alakawa St) 주유소가 가장 저렴하며 공항까지 4.5마일이라 Full 게이지가 유지됩니다.'
        ],
        mapUrl: M + '986+Valkenburgh+St+Honolulu+HI+96818'
      },
      {
        title: '하와이 교통법규 & 차량 도난 예방',
        badge: '카시트 필수 · 벌금 $347',
        warn: true,
        bullets: ['만 2세(연아) 하네스 카시트 · 만 5세(연석) 부스터 시트 의무', '운전 중(신호 대기 포함) 휴대폰 조작 금지 (벌금 $347)', '차량 도난 예방: 출발 전 미리 트렁크에 짐 넣기'],
        details: [
          'HRS §291-11.5: 만 2–4세 미만은 하네스 카시트, 만 4–10세 미만(145cm 미만)은 부스터 시트 필수.',
          'HRS §291C-137: 신호 대기 중에도 휴대폰 조작 시 $347(스쿨존 $447) 벌금. 보행자도 횡단보도 휴대폰 금지.',
          '적색 신호 우회전: No Turn on Red 표지 없으면 완전 정지 후 보행자 양보하고 우회전 가능.',
          'HPD 도난 예방: 관광지 도착 후 보는 눈 앞에서 트렁크로 옮기지 말고, 호텔 출발 전 미리 트렁크에 보관하세요.'
        ]
      }
    ],
    parkingTable: [
      { place: 'Aston Waikiki Sunset', fee: '무료 (2026.09.01–)', note: '높이 6ft(183cm) 이하, 선착순, 게이트 카드 반납', url: M + '229+Paoakalani+Ave+Honolulu+HI+96815' },
      { place: '알라모아나 센터', fee: '무료 (일반 쇼핑객)', note: '유료 구역 표지 주의, 야간 방치 금지', url: M + 'Ala+Moana+Center+Honolulu' },
      { place: '로열 하와이안 센터', fee: '$4/30분 ($25시 1h무료)', note: '2026.08.25부터 티켓리스(번호판 인식)', url: M + 'Royal+Hawaiian+Center+Honolulu' },
      { place: '알라와이 보트 하버', fee: '유료 $1/h (일부 6h무료)', note: '단속 매우 엄격 — 위반 시 즉시 견인($165+)', url: M + 'Ala+Wai+Small+Boat+Harbor+Honolulu' },
      { place: '다이아몬드 헤드', fee: '차량 $10 + 입장 $5', note: '사전 예약 필수, 시작 30분 경과 시 거절', url: M + 'Diamond+Head+State+Monument+Honolulu' },
      { place: '하나우마 베이', fee: '차량 $3(현금)+입장 $25', note: '48h전 07:00 예약 필수, 만차 시 주차 불가', url: M + 'Hanauma+Bay+Nature+Preserve' },
      { place: '라니카이 비치', fee: '순환도로 주차 금지', note: '2026.07부터 전면 금지 → 카일루아 파크 주차', url: M + 'Kailua+Beach+Park+HI' }
    ],
    hotelInfo: [
      {
        title: '🚗 무료 셀프 주차 & 높이 제한',
        badge: '2026.09.01부터 무료',
        bullets: ['2–5층 빈 자리 선착순 무료 주차', '차량 높이 6ft(약 183cm) 이하만 진입 가능'],
        details: ['체크인 시 주차 게이트 카드를 수령하며, 체크아웃 시 반드시 반납해야 보증금이 환불됩니다.', 'Midsize SUV는 보통 진입 가능하나 루프랙 포함 높이를 확인하세요.']
      },
      {
        title: '🏊 6층 수영장 & 가스 바베큐 그릴',
        badge: '수영장 09:00–21:00 · 무료 그릴',
        img: W + 'Waikiki_Beach_Honolulu._(53114898286).jpg?width=640',
        bullets: ['6층 데크 온수 수영장 + 투숙객 무료 가스 바베큐 그릴', '12월 말까지 6층 일부 공사(평일 08–17시) 중이나 수영장·BBQ 정상 개방'],
        details: ['코스트코·월마트에서 스테이크를 사 와 6층 그릴에서 구워 먹으면 식비를 크게 아낄 수 있습니다.', '공용 그릴 위생을 위해 쿠킹호일과 주방가위를 챙겨가면 아주 편합니다.']
      },
      {
        title: '🏖️ 어메니티 피 & 비치타월·유아용품',
        badge: '$35+세금/박 · 아기침대 무료요청',
        bullets: ['어메니티 피(약 $41.55/박)에 비치타월·Wi-Fi·커피 포함', 'Pack \'n Play(아기침대)·전기포트 프런트 요청 가능'],
        details: ['비치타월은 수영장·해변 이용 시 프런트/데스크에서 대여 및 교환할 수 있습니다.', '5층에 Sunset Mini Mart(08:00–20:00)가 있어 급한 생필품·간식 구매가 편합니다.']
      },
      {
        title: '🧺 침구·타월 교체 · 쓰레기 · 세탁실',
        badge: '7박+ 중간 청소 · 각 층 세탁실',
        bullets: ['7박 이상 투숙 시 중간 청소(Mid-stay) 1회 제공', '쓰레기는 각 층 쓰레기 슈트(Trash Chute) 이용', '각 층 유료 세탁기·건조기(앱/쿼터 동전)'],
        details: ['추가 수건이나 침구 교체가 필요하면 [🗣️ 영어카드] 탭 문장을 프런트에 보여주세요.', '세탁용 쿼터 동전(25센트)과 캡슐세제·빨래망을 준비하면 13박 동안 옷 짐을 반으로 줄일 수 있습니다.']
      }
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
      { id: 'pk-1', cat: '서류·차량', text: '4인 여권 + ESTA 승인서 (연아 만 2세 무료 증빙 필수)', note: 'PCC·항공·동물원 현장 확인용 실물/사본' },
      { id: 'pk-2', cat: '서류·차량', text: '한국 면허증 + 국제운전면허증 + 본인/배우자 신용카드', note: 'Hertz Gold+ 픽업 및 배우자 무료 추가 운전자용' },
      { id: 'pk-3', cat: '서류·차량', text: '만 2세 카시트 & 만 5세 휴대용 부스터 + 소액 현금($1/$5)', note: 'HRS §291-11.5 의무 · 팁/세탁기 쿼터/하나우마 주차($3)' },
      { id: 'pk-4', cat: '서류·차량', text: '차량용 휴대폰 거치대 · 고속 시거잭 충전기 · 햇빛가리개', note: '운전 중 휴대폰 조작 금지(벌금 $347) 대비 필수' },
      { id: 'pk-5', cat: '물놀이', text: 'Reef-Safe 미네랄 선크림 (선스틱 + 바디 로션)', note: 'Zinc Oxide/Titanium Dioxide 성분 (옥시벤존·옥티녹세이트 금지)', img: W + 'Sunbum_sunscreen_spf_30.jpg?width=640' },
      { id: 'pk-6', cat: '물놀이', text: '4인 긴팔 래쉬가드 · 아쿠아슈즈 · 턱끈 모자', note: '산호초 발 보호 및 강한 자외선 차단' },
      { id: 'pk-7', cat: '물놀이', text: '연석(5세) 아동 스노클링 세트 & 연아(2세) 수중관찰어항·방수기저귀', note: '만 2세 얼굴 안 담그고 물고기 보기 + 수영장 필수' },
      { id: 'pk-8', cat: '물놀이', text: '스마트폰 방수팩 · 허리 방수파우치 · 경량 비치매트 · 베이비파우더', note: '차 키 보관용 허리 파우치 & 모래털이용 베이비파우더 꿀팁' },
      { id: 'pk-9', cat: '날씨·아이·기내', text: '얇은 가디건/바람막이 · 경량 우산 2개 · 유아 우비 · 운동화', note: '12월 기온 26°C, 저녁 바람·스콜 소나기 및 다이아몬드 헤드 대비' },
      { id: 'pk-10', cat: '날씨·아이·기내', text: '기내 유아 헤드폰 · 태블릿(오프라인 영상) · 간식 · 여벌 옷', note: 'KE051/KE052 8–9시간 야간 비행 대비' },
      { id: 'pk-11', cat: '날씨·아이·기내', text: '교차복용 유아 해열제 2종 · 체온계 · 상비약 · 모기기피제', note: '식물원·저녁 야외 활동 시 이카리딘/피카리딘 기피제 필수' },
      { id: 'pk-12', cat: '숙소·바베큐', text: '접이식 보냉백 + 아이스팩 · 대형 지퍼백 · 주방가위', note: '스테이크·아이 반찬 자르기 및 해변 간식·젖은 수영복 보관' },
      { id: 'pk-13', cat: '숙소·바베큐', text: '쿠킹호일 · 일회용 수세미/행주 · 휴대용 아이 식판·수저', note: '6층 공용 바베큐 그릴 위생용 쿠킹호일 필수 꿀템' },
      { id: 'pk-14', cat: '숙소·바베큐', text: '햇반 · 김 · 튜브 쌈장/간장 · 해물/채소 라면 (육류 성분 금지!)', note: '미국 세관(CBP) 육류 육수·건더기 포함 라면/카레 반입 금지, 전원 신고 필수' },
      { id: 'pk-15', cat: '숙소·바베큐', text: '캡슐 세탁세제 · 건조기 시트 · 빨래망 2–3개 · 접이식 빨래집게', note: '각 층 코인/앱 세탁실 활용 → 4–5일치 옷으로 13박 해결' },
      { id: 'pk-16', cat: '현지 마트 구매', text: '[코스트코] 바베큐용 스테이크 · 포케 · 로티세리 치킨 · 과일·생수', note: '525 Alakawa St (공항 픽업 직후 경유, 한국 회원카드 사용 가능, 12/25 휴무)' },
      { id: 'pk-17', cat: '현지 마트 구매', text: '[월마트] 모래놀이 세트 · 비치체어/우산 · 부기보드 · 마카다미아', note: '700 Keeaumoku St (귀국 전 나눔/폐기, 12/24 18시 마감 · 12/25 휴무)' },
      { id: 'pk-18', cat: '현지 마트 구매', text: '[타겟 와이키키] 30개월 기저귀 · 방수기저귀 · Reef-Safe 선크림', note: '2345 Kuhio Ave (숙소 도보 5–7분, 매일 07:00–23:00)' }
    ]
  };
})();
