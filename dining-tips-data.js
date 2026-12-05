// 하와이 가족 여행 2026 — 맛집 20곳 & 운전·꿀팁·숙소·영어·준비물 확장 데이터 (v23)
// 기존 tips-data.js 및 app.js를 수정하지 않고 window.TIPS_DATA의 해당 섹션을 풍부하게 확장하며,
// 맛집·운전·꿀팁·숙소 모달에도 전체화면 라이트박스·깨진 이미지 자동 숨김·구글 이미지 더보기·공식 사이트 버튼을 자동 적용합니다.
(function () {
  const M = 'https://www.google.com/maps/search/?api=1&query=';
  const W = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
  const wf = (file) => W + encodeURIComponent(file.replace(/ /g, '_')) + '?width=800';

  if (!window.TIPS_DATA) window.TIPS_DATA = {};

  // =========================================================================
  // 1. 지역별 맛집 20곳 (상세 가이드 + 다중 사진 갤러리)
  // =========================================================================
  window.TIPS_DATA.restaurants = [
    {
      area: '와이키키·카파훌루',
      title: '마루가메 우동 와이키키', genre: '우동·면', highchair: true, takeout: true, parking: false,
      badge: '숙소 도보 12분 · 가성비 최강',
      hours: '매일 10:00–23:00',
      fee: '1인 $11–$18 (카케 $6.49 · 니쿠타마 $12.99)',
      img: wf('Kake Udon and Spam omusubi from Marugame Udon (2024-06-11).jpg'),
      imgQuery: 'Marugame Udon Waikiki Honolulu Hawaii udon tempura',
      officialUrl: 'https://www.marugameudon.com/locations/waikiki/',
      mapUrl: M + 'Marugame+Udon+Waikiki+2310+Kuhio+Ave',
      review: '와이키키 물가 속에서 온 가족이 든든하고 부담 없이 먹는 1순위 우동집! 갓 뽑은 쫄깃한 면과 안 매운 국물, 스팸 무스비 덕분에 만 5세·만 2세 모두 잘 먹습니다.',
      bullets: [
        '🍜 대표 메뉴: 니쿠타마 우동($12.99), 카케 우동($6.49), 키츠네 우동($8.99), 새우·고구마 튀김',
        '🚶 숙소에서 도보 12분(0.6마일, 쿠히오 애비뉴) — 주차장 없으므로 도보 방문 추천',
        '👶 안 매운 우동 + 스팸 무스비($2.99) + 튀김 조합으로 아이 식사 해결 최적',
        '⏱️ 식사 피크(12–13시·18–20시) 줄이 매우 길므로 14:00–16:30 방문 시 빠른 입장'
      ],
      details: [
        '영업시간·위치: 매일 10:00–23:00 (2310 Kuhio Ave, Ste 124). 12/25 별도 휴무 공지는 없으나 연말 방문 전 현장 확인 권장.',
        '주문 방식: 카페테리아식 셀프 트레이 주문(우동 선택 → 튀김·무스비 담기 → 결제)으로 회전이 빠르고 팁 부담이 적습니다.',
        '아이 동반 주의: 매장 내 전용 화장실이 없어 길 건너 인터내셔널 마켓 플레이스 화장실을 이용해야 합니다. 줄이 길고 실내가 붐비므로 유모차는 접이식 휴대가 편합니다.',
        '추천 메뉴 팁: 아이들은 카케/키츠네 우동과 고구마·치즈 튀김을 좋아하고, 어른들은 니쿠타마 우동에 무료 파·튀김가루(텐카스)를 듬뿍 얹어 드세요.'
      ],
      gallery: [
        { src: wf('Kake Udon and Spam omusubi from Marugame Udon (2024-06-11).jpg'), cap: '마루가메 카케 우동과 스팸 무스비' },
        { src: 'https://travelmustdos.com/wp-content/uploads/2023/02/Marugame-Udon-Waikiki-11-768x576.jpeg', cap: '마루가메 우동 와이키키점 우동·튀김 한 상' },
        { src: 'https://waikikitrolley.com/wp-content/uploads/marugame-udon-pink-line-1024x608.webp', cap: '와이키키 쿠히오 애비뉴 마루가메 우동 매장' },
        { src: 'https://www.angsarap.net/wp-content/uploads/2025/05/Marugame-Udon-2025-01-1080x720.jpg', cap: '마루가메 우동 와이키키 대표 메뉴' },
        { src: wf('Marugame Seimen Bangbangji Udon, Sweet potato tempura and inari.jpg'), cap: '우동·고구마 튀김·유부초밥 조합' },
        { src: wf('Marugame Udon Shrimp prawn tempura Ebi-TenD.jpg'), cap: '바삭하게 튀긴 새우 튀김(에비텐)' },
        { src: wf('Marugame Seimen Curry Udon with Chicken tempura and egg ankake.jpg'), cap: '치킨 텐푸라와 카레 우동' },
        { src: wf('Marugame Udon PhilippinesA.jpg'), cap: '마루가메 우동 매장 분위기' }
      ]
    },
    {
      area: '와이키키·카파훌루',
      title: '스테이크 섁 (Steak Shack)', genre: '고기·플레이트', highchair: false, takeout: true, parking: false,
      badge: '와이키키 비치 바로 앞 · 가성비 스테이크',
      hours: '일–목 10:30–19:00 / 금–토 10:30–19:30',
      fee: '1인 $15–$23 (6oz $16.85 · 콤보 $19.85)',
      img: 'https://images.getbento.com/accounts/4d60043ccc0f14a07d9eae9afc093a1a/media/images/82414Steak_Shack_10-18-23-22.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&h=600',
      imgQuery: 'Steak Shack Waikiki Beach Honolulu plate lunch',
      officialUrl: 'https://www.steakshackhawaii.com/menus/',
      mapUrl: M + 'Steak+Shack+2161+Kalia+Rd+Honolulu',
      review: '와이키키 해변을 바로 보며 갓 구운 직화 스테이크와 흰쌀밥 플레이트를 10달러대에 즐기는 최고의 비치프론트 가성비 맛집입니다.',
      bullets: [
        '🥩 대표 메뉴: 6oz 스테이크 플레이트($16.85), 치킨 플레이트($14.85), 스테이크&치킨 콤보($19.85)',
        '🏖️ 포트 드루시·힐튼 라군·쉐라톤 해변 산책 동선과 묶기 최적 (숙소 도보 26분)',
        '👶 전 메뉴 흰쌀밥·샐러드 포함 — 아이용으로 치킨 플레이트나 소스 별도 요청 추천',
        '🕊️ 야외 비치 테이블 전용(유모차 옆 정차 가능, 비둘기 주의)'
      ],
      details: [
        '영업시간·위치: 일–목 10:30–19:00, 금–토 10:30–19:30 (2161 Kalia Rd, Ste 105, 아웃리거 리프 앞 해변). 12/25 영업 여부는 방문 전 전화(808-861-9966) 확인 권장.',
        '주문 팁: 10oz/12oz/14oz($21.85–$26.85)로 고기 양을 늘릴 수 있습니다. 굽기(Medium/Well-done)를 선택할 수 있으며, 아이와 나눠 먹을 때는 후추·소스가 강할 수 있어 소스 별도(Sauce on the side) 요청을 추천합니다.',
        '좌석·편의: 테이크아웃 및 야외 해변 테이블 전용이라 실내 아기의자는 없지만, 유모차를 테이블 옆에 세우고 먹거나 해변 돗자리 피크닉으로 즐기기 좋습니다.',
        '대기 팁: 선셋 직전(17:00–18:30)에 줄이 가장 길어지므로 점심 직후나 16:00대 방문이 쾌적합니다.'
      ],
      gallery: [
        { src: 'https://images.getbento.com/accounts/4d60043ccc0f14a07d9eae9afc093a1a/media/images/82414Steak_Shack_10-18-23-22.jpg?w=1200&fit=crop&auto=compress,format&cs=origin&h=600', cap: '스테이크 섁 공식 해변 테이블과 스테이크 플레이트' },
        { src: 'https://www.ryoko-traveler.com/blog/wp-content/uploads/2019/12/Eyecatch-Steak-Shack-Waikiki.jpg?v=1702205593', cap: '갓 구운 6oz 시그니처 스테이크 플레이트' },
        { src: 'https://ak-d.tripcdn.com/images/1mi6k224x992yxhqp299D.jpg', cap: '와이키키 해변 앞 스테이크 섁 도시락' },
        { src: 'https://i.ytimg.com/vi/W3a3Irg-CUg/maxresdefault.jpg', cap: '스테이크&치킨 콤보 플레이트와 바다 뷰' },
        { src: wf('Fort_DeRussy_Beach_Park.jpg'), cap: '매장 바로 옆으로 이어지는 포트 드루시·와이키키 해변' },
        { src: wf('Waikiki_Beach_Honolulu._(53114898286).jpg'), cap: '식사 후 산책하기 좋은 와이키키 해변 전경' }
      ]
    },
    {
      area: '와이키키·카파훌루',
      title: '레인보우 드라이브인', genre: '고기·플레이트', highchair: false, takeout: true, parking: true,
      badge: '숙소 차 4분 · 하와이 원조 로코모코',
      hours: '매일 07:00–21:00 (12/24 –18시 · 12/25 휴무)',
      fee: '1인 $13–$18 (로코모코 $15.50 · 믹스 $16.75)',
      img: wf('Rainbow Drive-In mix plate lunch (2194653288).jpg'),
      imgQuery: 'Rainbow Drive-In Kapahulu Honolulu loco moco mix plate',
      officialUrl: 'https://www.rainbowdrivein.com/locations',
      mapUrl: M + 'Rainbow+Drive-In+3308+Kanaina+Ave+Honolulu',
      review: '1961년부터 이어진 하와이 로컬 플레이트 런치의 성지! 숙소에서 차로 4분 거리라 아침·점심을 간편하게 포장해 숙소나 공원에서 먹기 딱 좋습니다.',
      bullets: [
        '🍳 대표 메뉴: 믹스 플레이트($16.75), 로코모코($15.50), 본리스 치킨($15.95)',
        '🚗 숙소에서 차량 4분(1.1마일) · 자체 무료 주차장 완비',
        '👶 맵지 않은 본리스 치킨·로코모코(계란 완숙 요청 가능)·마카로니 샐러드가 아이에게 인기',
        '⚠️ 12/24(목) 18:00 조기 마감 · 12/25(금) 크리스마스 당일 휴무'
      ],
      details: [
        '영업시간·휴무: 매일 07:00–21:00 (3308 Kanaina Ave). 크리스마스 이브(12/24)는 07:00–18:00 단축 영업, 크리스마스 당일(12/25)은 전일 휴무입니다.',
        '대표 메뉴 구성: 믹스 플레이트는 BBQ 비프·본리스 치킨·마히마히 생선튀김에 밥 2스쿱과 마카로니 샐러드가 푸짐하게 담겨 나옵니다(그레이비 소스 추가 추천).',
        '좌석·아이 팁: 야외 피크닉 테이블 위주라 유모차 접근이 자유롭습니다(실내 아기의자 없음). 칠리 플레이트는 향신료가 있으므로 아이들은 본리스 치킨이나 로코모코를 나눠 먹으면 좋습니다.',
        '연계 코스: 바로 인근 레오나즈 베이커리 본점·와이키키 도서관·카피올라니 공원과 묶기 최적입니다.'
      ],
      gallery: [
        { src: wf('Rainbow Drive-In mix plate lunch (2194653288).jpg'), cap: '대표 메뉴 믹스 플레이트 런치' },
        { src: wf('Rainbow Drive-In (4677961390).jpg'), cap: '레인보우 드라이브인 카파훌루 본점 외관' },
        { src: wf('Rainbow Drive-In (5466242633).jpg'), cap: '상징적인 레인보우 드라이브인 간판과 매장' },
        { src: wf('Loco Moco.jpg'), cap: '그레이비 듬뿍 하와이 전통 로코모코 플레이트' },
        { src: 'https://static.wixstatic.com/media/72ee04_e585dc77cb014c5ead5490aaf12c2f9d~mv2.jpg/v1/fill/w_280,h_156,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/New%20Project%20(96).jpg', cap: '공식 카파훌루 본점 전경' },
        { src: 'https://static.wixstatic.com/media/e6c0ef_bbd9842ed1aa4288b9b686a4f99ff30a~mv2.jpg/v1/fill/w_540,h_540,al_c,q_80,enc_auto/e6c0ef_bbd9842ed1aa4288b9b686a4f99ff30a~mv2.jpg', cap: '공식 카파훌루 시그니처 메뉴 플레이트' },
        { src: 'https://farm8.staticflickr.com/7336/15856039993_f1094d774f_b.jpg', cap: '플레이트 런치와 시원한 레인보우 슬러시' }
      ]
    },
    {
      area: '와이키키·카파훌루',
      title: '츠루톤탄 와이키키', genre: '우동·면', highchair: true, takeout: false, parking: false,
      badge: '키즈 밀 완비 · 쾌적한 실내 풀서비스',
      hours: '매일 11:30–21:30 (해피아워 11:30–17:30)',
      fee: '1인 $24–$35 (키즈 밀 $12.95)',
      img: 'https://popmenucloud.com/mtsfibyw/9f5ce0c6-7911-49e4-8e7a-4dcdb64b97e1.jpeg',
      imgQuery: 'TsuruTonTan Waikiki Royal Hawaiian Center udon',
      officialUrl: 'https://www.tsurutontan.com/hawaii-menu',
      mapUrl: M + 'TsuruTonTan+Waikiki+Royal+Hawaiian+Center',
      review: '세숫대야 크기 그릇에 나오는 프리미엄 수타 우동과 하와이 전용 키즈 밀($12.95), 아기의자·넓은 실내 좌석까지 갖춰 가족 외식 만족도가 매우 높습니다.',
      bullets: [
        '🍲 대표 메뉴: 명란 크림 우동($25), 트러플&크랩 크림($28), 디럭스 우동($29)',
        '👶 하와이 전용 키즈 밀($12.95: 우동·치킨·감튀·에다마메·샐러드) & 키즈 니기리($7)',
        '🛍️ 로열 하와이안 센터 B동 3층(도보 17분) — 엘리베이터 유모차 이동·아기의자 완벽',
        '🍹 해피아워(11:30–17:30) 이용 시 롤·애피타이저·음료를 합리적으로 즐길 수 있음'
      ],
      details: [
        '영업시간·위치: 매일 11:30–21:30(라스트 시팅 21:00), 로열 하와이안 센터 B동 3층 B310. 저녁 피크에는 사전 예약을 권장합니다.',
        '주차 정보: 로열 하와이안 센터 티켓리스 주차장 이용 시 $25 이상 구매 밸리데이션으로 1시간 무료 + 2·3시간째 각 $3 적용됩니다.',
        '아이 동반 강점: 마루가메 우동과 달리 조용하고 시원한 풀서비스 좌석, 깔끔한 센터 내 화장실, 아기의자가 모두 갖춰져 만 2세 동반 가족 외식에 훨씬 여유롭습니다.',
        '면 굵기 선택: 굵은 면(Thick)과 가는 면(Thin)을 고를 수 있어 아이와 나눠 먹을 때는 먹기 편한 가는 면이나 키즈 밀을 추천합니다.'
      ],
      gallery: [
        { src: 'https://popmenucloud.com/mtsfibyw/9f5ce0c6-7911-49e4-8e7a-4dcdb64b97e1.jpeg', cap: '츠루톤탄 공식 대표 수타 우동' },
        { src: 'https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/mtsfibyw/895dbb88-863b-4b89-9157-abdbf26605d4.jpg', cap: '츠루톤탄 공식 메뉴와 모던한 실내' },
        { src: 'https://images.squarespace-cdn.com/content/v1/5fd80073dba154430f784e70/1630547032883-PBNKP4B6KBB9B2DKCLYW/PTH_7411S.jpg?format=1500w', cap: '로열 하와이안 센터 츠루톤탄 공식 이미지' },
        { src: wf('Curry Udon @ Tsurutontan @ Roppongi (13621767843).jpg'), cap: '시그니처 대형 그릇 카레 우동' },
        { src: wf('Curry Udon @ Tsurutontan @ Roppongi (13622104654).jpg'), cap: '쫄깃한 츠루톤탄 수타 우동 클로즈업' },
        { src: wf('Royal_Hawaiian_Center.jpg'), cap: '매장이 위치한 로열 하와이안 센터 전경' }
      ]
    },
    {
      area: '와이키키·카파훌루',
      title: '레오나즈 베이커리 본점', genre: '베이커리·디저트', highchair: false, takeout: true, parking: true,
      badge: '숙소 차 6분 · 갓 튀긴 말라사다',
      hours: '매일 05:30–19:00 (12/25 방문 전 확인)',
      fee: '가족 간식 $10–$20 (개당 $1.50–$2.25)',
      img: wf("Leonard's Bakery (4290322777).jpg"),
      imgQuery: 'Leonards Bakery Kapahulu Honolulu malasadas pink box',
      officialUrl: 'https://leonardshawaii.com/menu/',
      mapUrl: M + "Leonard's+Bakery+933+Kapahulu+Ave+Honolulu",
      review: '하와이 여행 중 절대 빠질 수 없는 핑크 박스의 원조 말라사다! 갓 튀겨 폭신하고 따뜻한 오리지널과 커스터드 퍼프는 아이도 어른도 반하는 맛입니다.',
      bullets: [
        '🍩 대표 메뉴: 오리지널·시나몬 말라사다(약 $1.50–$1.95), 커스터드·하우피아·초코 퍼프(약 $1.95–$2.25)',
        '🚗 숙소에서 차량 6분(1.7마일) · 매장 앞 소규모 무료 주차장 보유',
        '🔥 테이크아웃 전용 — 갓 튀긴 퍼프 속 크림이 뜨거우니 아이에게 줄 때 식혀서 제공',
        '⏰ 오전 7시 이전 방문 시 대기 짧음 (12개 이상은 1시간 전 전화 주문 가능)'
      ],
      details: [
        '영업시간·위치: 매일 05:30–19:00 (933 Kapahulu Ave). 12/25 크리스마스 당일은 휴무 가능성이 있어 방문 전 전화(808-737-5591) 확인을 권장합니다.',
        '주차·주문 팁: 매장 앞 주차장은 주말·오전 8–10시 매우 혼잡하므로 이른 아침 드라이브 출발 전 들르거나, 동승자가 내려서 빠르게 포장해 오는 방식이 편합니다.',
        '추천 조합: 6개들이 하프 더즌(Half Dozen) 또는 12개 박스로 오리지널 3 + 시나몬 1 + 커스터드 1 + 하우피아(코코넛) 1 조합을 추천합니다.',
        '먹는 팁: 식기 전에 차 안이나 숙소 라나이에서 바로 먹을 때가 가장 폭신하고 맛있습니다.'
      ],
      gallery: [
        { src: wf("Leonard's Bakery (4290322777).jpg"), cap: '레오나즈 베이커리 본점 네온 간판과 외관' },
        { src: wf("Leonard's malasadas.jpg"), cap: '핑크 박스에 담긴 레오나즈 말라사다 모음' },
        { src: wf("Leonard's Bakery (4915217136).jpg"), cap: '카파훌루 애비뉴 레오나즈 베이커리 전경' },
        { src: wf("Leonard's Bakery, Honolulu, Hawaii (4540006860).jpg"), cap: '레오나즈 베이커리 본점 정면' },
        { src: wf("Remains of a Leonard's malasada (2168130597).jpg"), cap: '갓 튀긴 말라사다의 폭신한 속 식감' },
        { src: 'https://leonardshawaii.com/img/malasadaslide04-575x343.jpg', cap: '공식 사이트 말라사다 대표 이미지' },
        { src: 'https://kierareilly.com/wp-content/uploads/2017/03/leonards-insta-aug-2013.jpg', cap: '설탕 솔솔 핑크 박스 말라사다 스냅' }
      ]
    },
    {
      area: '와이키키·카파훌루',
      name: '듀크스 와이키키 (Duke\'s)', genre: '씨푸드·새우', highchair: true, takeout: false, parking: false,
      badge: '비치프론트 명소 · 12/25 영업 · 훌라 파이',
      hours: '매일 07:00–24:00 (12/25 영업 · 사전 예약 필수)',
      fee: '1인 $25–$45 (케이키 $11–$17 · 훌라 파이 $15)',
      img: 'https://www.hawaiiactivities.com/travelguide/wp-content/uploads/Dukes-Waikiki-1.jpg',
      imgQuery: 'Dukes Waikiki Beach restaurant Hula Pie Honolulu',
      officialUrl: 'https://www.dukeswaikiki.com/',
      mapUrl: M + "Duke's+Waikiki+2335+Kalakaua+Ave",
      review: '와이키키 해변과 다이아몬드 헤드를 정면으로 보며 라이브 음악·훌라 파이를 즐기는 대표 오션뷰 레스토랑! 케이키 메뉴가 탄탄하고 12/25에도 영업합니다.',
      bullets: [
        '🍰 대표 메뉴: 시그니처 훌라 파이($14–$15, 4인 공유 가능), 포케·피시 타코, 립&치킨, 런치 뷔페($33)',
        '👶 만 10세 이하 공식 케이키 메뉴($11–$17): 치즈버거·치킨스트립·그릴드치즈·데리야키 치킨',
        '🎄 12/25 크리스마스 정상 영업(홀리데이 특별 메뉴·뷔페 — 사전 예약 필수)',
        '🚶 숙소에서 도보 13분(0.6마일, 아웃리거 와이키키 1층) — 도보 방문 추천'
      ],
      details: [
        '영업시간·라이브 음악: 매일 07:00–24:00 (2335 Kalakaua Ave #116). 매일 16:00–18:00, 19:00–24:00 라이브 음악이 흘러나와 하와이 휴양지 분위기가 최고조입니다.',
        '예약·착석 팁: 디너 예약은 몇 주 전 마감되므로 미리 예약하시고, 워크인 시 16:45경 이른 저녁이나 맨발 바(Barefoot Bar) 구역을 노리면 대기 시간을 줄일 수 있습니다.',
        '아이 동반 강점: 유모차·아기의자 친화적이며 바로 앞이 모래사장이라 음식 대기 중 아이가 지루해하지 않습니다.',
        '디저트 팁: 훌라 파이(마카다미아넛 아이스크림+오레오 크러스트+초코 퍼지)는 크기가 엄청나 4인 가족이 1개만 시켜 나눠 먹어도 충분합니다.'
      ],
      gallery: [
        { src: 'https://www.hawaiiactivities.com/travelguide/wp-content/uploads/Dukes-Waikiki-1.jpg', cap: '와이키키 해변 바로 앞 듀크스 와이키키 비치프론트 다이닝' },
        { src: 'https://www.dukeswaikiki.com/wp-content/uploads/2021/07/dukes-_menu_surf-turf_bg-1024x774.jpg', cap: '듀크스 와이키키 공식 스테이크&씨푸드 디너' },
        { src: 'https://www.outrigger.com/AdaptiveImages/optimizely/813bda13-5fdb-491e-8fcb-336a461548c3/outrigger-honua-kai-resort-and-spa-dukes-beach-house-5-hula-pie.jpg?cropleft=667&cropright=3333&width=576&height=576&stamp=82a1271de92255de6526d9cb8eb690493abae6a9', cap: '4인 가족이 나눠 먹는 시그니처 훌라 파이(Hula Pie)' },
        { src: 'https://gastrofork.ca/wp-content/uploads/2011/05/Photo-May-17-13-11-59-300x224.jpg', cap: '듀크스 와이키키 오션뷰 조식·브런치' },
        { src: wf('Entrance of Outrigger Waikiki Beach Resort.jpg'), cap: '듀크스가 입점한 아웃리거 와이키키 비치 리조트 입구' },
        { src: wf('Lobby of Outrigger Waikiki Beach Resort.jpg'), cap: '아웃리거 와이키키 비치 리조트 로비' }
      ]
    },
    {
      area: '와이키키·카파훌루',
      title: '아일랜드 빈티지 커피', genre: '브런치·카페', highchair: false, takeout: true, parking: false,
      badge: '새벽 5시 오픈 · 원조 아사이볼·코나 커피',
      hours: '매일 05:00–22:00 (키친 –21:30)',
      fee: '1인 $15–$25 (아사이볼 $15.95 · 라떼 $8.35+)',
      img: 'https://images.squarespace-cdn.com/content/v1/5fd80073dba154430f784e70/1631142410472-9FGEICYJ8P4QRNBGNZ5H/Screen+Shot+2021-09-08+at+1.06.32+PM.png',
      imgQuery: 'Island Vintage Coffee Royal Hawaiian Center acai bowl poke',
      officialUrl: 'https://www.islandvintagecoffee.com/pages/locations',
      mapUrl: M + 'Island+Vintage+Coffee+Royal+Hawaiian+Center',
      review: '새벽 5시부터 문을 열어 시차 적응 중인 가족의 첫 아침 식사로 완벽! 24oz 오리지널 아사이볼과 100% 코나 커피, 신선한 포케볼이 모두 수준급입니다.',
      bullets: [
        '🥣 대표 메뉴: 오리지널 아사이볼 24oz($15.95), 하와이안 허니 라떼($8.75), 크랩·스파이시 포케볼',
        '🌅 매일 05:00 오픈 — 시차로 일찍 깬 아침 식사 & 온라인 픽업 주문으로 대기 절약',
        '👶 바나나($1)·플레인 크루아상($2.95)·과일컵($6.95) 등 유아 간식 풍부',
        '🚶 숙소 도보 18분(로열 하와이안 센터 C동 2층) · 센터 주차 밸리데이션 가능'
      ],
      details: [
        '영업시간·위치: 매일 05:00–22:00(키친 21:30 마감), 로열 하와이안 센터 C동 2층 C215. 07:30–10:30 사이에는 줄이 길므로 공식 웹사이트 온라인 픽업 주문을 적극 활용하세요.',
        '아이 동반 팁: 오리지널 아사이볼 24oz는 양이 넉넉해 부모와 아이가 함께 나누기 좋습니다(꿀이 포함되며 그래놀라가 바삭하므로 만 2세 아이는 과일·아사이 위주로 씹기 조심).',
        '좌석 팁: 매장 테라스 좌석이 만석일 경우 포장해 바로 아래 1층 로열 그로브 야자수 정원 벤치에서 여유롭게 드실 수 있습니다.',
        '기념품: 매장 내 100% 코나 원두와 릴리코이 잼·하와이안 꿀도 선물용으로 인기입니다.'
      ],
      gallery: [
        { src: 'https://images.squarespace-cdn.com/content/v1/5fd80073dba154430f784e70/1631142410472-9FGEICYJ8P4QRNBGNZ5H/Screen+Shot+2021-09-08+at+1.06.32+PM.png', cap: '로열 하와이안 센터 아일랜드 빈티지 커피 공식 이미지' },
        { src: 'https://ak-d.tripcdn.com/images/1mi6q224x9aplsh3g3AFE.jpg', cap: '와이키키 대표 오리지널 아사이볼' },
        { src: 'https://cdn.cuisineandtravel.com/wp-content/uploads/2024/12/14112255/Island-Vintage-Coffee-Crab-Poke-Bowl-web.jpg.webp', cap: '신선한 크랩·아히 포케볼' },
        { src: 'https://i0.wp.com/wanderlustyle.com/wp-content/uploads/2026/03/acai-bowls-hawaii-tropical-fruit.jpg?resize=770%2C515&ssl=1', cap: '열대 과일이 듬뿍 올라간 트로피컬 아사이볼' },
        { src: wf('Island Vintage Coffee, Haleʻiwa (2024)-104A4167.jpg'), cap: '아일랜드 빈티지 커피 매장(할레이바 지점)' },
        { src: wf('The small acai bowl..in a cup.jpg'), cap: '달콤하고 상큼한 클래식 아사이볼' },
        { src: wf('Poke bowl at home.jpg'), cap: '하와이 로컬 스타일 포케볼' }
      ]
    },
    {
      area: '알라모아나·카카아코',
      title: '릴리하 베이커리 알라모아나', genre: '베이커리·디저트', highchair: true, takeout: true, parking: true,
      badge: '코코 퍼프 원조 · 알라모아나 메이시스 3층',
      hours: '일–목 07:00–20:00 / 금–토 07:00–21:00 (12/25 휴무)',
      fee: '베이커리 $10–$15 · 식사 1인 $20–$30',
      img: 'https://c3.staticflickr.com/9/8747/16640186210_1471061e67_b.jpg',
      imgQuery: 'Liliha Bakery Ala Moana Macys Coco Puffs loco moco',
      officialUrl: 'https://www.lilihabakery.com/',
      mapUrl: M + 'Liliha+Bakery+Ala+Moana+Center+Macys',
      review: '따뜻한 무료 버터롤+빨간 구아바 젤리와 원조 코코 퍼프, 든든한 로코모코·옥스테일 수프까지! 알라모아나 무료 주차와 쾌적한 부스 좌석으로 아이 동반 식사에 딱입니다.',
      bullets: [
        '🧁 대표 메뉴: 코코 퍼프($3.75), 포이 모찌 도넛($3.49), 로코모코($22.95), 옥스테일 수프',
        '🍞 착석 시 무료 제공되는 따뜻한 버터롤+구아바 젤리가 만 5세·2세 아이들 최애!',
        '🚗 숙소 차량 9분 · 알라모아나 메이시스 3층 주차장 직결 출입구 이용 시 유모차 최단 동선',
        '⚠️ 12/24(목) 09:00–18:00 단축 영업 · 12/25(금) 알라모아나 센터 전체 휴무'
      ],
      details: [
        '영업시간·위치: 일–목 07:00–20:00, 금–토 07:00–21:00 (알라모아나 센터 메이시스 3층). 12/25는 센터 휴무이므로 제외하세요.',
        '아이 동반 강점: 넓은 풀서비스 다이너로 아기의자와 부스 좌석이 넉넉합니다. 팬케이크, 프렌치 토스트, 맑은 국물의 옥스테일 수프(생강·고수 별도) 모두 아이와 먹기 좋습니다.',
        '베이커리 포장 팁: 식사 대기 없이 베이커리 카운터에서 코코 퍼프(냉장 보관 필요)와 포이 모찌 도넛만 바로 포장해 숙소 냉장고에 넣어두고 간식으로 먹기 좋습니다.',
        '주차 팁: 알라모아나 마운틴 사이드(Mauka) 메이시스 3층 주차장에 세우면 엘리베이터 없이 바로 매장으로 진입할 수 있습니다.'
      ],
      gallery: [
        { src: 'https://c3.staticflickr.com/9/8747/16640186210_1471061e67_b.jpg', cap: '릴리하 베이커리 시그니처 코코 퍼프(Coco Puffs)' },
        { src: 'https://aloalotravel.com/en/wp-content/uploads/2025/12/liliha-bakery-1-600x338.jpg', cap: '코코 퍼프와 다양한 릴리하 베이커리 디저트' },
        { src: 'https://static.wixstatic.com/media/eac7c2_e25db9a69ca24742bff7750e84199a04~mv2.jpg/v1/crop/x_1170,y_406,w_2283,h_1568/fill/w_350,h_230,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/LilihaBakery_HamburgerSteakGravy%20(1).jpg', cap: '공식 함박스테이크 & 그레이비 플레이트' },
        { src: 'https://cloudfront-us-east-1.images.arcpublishing.com/gray/LLF7BCLSWNAZZEUE7BMF5JD75E.jpg', cap: '릴리하 베이커리 12월 홀리데이 페이스트리' },
        { src: 'https://static.wixstatic.com/media/eac7c2_1afa33f40be1460c973584ba18e95708~mv2.jpg/v1/fill/w_640,h_1298,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/eac7c2_1afa33f40be1460c973584ba18e95708~mv2.jpg', cap: '릴리하 베이커리 공식 스토리 비주얼' },
        { src: 'https://static.wixstatic.com/media/eac7c2_6f02bda74e8b4f52bbd429dde7418840~mv2.png/v1/fill/w_640,h_1606,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/eac7c2_6f02bda74e8b4f52bbd429dde7418840~mv2.png', cap: '릴리하 베이커리 공식 대표 디저트' }
      ]
    },
    {
      area: '알라모아나·카카아코',
      title: '지오바니 새우트럭 카카아코', genre: '씨푸드·새우', highchair: false, takeout: true, parking: true,
      badge: '에어컨 실내 H마트 2층 · 1시간 무료 주차',
      hours: '일–목 11:00–20:00 / 금–토 11:00–21:00',
      fee: '1인 $15–$22 (풀 $18.50 · 하프 $9.50)',
      img: 'https://www.giovannisshrimptruck.com/assets/img/kakaako-shrimp-plate-527.jpg',
      imgQuery: 'Giovannis Shrimp Truck Kakaako H Mart Honolulu scampi',
      officialUrl: 'https://www.giovannisshrimptruck.com/',
      mapUrl: M + "Giovanni's+Shrimp+Truck+458+Keawe+St+Honolulu",
      review: '노스쇼어까지 1시간 넘게 가지 않고도 와이키키에서 차로 11분, 시원한 H마트 2층 실내 푸드홀에서 파리 걱정 없이 즐기는 원조 갈릭 새우입니다.',
      bullets: [
        '🦐 대표 메뉴: 스캠피(갈릭 새우 $18.50), 레몬 버터($18.50), 하프($9.50), 핫도그($6)',
        '❄️ 노스쇼어 야외 트럭과 달리 쾌적한 실내 에어컨 푸드홀 + 1층 H마트 장보기 연계',
        '🚗 숙소 차량 11분(3.6마일) · H Mart 주차장(Pohukaina St 진입) 최초 1시간 무료',
        '👶 아이용으로 마늘 덜한 레몬 버터·플레인 핫도그 추천 (껍질 까기용 물티슈 필수)'
      ],
      details: [
        '영업시간·위치: 일–목 11:00–20:00, 금–토 11:00–21:00 (458 Keawe St, H Mart 2층). 12/25 영업 여부는 방문 전 전화(808-201-3980) 확인 권장.',
        '메뉴 선택 팁: 핫&스파이시($18.50)는 매우 맵고 환불 불가이므로 어른은 스캠피(진한 마늘버터), 아이는 레몬 버터나 플레인 핫도그($6) + 1층 H마트 김·햇반 조합이 훌륭합니다.',
        '카카아코 전용 메뉴: 카카아코 지점에서만 파는 쉐이브 아이스($5)도 후식으로 가볍게 즐기기 좋습니다.',
        '연계 코스: 하와이 칠드런스 디스커버리 센터(차 3분)·카카아코 벽화거리·SALT 몰과 묶으면 완벽합니다.'
      ],
      gallery: [
        { src: 'https://www.giovannisshrimptruck.com/assets/img/kakaako-shrimp-plate-527.jpg', cap: '지오바니 카카아코 공식 갈릭 스캠피 플레이트' },
        { src: 'https://i.ytimg.com/vi/g8w7b6tCqHI/maxresdefault.jpg', cap: '카카아코 H Mart 2층 지오바니 새우트럭 카운터' },
        { src: 'https://ak-d.tripcdn.com/images/1mi1i324x99nfcd4733B8.jpg', cap: '마늘 풍미 가득한 지오바니 슈림프 스캠피' },
        { src: 'https://hawaiitour.world-tours.jp/wp-content/uploads/2026/10/24765445_m-e1793087187933.jpg', cap: '지오바니 갈릭 슈림프와 흰쌀밥 2스쿱' },
        { src: wf('Shrimp Scampi (6434894099).jpg'), cap: '하와이안 갈릭 슈림프 스캠피 접사' },
        { src: wf("Spicy Shrimp from Giovanni's shrimp truck (16774638669).jpg"), cap: '매콤한 핫 & 스파이시 새우 플레이트' },
        { src: wf('Shrimp plate lunch.jpg'), cap: '하와이 새우 플레이트 런치 구성' }
      ]
    },
    {
      area: '알라모아나·카카아코',
      title: '알라모아나 마카이 마켓 푸드코트', genre: '고기·플레이트', highchair: true, takeout: true, parking: true,
      badge: '30여 개 매장 · 수유실·놀이터 원스톱',
      hours: '매일 10:00–20:00/21:00 (12/24 –18시 · 12/25 휴무)',
      fee: '1인 $10–$18 (무료 주차 · 팁 부담 없음)',
      img: 'https://brookfieldproperties-ala-moana-center-prod.web.arc-cdn.net/resizer/v2/3CRET2U7D5FONJOFFXIACJCA5I.jpg?auth=fd9cc696d08085ca5833b74b05280266b1363c5c98f9ad34607ce2714d9e131c&width=600',
      imgQuery: 'Makai Market Food Court Ala Moana Center Honolulu',
      officialUrl: 'https://www.alamoanacenter.com/en/visit/',
      mapUrl: M + 'Makai+Market+Food+Court+Ala+Moana+Center',
      review: '어른은 포케·라멘·새우, 아이는 칙필레·판다 익스프레스·우동까지 각자 먹고 싶은 메뉴를 팁 부담 없이 한자리에서 해결하는 가족 여행 만능 푸드코트입니다.',
      bullets: [
        '🍱 30여 개 매장: 판다 익스프레스, 칙필레, 졸리비, 포케&박스, 나니와야 라멘, 후미스 새우, 시나본',
        '👶 인근 센터스테이지 패밀리 화장실(수유실 겸용) & 3층 마우카 윙 무료 어린이 놀이터 완비',
        '🚗 숙소 차량 6분(1.9마일) · 11,000대 규모 대형 무료 주차장',
        '⚠️ 12/24(목) 09:00–18:00 단축 영업 · 12/25(금) 센터 전체 휴무'
      ],
      details: [
        '영업시간·위치: 알라모아나 센터 1층 중앙 (1450 Ala Moana Blvd). 일반 매장 10:00–20:00/21:00, 푸드코트 주요 식당 11:00–20:30 내외 운영합니다.',
        '아이 동반 최강 편의: 넓은 유모차 통로, 깨끗한 패밀리 화장실, 바로 옆 센터스테이지 매일 15:00 무료 훌라 쇼, 길 건너 매직 아일랜드 라군까지 동선이 완벽합니다(유모차 대여는 중단되어 개인 유모차 지참).',
        '추천 메뉴 팁: 아이들은 칙필레 치킨 너겟·감자튀김이나 판다 익스프레스 오렌지 치킨·차우멘, 나니와야 라멘을 좋아합니다.',
        '좌석 팁: 점심 피크(12:00–13:30)에는 좌석이 붐비므로 일행 중 한 명이 먼저 자리를 잡고 주문하면 편합니다.'
      ],
      gallery: [
        { src: 'https://brookfieldproperties-ala-moana-center-prod.web.arc-cdn.net/resizer/v2/3CRET2U7D5FONJOFFXIACJCA5I.jpg?auth=fd9cc696d08085ca5833b74b05280266b1363c5c98f9ad34607ce2714d9e131c&width=600', cap: '알라모아나 센터 공식 전경' },
        { src: wf('Ala Moana Center packed before Hurricane Lane (43869925284).jpg'), cap: '알라모아나 센터 마카이 마켓·중앙 광장' },
        { src: wf('Ala Moana Center packed before Hurricane Lane (30718127328).jpg'), cap: '마카이 마켓 바로 앞 센터스테이지' },
        { src: 'https://cloudfront-us-east-1.images.arcpublishing.com/brookfieldproperties/J3JXKECXE5FRPIE4FECAELLVTA.jpg', cap: '마카이 마켓 입점 매장 공식 이미지' },
        { src: 'https://placewise.imgix.net/images/api/retailhubjs/898387ff5ca36d154370b86675d00d9d.png', cap: '후식으로 인기 있는 마카이 마켓 시나본' },
        { src: 'https://placewise.imgix.net/images/api/retailhubjs/f129cf7fca3d48963661535d253f80c9.png', cap: '아이들이 좋아하는 마카이 마켓 하겐다즈' },
        { src: wf('Ala Moana.JPG'), cap: '알라모아나 센터 외부 전경' }
      ]
    },
    {
      area: '알라모아나·카카아코',
      title: '하이웨이 인 카카아코', genre: '고기·플레이트', highchair: true, takeout: true, parking: true,
      badge: '1947년 전통 하와이안 · 화요일 키즈 무료',
      hours: '월–목 09:30–20:00 / 금–토 –20:30 / 일 –15:00 (12/25 휴무)',
      fee: '1인 $20–$35 (화 15시~ 키즈 밀 무료!)',
      img: 'https://www.myhighwayinn.com/wp-content/uploads/GB-webbanner-luau.jpg',
      imgQuery: 'Highway Inn Kakaako Honolulu Hawaiian food lau lau kalua pig',
      officialUrl: 'https://www.myhighwayinn.com/location-kakaako/',
      mapUrl: M + 'Highway+Inn+Kakaako+680+Ala+Moana+Blvd',
      review: '칼루아 피그·라우라우·포이·하우피아 등 정통 하와이 가정식을 깔끔한 실내에서 맛보는 1947년 전통 맛집! 자극 없는 메뉴가 많아 만 2세 아이도 잘 먹습니다.',
      bullets: [
        '🍖 대표 메뉴: 라우라우 테이스팅 플레이트($31.99–$33.99), 칼루아 피그 콤보($19.99), 하우피아($3.99)',
        '🎉 화요일 15:00 이후 성인 메인 1개당 만 10세 이하 키즈 밀 무료(매장 식사 한정)',
        '🚗 숙소 차량 12–15분 · SALT/440 Keawe St 주차장 밸리데이션 시 1.5시간 무료',
        '👶 아기의자·키즈 슬라이더($10.99)·넓은 유모차 동선 완비 (12/24 –15시, 12/25 휴무)'
      ],
      details: [
        '영업시간·휴무: 월–목 09:30–20:00, 금–토 09:30–20:30, 일 09:30–15:00. 12/24(목)은 15:00 조기 마감, 12/25(금)은 전일 휴무입니다.',
        '주차 안내: 매장 앞 지상 주차장이나 SALT 멀티스토리 주차타워(Keawe St 진입)·440 Keawe St 주차장 이용 시 매장 밸리데이션으로 1.5시간 무료(이후 2시간 $2, 3시간 $3)입니다.',
        '아이 식사 추천: 부드럽게 찢은 칼루아 피그(돼지고기 훈제), 달콤한 자색 고구마, 포이, 코코넛 푸딩 하우피아 모두 맵지 않아 2세·5세 아이와 함께 하와이 전통 음식을 체험하기 좋습니다.',
        '연계 코스: SALT 카카아코 카페·벽화거리·칠드런스 디스커버리 센터와 묶기 좋습니다.'
      ],
      gallery: [
        { src: 'https://www.myhighwayinn.com/wp-content/uploads/GB-webbanner-luau.jpg', cap: '하이웨이 인 공식 하와이안 전통 플레이트(라우라우·칼루아피그)' },
        { src: 'https://www.hawaiimagazine.com/wp-content/uploads/2021/12/m/w/highway-inn-tasting-plate.jpg', cap: '대표 메뉴 테이스팅 플레이트' },
        { src: 'https://s3.amazonaws.com/setup-mobilebytes.com/8920286127/misc/Highway_Inn_Mauka_to_Maki_Design_1636535655.jpeg', cap: '하이웨이 인 카카아코 공식 배너' },
        { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgSu6g5Lt1ekEigKQpmQ0QmG-aI10PXvBX0G1hQoDtDlAvHAHyl74oTT0-9MnzKfFsZ9fNWl4LHEwbiiCfSylWvIY_0xEJuQf3VljHUr6UPKNr384eaTRQihxEhz3u5mGTQvGlxJGJVFOQp/s1600/Oahu_HighwayInn.jpg', cap: '라우라우·포이·로미연어·하우피아 콤보' },
        { src: 'https://ak-d.tripcdn.com/images/0100z12000sfy9n6z3B2A_D_750_520_Q90.jpg?proc=autoorient', cap: '하이웨이 인 카카아코 매장 식사 전경' },
        { src: wf('Highway Inn Waipahu 1983.jpg'), cap: '1947년 시작된 하이웨이 인 본점 역사 외관' },
        { src: wf('Haupia.jpg'), cap: '아이들이 좋아하는 코코넛 푸딩 하우피아' }
      ]
    },
    {
      area: '알라모아나·카카아코',
      name: '니코스 피어 38 (Nico\'s)', genre: '씨푸드·새우', highchair: true, takeout: true, parking: true,
      badge: '항구 직송 씨푸드 · 넓은 무료 주차',
      hours: '월–토 06:30–21:00 / 일 10:00–21:00 (12/25 휴무)',
      fee: '1인 $20–$35 (키즈 메뉴 $15.04)',
      img: 'https://food.fnr.sndimg.com/content/dam/images/food/fullset/2019/12/03/dvsp99_furikake-ahi-with-cilantro-dip_s4x3.jpg.rend.hgtvcom.616.462.suffix/1575404554738.webp',
      imgQuery: 'Nicos Pier 38 Honolulu furikake ahi fish market',
      officialUrl: 'https://nicospier38.com/',
      mapUrl: M + "Nico's+Pier+38+1129+N+Nimitz+Hwy+Honolulu",
      review: '호놀룰루 어시장 바로 옆에서 당일 경매된 생선으로 만드는 후리카케 아히가 일품! 넓은 무료 주차장과 개방감 있는 항구 테라스로 유모차 가족 식사가 편합니다.',
      bullets: [
        '🐟 대표 메뉴: 후리카케 팬시어드 아히($29.51), 피시&칩스($24.50), 포케 샘플러($25.50)',
        '👶 만 11세 이하 키즈 메뉴($15.04): 치즈버거·그릴드치즈·버터파스타 완비',
        '🚗 숙소 차량 15–20분(공항 방면) · 피어 38 항구 앞 전용 무료 주차장 넓음',
        '⚓ 오픈에어 항구 테라스라 유모차 동선 넉넉 & 아이 소음 부담 적음 (12/25 휴무)'
      ],
      details: [
        '영업시간·휴무: 월–토 06:30–21:00(조식 06:30–10:00), 일 10:00–21:00, 해피아워 매일 16:00–17:00(선착순·예약 불가). 크리스마스 당일(12/25) 전일 휴무입니다.',
        '점심 방문 추천: 점심은 카운터 선주문 방식이라 대기·회전이 빠르고 가격도 디너보다 합리적입니다. 공항 도착/출발일이나 진주만·비숍 박물관 방문 날 동선에 넣기 좋습니다.',
        '피시 마켓 연계: 바로 옆 Nico\'s Fish Market에서 신선한 아히 포케를 파운드 단위로 포장해 숙소 2510호에서 저녁 안주로 즐기기 최고입니다.',
        '아이 팁: 포케는 매운 소스가 섞일 수 있으니 아이들은 그릴드치즈·버터파스타·피시&칩스·후리카케 아히(안 매운 부위)를 추천합니다.'
      ],
      gallery: [
        { src: 'https://food.fnr.sndimg.com/content/dam/images/food/fullset/2019/12/03/dvsp99_furikake-ahi-with-cilantro-dip_s4x3.jpg.rend.hgtvcom.616.462.suffix/1575404554738.webp', cap: '시그니처 후리카케 팬시어드 아히 & 실란트로 딥' },
        { src: 'https://alohasecrets.com/wp-content/uploads/2021/11/Nicos_Pier_38-The_Bar.jpg', cap: '니코스 피어 38 오픈에어 항구 바·좌석 공간' },
        { src: 'https://honolulueats.wordpress.com/wp-content/uploads/2009/06/063009-nicos-exterior.jpg', cap: '호놀룰루 항구 피어 38 매장 외관' },
        { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhu-jygLY57ffS2a2tsA54krh4HUbKIosCAdd-EmbjHdnB3wD01GvQJa_8xHehHr2O_-0TE1CUIC9zjMdpLyTjCIH0j3dysf5tfBJk_BRko-Ept9n0GJyThTd39GDEQYf7vLpsiMKFoWjIA/s1600/nicos-pier38.jpg', cap: '갈릭 페스토 쉬림프·후리카케 아히·버거 런치' },
        { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjcDADgs4SwcrJh5daJN6BWhyphenhyphen9rF3nHfzU6fFcRp05UeJ7yjbEiJqUeDmo7MLANkr6Qb4X13gARKrUNVYHorNtAMdI0oeBvtXTxzKLx4X6EgJik2E_DShkn0IW75WyiMY8__EQqVwF3AADE/s1600/IMG_1714.JPG', cap: '니코스 피어 38 런치 플레이트' },
        { src: wf('Loco Moco.jpg'), cap: '니코스 피어 38 로코모코 플레이트' },
        { src: wf('Ahi Belly with shoyu ginger sauce (15693064173).jpg'), cap: '하와이식 아히 뱃살 튀김·쇼유진저 소스' }
      ]
    },
    {
      area: '다이아몬드헤드·동부',
      title: '파이오니어 살룬 몬사라트', genre: '고기·플레이트', highchair: false, takeout: true, parking: true,
      badge: '숙소 차 5분 · 다이아몬드헤드 필수 맛집',
      hours: '매일 11:00–20:00 (12/25 전화 확인)',
      fee: '1인 $18–$28 (치킨 $18–$19 · 스테이크 $27)',
      img: 'https://onolicioushawaii.com/wp-content/uploads/2020/04/Mochiko-Chicken-7-Pioneer-Saloon.jpg',
      imgQuery: 'Pioneer Saloon Monsarrat Honolulu plate lunch ribeye mochiko chicken',
      officialUrl: 'https://pioneer-saloon.net/',
      mapUrl: M + 'Pioneer+Saloon+3046+Monsarrat+Ave+Honolulu',
      review: '12/21 다이아몬드 헤드 하산 직후 점심 1순위! 일본식 플레이트 런치라 흰밥·시소와카메밥 선택이 가능하고 한국인 입맛에 딱 맞는 고기·생선 메뉴가 가득합니다.',
      bullets: [
        '🍗 대표 메뉴: 립아이 스테이크($27), 갈릭 아히($27), 미소 버터피시($23), 모치코 치킨($19)',
        '🍚 밥 종류 선택 가능(흰밥·현미·시소와카메) — 아이용 테리야키 치킨·함박스테이크($18) 인기',
        '🚗 숙소 차량 5분(1.8km, 몬사라트 거리) · 매장 앞 소규모 + 도로변 무료 주차',
        '📦 실내가 아담하므로 포장해 숙소 2510호나 카피올라니 공원 피크닉도 강력 추천'
      ],
      details: [
        '영업시간·위치: 매일 11:00–20:00 (3046 Monsarrat Ave). 참고로 SALT 카카아코 지점은 일요일 휴무이며, 12/25 영업 여부는 방문 전 전화(808-732-4001)로 확인하세요.',
        '아이 동반 팁: 간장·테리야키 베이스와 부드러운 미소 버터피시·함박스테이크 등 맵지 않은 일본식 반찬이 많아 만 5세·만 2세 모두 밥 한 그릇 뚝딱 비우기 좋습니다.',
        '주차·좌석 팁: 매장 내부가 아담하고 인기가 많아 유모차 진입 시 다소 좁을 수 있습니다. 11:00 오픈 직후 방문하거나 테이크아웃 활용이 쾌적합니다.',
        '연계 코스: 12/21(월) 다이아몬드 헤드(08:00–10:00) 하산 후 도보/차량 3분 거리라 동선이 완벽하게 이어집니다.'
      ],
      gallery: [
        { src: 'https://onolicioushawaii.com/wp-content/uploads/2020/04/Mochiko-Chicken-7-Pioneer-Saloon.jpg', cap: '바삭하고 촉촉한 대표 메뉴 모치코 치킨 플레이트' },
        { src: 'https://pioneer-saloon.net/wp-content/uploads/2022/08/BRAISEDBEEFSHORTRIBBBQ-15.jpg', cap: '공식 브레이즈드 비프 쇼트립 BBQ 플레이트' },
        { src: 'https://tb-static.uber.com/prod/image-proc/processed_images/e87d64c4f2c819521ca731470bf90f1f/f47cec1eac1d3b43eccf2318d065819a.jpeg', cap: '파이오니어 살룬 시그니처 플레이트 런치' },
        { src: 'https://kaleo.sacredhearts.org/wp-content/uploads/2016/11/Photo-1-1-scaled.jpeg', cap: '몬사라트 지점 플레이트와 아늑한 매장 분위기' },
        { src: 'https://static.where-e.com/United_States/Hawaii/Honolulu_County/Pioneer-Saloon_88cce906942109883181d4d40406b0dd.jpg', cap: '몬사라트 애비뉴 파이오니어 살룬 매장 외관' },
        { src: 'https://i.ytimg.com/vi/scXhPsi5oVg/mqdefault.jpg', cap: '립아이 스테이크와 LA갈비 플레이트' }
      ]
    },
    {
      area: '다이아몬드헤드·동부',
      title: '다이아몬드 헤드 마켓 & 그릴', genre: '베이커리·디저트', highchair: false, takeout: true, parking: true,
      badge: '전설의 블루베리 크림치즈 스콘 · 테이크아웃',
      hours: '마켓 07:30–20:30 / 그릴 11:00–20:00 (조식 목–일)',
      fee: '1인 $12–$22 (신용카드 3% 수수료)',
      img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj9BnQemtjELImeEouN-6hHnX6gshLn7qzirdxhgKGghk8h2j0LFYW0b1zdP9jfcFZMftXP3keRvElqhSGHWAR75n23x3KwoSxQwAlwT1rxHj41THjlaZ9z87vt3Dx0QUjOL41EK4JdSkg/s640/blogger-image-1292937938.jpg',
      imgQuery: 'Diamond Head Market and Grill blueberry cream cheese scone Honolulu',
      officialUrl: 'https://www.diamondheadmarket.com/',
      mapUrl: M + 'Diamond+Head+Market+and+Grill+3158+Monsarrat+Ave',
      review: '하와이 최고의 블루베리 크림치즈 스콘으로 유명한 몬사라트 명소! 12/21 다이아몬드 헤드 등반 전후로 스콘·무수비·팬케이크를 포장하기 완벽합니다.',
      bullets: [
        '🫐 필수 구매: 블루베리 크림치즈 스콘 (정오 전 품절 잦아 오전 방문 강력 추천)',
        '🍱 그릴 메뉴: 테리야키 치킨($16.50), 로코모코($16.25), 미소 진저 연어($20.50)',
        '🚗 숙소 차량 5–7분(2km) · 테이크아웃 전문(좌석 없음, 포장 시 포크·수저 확인)',
        '💳 신용카드 결제 시 3% 수수료 부과 (현금·데빗카드 면제)'
      ],
      details: [
        '영업시간·위치: 마켓·베이커리 매일 07:30–20:30, 브렉퍼스트 목–일 07:30–11:00, 런치·디너 그릴 매일 11:00–20:00 (3158 Monsarrat Ave). 12/25 영업 여부는 전화(808-732-0077) 확인 권장.',
        '주차·이용 팁: 매장 옆 주차장이 협소하므로 인근 노상 주차를 병행하세요. 왼쪽 야외 그릴 창구에서 플레이트 런치를 주문하고, 오른쪽 실내 마켓에서 스콘·스팸 무수비·과일·음료를 함께 살 수 있습니다.',
        '아이 동반 팁: 실내 좌석이 없으므로 스콘과 그랩앤고 간식을 사서 숙소 2510호 라나이나 카피올라니 공원 나무 그늘에서 피크닉하면 아이들도 매우 좋아합니다.',
        '보관 팁: 블루베리 크림치즈 스콘은 크기가 크고 촉촉하므로 여분으로 사서 숙소 냉장고에 보관 후 다음 날 아침 전자레인지에 살짝 데워 먹어도 훌륭합니다.'
      ],
      gallery: [
        { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj9BnQemtjELImeEouN-6hHnX6gshLn7qzirdxhgKGghk8h2j0LFYW0b1zdP9jfcFZMftXP3keRvElqhSGHWAR75n23x3KwoSxQwAlwT1rxHj41THjlaZ9z87vt3Dx0QUjOL41EK4JdSkg/s640/blogger-image-1292937938.jpg', cap: '시그니처 블루베리 크림치즈 스콘' },
        { src: 'https://aloha-state-daily-img.imgix.net/Articles/Diamond-Head-Market-and-Grill-chef-Jason-Peel-121725.jpg?ixlib=js-3.8.0&q=75&auto=compress&fm=webp', cap: '푸짐한 주말 브렉퍼스트 플레이트' },
        { src: 'https://savedbythebay.wordpress.com/wp-content/uploads/2010/07/hawaii-054.jpg', cap: '베이커리 스콘·하우피아 파이·델리 메뉴' },
        { src: 'https://thecommonfoodie.wordpress.com/wp-content/uploads/2010/05/img_1683.jpg', cap: '야외 그릴 창구의 서프 앤 터프 플레이트' },
        { src: 'https://www.diamondheadmarket.com/s/cc_images/teaserbox_908439577.jpeg?t=1793829531', cap: '다이아몬드 헤드 마켓 공식 대표 이미지' },
        { src: 'https://www.diamondheadmarket.com/s/cc_images/teaserbox_908126239.jpg?t=1775162300', cap: '공식 런치 & 디너 그릴 메뉴' }
      ]
    },
    {
      area: '다이아몬드헤드·동부',
      title: '부츠 앤 키모스 (카일루아)', genre: '브런치·카페', highchair: true, takeout: true, parking: true,
      badge: '마카다미아넛 팬케이크 · 화·수 휴무',
      hours: '월·목·금 08:00–13:00 / 토·일 08:00–14:00 (화·수 휴무)',
      fee: '1인 $18–$28 (팬케이크 $16.99)',
      img: 'https://www.bootsnkimos.com/sites/default/files/mac.jpg',
      imgQuery: 'Boots and Kimos Kailua macadamia nut pancakes Hawaii',
      officialUrl: 'https://www.bootsnkimos.com/',
      mapUrl: M + "Boots+%26+Kimo's+Homestyle+Kitchen+1020+Keolu+Dr+Kailua",
      review: '달콤하고 고소한 화이트 마카다미아넛 소스가 듬뿍 올라간 팬케이크로 오아후 브런치 1위를 지키는 명소! 이전 후 대형 무료 주차장이 생겨 방문이 훨씬 편해졌습니다.',
      bullets: [
        '🥞 대표 메뉴: 바나나 팬케이크 & 마카다미아넛 소스($16.99), 오믈렛($13.95–$15.95), 풀레후 립($19.99)',
        '🗓️ 매주 화·수요일 정기 휴무 & 오후 1–2시 마감 (오전 브런치 전용)',
        '🚗 숙소 차량 30–35분 · Enchanted Lake 쇼핑센터 대형 무료 주차장 완비',
        '👶 양이 매우 많음 — 성인 2+아이 2 기준 팬케이크 1 + 오믈렛/립 1 셰어 추천 (견과류 알레르기 체크)'
      ],
      details: [
        '영업시간·휴무: 월·목·금 08:00–13:00, 토·일 08:00–14:00 (매주 화·수 휴무, 1020 Keolu Dr D1). 12/25 영업 여부는 전화(808-263-7929) 확인 권장.',
        '대기 회피 팁: 오전 9시 이후 대기가 길어지므로 08:00 오픈 직후 방문하거나 공식 사이트 온라인 픽업 주문 후 카일루아 비치 파크 잔디에서 피크닉하는 방법도 인기입니다.',
        '아이 식사 팁: 부드러운 바나나 팬케이크와 계란·볶음밥 조합을 만 5세·만 2세 모두 매우 잘 먹습니다. 소스가 달콤하므로 여분 소스(Extra sauce)를 따로 받아 조절할 수 있습니다.',
        '연계 코스: 카일루아 비치 파크 물놀이(차량 5분) 또는 뵤도인·호오말루히아 식물원 동부 코스의 아침 식사로 완벽합니다.'
      ],
      gallery: [
        { src: 'https://www.bootsnkimos.com/sites/default/files/mac.jpg', cap: '공식 바나나 팬케이크 & 키모스 마카다미아넛 소스' },
        { src: 'https://res.klook.com/image/upload/q_85/c_fill,w_750/v1767966822/zphphj8zuw9kuftb2tft.jpg', cap: '부드러운 화이트 마카다미아넛 소스 팬케이크' },
        { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjlNapaGj4_4sBIeQAddtFE2QcUTe-OTfa6wNuapCgpbC3tBq3qFezA-_8qzBuS-LZyoPfPrZMlPq6m67Trmxn0sPtPbKkLU612psSKsj5BT31OXwNwuQ8Xo1GxbI3DNJanAZOAuKhY2Ak/s1600/bootsandkimos1.jpg', cap: '마카다미아넛 팬케이크와 오믈렛 가족 브런치' },
        { src: 'https://wpcdn.us-east-1.vip.tn-cloud.net/www.hawaiibusiness.com/content/uploads/2021/03/HiM0909-V7880_4c.png', cap: '부츠 앤 키모스 활기찬 브런치 풍경' },
        { src: 'https://ak-d.tripcdn.com/images/1mi01224x9bdi9iocAF95.jpg?proc=resize%2Fm_z%2Cw_375%2Ch_0%3Bformat%2Ff_webp%2C9C2E', cap: '바나나 마카다미아넛 팬케이크 클로즈업' },
        { src: 'https://ak-d.tripcdn.com/images/1mi0b324x99cqcqw53AE7.jpg?proc=resize%2Fm_z%2Cw_375%2Ch_0%3Bformat%2Ff_webp%2C9C2E', cap: '카일루아 브런치 오믈렛·볶음밥 플레이트' }
      ]
    },
    {
      area: '다이아몬드헤드·동부',
      title: '칼라파와이 마켓 (카일루아/와이마날로)', genre: '브런치·카페', highchair: false, takeout: true, parking: true,
      badge: '카일루아 비치 입구 · 감성 델리·피크닉',
      hours: '매일 06:00–20:00 (델리 –18:00)',
      fee: '1인 $12–$22 (쿠키 $3.82 · 샌드위치·피자)',
      img: wf('Kalapawai Market, South Kalaheo Ave, Kailua (503418) (18967348544).jpg'),
      imgQuery: 'Kalapawai Market Kailua Beach Waimanalo sandwich deli Hawaii',
      officialUrl: 'https://kalapawaimarket.com/kailua-beach/',
      mapUrl: M + 'Kalapawai+Market+306+S+Kalaheo+Ave+Kailua',
      review: '1932년 문을 연 에메랄드빛 감성 마켓! 카일루아 비치 물놀이 전후로 샌드위치·피자·커피·초코칩 쿠키를 사서 해변 피크닉하기 최고의 스폿입니다.',
      bullets: [
        '🥪 대표 메뉴: 카일루아 클럽·페스토 치킨 샌드위치, 10인치 씬 피자, 브라운버터 초코칩 쿠키($3.82)',
        '🏖️ 카일루아 비치 파크 입구 바로 앞 — 공원 무료 주차 후 도보 픽업 최적',
        '🪑 와이마날로점(동부 해안도로)은 넓은 실내외 테이블·주차장 완비로 유모차 식사 쾌적',
        '👶 베이글·치즈 피자·신선 과일·아이스크림 등 유아 간식 선택지 풍부'
      ],
      details: [
        '영업시간·지점: 카일루아 비치점(306 S Kalaheo Ave) 매일 06:00–20:00(델리 06:30–18:00), 와이마날로점(41-865 Kalanianaole Hwy) 매일 06:00–20:00. 12/25 영업 여부는 전화(808-262-4359) 확인 권장.',
        '주차 팁: 카일루아 비치점은 자체 주차 공간이 협소하므로 바로 앞 카일루아 비치 파크 무료 주차장에 세우고 걸어오는 것이 편합니다.',
        '동선 활용: 12/23(수) 씨라이프 파크 돌핀 알로하 종료 후 와이마날로점으로 이동해 점심을 먹거나, 카일루아 비치 방문 날 아침 피크닉 세트로 이용하면 완벽합니다.',
        '인기 간식: 카운터 옆 브라운버터 솔티드 초코칩 쿠키와 로컬 아이스커피가 숨은 별미입니다.'
      ],
      gallery: [
        { src: wf('Kalapawai Market, South Kalaheo Ave, Kailua (503418) (18967348544).jpg'), cap: '에메랄드그린 외관의 카일루아 비치 본점' },
        { src: 'https://wpcdn.us-east-1.vip.tn-cloud.net/www.hawaiibusiness.com/content/uploads/2021/04/h/d/05-21-best-of-sb-kalapawaimarket-web-1024x1024.jpg', cap: '카일루아 비치 마켓 전면 전경' },
        { src: 'https://images.prismic.io/kalapawai/951f963188c2f1d5629b27157a1a4a51c05833db_sandwich.jpg?auto=compress%2Cformat&fit=max&w=1200&h=492', cap: '공식 카일루아 비치 델리 샌드위치' },
        { src: 'https://images.prismic.io/kalapawai/c96d7d16-808d-4808-a4cb-53859dcb8f70_IMG_1370.jpeg?auto=compress%2Cformat&fit=max&w=1200&h=900', cap: '주차와 좌석이 여유로운 와이마날로 지점' },
        { src: 'https://about.hawaiilife.com/wp-content/uploads/2025/11/IMG_6328-scaled.jpeg', cap: '와이마날로점 쾌적한 실내외 카페 테이블' },
        { src: 'https://shop.kalapawaimarket.com/cdn/shop/products/wrapped_cookie.jpg?v=1636924080', cap: '시그니처 브라운버터 솔티드 초코칩 쿠키' }
      ]
    },
    {
      area: '노스쇼어·PCC 방면',
      title: '지오바니 새우트럭 (카후쿠/할레이바)', genre: '씨푸드·새우', highchair: false, takeout: true, parking: true,
      badge: '노스쇼어 원조 트럭 · 현금 권장',
      hours: '카후쿠 10:30–18:30 / 할레이바 10:30–17:00',
      fee: '1인 $18–$22 (새우 12마리+밥 $18.50)',
      img: wf('Giovannis shrimp truck Oahu Hawaii Photo Don Ramey Logan.jpg'),
      imgQuery: 'Giovannis Shrimp Truck Kahuku Haleiwa Oahu Hawaii',
      officialUrl: 'https://www.giovannisshrimptruck.com/',
      mapUrl: M + "Giovanni's+Shrimp+Truck+Kahuku+Hawaii",
      review: '낙서 가득한 흰색 원조 푸드트럭에서 갓 볶아낸 진한 마늘버터 새우! 12/22 PCC 가는 길(카후쿠)이나 노스쇼어 드라이브(할레이바) 필수 코스입니다.',
      bullets: [
        '🦐 대표 메뉴: 쉬림프 스캠피·레몬 버터·핫&스파이시 각 $18.50 (새우 12마리+밥 2스쿱)',
        '🚐 카후쿠(PCC 차 10분) & 할레이바(마츠모토 인근) 2개 노스쇼어 지점 운영',
        '👶 아이용으로 레몬 버터 새우·플레인 핫도그($6)·흰밥 추가($2) 추천',
        '🧻 야외 피크닉 테이블(유모차 편리) · 새우 껍질 까기용 물티슈·손소독제·현금 지참 권장'
      ],
      details: [
        '영업시간·지점: 카후쿠 본점(56-505 Kamehameha Hwy) 매일 10:30–18:30, 할레이바점(66-472 Kamehameha Hwy) 매일 10:30–17:00. 12/25 영업 여부는 전화(808-293-1839) 확인 권장.',
        '주차 정보: 카후쿠점은 자체 무료 주차장, 할레이바점은 맥도날드 맞은편 푸드트럭 코트 전용 주차장을 이용합니다.',
        '아이 동반 주의: 야외 파빌리온 구조라 유모차 배치는 자유로우나 아기의자는 없으며, 야외 특성상 파리가 있을 수 있습니다. 물티슈·비닐장갑을 챙기면 새우 까기가 훨씬 깔끔합니다.',
        '매운맛 주의: 핫&스파이시는 매우 매워 아이들이 먹을 수 없으니, 가족 기준 스캠피 1 + 레몬 버터 1(또는 하프 $9.50) 조합이 가장 만족스럽습니다.'
      ],
      gallery: [
        { src: wf('Giovannis shrimp truck Oahu Hawaii Photo Don Ramey Logan.jpg'), cap: '낙서 가득한 원조 지오바니 새우트럭 외관' },
        { src: 'https://www.hawaiimagazine.com/wp-content/uploads/2023/04/y/w/haleiwa-truck.jpg', cap: '할레이바 지점 푸드트럭 전경' },
        { src: 'https://farm2.staticflickr.com/1752/41676563324_1289bd4a50_z.jpg', cap: '카후쿠 지점 갈릭 새우 스캠피 클로즈업' },
        { src: wf('Butter Garlic Shrimp (with rice), Haleiwa, Hawaii.jpg'), cap: '할레이바 버터 갈릭 새우 & 라이스' },
        { src: wf("Spicy Shrimp from Giovanni's shrimp truck (16774638669).jpg"), cap: '매콤한 핫 & 스파이시 새우 플레이트' },
        { src: 'https://www.giovannisshrimptruck.com/assets/img/kakaako-shrimp-plate-527.jpg', cap: '공식 갈릭 스캠피 새우 플레이트' },
        { src: 'https://hawaiieats.wordpress.com/wp-content/uploads/2015/10/giovannis.jpg', cap: '카후쿠 새우트럭과 야외 파빌리온 테이블' }
      ]
    },
    {
      area: '노스쇼어·PCC 방면',
      title: '마츠모토 쉐이브 아이스', genre: '베이커리·디저트', highchair: false, takeout: true, parking: true,
      badge: '할레이바 명물 · 12/25 휴무',
      hours: '매일 10:00–18:00 (12/25·1/1 휴무)',
      fee: '1인 $5–$8 (스몰 ~$4 · 아이스크림·연유 추가)',
      img: wf('Matsumoto Shave Ice (4571070822).jpg'),
      imgQuery: 'Matsumoto Shave Ice Haleiwa Oahu Hawaii rainbow',
      officialUrl: 'https://matsumotoshaveice.com/',
      mapUrl: M + 'Matsumoto+Shave+Ice+Haleiwa+Hawaii',
      review: '1951년부터 할레이바를 지켜온 무지개빛 빙수 명소! 부드럽게 갈린 얼음에 바닐라 아이스크림과 연유를 추가하면 만 5세·만 2세 모두 눈이 번쩍 뜨이는 간식입니다.',
      bullets: [
        '🍧 대표 조합: 레인보우/트로피컬 시럽 + 바닐라 아이스크림 + 연유(Condensed Milk) + 모찌 토핑',
        '🚗 숙소 차량 55분 · Haleiwa Store Lots 뒤편 무료 주차장 이용',
        '👶 안뜰 잔디·벤치·공용 화장실 바로 옆이라 유모차 휴식 최적 (시럽 얼룩 대비 턱받이·물티슈)',
        '⚠️ 12/25(크리스마스)·1/1(신정)·추수감사절 정기 휴무'
      ],
      details: [
        '영업시간·휴무: 매일 10:00–18:00 (66-111 Kamehameha Hwy, Haleiwa Store Lots 내). 12/25·1/1 휴무입니다.',
        '주문 팁: 스몰 사이즈(약 $3.75–$4.50)도 양이 넉넉해 만 5세·만 2세 아이가 나눠 먹기 딱 좋습니다. 아이스크림·연유·팥·모찌는 기본 미포함이므로 주문 시 꼭 추가하세요.',
        '성분·안심 포인트: 순수 사탕수수 시럽을 사용하며 글루텐프리입니다. 매장 안쪽 기념품 숍의 귀여운 티셔츠·에코백도 구경할 만합니다.',
        '연계 코스: 돌 플랜테이션 → 할레이바 타운(쿠아 아이나 버거 + 마츠모토) → 와이메아 밸리 코스로 묶으면 노스쇼어 하루가 완벽합니다.'
      ],
      gallery: [
        { src: wf('Matsumoto Shave Ice (4571070822).jpg'), cap: '할레이바 마츠모토 쉐이브 아이스 매장 전경' },
        { src: wf('Family sharing Matsumoto Shave Ice (2083772912).jpg'), cap: '쉐이브 아이스를 나누어 먹는 가족' },
        { src: wf('Ore Haleiwa Hawaii Oahu Matsumoto Shave Ice (33673670325).jpg'), cap: '알록달록한 레인보우 쉐이브 아이스' },
        { src: wf('Ore Haleiwa Hawaii Oahu Matsumoto Shave Ice (33673668945).jpg'), cap: '할레이바 스토어 랏츠 내 매장 외관' },
        { src: wf('Holding famous Matsumoto shave ice.jpg'), cap: '손에 든 마츠모토 쉐이브 아이스 컵' },
        { src: wf('Matsumoto Shave Ice preparation (5971658077).jpg'), cap: '카운터에서 시럽을 뿌려 만드는 모습' },
        { src: 'https://images.squarespace-cdn.com/content/v1/55e2518ee4b077beb02498cf/8d9408fc-1034-42e6-b834-d11ab7f7b9cd/Small_ShaveIce.JPG?format=2500w', cap: '공식 스몰 사이즈 쉐이브 아이스' },
        { src: 'https://images.squarespace-cdn.com/content/v1/55e2518ee4b077beb02498cf/1738192314808-SGN65UOM0C02FV5RN6LY/P1040348.JPG?format=1500w', cap: '마츠모토 공식 간판과 매장 전경' }
      ]
    },
    {
      area: '노스쇼어·PCC 방면',
      name: '테즈 베이커리 (Ted\'s Bakery)', genre: '베이커리·디저트', highchair: false, takeout: true, parking: true,
      badge: '초콜릿 하우피아 파이 본점 · 무료 주차',
      hours: '매일 08:00–18:30 (12/25 전화 확인)',
      fee: '1인 $12–$22 (스페셜 런치 시 파이 1조각 무료!)',
      img: 'https://www.hawaiimagazine.com/wp-content/uploads/2025/02/a/t/tedsbakery-768x512.png',
      imgQuery: 'Teds Bakery Sunset Beach Oahu chocolate haupia pie',
      officialUrl: 'https://www.tedsbakery.com/',
      mapUrl: M + "Ted's+Bakery+59-024+Kamehameha+Hwy+Haleiwa",
      review: '슈퍼마켓 납품이 중단되어 이제 노스쇼어 선셋 비치 본점에서만 맛볼 수 있는 전설의 초콜릿 하우피아 크림 파이! 스페셜 플레이트 런치에 파이 1조각이 무료로 포함됩니다.',
      bullets: [
        '🥧 필수 디저트: 초콜릿 하우피아 크림 파이(조각/홀파이) & 릴리코이 치즈 파이',
        '🍱 꿀팁: 스페셜 플레이트 런치(갈릭 쉬림프·테리 비프 등) 주문 시 지정 파이 1조각 무료!',
        '🚗 숙소 차량 65분(선셋 비치 인근) · 매장 앞·측면 무료 주차장 & 화장실 완비',
        '👶 뒤편 야외 피크닉 테이블 넓어 유모차 쾌적 · 미니 플레이트·그릴드치즈·버터롤 추천'
      ],
      details: [
        '영업시간·위치: 매일 08:00–18:30 (59-024 Kamehameha Hwy, Sunset Beach 인근). 12/25 연말 영업 여부는 방문 전 전화(808-638-8207)로 확인하세요.',
        '본점 한정 가치: 과거 마트에서도 팔던 테즈 파이가 현재는 본점 직영 판매만 하므로 노스쇼어 드라이브나 PCC 가는 길에 꼭 들러야 할 디저트 스폿입니다.',
        '아이 동반 팁: 치킨 카츠·로코모코 미니 사이즈와 그릴드치즈·초콜릿 하우피아 파이가 아이들에게 인기 있으며, 매장 뒤편 넓은 야외 테이블에서 편하게 먹을 수 있습니다.',
        '보관 팁: 크림 파이는 더위에 녹기 쉬우므로 홀파이를 숙소까지 가져갈 경우 아이스팩/보냉백을 챙기세요.'
      ],
      gallery: [
        { src: 'https://www.hawaiimagazine.com/wp-content/uploads/2025/02/a/t/tedsbakery-768x512.png', cap: '선셋 비치 인근 테즈 베이커리 본점 외관' },
        { src: 'https://i0.wp.com/farm5.static.flickr.com/4051/4287132789_c8a7fa1774.jpg', cap: '대표 디저트 초콜릿 하우피아 크림 파이 조각' },
        { src: 'https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=630,fit=cover,quality=85,format=auto/chocolate-haupia-pie.png', cap: '초콜릿과 코코넛 하우피아 층이 어우러진 파이 단면' },
        { src: 'https://www.tedsbakery.com/wp-content/uploads/2026/11/Bacon-and-Egg-Sandwich.jpg', cap: '공식 브렉퍼스트 베이컨 에그 샌드위치' },
        { src: 'https://aloalotravel.com/en/wp-content/uploads/2025/11/teds-1-600x338.jpg', cap: '테즈 베이커리 매장과 대표 파이' },
        { src: 'https://i0.wp.com/cookingsessions.com/wp-content/uploads/2022/01/Teds-Bakery-Chocolate-Haupia-Pie-Recipe-1.jpeg?resize=800%2C529&ssl=1', cap: '달콤하고 부드러운 초콜릿 하우피아 파이' },
        { src: 'https://static.where-e.com/United_States/Hawaii/Honolulu_County/Teds-Bakery_e1fd904041daf56c786ae5effba7487c.jpg', cap: '테즈 베이커리 매장·음식 전경' }
      ]
    },
    {
      area: '노스쇼어·PCC 방면',
      title: '쿠아 아이나 버거 (할레이바)', genre: '고기·플레이트', highchair: false, takeout: true, parking: false,
      badge: '1975년 할레이바 본점 · 용암석 그릴 버거',
      hours: '월–금 11:00–17:00 / 토–일 11:00–20:00 (12/25 휴무)',
      fee: '1인 $15–$22 (단품 주문 · 키디 버거 완비)',
      img: wf('Kua-aina cheeseburger.jpg'),
      imgQuery: 'Kua Aina Sandwich Shop Haleiwa Oahu avocado burger fries',
      officialUrl: 'https://kua-ainahawaii.com/',
      mapUrl: M + "Kua+'Aina+Sandwich+Shop+66-160+Kamehameha+Hwy+Haleiwa",
      review: '1975년 할레이바에서 시작한 하와이 수제 버거의 전설! 용암석 그릴에 구운 육즙 가득 패티와 신선한 아보카도, 바삭한 얇은 슈스트링 감자튀김이 일품입니다.',
      bullets: [
        '🍔 대표 메뉴: 아보카도 버거(1/3 lb · 1/2 lb), 파인애플 버거, 바삭한 슈스트링 프라이',
        '👶 아이용 키디 버거(Kiddie Burger) & 얇고 바삭한 감자튀김 인기 최고',
        '⏱️ 주문 즉시 용암석 그릴 조리(15–20분 소요) — 전화 포장(808-637-6067) 가능',
        '⚠️ 12/25(크리스마스)·추수감사절 휴무 (평일 17:00 마감 주의)'
      ],
      details: [
        '영업시간·휴무: 월–금 11:00–17:00, 토–일 11:00–20:00 (66-160 Kamehameha Hwy Ste C, 일부 화요일 휴무 변동 사례 있어 평일 방문 전 확인 권장). 12/25 휴무입니다.',
        '주문 팁: 세트 메뉴 없이 버거·감자튀김·음료를 개별 단품으로 주문합니다. 치즈 종류(아메리칸·체다·스위스 등)와 빵(카이저 롤·통밀 등)을 선택할 수 있습니다.',
        '좌석·유모차 팁: 매장 내부가 협소하므로 유모차 동반 시 야외 테이블을 이용하거나 포장 후 마츠모토 쉐이브 아이스 안뜰·해변에서 드시는 편이 쾌적합니다.',
        '주차 정보: 할레이바 타운 매장 인근 무료 주차장 및 카메하메하 하이웨이 노상 주차를 이용합니다.'
      ],
      gallery: [
        { src: wf('Kua-aina cheeseburger.jpg'), cap: '용암석 그릴 치즈버거 & 바삭한 슈스트링 프라이' },
        { src: wf('Avocado cheese burger - Japan - August 2014 .jpg'), cap: '신선한 아보카도가 듬뿍 들어간 대표 아보카도 치즈버거' },
        { src: wf('KUA AINA.jpg'), cap: '쿠아 아이나 수제 버거 플레이트' },
        { src: 'https://i0.wp.com/kua-ainahawaii.com/wp-content/uploads/2025/05/50yearsHeader-edited.png?fit=1200%2C400&ssl=1', cap: '쿠아 아이나 할레이바 50주년 공식 배너' },
        { src: 'https://ak-d.tripcdn.com/images/0101212000o0zf50sF933_Q90.jpg', cap: '할레이바 본점 외관과 시그니처 버거' },
        { src: 'https://www.burgerdudes.se/wp-content/uploads/2015/04/kuna_aina_small.jpg', cap: '달콤한 구운 파인애플이 들어간 파인애플 버거' },
        { src: 'https://aloalotravel.com/en/wp-content/uploads/2025/12/hamburger-1-600x338.jpg', cap: '하와이 대표 수제 버거(쿠아 아이나)' }
      ]
    }
  ];

  // =========================================================================
  // 2. 운전 탭 — Hertz·주유·카시트·교통법규·주차 안전 (풍부한 가이드 + 사진)
  // =========================================================================
  window.TIPS_DATA.drivingCards = [
    {
      title: '🚗 Hertz HNL CONRAC 픽업·반납 완벽 가이드',
      badge: 'Gold Plus Rewards · 12/14–12/27',
      hours: 'Hertz HNL 매일 05:30–23:59 (808-837-7100)',
      fee: 'Midsize SUV · 배우자 무료 추가 운전자 · 29분 유예',
      img: 'https://airports.hawaii.gov/hnl/wp-content/uploads/sites/6/2017/03/CAR-RENTAL-SHUTTLE-01.jpg',
      imgQuery: 'Honolulu HNL Airport CONRAC Hertz rental car center',
      officialUrl: 'https://www.hertz.com/us/en/location/unitedstates/hawaii/honolulu/hnlt11',
      mapUrl: M + 'Hertz+Car+Rental+300+Rodgers+Blvd+Honolulu',
      review: '대한항공 KE051(12/14 11:10 도착) 수하물 수취 후 CONRAC 2층에서 픽업하고, 12/27 KE052(14:25 출발) 전 11:00 반납하는 핵심 동선입니다.',
      bullets: [
        '📍 위치: HNL 통합 렌터카 센터 CONRAC (300 Rodgers Blvd, Honolulu, HI 96819)',
        '🚌 국제선 도착(Baggage Claims 16–18): 청색·백색 연석(Blue & White Curb) 렌터카 셔틀(04–24시) 탑승 → CONRAC 2층',
        '⏱️ 반납 29분 유예: 30분 초과 시 시간당 추가 요금 (선택 보험은 유예 없이 1일 추가 과금 주의!)',
        '👨‍👩‍👧‍👦 Gold Plus Rewards 배우자 무료 추가 운전자 등록 (운전면허증·여권·국제면허증 지참)'
      ],
      details: [
        '픽업 체크리스트: 차량 외관·유리·타이어 스크래치를 스마트폰 영상으로 360도 촬영해 두고, 연료 게이지(Full)와 계기판 주행거리를 사진으로 남기세요.',
        '숙소 차고 높이 확인: Aston Waikiki Sunset 주차장 높이 제한이 6ft(183cm)이므로 픽업 시 Midsize SUV가 과도하게 높은 대형 트럭/풀사이즈 SUV로 무료 업그레이드되지 않도록 차고를 확인하세요.',
        '출국일 반납(12/27 11:00): HNL 공항은 국제선 출발 2시간 전 도착 + 렌터카 반납·셔틀 이동 최소 30분 여유를 권장합니다. KE052(14:25) 기준 11:00 반납은 아주 넉넉합니다.',
        '필수 서류: 예약자 실물 신용카드, 한국 운전면허증, 국제운전면허증(IDP), 여권, Hertz 예약 확인서.'
      ],
      gallery: [
        { src: 'https://airports.hawaii.gov/hnl/wp-content/uploads/sites/6/2017/03/CAR-RENTAL-SHUTTLE-01.jpg', cap: 'HNL 공항 공식 렌터카 셔틀(청색·백색 연석 탑승)' },
        { src: 'https://airports.hawaii.gov/hnl/wp-content/uploads/sites/6/2016/06/HNLexteriorroadway-1024x768.jpg', cap: 'HNL 공항 터미널 외부 진입도로 전경' },
        { src: wf('Aerial_Photo_of_Daniel_K._Inouye_International_Airport.jpg'), cap: '다니엘 K. 이노우에 국제공항(HNL) 항공 전경' },
        { src: wf('2023-04-24,_Daniel_K._Inouye_International_Airport,_Honolulu,_Hawaii,_007.jpg'), cap: 'HNL 공항 터미널 전경' }
      ]
    },
    {
      title: '⛽ 하와이 주유 방법 & Costco Iwilei 주유소 팁',
      badge: '반납 전 만땅 주유 · 87 Regular',
      hours: 'Costco Iwilei: 평일 04:30–22:30 / 주말 04:30–20:30',
      fee: '12/25 휴무 · 코스트코 멤버십 카드 필요',
      img: wf('H1_Freeway-Kalanianaole_Highway_towards_Hanuama_Bay_(23088372623).jpg'),
      imgQuery: 'Costco Gas Iwilei Honolulu Hawaii fuel pump',
      officialUrl: 'https://www.costco.com/warehouse-locations/iwilei-honoluluhi-687.html',
      mapUrl: M + 'Costco+Gas+Station+525+Alakawa+St+Honolulu',
      review: '하와이에서 기름값이 가장 저렴한 Costco Iwilei(공항 가는 길 H-1 서쪽 방면)와 일반 주유소 한국 카드 결제 팁을 미리 익혀두면 당황할 일이 없습니다.',
      bullets: [
        '⛽ 유종 선택: 일반 가솔린 렌터카는 무조건 가장 저렴한 Regular (87) 노즐 선택 (녹색 디젤 노즐 절대 금지!)',
        '💳 한국 신용카드 ZIP 오류 대처: 주유기에서 ZIP 코드 요구 시 주유소 매점(Cashier)에 가서 "Pump #3, $50 please" 선결제 후 주유(남은 금액 자동 취소)',
        '🛒 Costco Iwilei(525 Alakawa St): 12/27(일) 11:00 반납 가는 길에 주유 최적 (코스트코 카드 필수, 12/25 휴무)',
        '🧾 반납 직전 주유 영수증(공항 반경 10마일 이내)을 반드시 사진 찍어 보관'
      ],
      details: [
        'Costco Iwilei 이용 팁: 한국 코스트코 멤버십 카드와 해외 결제 가능한 Visa 카드(미국 코스트코 주유소는 Visa 전용)가 필요합니다. 비회원이라면 공항 인근 Nimitz Hwy 변 76·Hele·Shell 주유소를 이용하세요.',
        '셀프 주유 순서: ① 시동 끄기 → ② 결제(주유기 카드 또는 매장 선결제) → ③ 87 Regular 버튼 누르기 → ④ 노즐 꽂고 레버 당기기(만땅 시 자동 멈춤) → ⑤ 영수증 출력.',
        'Hertz 연료 옵션: 선결제 연료 옵션(Fuel Purchase Option)을 쓰지 않았다면 반드시 Full 상태로 반납해야 갤런당 고액 패널티를 피할 수 있습니다.'
      ],
      gallery: [
        { src: wf('H1_Freeway-Kalanianaole_Highway_towards_Hanuama_Bay_(23088372623).jpg'), cap: '오아후 동부로 이어지는 H-1 및 칼라니아나올레 하이웨이' },
        { src: wf('Westbound-I-H3.jpg'), cap: '오아후에서 가장 아름다운 드라이브 코스 H-3 고속도로' },
        { src: wf('Windward_view_from_H-3.jpg'), cap: 'H-3 고속도로에서 펼쳐지는 코올라우 산맥 절경' },
        { src: wf('HWY._72,_Oahu.jpg'), cap: '남동부 해안을 따라 달리는 72번 해안도로' }
      ]
    },
    {
      title: '👶 카시트 법규(HRS §291-11.5) & 필수 교통법규',
      badge: '필독 · 보행자 최우선 · 적신호 우회전 주의',
      warn: true,
      hours: 'H-1 지퍼레인: 평일 05:30–09:00 (공휴일 제외)',
      fee: 'No Turn on Red 위반 범칙금 $97',
      img: wf('Westbound-I-H3.jpg'),
      imgQuery: 'Hawaii H-3 highway Oahu driving traffic signs',
      officialUrl: 'https://hidot.hawaii.gov/highways/safe-communites/child-passenger-safety/',
      mapUrl: M + 'Interstate+H-3+Oahu+Hawaii',
      review: '하와이는 만 10세 미만 어린이 카시트·부스터 법규가 매우 엄격하고, 와이키키 대각선 횡단보도 적신호 우회전 단속이 잦으므로 출발 전 꼭 숙지해야 합니다.',
      bullets: [
        '👶 만 2세(연아): 뒤보기 또는 앞보기 5점식 하네스 카시트 법적 의무 (HRS §291-11.5)',
        '🧒 만 5세(연석): 5점식 카시트 또는 부스터 시트 법적 의무 (만 13세 미만 뒷좌석 권고)',
        '🚶 보행자 횡단보도: 내 진행 방향 차로 횡단보도에 보행자가 발을 내딛으면 무조건 완전 정지!',
        '🚦 적신호 우회전: "No Turn on Red" 표지 없는 곳만 완전 정지 후 가능 (와이키키 대각선 교차로 금지·위반 시 $97)'
      ],
      details: [
        '하와이 카시트 법규(HRS §291-11.5): 만 2–4세 미만은 5점식 하네스 카시트 필수, 만 4–10세 미만은 카시트 또는 부스터 시트 필수(만 7세 이상 중 신장 145cm 초과 시에만 예외)입니다.',
        'H-1 지퍼레인(Zipper Lane): 평일 출근 시간(05:30–09:00) 호놀룰루 방면 카풀 전용 가변차로입니다. 진출입구가 제한적이므로 초행 운전자는 일반 차로 이용이 안전합니다.',
        '좌회전·교차로 매너: 비보호 좌회전(초록불 원형) 시 맞은편 직진 차량에 양보해야 하며, 4-Way Stop에서는 먼저 정지선에 멈춘 차량 순서대로 출발합니다.',
        '스쿨존·휴대폰: 학교 앞 점멸등 작동 시 15–20 MPH 서행 필수, 운전 중 스마트폰 손에 쥐고 조작 엄격 금지(거치대 내비게이션만 허용).'
      ],
      gallery: [
        { src: wf('Westbound-I-H3.jpg'), cap: '코올라우 산맥을 관통하는 H-3 고속도로' },
        { src: wf('Windward_view_from_H-3.jpg'), cap: 'H-3 드라이브 중 만나는 윈드워드 계곡 절경' },
        { src: wf('HWY._72,_Oahu.jpg'), cap: '해안 절벽을 따라 이어지는 오아후 72번 도로' },
        { src: wf('H1_Freeway-Kalanianaole_Highway_towards_Hanuama_Bay_(23088372623).jpg'), cap: '와이키키에서 하나우마베이로 향하는 하이웨이' }
      ]
    },
    {
      title: '🔒 렌터카 차량 털이 예방 & 해변 주차 수칙',
      badge: 'HPD 공식 안전 수칙 · 빈 차 원칙',
      warn: true,
      hours: '전망대·해변 주차 시 100% 필수 준수',
      fee: '차량 유리 파손·도난 예방이 최선',
      img: wf('HWY._72,_Oahu.jpg'),
      imgQuery: 'Oahu Hawaii beach parking lot safety signs',
      officialUrl: 'https://www.honolulupd.org/hpd-offers-robbery-prevention-tips-to-keep-residents-safe/',
      review: '오아후 해변·전망대(마카푸우·팔리 전망대·노스쇼어·돌 플랜테이션)는 차량 유리 파손 도난이 종종 발생하므로 "차 안에 아무것도 보이지 않게"가 철칙입니다.',
      bullets: [
        '🎒 차 안에 가방·지갑·여권·선글라스·충전기·비치타월조차 보이지 않게 비워두기',
        '👀 주차장에 도착한 뒤 트렁크로 짐을 옮기는 모습은 절도범의 표적이 되므로 출발 전에 미리 트렁크 수납',
        '🚘 Aston Waikiki Sunset 주차장 높이 제한 6ft(183cm) 준수 & 진입 전 루프 안테나 확인',
        '🅿️ 노상 주차 시 빨간색 연석(주차 금지)·소화전 앞·평일 06–10시 견인 구역(Tow-Away Zone) 표지판 필수 확인'
      ],
      details: [
        '호놀룰루 경찰국(HPD) 권고: 밝고 통행이 많은 구역에 주차하고, 하차 시 문 잠금과 창문 완전 닫힘을 직접 확인하며 귀중품은 반드시 몸에 지니고 내리세요.',
        '유모차·카시트: 트렁크에 유모차를 보관할 경우 가림막(Cargo Cover)이 있으면 덮어두고, 여권·현금·전자기기는 절대 차에 두지 마세요.',
        '견인(Tow-Away) 주의: 카피올라니 공원(칼라카우아 애비뉴)이나 시내 노상 주차는 출근 시간대 견인 구역이 많아 표지판의 요일·시간을 꼭 읽어야 합니다.'
      ]
    }
  ];

  // =========================================================================
  // 3. 주요 명소·맛집 주차 요금표 (12곳 최신 공식 정보)
  // =========================================================================
  window.TIPS_DATA.parkingTable = [
    { place: 'Aston Waikiki Sunset (숙소)', fee: '무료 (셀프)', note: '2026.09.01부터 무료 · 높이 제한 6ft(183cm) · 게이트 카드 보증금 환불', url: M + 'Aston+Waikiki+Sunset+229+Paoakalani+Ave' },
    { place: '알라모아나 센터 & 매직 아일랜드', fee: '무료', note: '11,000면 이상 대형 무료 · 매직 아일랜드 22시 이후 견인 주의', url: M + 'Ala+Moana+Center+Honolulu' },
    { place: '호놀룰루 동물원 / 쿠히오 비치', fee: '$1.50 / 시간', note: '최대 4시간 · Kapahulu Ave 진입 (숙소 도보 7분이라 도보 추천)', url: M + 'Honolulu+Zoo+Parking+Lot' },
    { place: '와이키키 셸 (카피올라니 공원)', fee: '무료', note: 'Monsarrat Ave 맞은편 · 공원·동물원·카이마나 비치 이용 시 유용', url: M + 'Waikiki+Shell+Parking+Honolulu' },
    { place: '비숍 박물관 (Bishop Museum)', fee: '$10 / 일', note: '선착순 · 주차장 내 QR 코드 모바일 결제', url: M + 'Bishop+Museum+Honolulu' },
    { place: '호놀룰루 미술관 (HoMA)', fee: '$3/시간 (최대 $8)', note: '1111 Victoria St 아트스쿨 주차장 · 카드 전용 (발리데이션 확인)', url: M + 'Honolulu+Museum+of+Art+Parking+1111+Victoria+St' },
    { place: '로열 하와이안 센터', fee: '1시간 무료(조건부)', note: '$25 이상 구매 밸리데이션 시 1시간 무료 + 2·3시간째 각 $3 (카드 전용)', url: M + 'Royal+Hawaiian+Center+Parking+Garage' },
    { place: '힐튼 하와이안 빌리지', fee: '셀프 $72.25 / 일 (행사 $15 확인)', note: '매우 비쌈 · 우버 이용 또는 포트 드루시/할레 코아 주차장 권장', url: M + 'Hilton+Hawaiian+Village+Honolulu' },
    { place: '하나우마 베이 자연보호구역', fee: '$3 / 대 (현금 전용)', note: '15분 내 출차 시 환불 · 09시 이후 만차 잦아 이른 오전 예약 추천', url: M + 'Hanauma+Bay+Nature+Preserve+Honolulu' },
    { place: '진주만 국립 기념관', fee: '$7 / 일', note: '당일 주차장 내 QR 코드 결제 (사전 결제 불가)', url: M + 'Pearl+Harbor+National+Memorial+Honolulu' },
    { place: '씨라이프 파크 (12/23 확정)', fee: '$18 + 세금', note: '신용카드 전용 (현금 불가)', url: M + 'Sea+Life+Park+Hawaii+Waimanalo' },
    { place: '뵤도인 사원 (Byodo-In)', fee: '$6 / 대', note: '신용카드 전용 (현금 불가) · 묘지 공원 끝까지 진입', url: M + 'Byodo-In+Temple+Kaneohe+Hawaii' },
      {"place": "다이아몬드 헤드 (12/21 확정)", "fee": "$10 / 대 (사전예약)", "note": "예약 시간 30분 전–후 진입 필수 · 비거주자 입장료 $5/인 별도(만 3세 이하 무료)", "url": "https://www.google.com/maps/search/?api=1&query=Diamond+Head+State+Monument+Honolulu"},
      {"place": "쿠알로아 랜치 (12/26 예정)", "fee": "무료", "note": "넓은 전용 주차장 · 투어 체크인 45분 전 도착 권장", "url": "https://www.google.com/maps/search/?api=1&query=Kualoa+Ranch+Kaneohe+HI"},
      {"place": "폴리네시안 문화센터 (12/22 확정)", "fee": "무료", "note": "전용 무료 주차 · HĀ 쇼 종료(20:45) 후 출차 정체 15–20분 감안", "url": "https://www.google.com/maps/search/?api=1&query=Polynesian+Cultural+Center+Laie+HI"},
      {"place": "돌 플랜테이션 (12/19 예정)", "fee": "무료", "note": "09:30 개장 직후 주차 여유 · 오전 11시 이후 혼잡", "url": "https://www.google.com/maps/search/?api=1&query=Dole+Plantation+Wahiawa+HI"},
      {"place": "할레이바 타운 (12/19 경유)", "fee": "무료 (공영·상가)", "note": "Haleiwa Store Lots·마츠모토 앞 무료 주차 · 주말 정오 만차 주의", "url": "https://www.google.com/maps/search/?api=1&query=Haleiwa+Store+Lots+HI"},
      {"place": "카일루아 비치 파크 (12/25 선택)", "fee": "무료", "note": "무료 주차·샤워·화장실 완비 · 성탄절 오전 일찍 방문 시 여유", "url": "https://www.google.com/maps/search/?api=1&query=Kailua+Beach+Park+HI"},
      {"place": "Honolulu City Lights (시청)", "fee": "무료 (야간 공영)", "note": "Frank F. Fasi 공영주차장(Beretania St 진입) 무료 개방 · 이브 혼잡 시 우버 권장", "url": "https://www.google.com/maps/search/?api=1&query=Frank+F+Fasi+Municipal+Building+Parking+Honolulu"}
  ];

  // =========================================================================
  // 4. 안전·꿀팁 탭 (5개 카드 — 공식 근거 + 참고 사진 갤러리)
  // =========================================================================
  window.TIPS_DATA.safetyTips = [
    {
      title: '🪼 2026년 12월 박스 해파리 & 고깔해파리 주의보',
      badge: '12/14–27 안전 구간 · 표지판 필수 확인',
      hours: '12월 집중 주의일: 12/2–4 (다음 주의일: 2027/1/1–3)',
      fee: '입수 전 해변 표지판·라이프가드 확인 필수',
      img: wf('Box_Jellyfish.jpg'),
      imgQuery: 'Hawaii box jellyfish Portuguese Man-o-War Waikiki warning sign',
      officialUrl: 'https://oceansafety.hawaii.gov/wp-content/uploads/2024/07/Waikiki_Aquarium_Box_Jellyfish_Calendar_2026.pdf',
      review: '와이키키 아쿠아리움 2026년 공식 달력 기준 우리 여행 기간(12/14–27)은 박스 해파리 집중 출몰일과 겹치지 않아 다행이지만, 동풍 시 고깔해파리는 수시 유입될 수 있어 확인이 필요합니다.',
      bullets: [
        '📅 2026년 12월 박스 해파리: 12/1(Low) · 12/2–4(High) · 12/5(Low) → 12/14–27은 비집중 구간!',
        '🌕 12월 보름달(12/23) 이후 다음 집중 출몰은 2027년 1/1–3경으로 여행 종료 후',
        '💨 고깔해파리(Portuguese Man-of-War): 바다→육지 강한 바람 시 동부(카일루아·와이마날로) 유입 주의',
        '🩹 쏘였을 때: 절대 민물·손으로 문지르지 말고 즉시 라이프가드 타워로 이동해 식초/응급 처치'
      ],
      details: [
        '공식 달력 근거: 와이키키 아쿠아리움 공식 2026 박스 해파리 캘린더는 보름달 후 8–10일째 집중 출몰을 예측합니다. 단, 자연 현상 추정치이므로 해변 입구 "Box Jellyfish" 경고 표지판이 서 있으면 입수하지 마세요.',
        '고깔해파리 구분: 푸른빛 투명한 풍선 모양으로 해변 모래사장에 밀려와 있어도 촉수에 독성이 남아 있으므로 만 2세·5세 아이가 절대 만지지 않도록 주의시켜 주세요.',
        '응급 대처: 쏘임 발생 시 호흡곤란·어지러움·넓은 부위 발진이 있으면 즉시 911에 신고하고, 경미한 경우 라이프가드 초소에서 즉시 처치를 받으세요.'
      ],
      gallery: [
        { src: wf('Box_Jellyfish.jpg'), cap: '와이키키 아쿠아리움 촬영 박스 해파리 실물' },
        { src: wf('Portuguese_Man-O-War_(Physalia_physalis).jpg'), cap: 'NOAA 공식 고깔해파리(푸른 풍선 모양 주의)' },
        { src: wf('Portuguese_Man-O-War.jpg'), cap: '해변 모래사장에 밀려온 고깔해파리 (절대 접촉 금지)' }
      ]
    },
    {
      title: '🌊 해양 안전 · 이안류 탈출법 & 리프 세이프 선크림',
      badge: 'Act 104 법규 · 실시간 해변 상태 확인',
      hours: '실시간 해변 안전 정보: Hawaii Ocean Safety (15분 갱신)',
      fee: '징크옥사이드·티타늄디옥사이드 미네랄 선크림 필수',
      img: wf('Lifeguard_Tower_@_Waikiki_(8929529982).jpg'),
      imgQuery: 'Waikiki Beach lifeguard tower Hawaii ocean safety signs',
      officialUrl: 'https://oceansafety.hawaii.gov/',
      review: '12월은 노스쇼어 파도가 거대한 겨울 서핑 시즌입니다. 아이 물놀이는 반드시 라이프가드가 상주하는 남부·동부 잔잔한 해변(쿠히오·힐튼라군·매직아일랜드·카일루아)에서 즐기세요.',
      bullets: [
        '🧴 하와이 주법(Act 104): 옥시벤존·옥티녹세이트 선크림 금지 → 징크/티타늄 미네랄 + 래시가드 추천',
        '🏊 이안류(Rip Current) 대처: 해변으로 정면 수영 금지 → 해안선과 평행하게 헤엄쳐 벗어난 뒤 복귀',
        '🚩 경고 표지판: High Surf · Dangerous Shorebreak · Rip Currents 표지 시 입수 금지',
        '🌊 12월 노스쇼어(선셋·와이메아 베이): 겨울 초대형 파도 시즌이라 구경만 하고 유아 입수 절대 금지!'
      ],
      details: [
        '출발 전 체크: Hawaii Ocean Safety(oceansafety.hawaii.gov)에서 15분 단위로 갱신되는 오아후 해변별 파고·경보·라이프가드 상태를 확인할 수 있습니다.',
        '리프 세이프 선크림 팁: 겉면에 Reef-Safe라고 적혀 있어도 뒷면 성분표에서 Zinc Oxide 또는 Titanium Dioxide 기반인지 확인하는 것이 정확하며, 아기용 긴팔 래시가드·모자를 활용하면 선크림 바르는 수고도 크게 줄어듭니다.',
        '유아 안전 수칙: 파도가 약해 보이는 해변에서도 쇼어브레이크(해안선 직전 부서지는 파도)에 만 2세 아이가 넘어질 수 있으니 바다를 등지지 말고 항상 밀착 보호하세요.'
      ],
      gallery: [
        { src: wf('Lifeguard_Tower_@_Waikiki_(8929529982).jpg'), cap: '와이키키 해변 라이프가드 타워' },
        { src: wf('Lifeguard_station_at_Waikiki_Beach.jpg'), cap: '와이키키 해변 해양구조대 초소' },
        { src: 'https://www.honolulu.gov/hosd/wp-content/uploads/sites/69/2024/07/High-Surf.png', cap: '호놀룰루 해양안전국 공식 High Surf 경고 표지' },
        { src: wf('Current_and_Shorebreak_warning,_Makena_Big_Beach_Maui_Hawaii_(44826079675).jpg'), cap: '하와이 해변 이안류·쇼어브레이크 경고 표지판' },
        { src: wf('Diamond_Head_from_Waikiki_Beach.jpg'), cap: '라이프가드가 상주하는 잔잔한 와이키키 해변' }
      ]
    },
    {
      title: '🏥 와이키키 소아 진료 클리닉 & 24시간 응급실',
      badge: '비상 연락망 · 한국어 지원 · 12/25 진료',
      warn: true,
      hours: 'Kapiʻolani 소아 전문 ER 24시간 / Doctors of Waikiki 08–22시',
      fee: '여권 + 해외여행자보험 영문 증권 필수 지참',
      officialUrl: 'https://www.hawaiipacifichealth.org/locations/kapiolani/',
      mapUrl: M + 'Kapiolani+Medical+Center+for+Women+and+Children+Honolulu',
      review: '만 5세·만 2세 동반 여행에서 밤중 고열이나 배탈에 대비해 와이키키 한국어 가능 클리닉과 하와이 대표 소아 전문 응급실(Kapiʻolani) 연락처를 저장해 두세요.',
      bullets: [
        '🩺 Doctors of Waikiki (한국어 지원·도보): 120 Kaʻiulani Ave · 매일 08:00–22:00 · 808-922-2112',
        '🌙 Aloha Urgent Care (와이키키 심야): 2330 Kalākaua Ave #202 · ~23:00(일 휴무) · 808-342-6305',
        '🎄 Straub Ward Village Urgent Care (12/25 10–18시 영업!): 1001 Queen St #102 · 808-462-5200',
        '🚑 Kapiʻolani 소아 전문 응급실(24시간): 1319 Punahou St · 고열·호흡곤란 최우선 · ER 808-983-8633'
      ],
      details: [
        '긴급 전화: 생명 위급·구급차 필요 시 즉시 911 호출 (한국어 통역 요청 가능: "Korean translator, please").',
        'Doctors of Waikiki: 숙소에서 도보 약 10분 거리이며 워크인 진료와 한국어 지원이 가능해 경미한 발열·귀 통증·피부 발진 시 가장 편리합니다(야간 21:30 이후 방문 전 전화 확인 권장).',
        'Straub Ward Village: 숙소에서 차로 10분, 홀푸즈 주차장 무료 이용 가능하며 12월 25일 크리스마스에도 10:00–18:00 진료합니다.',
        '서류·상비약 팁: 병원 방문 시 여권·신용카드·여행자보험 증권을 지참하고, 한국에서 복용하던 해열제(아세트아미노펜/이부프로펜 교차 복용용)·체온계·지사제를 기내/숙소에 상비하세요.'
      ]
    },
    {
      title: '💵 하와이 세금(4.712%) · 팁 매너 & 12월 날씨·복장',
      badge: '실전 생활 꿀팁 · 우기 스콜 대비',
      hours: '12월 기온: 낮 26–28°C / 밤 19–21°C (스콜 잦음)',
      fee: '오아후 소비세(GET) 4.712% · 식당 팁 18–20%',
      review: '하와이 12월은 한국의 초여름처럼 쾌적하지만 짧은 소나기(스콜)가 자주 지나가고 실내는 에어컨이 강합니다. 세금·팁 기준과 복장만 챙겨도 현지 생활이 훨씬 편해집니다.',
      bullets: [
        '🧾 세금 & 팁: 오아후 GET 4.712% · 풀서비스 레스토랑 팁 18–20%(세전 기준) · 푸드코트/테이크아웃 0–10%',
        '☔ 12월 스콜 대비: 5–15분 짧게 내리고 무지개가 뜨는 소나기 잦음 → 접이식 우산·유모차 레인커버 휴대',
        '🧥 복장 팁: 야외는 반팔·래시가드, 쇼핑몰·박물관·저녁 바닷바람 대비 얇은 긴팔 가디건 필수',
        '💧 물가 절약: 숙소 2510호 풀키친 + 돈키호테/코스트코/세이프웨이 장보기로 아침·간식 해결'
      ],
      details: [
        '팁 계산기 활용: 맛집 탭 상단의 세금(4.712%)+팁 계산기를 쓰면 영수증 금액을 1초 만에 정확히 계산할 수 있습니다. 일부 식당은 6인 이상이거나 영수증에 이미 Service Charge/Gratuity가 포함된 경우가 있으니 중복 결제하지 않도록 확인하세요.',
        '시차 적응 팁: 하와이는 한국보다 19시간 느립니다(한국 시간 + 5시간 후 하루 빼기). 첫 2–3일은 아이들이 새벽 5–6시에 깰 수 있으므로 아일랜드 빈티지 커피(05시 오픈)·쿠히오 비치 아침 산책으로 활용하면 좋습니다.',
        '무지개 명소: 12월 오전·오후 소나기 직후 마노아·와이키키·다이아몬드 헤드 방면으로 쌍무지개가 자주 뜹니다.'
      ]
    },
    {
      title: '🐢 하나우마 베이 예약 & 야생동물 보호 법정 거리',
      badge: '이틀 전 07시 예약 · 거북이·몽크실 거리 준수',
      hours: '하나우마 베이 예약 오픈: 방문 이틀 전 07:00 HST',
      fee: '야생동물 접촉·근접 시 연방법 고액 벌금',
      img: wf('Hanauma_Bay.JPG'),
      imgQuery: 'Hanauma Bay Oahu Hawaiian green sea turtle monk seal distance',
      officialUrl: 'https://www.honolulu.gov/dpr/hanauma-bay-nature-preserve/',
      review: '하와이 바다거북(호누)과 몽크실은 연방 보호종입니다. 아이들과 함께 안전한 거리에서 관찰하는 매너와 하나우마 베이 예약 성공 공략법을 정리했습니다.',
      bullets: [
        '⏰ 하나우마 베이 예약: 방문 이틀 전 정확히 오전 07:00(HST) 공식 사이트 오픈 — 5분 내 매진!',
        '🐢 바다거북(Honu): 최소 3m(10ft) 이상 거리 유지 · 만지거나 먹이 주기 엄격 금지',
        '🦭 하와이안 몽크실: 일반 개체 15m(50ft), 어미와 새끼 45m(150ft) 이상 거리 유지',
        '📸 12/20 거북이 스노클링(블루오션 1부) 및 카이마나 비치 방문 시 아이들에게 미리 안내'
      ],
      details: [
        '하나우마 베이 예약 꿀팁: 06:58부터 예약 페이지에 대기했다가 07:00 정각에 새로고침하세요. 만 12세 이하(만 5세·2세)는 무료이지만 티켓 인원수에는 반드시 포함해 예약해야 합니다(월·화·12/25 휴무).',
        '야생동물 보호법: 하와이안 몽크실과 푸른바다거북은 미국 멸종위기종 보호법(ESA) 적용 대상입니다. 해변에 보호 로프나 자원봉사자가 있으면 안내선 밖에서만 사진 촬영하세요.',
        '산호초 보호: 스노클링 중 산호초 위에 절대 서거나 밟지 마세요(발 부상 및 산호 괴사 원인).'
      ],
      gallery: [
        { src: wf('Hanauma_Bay.JPG'), cap: '화산 분화구 해양 보호구역 하나우마 베이 전경' },
        { src: wf('Hanauma_Bay_(wide_1).jpg'), cap: '에메랄드빛 산호초가 펼쳐진 하나우마 베이 파노라마' },
        { src: wf('2023-04-24,_Aerial_view_of_Hanauma_Bay,_Koko_Crater_and_Hawaii_Kai,_Honolulu,_Hawaii,_01.jpg'), cap: '하나우마 베이와 코코 크레이터 항공 전경' }
      ]
    }
  ];

  // =========================================================================
  // 5. 숙소 탭 — Aston Waikiki Sunset 2510호 완벽 가이드 (실제 숙소 사진 10장)
  // =========================================================================
  window.TIPS_DATA.hotelInfo = [
    {
      title: '🏨 2510호 체크인 · 무료 셀프 주차 & 기본 규정',
      badge: '13박 동일 · 프런트 808-922-0511',
      emblem: '2510',
      hours: '체크인 16:00 / 체크아웃 11:00 (24시간 프런트)',
      fee: '무료 셀프 주차(2026.09.01~) · 높이 제한 6ft(183cm)',
      img: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg',
      imgQuery: 'Aston Waikiki Sunset Honolulu exterior lobby room',
      officialUrl: 'https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/',
      mapUrl: M + 'Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu',
      review: '쿠히오 비치 도보 5분, 호놀룰루 동물원 도보 7분, 무료 셀프 주차와 1-Bedroom 풀키친까지 갖춘 4인 가족 13박 장기 투숙에 최적인 콘도형 리조트입니다.',
      bullets: [
        '📍 주소: 229 Paoakalani Ave, Honolulu, HI 96815 (프런트 24시간: 808-922-0511)',
        '🅿️ 무료 셀프 주차(2026.09.01~): 선착순 이용 · 차고 높이 제한 6ft(183cm) · 게이트 카드 보증금 퇴실 시 환불',
        '💳 체크인 준비: 예약자 본인 신용카드(객실당 $100 보증금)·여권 제시 · 정숙 시간 22:00–09:00',
        '❄️ 에어컨 주의: 라나이(발코니) 문이나 창문이 열려 있으면 중앙 에어컨이 자동 차단됨!'
      ],
      details: [
        '주차장 이용 팁: 건물 주차장 통로와 구획이 다소 좁으므로 중형 SUV 이하가 진입하기 편하며, 대형 SUV·루프랙 장착 차량(183cm 초과)은 진입 불가합니다.',
        '중간 객실 정비: 호텔 운영 객실 기준 7박 이상 투숙 시 중간 정비(Mid-stay housekeeping)가 제공되며, 추가 타월·휴지·쓰레기봉투는 프런트에 요청하면 바로 보충해 줍니다.',
        '엘리베이터 팁: 38층 건물에 엘리베이터 4대가 운행되어 오전 8–10시·체크아웃 시간대에 혼잡하므로 유모차 이동 시 5분 여유를 두고 출발하세요.'
      ],
      gallery: [
        { src: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg', cap: '파오아칼라니 애비뉴의 38층 Aston Waikiki Sunset 외관' },
        { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiVoxco5J0KvLmpc3IHNx4t7u469lZhM2DkaV-MbeCjhiqmrG0PHT0Ek0aSPZJZXs8IXblmIFiC28iEcu5C0xSALhD8uQigbVtb1r1_BsV88aoQGf7EmzaS8P1ipw6obqXAm4-Fgdx9XTQ/s640/blogger-image-2125491966.jpg', cap: '열대 식물이 배치된 1층 오픈에어 로비와 24시간 프런트' },
        { src: 'https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/386a6132.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', cap: '소파베드와 식탁이 있는 1-Bedroom 스위트 거실' },
        { src: 'https://www.nz.kayak.com/rimg/himg/bc/30/d0/ice-35536-0fd056-839033.jpg?width=836&height=607&crop=true', cap: '테이블과 의자가 놓인 프라이빗 라나이 전망' },
        { src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/903261274.jpg?k=ec2e29196e668a3c62eb6ecf281a5ed94c175cd2d804f12c2c1b0397f6cda320&o=', cap: '모던 스타일로 리노베이션된 스위트 거실' }
      ]
    },
    {
      title: '🍳 1-Bedroom 풀키친 비품 & 아이(만 5·2세) 생활 팁',
      badge: '전기밥솥 완비 · Pack \'n Play 요청 가능',
      emblem: '키친',
      hours: '객실 내 풀키친 상시 이용',
      fee: '만 17세 이하 자녀 기존 침대 무료 · 전기포트 요청 무료',
      img: 'https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/f178d2ad.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      imgQuery: 'Aston Waikiki Sunset 1 bedroom kitchen suite',
      review: '풀사이즈 냉장고·오븐·전자레인지·전기밥솥이 모두 있어 돈키호테·코스트코에서 장을 봐서 아침 밥·국·과일과 저녁 바비큐를 해결하기 완벽합니다.',
      bullets: [
        '🍚 기본 주방 비품: 풀사이즈 냉장고(제빙기)·오븐 레인지·전자레인지·전기밥솥·커피메이커·토스터·냄비/식기',
        '⚠️ 없는 것: 식기세척기 없음(수세미·주방세제 소량 챙기면 편리), 전기포트는 프런트 요청 시 제공',
        '🛏️ 만 2세 유아침대: 고정식 Crib 대신 접이식 Pack \'n Play 요청 가능 (체크인 전 프런트 사전 요청 추천)',
        '🏐 체크인 시 어린이 투숙객에게 비치볼 증정 + 침실/거실 분리 구조로 아이 재운 뒤 어른 휴식 가능'
      ],
      details: [
        '아침·간식 활용: 현지 마트에서 우유·시리얼·파파야·파인애플·계란·김·햇반/쌀을 사두면 매일 아침 외식비와 대기 시간을 크게 줄일 수 있습니다.',
        '음식물 분쇄기(디스포저): 싱크대에 음식물 분쇄기가 있으나 단단한 뼈·과일 껍질은 넣지 말고 일반 쓰레기봉투에 버리세요.',
        '아이 안전: 25층 고층 객실이므로 라나이(발코니) 문 잠금장치를 항상 확인하고, 아이들이 혼자 라나이에 나가지 않도록 주의하세요.'
      ],
      gallery: [
        { src: 'https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/f178d2ad.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', cap: '전자레인지·오븐·싱크대·커피메이커가 구비된 풀키친' },
        { src: 'https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/386a6132.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', cap: '가족 식사와 휴식에 넉넉한 1-Bedroom 거실·식탁' },
        { src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/903261274.jpg?k=ec2e29196e668a3c62eb6ecf281a5ed94c175cd2d804f12c2c1b0397f6cda320&o=', cap: '아일랜드 바와 넓은 주방·거실 동선' },
        { src: 'https://www.nz.kayak.com/rimg/himg/bc/30/d0/ice-35536-0fd056-839033.jpg?width=836&height=607&crop=true', cap: '아침 커피와 간식을 즐기기 좋은 프라이빗 라나이' }
      ]
    },
    {
      title: '🏖️ 4층 비치타월 · 5층 미니마트 · 각 층 세탁실',
      badge: '타월 분실 $25 주의 · 6–37층 세탁실',
      emblem: '편의',
      hours: '4층 타월 08–16시 · 5층 마트 08–20시 · 세탁실 07–21시',
      fee: '비치타월 무료 대여(분실 $25) · 세탁/건조 약 $1.75–$2.25',
      img: wf('Kuhio_Beach_Park.jpg'),
      imgQuery: 'Kuhio Beach Park Waikiki Sunset Honolulu',
      review: '4층 무료 비치타월과 각 층 복도 끝 세탁실 덕분에 13박 장기 일정에도 짐을 절반으로 줄일 수 있습니다.',
      bullets: [
        '🏖️ 4층 Aston Housekeeping: 비치/풀 타월 매일 08:00–16:00 서명 후 수령 (16시 이후 반납은 1층 프런트, 분실 장당 $25)',
        '🏪 5층 Sunset Mini Mart: 08:00–20:00 운영 (음료·스낵·샌드위치·세탁세제·간단한 해변용품)',
        '🧺 6–37층 각 층 세탁실: 25층에도 바로 있음! 1회 약 $1.75–$2.25 (쿼터 동전 또는 앱 결제, 캡슐 세제 지참 추천)',
        '🚶 도보 5분 쿠히오 비치, 도보 7분 호놀룰루 동물원·카피올라니 공원으로 유모차 동선 최상'
      ],
      details: [
        '비치타월 팁: 4층에서 수령 시 객실 번호와 수량을 서명하므로, 반납할 때도 반드시 반납 기록을 확인해 분실 요금($25/장)이 청구되지 않도록 하세요.',
        '세탁실 팁: 25층 복도 끝 세탁실을 저녁마다 돌리면 아이들 수영복·래시가드·여벌 옷을 매일 뽀송하게 입힐 수 있습니다. 1층 프런트나 5층 마트에서 쿼터 동전 교환 가능 여부를 체크인 시 확인해 두세요.',
        '도보권 마트: ABC 스토어는 도보 3분 거리에 여러 곳 있으며, 대량 장보기는 차량 5분 카파훌루 세이프웨이 또는 차량 10분 돈키호테·코스트코가 유리합니다.'
      ],
      gallery: [
        { src: wf('Kuhio_Beach_Park.jpg'), cap: '숙소에서 도보 5분 거리, 방파제로 잔잔한 쿠히오 비치' },
        { src: wf('Waikiki_Beach_sunset.jpg'), cap: '와이키키 해변과 다이아몬드 헤드 방면 석양' },
        { src: wf('Honolulu_Zoo.jpg'), cap: '숙소에서 유모차로 도보 7분 거리의 호놀룰루 동물원' }
      ]
    },
    {
      title: '🏊 6층 수영장 · 무료 가스 BBQ · 라운지(공사 안내)',
      badge: '6층 레크리에이션 데크 · 정상 개방',
      emblem: '6F',
      hours: '수영장·BBQ 09:00–21:00 / 피트니스 07:00–21:00',
      fee: '전 시설 투숙객 무료 (가스 BBQ 선착순)',
      img: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/911224788.jpg?k=eed73b1f5f5314ca869c40815eac60f78454e9a6fd13cb2e1fb187e162a9cc89&o=',
      imgQuery: 'Aston Waikiki Sunset 6th floor pool deck BBQ',
      review: '6층 온수 수영장에서 아이들과 놀고, 마트에서 사 온 스테이크·소시지를 무료 가스 BBQ 그릴에 구워 먹는 저녁이 13박 여행 중 가장 만족도 높은 시간 중 하나입니다.',
      bullets: [
        '🏊 6층 야외 온수 수영장(09:00–21:00) & 선베드, 피트니스(07:00–21:00), 사우나·테니스코트',
        '🔥 무료 가스 BBQ 그릴(09:00–21:00) & 야외 피크닉 테이블 — 코스트코/돈키호테 고기 구워 먹기 최고!',
        '🛠️ 6층 공사 안내: 2026년 12월 말까지 평일 08:00–17:00 일부 리노베이션 진행(주말 미시공) — 수영장·BBQ 정상 개방',
        '🚻 공사 기간 중 6층 화장실/라커룸은 한 곳씩 순차 개보수(나머지 1곳 임시 남녀공용 운영)'
      ],
      details: [
        'BBQ 실전 팁: 17:30–19:00 저녁 피크에는 그릴 자리가 찰 수 있으므로 17:00경 먼저 내려가 굽기 시작하면 쾌적합니다. 쿠킹 호일, 집게·가위(또는 2510호 주방 도구), 소금·후추·쌈장을 챙겨 내려가세요.',
        '수영장 아이 팁: 온수 수영장이지만 12월 해 진 뒤에는 바람이 선선할 수 있으므로 오후 2–5시 사이 이용하고 4층 비치타월을 꼭 챙기세요.',
        '호스피탈리티 라운지: 12/27 체크아웃(11:00) 전후 짐 보관이나 잠시 쉬어갈 때 6층 라운지(Wi-Fi·TV)를 활용할 수 있습니다.'
      ],
      gallery: [
        { src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/911224788.jpg?k=eed73b1f5f5314ca869c40815eac60f78454e9a6fd13cb2e1fb187e162a9cc89&o=', cap: '6층 레크리에이션 데크의 야외 온수 수영장과 선베드' },
        { src: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg', cap: 'Aston Waikiki Sunset 외관과 6층 데크 위치' },
        { src: wf('Waikiki_Beach_sunset.jpg'), cap: '6층 수영·BBQ 후 감상하는 와이키키 석양' }
      ]
    },
    {
      title: '🎟️ 어메니티 피($35+세금) 무료 입장 혜택 활용법',
      badge: '비숍 박물관·호놀룰루 미술관 무료!',
      emblem: '혜택',
      hours: '투숙 기간 중 객실 키 제시 시 적용',
      fee: '어메니티 피 $35+세금(약 $41.55/박) 포함 혜택',
      img: wf('Bishop_Museum_exterior.jpg'),
      imgQuery: 'Bishop Museum Honolulu Museum of Art Aston Waikiki Sunset',
      review: '어메니티 피에 포함된 비숍 박물관과 호놀룰루 미술관 무료 입장 혜택만 챙겨도 4인 가족 기준 $90 이상을 바로 아낄 수 있습니다!',
      bullets: [
        '🏛️ 비숍 박물관(Bishop Museum): 객실 키 제시 시 성인 1인 + 만 17세 미만 자녀 전원 무료 (성인 1명분만 결제!)',
        '🎨 호놀룰루 미술관(HoMA): 객실 키 제시 시 성인 1인 + 만 18세 미만 자녀 전원 무료 (성인 1명분만 결제!)',
        '📶 기타 포함 혜택: 객실 Wi-Fi, 4층 비치/풀 타월, 객실 금고, 커피·티 패킷 보충, 시내 전화, 체크인 쉘 레이',
        '🔑 방문 전 체크인 시 프런트에서 박물관/미술관 무료 입장 바우처 또는 키 제시 방식을 꼭 확인하세요'
      ],
      details: [
        '절약 금액 계산: 비숍 박물관(성인 ~$34–39 + 만 5세 ~$26–31 = 약 $60–$70 절약) + 호놀룰루 미술관(성인 $25 절약, 자녀 기본 무료) = 총 $85–$95 이상 절약 효과!',
        '휴관일 체크: 비숍 박물관은 12/24–25 휴관, 호놀룰루 미술관은 매주 월·화요일 및 12/25 휴관이므로 수–일요일에 배치하세요.',
        '지참물: 매표소에서 Aston Waikiki Sunset 객실 키(또는 프런트 확인 바우처)와 신분증을 함께 제시하세요.'
      ],
      gallery: [
        { src: wf('Bishop_Museum_exterior.jpg'), cap: '숙소 키로 무료 혜택 받는 비숍 박물관 본관' },
        { src: wf('Bishop_Museum_-_Hawaiian_Hall_(22471241648).jpg'), cap: '비숍 박물관 하와이안 홀 거대 향유고래 전시' },
        { src: wf('Honolulu_Museum_of_Art_-_entrance_veranda.JPG'), cap: '숙소 키로 무료 혜택 받는 호놀룰루 미술관' }
      ]
    }
  ];

  // =========================================================================
  // 6. 실전 영어 카드 (16장 — 숙소·식당·렌터카·아이/응급 상황 완비)
  // =========================================================================

  // =========================================================================
  // 7. 준비물 체크리스트 (32개 — 5개 기존 카테고리 필터 100% 호환)
  // =========================================================================
  window.TIPS_DATA.packing = [
    // 서류·차량
    { id: 'p1', cat: '서류·차량', text: '여권 4인분 + ESTA 승인서 사본', note: '12/22 PCC 연아 무료 확인 시 여권 필수 지참' },
    { id: 'p2', cat: '서류·차량', text: '한국 운전면허증 + 국제운전면허증 (아빠·엄마)', note: 'Hertz 배우자 무료 추가 운전자 등록용' },
    { id: 'p3', cat: '서류·차량', text: '해외 결제 신용카드(Visa 포함) + 소액 현금($1·$5·$20)', note: 'Costco 주유 Visa 전용, 파머스마켓·새우트럭·팁용 현금' },
    { id: 'p4', cat: '서류·차량', text: '해외여행자보험 영문 증권 + 항공·숙소·확정 투어 바우처', note: 'PCC(1061995)·다이아몬드헤드·씨라이프·블루오션 QR 캡처' },
    { id: 'p5', cat: '서류·차량', text: '차량용 스마트폰 거치대 + 시거잭/USB-C 고속 충전기', note: '운전 중 휴대폰 손조작 금지 · 구글맵 오프라인 지도 저장' },
    { id: 'p6', cat: '서류·차량', text: '만 5세 휴대용 부스터 + 만 2세 카시트 확인', note: '하와이 법규 HRS §291-11.5 의무 (렌터카 대여 또는 지참)' },
    { id: 'p7', cat: '서류·차량', text: '미국 코스트코 회원 카드 (또는 모바일 앱)', note: 'Costco Iwilei 주유 및 장보기용' },

    // 물놀이
    { id: 'p8', cat: '물놀이', text: '가족 4인 수영복 + 긴팔 래시가드 (각 2벌)', note: '자외선 차단 및 매일 세탁 교대 착용' },
    { id: 'p9', cat: '물놀이', text: '아쿠아슈즈 4인분 + 방수 파우치(젖은 옷용)', note: '힐튼 라군·산호 해변·와이메아 폭포 바닥 보호' },
    { id: 'p10', cat: '물놀이', text: '리프 세이프 미네랄 선크림 (징크/티타늄 기반)', note: 'Act 104 규정 준수 · 선스틱 함께 챙기면 아이 얼굴 바르기 편함' },
    { id: 'p11', cat: '물놀이', text: '유아용 암링·튜브 + 만 5세 어린이 수경/스노클 마스크', note: '와이메아 폭포는 무료 구명조끼 대여, 해변 물놀이용 별도 지참' },
    { id: 'p12', cat: '물놀이', text: '방수팩(스마트폰용) + 방수 돗자리 + 모래놀이 세트', note: '12/20 거북이 스노클링 & 해변 모래놀이 (현지 ABC 구매도 가능)' },
    { id: 'p13', cat: '물놀이', text: '어린이 턱끈 모자(플랩캡) + 선글라스', note: '마카푸우·카일루아 강풍 대비 턱끈 필수' },

    // 날씨·아이·기내
    { id: 'p14', cat: '날씨·아이·기내', text: '기내 휴대 유모차 + 유모차 레인커버 + 아기띠', note: '진주만 보트·쿠알로아 버스·디스커버리 센터는 유모차 불가 → 아기띠 필수!' },
    { id: 'p15', cat: '날씨·아이·기내', text: '얇은 긴팔 가디건·바람막이 4인분 + 접이식 우산', note: '12월 스콜 소나기 및 박물관·식당 강한 냉방 대비' },
    { id: 'p16', cat: '날씨·아이·기내', text: '어린이 상비약 파우치 + 체온계', note: '해열제 2종(교차복용)·항히스타민·지사제·연고·방수밴드·모기기피제' },
    { id: 'p17', cat: '날씨·아이·기내', text: '기내 아이 놀이 키트 + 유아용 헤드셋/귀마개', note: '스티커북·색칠놀이·태블릿 영상 저장 · 불꽃놀이 소음 대비 귀마개' },
    { id: 'p18', cat: '날씨·아이·기내', text: '아이 턱받이·식판 가위·물티슈 대용량·지퍼백(투명)', note: '진주만 가방 반입 금지 시 여벌 옷·물티슈를 투명 지퍼백에 담아 반입' },
    { id: 'p19', cat: '날씨·아이·기내', text: '연아 여벌 팬티·하의(하루 2세트) + 접이식 유아 변기 시트/일회용 커버', note: '만 2세(30개월) 외출 배변 대비 — 외출 시 지퍼백에 여벌 팬티·물티슈 상시 휴대' },
    { id: 'p20', cat: '날씨·아이·기내', text: '야광 팔찌(만 5세용) + 미아방지 팔찌', note: '12/18·12/25 힐튼 야간 불꽃놀이 및 시티 라이츠 야경 안전용' },

    // 숙소·바베큐
    { id: 'p21', cat: '숙소·바베큐', text: '캡슐형 세탁세제 (15–20개) + 세탁망', note: '25층 복도 세탁실 매일 사용 (세제 미비치)' },
    { id: 'p22', cat: '숙소·바베큐', text: '110V 돼지코 어댑터 (2–3개) + 멀티탭', note: '카메라·보조배터리·폰·워치 동시 충전용' },
    { id: 'p23', cat: '숙소·바베큐', text: '일회용 수세미 + 미니 주방세제 + 지퍼백/비닐장갑', note: '2510호 식기세척기 없음 · 새우트럭·BBQ 시 비닐장갑 매우 유용' },
    { id: 'p24', cat: '숙소·바베큐', text: '한국 양념 소포장 (튜브 쌈장·고추장·김·컵라면 소량)', note: '6층 무료 가스 BBQ 스테이크 & 아이 아침 밥반찬 (육류 성분 라면 반입 주의!)' },
    { id: 'p25', cat: '숙소·바베큐', text: '보냉백 + 접이식 장바구니(에코백 2–3개)', note: '하와이 마트 비닐봉투 유료 · 테즈 파이/음료 이동 시 보냉백 필수' },

    // 현지 마트 구매
    { id: 'p26', cat: '현지 마트 구매', text: '생수 대용량 팩 + 아이 우유·요거트·주스', note: '12/23 전까지 코스트코·돈키호테·세이프웨이에서 확보 (12/25 마트 휴무!)' },
    { id: 'p27', cat: '현지 마트 구매', text: '하와이 과일 (파파야·파인애플·바나나·딸기)', note: '2510호 풀키친에서 매일 아침 간식으로 활용' },
    { id: 'p28', cat: '현지 마트 구매', text: '6층 BBQ용 스테이크·소시지·옥수수·쿠킹호일', note: '코스트코/돈키호테/푸드랜드 구매 (6층 무료 가스 그릴 활용)' },
    { id: 'p29', cat: '현지 마트 구매', text: '아침용 식빵·계란·베이컨·시리얼·스팸', note: '전기밥솥·토스터·오븐 활용해 외식비 절감' },
    { id: 'p30', cat: '현지 마트 구매', text: '추가 물티슈·키친타월·지퍼백', note: '타깃(Target)·돈키호테·세이프웨이 구매 (12/25엔 돈키호테만 영업)' },
    { id: 'p31', cat: '현지 마트 구매', text: '하와이안 호스트/마우나 로아 마카다미아·코나 커피 선물', note: '코스트코·돈키호테가 와이키키보다 훨씬 저렴' },
    { id: 'p32', cat: '현지 마트 구매', text: '모래놀이 장난감·비치 우산/그늘막 (필요 시)', note: '와이키키 ABC 스토어 또는 타깃에서 저렴하게 구입 후 사용' }
  ];

  // =========================================================================
  // 8. 맛집·운전·꿀팁·숙소 모달에도 라이트박스·자동 숨김·더보기 버튼 자동 적용
  // =========================================================================
  function openLightboxV23(photos, startIdx) {
    if (!photos || !photos.length) return;
    let cur = Math.max(0, Math.min(startIdx || 0, photos.length - 1));
    let lb = document.getElementById('lb-overlay');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'lb-overlay';
      lb.className = 'lb-overlay';

      const top = document.createElement('div');
      top.className = 'lb-top';
      const counter = document.createElement('span');
      counter.id = 'lb-counter';
      counter.className = 'lb-counter';
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.id = 'lb-close';
      closeBtn.className = 'lb-close';
      closeBtn.textContent = '✕';
      closeBtn.setAttribute('aria-label', '닫기');
      top.appendChild(counter);
      top.appendChild(closeBtn);

      const stage = document.createElement('div');
      stage.className = 'lb-stage';
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.id = 'lb-prev';
      prevBtn.className = 'lb-nav';
      prevBtn.textContent = '‹';
      const imgEl = document.createElement('img');
      imgEl.id = 'lb-img';
      imgEl.className = 'lb-img';
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.id = 'lb-next';
      nextBtn.className = 'lb-nav';
      nextBtn.textContent = '›';
      stage.appendChild(prevBtn);
      stage.appendChild(imgEl);
      stage.appendChild(nextBtn);

      const capEl = document.createElement('div');
      capEl.id = 'lb-cap';
      capEl.className = 'lb-cap';

      lb.appendChild(top);
      lb.appendChild(stage);
      lb.appendChild(capEl);
      document.body.appendChild(lb);

      lb.addEventListener('click', (e) => {
        if (e.target === lb) lb.classList.remove('open');
      });
      closeBtn.addEventListener('click', () => lb.classList.remove('open'));
    }

    const imgEl = lb.querySelector('#lb-img');
    const capEl = lb.querySelector('#lb-cap');
    const cntEl = lb.querySelector('#lb-counter');
    const prevBtn = lb.querySelector('#lb-prev');
    const nextBtn = lb.querySelector('#lb-next');

    function show(i) {
      cur = (i + photos.length) % photos.length;
      imgEl.src = photos[cur].src;
      imgEl.alt = photos[cur].cap || '';
      capEl.textContent = photos[cur].cap || '';
      cntEl.textContent = (cur + 1) + ' / ' + photos.length;
      prevBtn.style.display = photos.length > 1 ? '' : 'none';
      nextBtn.style.display = photos.length > 1 ? '' : 'none';
    }
    prevBtn.onclick = (e) => { e.stopPropagation(); show(cur - 1); };
    nextBtn.onclick = (e) => { e.stopPropagation(); show(cur + 1); };
    show(cur);
    lb.classList.add('open');
  }

  function findV23ItemByTitle(titleText) {
    if (!titleText || !window.TIPS_DATA) return null;
    const all = []
      .concat(window.TIPS_DATA.restaurants || [])
      .concat(window.TIPS_DATA.drivingCards || [])
      .concat(window.TIPS_DATA.safetyTips || [])
      .concat(window.TIPS_DATA.hotelInfo || []);
    return all.find((x) => (x.title || x.name) === titleText) || null;
  }

  function enhanceV23Sheet(sheet) {
    if (!sheet || sheet.dataset.v23Done === '1') return;
    const h3 = sheet.querySelector('h3');
    if (!h3) return;
    const item = findV23ItemByTitle(h3.textContent.trim());
    if (!item) return;
    sheet.dataset.v23Done = '1';

    const hasGallery = Array.isArray(item.gallery) && item.gallery.length > 0;
    let getVisiblePhotos = () => (hasGallery ? item.gallery.slice() : (item.img ? [{ src: item.img, cap: item.title || item.name }] : []));

    if (hasGallery) {
      const secBoxes = Array.from(sheet.querySelectorAll('.sec-box'));
      const galBox = secBoxes.find((b) => {
        const hd = b.querySelector('.sec-head');
        return hd && hd.textContent.indexOf('참고 사진') !== -1;
      });
      if (galBox) {
        const head = galBox.querySelector('.sec-head');
        const strip = galBox.querySelector('div[style*="overflow-x"]');
        if (strip) {
          const cards = Array.from(strip.children);
          const refreshCount = () => {
            const vis = cards.filter((c) => c.style.display !== 'none');
            if (head) head.textContent = '참고 사진 (' + vis.length + '장 · 좌우 스와이프 · 탭하여 확대)';
            vis.forEach((c, idx) => {
              const spans = c.querySelectorAll('span');
              if (spans.length >= 2) spans[spans.length - 1].textContent = (idx + 1) + ' / ' + vis.length;
            });
            if (vis.length === 0) galBox.style.display = 'none';
          };
          getVisiblePhotos = () =>
            cards
              .map((c, idx) => ({ card: c, photo: item.gallery[idx] }))
              .filter((x) => x.card.style.display !== 'none' && x.photo)
              .map((x) => x.photo);

          cards.forEach((card) => {
            card.style.cursor = 'zoom-in';
            const img = card.querySelector('img');
            if (img) {
              img.loading = 'lazy';
              img.onerror = () => {
                card.style.display = 'none';
                refreshCount();
              };
            }
            card.addEventListener('click', () => {
              const vis = cards.filter((c) => c.style.display !== 'none');
              const pos = vis.indexOf(card);
              openLightboxV23(getVisiblePhotos(), pos >= 0 ? pos : 0);
            });
          });
          refreshCount();
        }
      }
    }

    const hero = sheet.querySelector('.sheet-img');
    if (hero) {
      hero.style.cursor = 'zoom-in';
      hero.addEventListener('click', () => openLightboxV23(getVisiblePhotos(), 0));
    }

    // 하단 버튼 영역 찾기 (mapUrl 없는 카드도 버튼 영역 생성/활용)
    let btnRow = null;
    const mapLink = sheet.querySelector('a.btn.ocean');
    if (mapLink && mapLink.parentElement) {
      btnRow = mapLink.parentElement;
    } else {
      const divs = Array.from(sheet.children).filter((el) => el.tagName === 'DIV');
      btnRow = divs[divs.length - 1];
    }

    if (btnRow) {
      if (item.imgQuery && !btnRow.querySelector('[data-v23-imgbtn]')) {
        const imgBtn = document.createElement('a');
        imgBtn.className = 'btn';
        imgBtn.setAttribute('data-v23-imgbtn', '1');
        imgBtn.href = 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(item.imgQuery);
        imgBtn.target = '_blank';
        imgBtn.rel = 'noopener noreferrer';
        imgBtn.textContent = '구글 이미지 더보기 ↗';
        btnRow.appendChild(imgBtn);
      }
      if (item.officialUrl && !btnRow.querySelector('[data-v23-offbtn]')) {
        const offBtn = document.createElement('a');
        offBtn.className = 'btn';
        offBtn.setAttribute('data-v23-offbtn', '1');
        offBtn.href = item.officialUrl;
        offBtn.target = '_blank';
        offBtn.rel = 'noopener noreferrer';
        offBtn.textContent = '공식 사이트 ↗';
        btnRow.appendChild(offBtn);
      }
    }
  }

  if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') {
    const startObs = () => {
      const sheet = document.querySelector('.sheet');
      if (!sheet) return;
      const obs = new MutationObserver(() => {
        delete sheet.dataset.v23Done;
        enhanceV23Sheet(sheet);
      });
      obs.observe(sheet, { childList: true, subtree: false });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startObs);
    } else {
      startObs();
    }
  }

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

  var v43Din = {"restaurants":{"0":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Marugame_Udon_Shrimp_prawn_tempura_Ebi-TenD.jpg?width=800","cap":"마루가메 우동 에비텐(새우 튀김)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Marugame_Seimen_Bangbangji_Udon,_Sweet_potato_tempura_and_inari.jpg?width=800","cap":"우동·고구마 튀김·유부초밥 트레이 구성"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Spam_Omusubi_at_Marugame_Udon_(2023-12-17).jpg?width=800","cap":"마루가메 우동 스팸 무수비"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Marugame_Udon_PhilippinesA.jpg?width=800","cap":"마루가메 우동 매장 외관 및 셀프 주문 라인"},{"src":"https://marugameudon.b-cdn.net/wp-content/uploads/2022/04/1-2-560x560.png","cap":"마루가메 우동 미국 공식 대표 메뉴"}],"1":[{"src":"https://www.ryoko-traveler.com/blog/wp-content/uploads/2019/12/Eyecatch-Steak-Shack-Waikiki.jpg?v=1702205593","cap":"스테이크 섁 와이키키 시그니처 스테이크 플레이트"},{"src":"https://farm2.staticflickr.com/1453/26313118680_d826899df7_z.jpg","cap":"비치프론트 스테이크 & 치킨 콤보 플레이트"},{"src":"https://i.autoreserve.com/thumb/800x800/restaurant_image/image/027/509/438/27509438/97957757-c132-4276-8921-7aa7713f2f4e.jpg?format=webp","cap":"와이키키 해변 앞 스테이크 섁 그릴 플레이트"},{"src":"https://i.ytimg.com/vi/W3a3Irg-CUg/maxresdefault.jpg","cap":"와이키키 비치 배경 스테이크·치킨 콤보 도시락"}],"2":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rainbow_Drive-In_(4677961390).jpg?width=800","cap":"레인보우 드라이브인 카파훌루 본점 외관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rainbow_Drive-In_(5466242633).jpg?width=800","cap":"레인보우 드라이브인 간판 및 매장 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rainbow_Drive-In_mix_plate_and_chili_(5636830471).jpg?width=800","cap":"시그니처 믹스 플레이트와 칠리 라이스"},{"src":"https://www.familyvacationhub.com/wp-content/uploads/2014/01/oahu-rainbow-drive-in-featured.jpg","cap":"레인보우 드라이브인 로코모코·플레이트 런치"}],"3":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Tsurutontan_Roppongi.jpg?width=800","cap":"츠루톤탄 대표 큰 그릇 우동"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2009_Tsurutontan_cream_shrimps_udon.jpg?width=800","cap":"츠루톤탄 크림 새우 우동"},{"src":"https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/mtsfibyw/fb8493a8-2663-4979-a984-cf1c5840160e.jpg","cap":"츠루톤탄 와이키키 디럭스 우동 공식 메뉴"},{"src":"https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/mtsfibyw/895dbb88-863b-4b89-9157-abdbf26605d4.jpg","cap":"츠루톤탄 와이키키 공식 갤러리 대표 이미지"}],"4":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Leonard%27s_malasadas.jpg?width=800","cap":"커스터드·초콜릿·하우피아·오리지널 말라사다 모둠"},{"src":"https://ouradventurejournal.com/wp-content/uploads/2022/05/IMG_7618-copy.jpg","cap":"레오나즈 갓 튀긴 말라사다 & 핑크 박스"},{"src":"https://aloalotravel.com/en/wp-content/uploads/2025/12/leonards-1-600x338.jpg","cap":"레오나즈 베이커리 시그니처 간판과 핑크 박스"}],"5":[{"src":"https://www.dukeswaikiki.com/wp-content/uploads/2021/07/dukes-_menu_surf-turf_bg-1024x774.jpg","cap":"듀크스 와이키키 공식 서프 앤 터프 디너"},{"src":"https://www.dukeswaikiki.com/wp-content/uploads/2021/07/ts_menu_b-buffet_bg.jpg","cap":"듀크스 와이키키 공식 조식 뷔페 프렌치 토스트"},{"src":"https://farm2.staticflickr.com/1507/26584275281_91325afdfa_z.jpg","cap":"듀크스 와이키키 시그니처 디저트 훌라 파이"},{"src":"https://www.best-of-oahu.com/images/Duke-Waikiki-Surfboard.jpg","cap":"듀크스 와이키키 서핑보드 장식과 해변 분위기"},{"src":"https://zmoejgwytdoaamgalzuv.supabase.co/storage/v1/object/public/public-assets/reviews/g1200-cd1bc327-b497-4538-87da-0e1eb8a5532d","cap":"듀크스 와이키키 비치프론트 다이닝 실사"}],"6":[{"src":"https://www.islandvintagecoffee.com/cdn/shop/t/27/assets/home-featured-promo-b.png?v=3209004418794212021714441211","cap":"아일랜드 빈티지 100% 코나 커피 공식 이미지"},{"src":"https://napueo.org/wp-content/uploads/2020/03/Screen-Shot-2020-03-05-at-11.59.55-AM.png","cap":"로열 하와이안 센터 지점 스파이시 아히 포케볼"},{"src":"https://www.kimchi39.com/wp-content/uploads/2011/10/01_IMG_9369.webp","cap":"와이키키 지점 아사이볼·코나 커피 실사"}],"7":[{"src":"https://www.govisithawaii.com/wp-content/uploads/2009/05/6905020803_d6d3a36063.jpg","cap":"릴리하 베이커리 시그니처 코코 퍼프"},{"src":"https://www.kimchi39.com/wp-content/uploads/2011/11/01_IMG_5182.webp","cap":"릴리하 베이커리 코코 퍼프·그린티 퍼프 진열"},{"src":"https://offbeateats.org/wp-content/uploads/2014/02/Liliha-Bakery.jpg","cap":"릴리하 베이커리 본점 매장 외관 및 간판"},{"src":"https://d2rbodpj0xodc.cloudfront.net/place_media/b23d6a9d-c89e-44d9-924c-52fe99e944aa/8e4a4628-0792-4cee-b459-74f35c8996f4/cd6962fd-04be-44f4-9927-731784ab32c3/jpeg_w1200.jpg","cap":"릴리하 베이커리 다이너 식사 및 베이커리 메뉴"},{"src":"https://static.wixstatic.com/media/eac7c2_2f61c7716d044adda0d67589efec8d18~mv2.jpg/v1/crop/x_0,y_129,w_3745,h_2389/fill/w_343,h_210,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/pancakes.jpg","cap":"릴리하 베이커리 공식 팬케이크"}],"8":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Giovannis_shrimp_truck_Oahu_Hawaii_Photo_Don_Ramey_Logan.jpg?width=800","cap":"지오바니 시그니처 낙서 화이트 새우트럭 외관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Spicy_Shrimp_from_Giovanni%27s_shrimp_truck_(16774638669).jpg?width=800","cap":"지오바니 핫 앤 스파이시 쉬림프 플레이트"},{"src":"https://irp.cdn-website.com/0e650340/dms3rep/multi/opt/Giovanni_WagKMrj-1920w.jpg","cap":"지오바니 대표 갈릭 쉬림프 스캠피 플레이트"}],"9":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Jollibee_Ala_Moana_Center.jpg?width=800","cap":"마카이 마켓 푸드코트 내 졸리비 매장 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Panda_Express_Ala_Moana_Center.jpg?width=800","cap":"마카이 마켓 푸드코트 판다 익스프레스 카운터"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2023_Nijiya_Market_at_Ala_Moana.jpg?width=800","cap":"알라모아나 센터 1층 니지야 마켓 입구"},{"src":"https://www.eatplaystayhawaii.com/wp-content/uploads/2016/04/makai-market-food-court-e1460127108976.png","cap":"마카이 마켓 푸드코트 내부 좌석 및 매장 전경"}],"10":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Highway_Inn_Kaka%27ako.jpg?width=800","cap":"하이웨이 인 카카아코 매장 외관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Highway_Inn_Waipahu_1983.jpg?width=800","cap":"하이웨이 인 와이파후 본점 외관"},{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2021/12/m/w/highway-inn-tasting-plate.jpg","cap":"시그니처 테이스팅 플레이트(라우라우·칼루아포크·포이)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Lau_lau.jpg?width=800","cap":"전통 하와이안 라우라우(타로잎 찜)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hawaiian_poi.jpg?width=800","cap":"하와이 전통 타로 포이"}],"11":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800","cap":"니코스 피어 38 로코모코 플레이트"},{"src":"https://nicospier38.com/wp-content/uploads/2024/09/AhiShoyu.png","cap":"니코스 피시마켓 아히 쇼유 포케(공식)"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNg6lLOHngiGb9MBKlJtE2LCH6fdBXTw0FfrmDaTgU6lnNbgo-0IJWD3CCVpBMtaU9QKsPuKRK0QnYQU_3o0PEQkRgYuRI2_cRVcfmRAWykRBbVE-B8ENXPYy1qQqWmSjx4EMXRM5y-Uye/s1600/nicos.jpg","cap":"대표 후리카케 아히·씨푸드 플레이트"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhu-jygLY57ffS2a2tsA54krh4HUbKIosCAdd-EmbjHdnB3wD01GvQJa_8xHehHr2O_-0TE1CUIC9zjMdpLyTjCIH0j3dysf5tfBJk_BRko-Ept9n0GJyThTd39GDEQYf7vLpsiMKFoWjIA/s1600/nicos-pier38.jpg","cap":"니코스 피어 38 런치 플레이트"},{"src":"https://honolulueats.wordpress.com/wp-content/uploads/2009/06/063009-nicos-exterior.jpg","cap":"피어 38 호놀룰루 항구 매장 외관"}],"12":[{"src":"https://assets.st-note.com/production/uploads/images/213117573/rectangle_large_type_2_1486758e8ac6e13495196db0ef88b381.png?width=1200","cap":"파이오니어 살룬 갈릭 아히·립아이 플레이트 런치"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMYP4rcIGdVoZ6aEPqEYlnTqA4NuLHvtEXPjdOYbF1Oo9R9fqU2CM3Dob5pxLroWHjoAOnIM1q4dsPIQTmVoB7VHKWAgf5hcXRZbGdIBEtHCtPbNnitPLhw8F2omok3Y_sanA2DJIOYDk/s640/blogger-image-1040856868.jpg","cap":"몬사라트점 일식 스타일 플레이트 런치"},{"src":"https://kaleo.sacredhearts.org/wp-content/uploads/2016/11/Photo-1-1-scaled.jpeg","cap":"파이오니어 살룬 몬사라트 매장 및 플레이트"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Wardsplatelunch.jpg?width=800","cap":"하와이 로컬 플레이트 런치 구성 참고"}],"13":[{"src":"https://d28f3w0x9i80nq.cloudfront.net/restaurantImages/abb4ee87-ee1f-4088-8912-f59277bc1d8c/IMG_2739.jpg","cap":"다이아몬드 헤드 마켓 & 그릴 공식 대표 이미지"},{"src":"https://thecitylane.com/wp-content/uploads/2022/08/X1001355.jpg","cap":"몬사라트 애비뉴 매장 외관 및 분위기"},{"src":"https://onolicioushawaii.com/wp-content/uploads/2020/07/Diamond-Head-Bakery-Spam-Egg-Musubi.jpg","cap":"마켓 베이커리 스팸·에그 무수비"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Blueberry_scones.jpg?width=800","cap":"블루베리 스콘 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Blueberry_scones_with_frosting_(Unsplash).jpg?width=800","cap":"글레이즈 블루베리 스콘 참고"}],"14":[{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjlNapaGj4_4sBIeQAddtFE2QcUTe-OTfa6wNuapCgpbC3tBq3qFezA-_8qzBuS-LZyoPfPrZMlPq6m67Trmxn0sPtPbKkLU612psSKsj5BT31OXwNwuQ8Xo1GxbI3DNJanAZOAuKhY2Ak/s1600/bootsandkimos1.jpg","cap":"마카다미아넛 소스 팬케이크와 오믈렛 브런치"},{"src":"https://blogger.googleusercontent.com/img/a/AVvXsEgxAe_KQDp2k4GQUpHV1jTa9M8K1fjGHCMNL0UBIvhJvUJUWRgWKfoHyQW_mMDTM1x-uCp1zXhynmj4xXxqF4TEyfVbjkHHxmwA9bZXSm3nOLo0KFoZ9mzKlaobjo8BuhNQDg0f49Mj5dZFR74cnw158fTuSuHLUhs1VKNVYDDWjjcqbE4cI5afI4mG6Q=w1200-h630-p-k-no-nu","cap":"카일루아 신규 매장 마카다미아넛 팬케이크·풀레후 립"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Macadamia_nut_pancakes_-Raina_Huang_from_Instagram_(cropped).jpg?width=800","cap":"마카다미아넛 소스 팬케이크 참고"}],"15":[{"src":"https://images.prismic.io/kalapawai/951f963188c2f1d5629b27157a1a4a51c05833db_sandwich.jpg?auto=compress%2Cformat&fit=max&w=1200&h=492","cap":"칼라파와이 마켓 델리 샌드위치(공식)"},{"src":"https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/a8f73db4-5cac-4cff-a823-204e2f3a6656/0.jpg","cap":"칼라파와이 카페 & 델리 카일루아 매장·커피"},{"src":"https://shop.kalapawaimarket.com/cdn/shop/products/12ozcoffee_300x.jpg?v=1721078078","cap":"칼라파와이 마켓 시그니처 원두 커피(공식)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kailua_Beach_Shore_(4674123264).jpg?width=800","cap":"매장 인근 카일루아 비치 해변 피크닉 풍경"}],"16":[{"src":"https://i0.wp.com/highschool.latimes.com/wp-content/uploads/2023/11/IMG_0935.jpg?fit=4032%2C3024&ssl=1","cap":"레몬버터·핫앤스파이시 쉬림프 플레이트"},{"src":"https://www.oceanfrontturtlebay.com/sites/noft/files/styles/750x500/public/images/event/shrimp%20food%20truck.jpg","cap":"노스쇼어 지오바니 새우트럭 현장 모습"},{"src":"https://d1bb1mccaihlpl.cloudfront.net/n825m4salhnxu34fgk27qrf8u925","cap":"지오바니 새우트럭 대표 이미지"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Shrimp_plate_lunch.jpg?width=800","cap":"하와이안 쉬림프 플레이트 런치 참고"}],"17":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/North_Shore_Haleiwa_Hawaii_Oahu_Matsumoto_Shave_Ice_(33673668515).jpg?width=800","cap":"마츠모토 쉐이브 아이스 매장 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ore_Haleiwa_Hawaii_Oahu_Matsumoto_Shave_Ice_(33673668945).jpg?width=800","cap":"할레이바 마츠모토 쉐이브 아이스 현장 분위기"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Holding_famous_Matsumoto_shave_ice.jpg?width=800","cap":"손에 든 마츠모토 레인보우 쉐이브 아이스"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ore_Haleiwa_Hawaii_Oahu_Matsumoto_Shave_Ice_(33673670325).jpg?width=800","cap":"할레이바 마츠모토 쉐이브 아이스 빙수 및 매장"}],"18":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/TED%E2%80%99S_Bakery.jpg?width=800","cap":"테즈 베이커리 시그니처 초콜릿 하우피아 파이"},{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Shrimp-Plate.jpg","cap":"테즈 베이커리 갈릭 쉬림프 플레이트 런치"},{"src":"https://www.tedsbakery.com/wp-content/uploads/2026/11/Bacon-and-Egg-Sandwich.jpg","cap":"테즈 베이커리 베이컨 에그 샌드위치(공식)"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi4Lcj3zBNZn8cr46ZH-6VfMQQ2J7k74UoQZa2qWnoECpOkdTfkAubdmhCaSJAtgmsbcluKKARY52AILta20yd7114Zenvl7YUZv0WncuzA7KYGkSjjAliWY001V4HCI3Rz2MJWiyvul4Qn/w400-h400/ted%2527s-bakery.jpg","cap":"테즈 베이커리 파이·케이크 디저트 모음"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Haupia.jpg?width=800","cap":"하와이 전통 코코넛 푸딩 하우피아"}],"19":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/KUA_AINA.jpg?width=800","cap":"쿠아 아이나 매장 간판 및 분위기"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Haleiwa_sign_(14014199875).jpg?width=800","cap":"할레이바 타운 랜드마크 표지판"},{"src":"https://i0.wp.com/kua-ainahawaii.com/wp-content/uploads/2025/05/50yearsHeader-edited.png?fit=1200%2C400&ssl=1","cap":"할레이바 본점 50주년 공식 배너"}]},"drivingCards":{"0":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_Photo_of_Daniel_K._Inouye_International_Airport.jpg?width=800","cap":"호놀룰루 국제공항(HNL) 항공 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Daniel_K._Inouye_International_Airport_Air_Traffic_Control_Tower_2025.jpg?width=800","cap":"호놀룰루 국제공항(HNL) 관제탑과 Aloha 사인"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Rav4_2020_Advance_Plus_4x4.jpg?width=800","cap":"오아후 렌터카 중형 SUV 대표 차종(Toyota RAV4)"}],"1":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/COSTCO_gas_station.jpg?width=800","cap":"코스트코(Costco) 셀프 주유소 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Costco_SSF_gas_station_2.JPG?width=800","cap":"코스트코 주유소 일방통행 대기 줄"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Costco_Gas_Station_Gasoline_(15948834050).jpg?width=800","cap":"코스트코 주유기 및 주유 구역"}],"2":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rear-facing_infant_car_seat.jpg?width=800","cap":"영유아 후방 장착 카시트 설치 모습"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Child_car_seat.JPG?width=800","cap":"어린이용 카시트"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Interstate_H-1.jpg?width=800","cap":"와이키키 방면 오아후 H-1 고속도로 주행 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/I-H1.svg?width=800","cap":"하와이 주간고속도로 H-1 공식 노선 표지판"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kamehameha_Highway_street_sign_in_Hawaii.jpg?width=800","cap":"하와이 카메하메하 하이웨이 도로 표지판"}],"3":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pali_lookout.jpg?width=800","cap":"누우아누 팔리 전망대(차량 털이 주의 대표 명소)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Lanai_lookout_01.JPG?width=800","cap":"오아후 라나이 전망대 및 해안 도로 주차장 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/The_beach_at_Ala_Moana_Beach_Park_(4522163468).jpg?width=800","cap":"알라모아나 비치 파크 해변과 공원 구역"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Beach_Park,_Magic_Island,_Honolulu.jpg?width=800","cap":"알라모아나 비치 파크 · 매직 아일랜드 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-11_17_06_00_View_east-southeast_from_the_Hyatt_Regency_Waikiki_parking_garage_in_Waikiki,_Honolulu,_Oahu,_Hawaii.jpg?width=800","cap":"와이키키 호텔 주차 타워 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kalakaua_Ave_Waikiki_(7733317606).jpg?width=800","cap":"와이키키 중심가 칼라카우아 애비뉴 도로"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2013.11.01.104926_Parking_sign_Kilauea_Avenue_Hilo_Hawaii.jpg?width=800","cap":"하와이 노상 주차 구역 안내 표지판"}]},"safetyTips":{"0":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Box_jellyfish_(Carybdea_sp.)_(29889242658).jpg?width=800","cap":"수중 박스 해파리(Carybdea) 근접 모습"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Portuguese_Man-O-War_(Physalia_physalis).jpg?width=800","cap":"푸른 부레를 띄운 고깔해파리(NOAA 촬영)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Marinesting1.jpg?width=800","cap":"해변 해파리 출몰 경고 표지판"}],"1":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rip_Current_Warning_Sign.jpg?width=800","cap":"이안류(Rip Current) 위험 경고 표지판"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rip_current_warning_signs_at_Mission_Beach_(cropped).JPG?width=800","cap":"해안선 평행 수영 등 이안류 탈출법 안내판"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Alamoana14.jpg?width=800","cap":"알라모아나 비치 인명구조대 타워"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Beach_Warning_Sign.jpg?width=800","cap":"해변 안전 깃발 색상별 의미 안내 표지판"}],"2":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kapiolani-Medical-Center_exterior.jpg?width=800","cap":"카피올라니 여성·어린이 병원(소아 전문 24시간 응급실) 외관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kapiolani_Neonatal_ICU.jpg?width=800","cap":"카피올라니 병원 신생아·소아 집중치료실"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Longs_Drugs_Waikiki_(49539494766).jpg?width=800","cap":"와이키키 칼라카우아 애비뉴 롱스 드럭스(CVS 약국)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/A_patient_exam_room_at_an_urgent_care_clinic_and_doctor%E2%80%99s_office_in_North_Carolina,_United_States_06.jpg?width=800","cap":"미국 어전트 케어 클리닉 진료실 내부"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/A_hospital_emergency_department_entrance_in_the_United_States.jpg?width=800","cap":"미국 병원 24시간 응급실(Emergency) 입구"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Physical_examination_of_child,_age_15_months.jpeg?width=800","cap":"소아과 청진기 검진 모습"}],"3":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/US_Dollar_banknotes.jpg?width=800","cap":"미국 달러 지폐(현금 결제 및 팁 준비)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/1_United_States_dollar_banknotes_(348734).jpg?width=800","cap":"하우스키핑·밸릿 팁용 미국 1달러 지폐"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Tip-jar.jpg?width=800","cap":"카페·푸드트럭 카운터 팁 저금통(Tip Jar)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800","cap":"맑고 온화한 12월 와이키키 해변과 다이아몬드 헤드"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_sunset.jpg?width=800","cap":"와이키키 해변 석양과 저녁 해안 풍경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Rainbow_-_panoramio.jpg?width=800","cap":"12월 스콜 뒤 와이키키에 뜬 무지개"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cardigan,_sweater.JPG?width=800","cap":"실내 냉방·저녁 바닷바람 대비 얇은 가디건"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Vintage_aloha_shirt.JPG?width=800","cap":"하와이 리조트 복장 대표 알로하 셔츠"}],"4":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hanauma_Bay_(15551370811).jpg?width=800","cap":"하나우마 베이 해변과 스노클링 산호초 만"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chelonia_mydas_Hanauma_Bay_Oahu_Hawaii.jpg?width=800","cap":"하나우마 베이의 하와이 푸른바다거북 호누(3m 거리 유지)"}]}};
  v43MergeGallery(window.TIPS_DATA.restaurants, v43Din.restaurants);
  v43MergeGallery(window.TIPS_DATA.drivingCards, v43Din.drivingCards);
  v43MergeGallery(window.TIPS_DATA.safetyTips, v43Din.safetyTips);
  window.TIPS_DATA.hotelInfo = [{"title":"🏨 2510호 체크인 · 체크아웃 · 엘리베이터 키카드 완전 가이드","badge":"13박 동일 · 24시간 프런트 808-922-0511","emblem":"체크인","hours":"체크인 16:00 / 체크아웃 11:00 (프런트 24시간 상주)","fee":"객실 보증금 $100(신용카드 가승인 · 퇴실 후 자동 해제)","img":"https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg","imgQuery":"Aston Waikiki Sunset Honolulu exterior lobby room","officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu","review":"호텔 경험이나 영어가 전혀 없어도 아래 1→6단계 순서대로 여권과 카드만 내밀면 5분 만에 체크인 완료! 1층 로비는 오픈에어(에어컨 없음)라 체크인 후 바로 2510호로 올라가 쉬세요.","bullets":["📍 주소: 229 Paoakalani Ave, Honolulu, HI 96815 (1층 24시간 프런트: 808-922-0511)","🔑 키 종류 2가지: ① 객실·엘리베이터·6층 공용키(카드 또는 둥근 열쇠고리 Fob) ② 주차장 게이트 카드(별도 발급)","🛎️ 16시 전 일찍 도착하면? 프런트 옆 벨데스크(Bell Desk)에 캐리어 무료 보관 후 쿠히오 비치·점심 식사 가능","🧹 청소·보충: 7박 이상 투숙 시 중간 청소 1회 제공 · 수건/휴지/쓰레기봉투/커피는 언제든 프런트 무료 요청"],"table":{"title":"호텔 초보용 체크인 · 엘리베이터 · 체크아웃 1→5단계 절차표","checkable":false,"headers":["구분","따라하기 순서","영어를 모를 때 보여줄 문장 / 주의"],"rows":[["1. 체크인 도착","1층 프런트(Front Desk)로 가서 여권 + 예약자 신용카드(Visa) + 예약확인서(폰 화면)를 함께 내밀기","\"Check-in please. Room 2510.\" (여권·카드만 주면 직원이 알아서 진행)"],["2. 서명·카드 수령","태블릿/종이에 서명 → ① 객실 키카드(보통 2장) ② 주차 게이트 카드 ③ Wi-Fi 안내지 수령","※ 주차 카드 보증금($100–$150)은 퇴실 시 반납하면 전액 환불 · 분실 시 $200+ 벌금!"],["3. 엘리베이터 탑승","엘리베이터 타기 → 버튼 옆 검은 센서(TAP)에 객실 키카드를 \"삑\" 대고 → 숫자 [25] 누르기","※ 키카드를 먼저 안 대면 25층 버튼에 불이 안 들어옵니다! (38층 건물 · 4대 운행)"],["4. 객실 문 열기","2510호 손잡이 위 검은 센서에 키카드 대기 → 초록불+\"딸깍\" 소리 나면 3초 안에 손잡이 내리기","※ 문이 닫히면 자동 잠금! 잠깐 복도(쓰레기·세탁) 나갈 때도 반드시 키카드 챙기기"],["5. 체크아웃(12/27)","11:00 전까지 ① 방 불·에어컨 끄기 ② 쓰레기 비우기 ③ 객실 키 + 주차 카드 + 비치타월 전부 프런트 반납","\"Check-out please, Room 2510. Here are the keys and parking card.\" (영수증 확인)"]]},"details":["🛎️ [짐 보관 영어 한마디] 12/14 일찍 도착하거나 12/27 체크아웃 후 공항 가기 전: 프런트/벨데스크에 \"Can you store our luggage for a few hours?\" (짐 보관표 Claim Ticket 꼭 챙기기, 찾을 때 캐리어당 $1–$2 팁).","🧻 [수건·휴지·유아침대 요청] 객실 전화기에서 [0]번(Front Desk) 누르거나 1층 프런트에 화면 보여주기: \"Room 2510. Could we get extra towels and toilet paper, please?\" / \"Could we request a Pack 'n Play and an electric kettle?\"","🛗 [엘리베이터 혼잡 피하기] 오전 08:00–10:00(체크아웃·외출 피크)에는 엘리베이터 대기가 3–5분 생길 수 있으므로 유모차 탑승 시 5분 여유 있게 나오세요.","🔇 [정숙 시간] 밤 22:00–오전 09:00은 건물 정숙 시간(Quiet Hours)이며 전 객실·라나이 완전 금연(위반 시 $500+ 벌금)입니다."],"gallery":[{"src":"https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg","cap":"파오아칼라니 애비뉴의 38층 Aston Waikiki Sunset 외관"},{"src":"https://www.captaincookresorts.com/media/upload/buildings/WU/wu_aerialview2.webp","cap":"애스턴 와이키키 선셋 건물 전경 (항공 뷰)"},{"src":"https://astonwaikikisunset.honolulucityhotels.com/data/Images/OriginalPhoto/17749/1774907/1774907814/honolulu-aston-waikiki-sunset-image-2.JPEG","cap":"애스턴 와이키키 선셋 호텔 대표 전경"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiVoxco5J0KvLmpc3IHNx4t7u469lZhM2DkaV-MbeCjhiqmrG0PHT0Ek0aSPZJZXs8IXblmIFiC28iEcu5C0xSALhD8uQigbVtb1r1_BsV88aoQGf7EmzaS8P1ipw6obqXAm4-Fgdx9XTQ/s640/blogger-image-2125491966.jpg","cap":"1층 오픈에어 로비와 24시간 프런트 데스크"},{"src":"https://images.getaroom-cdn.com/image/upload/s--abFrwn5L--/c_limit,e_improve,fl_lossy.immutable_cache,h_940,q_auto:good,w_940/v1789411731/97147a9b2acad0449de48622707fdac86b6def56?_a=BACAEuEv&atc=e7cd1cfa","cap":"애스턴 와이키키 선셋 공식 외관 및 리조트 시설"},{"src":"https://images.trvl-media.com/lodging/1000000/10000/3500/3413/9994e5d0.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","cap":"와이키키 중심가와 가까운 애스턴 와이키키 선셋"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kalakaua_Avenue_(15625051226).jpg?width=800","cap":"도보 5분 거리 와이키키 메인 칼라카우아 애비뉴"}]},{"title":"🅿️ 무료 셀프 주차장(2–5층) 진입 · 주차 · 출차 초보 매뉴얼","badge":"높이 6ft(183cm) · 전면 주차 필수!","emblem":"주차","hours":"24시간 입출차 가능 (체크인 시 게이트 카드 발급)","fee":"투숙객 1대 무료 (게이트 카드 보증금 $100–$150 · 분실 $200+)","img":"https://upload.wikimedia.org/wikipedia/commons/3/36/Mickey_Friends_Parking_Structure_Entrance_2014.JPG","imgQuery":"Aston Waikiki Sunset parking garage entrance Honolulu","mapUrl":"https://www.google.com/maps/search/?api=1&query=229+Paoakalani+Ave+Honolulu+HI+96815","review":"와이키키에서 13박 무료 주차는 엄청난 혜택이지만, 통로가 좁고 \"후면 주차 금지(Do Not Back In)\" 규정이 엄격합니다. 처음 들어가기 전에 아래 5단계만 눈으로 익혀두세요!","bullets":["🚗 무료 주차 구역: 건물 2층–5층 실내 주차장 빈자리(선착순) · Hertz 중형 SUV(RAV4 등) 여유롭게 진입 가능","📏 높이 제한 6ft (183cm): 진입구 위 매달린 노란 바(Height Bar)에 안 닿으면 안전! 대형 SUV·루프랙 불가","🚨 절대 주의 — 전면 주차 필수(\"DO NOT BACK IN\"): 후면 주차하거나 지정 구역 위반 시 $20–$100 벌금 사례!","🔑 주차장→엘리베이터 문: 2–5층 주차장에서 엘리베이터 홀로 들어갈 때 객실 키카드/Fob을 센서(TAP)에 대야 열림"],"table":{"title":"첫 도착부터 출차까지 주차장 1→5단계 따라하기","checkable":false,"headers":["단계","위치 / 행동","초보 실수 방지 팁"],"rows":[["1. 첫 도착(체크인 전)","1층 건물 앞 임시 하차 구역(Loading Zone)에 비상등 켜고 잠시 정차 → 가족·캐리어 내리고 1층 프런트에서 체크인 + 주차 게이트 카드 수령","※ 주차 카드 없이 먼저 주차장에 들어가면 못 들어가거나 일반 요금이 나올 수 있습니다!"],["2. 주차장 진입","파오아칼라니 애비뉴(Paoakalani Ave) 방면 주차장 입구 진입 → 차단기 옆 카드 리더기에 [주차 게이트 카드] 대면 차단바 열림","※ 경사로 커브가 좁고 급하므로 천천히(10km/h 이하) 서행하며 진입"],["3. 빈자리 주차(2–5층)","2–5층 중 빈칸 찾아 반드시 앞머리부터(전면 주차) 흰 선 안에 똑바로 주차","※ \"RESERVED(지정석)\" 표지판 칸·장애인 칸 절대 금지! \"DO NOT BACK IN\" 표지 꼭 준수"],["4. 객실로 이동","2–5층 주차장 벽면 [ELEVATORS] 표지 따라 이동 → 출입문 옆 센서에 [객실 키카드/Fob] 대고 문 열기 → 엘리베이터 타고 25층 이동","※ 5층 주차장 출입구로 나오면 바로 5층 미니마트(Sunset Mini Mart)와 연결됩니다!"],["5. 출차(외출 시)","내려가는 램프(EXIT) 따라 1층 출구 차단기 앞 정차 → 리더기에 [주차 게이트 카드] 대면 차단바 열림","※ 출차 후 좌·우회전 시 보행자(와이키키 관광객)가 많으니 꼭 일시정지 후 출발"]]},"details":["💳 [주차 카드 보관 공식] 주차 게이트 카드는 분실 시 $200–$250의 높은 배상금이 청구됩니다. 차 안 센터콘솔이나 아빠 지갑 한 곳에만 고정 보관하고, 12/27 체크아웃 시 사진 한 장 찍어두고 프런트에 반납하세요.","⛽ [트렁크 물건 보관 금지] 실내 주차장이라도 차 안에 가방·쇼핑백·유모차 등 눈에 보이는 물건은 두지 말고 2510호로 다 올려두는 것이 안전합니다."],"gallery":[{"src":"https://upload.wikimedia.org/wikipedia/commons/3/36/Mickey_Friends_Parking_Structure_Entrance_2014.JPG","cap":"미국 실내 주차타워 진입구 예시(높이 제한 확인)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bank_of_Hawaii_Waikiki_Building_(Waikiki_Galleria_Tower),_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52273406064.jpg?width=800","cap":"와이키키 도심 콘도·주차 포디엄 건물 구조 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-11_17_06_00_View_east-southeast_from_the_Hyatt_Regency_Waikiki_parking_garage_in_Waikiki,_Honolulu,_Oahu,_Hawaii.jpg?width=800","cap":"와이키키 인근 호텔 주차타워 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Rav4_2020_Advance_Plus_4x4.jpg?width=800","cap":"6ft(183cm) 제한을 통과하는 중형 SUV 대표 차종"},{"src":"https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg","cap":"Aston Waikiki Sunset 건물(2–5층이 실내 주차장)"}]},{"title":"🧺 25층 세탁실 · 세탁기 & 건조기 버튼별 완전 설명서","badge":"각 층 엘리베이터 옆 · 동전/앱 결제","emblem":"세탁실","hours":"07:00–21:00 권장 (밤 22시 이후 소음 금지)","fee":"세탁 1회 약 $1.75–$2.50 / 건조 1회 약 $1.75–$2.50","img":"https://upload.wikimedia.org/wikipedia/commons/a/a5/Laundry_room_in_apartment_building.png","imgQuery":"coin operated hotel laundry room washer dryer USA","review":"25층 복도 엘리베이터 근처에 바로 세탁실이 있습니다! 기계 울렁증이 있어도 아래 순서와 영어 버튼 표만 보면서 그대로 누르면 아이 수영복·옷을 1시간 만에 뽀송하게 말릴 수 있어요.","bullets":["📍 위치: 2510호 나와서 25층 엘리베이터 홀 근처 [LAUNDRY] 문 (6–37층 매 층마다 세탁기·건조기 비치)","💰 결제 방법 2가지: ① 25센트 동전(Quarter, 1회 7–10개) ② 기계 앞 QR코드 스캔해 모바일 앱(카드) 결제","🫧 세제: 세탁실 안에 세제가 없으므로 한국에서 챙긴 캡슐 세제(1회 1알) 또는 5층 미니마트·ABC 스토어 소포장 구매","⏱️ 소요 시간: 세탁 약 30–35분 + 건조 약 40–45분 (폰 타이머 맞춰두고 끝나자마자 꺼내기 — 다음 사람 배려!)"],"table":{"title":"영어 몰라도 바로 누르는 세탁기·건조기 버튼 대조표","checkable":false,"headers":["영어 버튼 / 표시","한글 뜻","추천 선택 (가족 여행 기준)"],"rows":[["COLD / WARM / HOT","찬물 / 미지근 / 뜨거운물","기본 [COLD] 또는 [WARM] 선택 (수영복·아이 옷 수축 방지!)"],["NORMAL / COLORS","일반 세탁 / 색깔 옷","평상복·수건·수영복 대부분 [NORMAL] 누르면 OK"],["DELICATES / GENTLE","섬세·약한 세탁","래시가드·아기 얇은 면옷·기능성 의류 추천"],["HEAVY DUTY","강력 세탁","모래·땀 많이 묻은 두꺼운 바지·수건 (시간 약간 더 걸림)"],["INSERT COINS / PAY","동전 넣기 / 결제","동전 슬롯에 25센트(Quarter)를 화면 금액이 $0.00 될 때까지 넣기 (또는 앱 결제)"],["START / PUSH TO START","시작 버튼","문 꼭 닫고 결제 끝나면 초록/파란 [START] 꾹 누르기"],["CLEAN LINT FILTER","먼지 거름망 청소","★ 건조기 쓰기 전 문 안쪽 아래/뒤 망을 빼서 이전 먼지 손으로 떼어내기(화재 예방·잘 마름!)"],["HIGH / MEDIUM / LOW HEAT","건조 온도(고온/중온/저온)","수건·면티는 [MEDIUM], 아이 옷·수영복은 [LOW] (HIGH는 옷 줄어듦 주의!)"]]},"details":["🫧 [세탁기 1→6단계] ① 문 열고 옷 넣기(통의 70%만 — 꽉 채우면 안 빨림!) ② 캡슐 세제는 옷 맨 아래에 넣기(액체/가루는 위칸 `DETERGENT` 칸) ③ 문 \"딸깍\" 닫기 ④ 코스 선택(`WARM` 또는 `COLD` + `NORMAL`) ⑤ 동전 투입 또는 기계 앞 앱 QR 결제 ⑥ `START` 누르고 물 들어오는 소리 확인 → 폰 타이머 32분 설정!","🔥 [건조기 1→6단계] ① 건조기 문 열고 아래쪽 **먼지망(Lint Filter)** 꺼내 먼지 털고 다시 끼우기 ② 젖은 빨래 넣기(건조기 시트 있으면 1장 투척) ③ 문 꽉 닫기 ④ 온도 선택(`MEDIUM` 또는 아이옷 `LOW`) ⑤ 동전 투입 또는 앱 결제 ⑥ `START` 누르고 통 돌아가는지 확인 → 폰 타이머 42분 설정!","🪙 [동전(Quarter) 바꾸는 법] $1·$5·$10 지폐를 들고 1층 프런트나 5층 미니마트에 가서 이 문장 보여주기: \"Could I change this into quarters for the laundry room, please?\"","⚠️ [25층 기계가 사용 중이면?] 24층이나 26층 세탁실도 똑같이 있으니 엘리베이터나 계단으로 한 층만 이동해 쓰면 됩니다! (단, 객실 키카드 꼭 지참!)"],"gallery":[{"src":"https://upload.wikimedia.org/wikipedia/commons/a/a5/Laundry_room_in_apartment_building.png","cap":"미국 콘도 각 층 공용 세탁실(세탁기·건조기) 구조"},{"src":"https://upload.wikimedia.org/wikipedia/commons/0/0f/Dexter_C-Series_T-600_coin-op_washing_machine.jpg","cap":"미국식 코인·모바일 결제 겸용 공용 세탁기"},{"src":"https://upload.wikimedia.org/wikipedia/commons/5/5a/Coin-operated_washing_machines_in_Seven_Dials_Launderette_%26_Dry_Cleaners%2C_Brighton.jpg","cap":"셀프 세탁실 세탁기 조작 패널 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/American_Dryer_Corp._laundromat_dryer.JPG?width=800","cap":"미국식 대형 공용 건조기(사용 전 먼지망 청소 필수)"}]},{"title":"🏖️ 4층 비치타월 대여·반납 & 5층 미니마트 이용 매뉴얼","badge":"타월 무료(분실 $25) · 5층 마트 08–20시","emblem":"타월·마트","hours":"4층 타월 08:00–16:00 (16시 이후 1층 반납) / 5층 마트 08:00–20:00","fee":"비치타월 투숙객 무료 대여 (미반납·분실 장당 $25)","img":"https://upload.wikimedia.org/wikipedia/commons/6/69/Beach_Towels_%2822797900078%29.jpg","imgQuery":"hotel beach towels Waikiki mini mart ABC store","review":"쿠히오 비치·6층 수영장 갈 때 객실 흰 수건 말고 4층에서 크고 두꺼운 비치타월을 무료로 빌려 쓰세요! 5층 미니마트는 급하게 우유·물·세제·간식이 필요할 때 슬리퍼 신고 1분 컷입니다.","bullets":["🏖️ 4층 비치타월 대여: 엘리베이터 [4]층 → Aston Housekeeping 데스크(08:00–16:00)에서 방번호(2510)·수량 적고 무료 수령","🔄 16:00 이후 반납: 4층 문 닫았으면 1층 프런트 데스크에 반납! (반드시 직원이 장부에 \"반납 체크\" 하는 것 확인)","🏪 5층 미니마트(Sunset Mini Mart): 매일 08:00–20:00 운영 — 생수·우유·과자·컵라면·세탁세제·선크림·해변 장난감 판매","🛒 가격 팁: 5층 마트는 비상·소량용으로 최고! 대량 생수·과일은 도보 3분 ABC 스토어나 차로 5분 세이프웨이·코스트코가 저렴"],"table":{"title":"비치타월 대여·교환·반납 & 5층 미니마트 1→5단계","checkable":false,"headers":["이용 단계","어디서 · 어떻게 하나요?","영어 문장 / 주의사항"],"rows":[["1. 비치타월 받기","08:00–16:00 사이 4층(Housekeeping) 방문 → 객실 키 보여주고 필요한 장수(4장) 말하기 → 장부에 방번호(2510)·이름·수량 적고 서명","\"Room 2510. May I have 4 beach towels, please?\" (객실 흰 욕실 수건은 해변 반출 금지!)"],["2. 새 타월로 교환","젖고 모래 묻은 타월을 모래만 툭툭 털어 4층에 반납하면 그 자리에서 바로 새 마른 타월로 무료 교환 가능","\"Can I exchange these for fresh beach towels?\""],["3. 저녁 반납(16시 후)","4층이 닫힌 오후 4시 이후에는 1층 프런트 데스크로 가져가 반납하고 \"2510호 반납 기록\" 확인","\"Returning 4 beach towels for Room 2510.\" (장당 $25 분실 청구 방지!)"],["4. 5층 미니마트 가기","엘리베이터 [5]층 하차 → 로비·주차장 연결 구역의 미니마트 입장 (08:00–20:00)","비치 체어·부기보드·우산 등 해변 용품 대여/판매도 가능"],["5. 마트 결제하기","물건 골라 카운터에 올리면 끝! Visa 신용카드 탭(Tap) 또는 현금 결제 (하와이 세금 4.712% 자동 합산)","※ 미국 마트는 봉투 유료($0.15)이므로 객실 에코백 챙겨 내려가면 편리!"]]},"details":["⚠️ [비치타월 분실 $25 예방 팁] 쿠히오 비치나 6층 수영장에서 놀고 나올 때 4장 모두 챙겼는지 \"하나, 둘, 셋, 넷\" 꼭 세어보세요. 특히 12/27 체크아웃 전날 저녁까지 모두 반납해 두면 퇴실 날 깜빡할 일이 없습니다.","🏖️ [모래 털고 들어오기] 쿠히오 비치에서 돌아올 때 건물 입구나 6층 샤워기에서 발·튜브 모래를 씻고 들어가면 객실 바닥과 세탁기가 훨씬 깨끗합니다."],"gallery":[{"src":"https://upload.wikimedia.org/wikipedia/commons/6/69/Beach_Towels_%2822797900078%29.jpg","cap":"해변·수영장용 대형 비치타월(4층 무료 대여)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/HSY-_Folded_Towels.jpg?width=800","cap":"깨끗하게 접혀 제공되는 호텔 대여 타월"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kuhio_Beach_Park.jpg?width=800","cap":"비치타월 챙겨 도보 5분이면 닿는 쿠히오 비치"},{"src":"https://live.staticflickr.com/7272/7448634238_0872e3f244_o.jpg","cap":"도보 3분 거리의 와이키키 ABC 스토어(대용량/기념품)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Abc_stores_hawaii_honolulu_2012.jpg?width=800","cap":"와이키키 인근 편의점·미니마트 입구 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_Zoo.jpg?width=800","cap":"숙소에서 유모차 도보 7분 거리의 호놀룰루 동물원"}]},{"title":"🔥 6층 무료 가스 BBQ 그릴 1→7단계 안전 점화·굽기 매뉴얼","badge":"예약 불필요 선착순 무료 · 매일 직원 청소","emblem":"BBQ","hours":"매일 09:00–21:00 (17:00–17:30 선점 추천!)","fee":"투숙객 완전 무료 (선착순 이용 · 예약 없음)","img":"https://upload.wikimedia.org/wikipedia/commons/c/c4/Propane_Gas_Grill.jpg","imgQuery":"Aston Waikiki Sunset 6th floor BBQ grill picnic area","review":"미국식 가스 BBQ를 한 번도 안 켜봤어도 걱정 마세요! \"뚜껑부터 활짝 열기 → 가스 열기 → 돌리고 딸깍!\" 이 3가지만 지키면 코스트코 스테이크·새우·소시지를 레스토랑급으로 구워 먹을 수 있습니다.","bullets":["📍 위치: 엘리베이터 [6]층 내려서 야외 수영장 옆 피크닉 테이블 & 바비큐 구역 (무료 · 예약 없이 빈 그릴 사용)","🎒 2510호에서 꼭 챙겨 내려갈 것: 고기·채소 + 집게·가위(주방 비치) + 쿠킹호일(마트 구매) + 키친타월 + 접시 + 쓰레기봉투","🔥 핵심 안전 규칙 #1: 불을 붙이기 전에 **반드시 그릴 뚜껑(LID)을 활짝 열어두세요!** (닫고 가스 열면 펑! 위험)","⏰ 추천 시간: 17:30–19:00은 저녁 피크라 자리가 찰 수 있음 → 17:00쯤 내려가서 굽기 시작하면 석양 보며 여유롭게 식사!"],"table":{"title":"처음 해보는 가스 BBQ 그릴 1→7단계 완벽 순서표","checkable":false,"headers":["단계","따라하기 행동","절대 주의 / 영어 표시"],"rows":[["1단계: 뚜껑 활짝 열기","가장 먼저 그릴 금속 뚜껑(LID)을 끝까지 활짝 열어 고정하기","🚨 뚜껑 닫힌 상태에서 가스 밸브 열기 절대 금지! (가스 고임 폭발 예방)"],["2단계: 가스 타이머 열기","그릴 옆 기둥/벽면의 타이머 다이얼(Gas Timer, 0–60분)을 시계 방향으로 돌려 30–60분에 맞추기","※ 타이머가 0이 되면 가스가 자동 차단됩니다. (없으면 바로 3단계로!)"],["3단계: 불 켜기(점화)","버너 다이얼(Knob) 중 하나를 꾹 누른 채 왼쪽 [HIGH / LITE]로 돌리고, 옆 빨간/검은 [IGNITE / SPARK] 버튼을 \"딸깍딸깍\" 3–5번 누르기","※ 5초 안에 불이 안 붙으면 다이얼을 [OFF]로 돌리고 1분 기다렸다가(가스 빠진 뒤) 다시 시도!"],["4단계: 예열 & 호일 깔기","파란 불꽃 확인 → 3–5분 예열 후 중불([MED])로 줄이기. 마트에서 산 두꺼운 쿠킹호일을 석쇠 위에 깔고 구멍 몇 개 뚫으면 설거지·청소 0!","※ 양념된 갈비·삼겹살은 기름이 떨어져 불이 크게 올라올 수 있으니 반드시 호일 위에서 굽기"],["5단계: 굽기 & 즐기기","뚜껑을 살짝 닫아두면 두꺼운 코스트코 스테이크·옥수수·아스파라거스 속까지 촉촉하게 익음! 옆 피크닉 테이블에서 바로 식사","👶 만 5·2세 아이는 뜨거운 그릴 본체에서 최소 1.5m 떨어져 테이블에 앉아 기다리기"],["6단계: 불 끄기(필수!)","굽기 끝나면 ① 모든 버너 다이얼을 [OFF]로 딱 맞게 돌리기 ② 불꽃이 완전히 꺼졌는지 눈으로 확인 ③ 벽면 가스 타이머도 [OFF/0]으로","🚨 다이얼이 살짝만 덜 닫혀도 가스가 샙니다! 손으로 한 번 더 꽉 잠겼는지 확인"],["7단계: 정리 & 쓰레기","사용한 호일은 식힌 뒤 접어서 옆 대형 쓰레기통에 버리고, 테이블 닦기 (그릴 본체는 호텔 직원이 매일 청소)","※ 파티·과도한 소음 금지, 21:00 전 정리 완료"]]},"details":["🥩 [최고 가성비 추천 조합] 코스트코/돈키호테에서 립아이 스테이크 + 껍질 깐 새우 + 소시지(아이용) + 옥수수 + 파인애플(구워 먹으면 꿀맛!) + 2510호 밥솥에 지은 흰쌀밥을 냄비째 들고 내려가면 $40–$50로 4인 가족 하와이 최고의 만찬 완성!","🔥 [불꽃이 갑자기 커졌을 때(기름 불)] 절대 물을 붓지 마세요! 고기를 불 없는 쪽으로 옮기고 버너를 `LOW`/`OFF`로 줄인 뒤 뚜껑을 닫으면 산소가 차단되어 10초 안에 저절로 꺼집니다.","🧴 [챙기면 신의 한 수] 쿠킹호일(Heavy Duty Aluminum Foil), 일회용 종이접시·젓가락, 물티슈(아이 손 닦기), 쌈장·소금·후추."],"gallery":[{"src":"https://upload.wikimedia.org/wikipedia/commons/c/c4/Propane_Gas_Grill.jpg","cap":"미국 야외 프로판/가스 BBQ 그릴 구조 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Outdoor_cooking_area_with_a_barbecue_grill_and_tables_for_gathering_in_a_backyard_setting.jpg?width=800","cap":"야외 BBQ 그릴과 가족 피크닉 테이블 공간"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Roy_Wilkins_Park_td_(2019-06-21)_049_-_Picnic_Area.jpg?width=800","cap":"여럿이 둘러앉아 식사하는 야외 피크닉 테이블"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rib-Eye-Steak_auf_Grillplatte.jpg?width=800","cap":"그릴 위에서 구워지는 립아이 스테이크"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_Shrimp_Skewers.jpg?width=800","cap":"바비큐 그릴에 구운 마늘 새우 꼬치"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_Corn_(Unsplash).jpg?width=800","cap":"아이들이 좋아하는 달콤한 구운 통옥수수"}]},{"title":"🏊 6층 온수 수영장 · 사우나 · 피트니스 · 테니스 (+ 12월 공사 필독)","badge":"수영장·BBQ 정상 개방 · 화장실 공사 주의!","emblem":"수영장","hours":"수영장·데크 09:00–21:00 / 피트니스 06:00–22:00","fee":"전 시설 투숙객 무료 (객실 키카드 지참 필수)","img":"https://lqezfwqppkvnkrkdmtyi.supabase.co/storage/v1/object/public/photos/SUN/pool-overview.jpg","imgQuery":"Aston Waikiki Sunset 6th floor pool deck sauna tennis","review":"12월에도 따뜻한 온수 야외 수영장이라 바다 바람이 불 때도 아이들과 안전하게 물놀이하기 좋습니다! 단, 2026년 12월 6층 화장실 리노베이션 일정을 미리 알아두면 연아·연석이와 당황할 일이 없어요.","bullets":["🏊 6층 온수 야외 수영장(09:00–21:00): 무료 선베드·파라솔 비치 · 인명구조원(Lifeguard) 없으므로 부모 상시 동반 필수!","🚧 [2026년 12월 중요 공지] 6층 리노베이션이 12월 말까지 평일(월–금) 08:00–17:00 진행 — **수영장·BBQ·데크는 정상 개방!**","🚻 [필독 — 6층 화장실 폐쇄 대비] 공사 기간 중 6층 남·여 화장실/사우나가 폐쇄될 수 있음 → **화장실은 1층 프런트 뒤 로비 화장실 또는 2510호 객실 이용!** (물놀이 전 꼭 다녀오기)","🏋️ 6층 피트니스(06:00–22:00) · 야외 테니스코트 · 호스피탈리티 라운지(Wi-Fi·TV): 출입문에 객실 키카드 터치해 입장"],"table":{"title":"6층 레크리에이션 데크 시설별 이용 규칙 & 아이 안전표","checkable":false,"headers":["시설 (전부 6층)","운영시간 · 입장법","이용 주의사항 & 아이(5·2세) 팁"],"rows":[["야외 온수 수영장","09:00–21:00 (자유 입장, 키카드 지참)","• 인명구조원 없음 → 만 5·2세는 암링/구명조끼 착용 & 어른 팔 닿는 거리 유지\n• 유리병·음식물 물 안 반입 금지, 다이빙 금지"],["6층 화장실 · 사우나","★ 2026년 12월 공사 폐쇄 가능","• 만 5·2세 아이들은 수영장 내려오기 직전 2510호에서 화장실 먼저!\n• 급할 때는 엘리베이터로 1층 프런트 뒤 로비 화장실 이용"],["피트니스 센터","06:00–22:00 (문에 키카드/Fob 터치)","• 운동화 착용 필수 · 안전상 어린이 출입 제한"],["야외 테니스코트","주간–21:00 (조명 완비)","• 라켓·공은 별도 지참 또는 프런트 대여 여부 문의 · 운동화 착용"],["호스피탈리티 라운지","주간 이용 (Wi-Fi · TV · 소파)","• 12/27 체크아웃(11:00) 후 공항 출발 전까지 아이들과 에어컨 아래 잠시 쉬어가기 좋음"]]},"details":["☀️ [12월 수영장 베스트 시간대] 오후 13:30–16:30이 햇살이 가장 따뜻하고 물 밖으로 나왔을 때도 덜 춥습니다. 해 진 뒤(17:45 이후)에는 바람이 서늘하니 4층에서 빌린 비치타월로 바로 감싸주세요.","🚿 [물놀이 후 객실 복귀 규칙] 젖은 수영복 그대로 엘리베이터·복도를 걸으면 바닥이 미끄러워 위험합니다. 비치타월로 물기를 닦고 겉옷(커버업/티셔츠)과 슬리퍼를 신은 뒤 엘리베이터를 타세요.","🛠️ [공사 소음 참고] 공사는 평일 08:00–17:00만 진행되고 주말(토·일)은 미시공입니다. 2510호는 고층(25층)이라 6층 공사 소음 영향이 거의 없습니다."],"gallery":[{"src":"https://lqezfwqppkvnkrkdmtyi.supabase.co/storage/v1/object/public/photos/SUN/pool-overview.jpg","cap":"애스턴 와이키키 선셋 6층 야외 온수 수영장 실제 전경"},{"src":"https://cf.bstatic.com/xdata/images/hotel/max1024x768/911224788.jpg?k=eed73b1f5f5314ca869c40815eac60f78454e9a6fd13cb2e1fb187e162a9cc89&o=","cap":"6층 레크리에이션 데크 수영장과 선베드"},{"src":"https://upload.wikimedia.org/wikipedia/commons/8/80/Swimming_pool_at_Sematan_Palm_Beach_Resort.jpg","cap":"야자수와 야외 리조트 수영장 분위기 참고"},{"src":"https://upload.wikimedia.org/wikipedia/commons/f/fd/Tamminiemi_sauna_interior.jpg","cap":"원목 건식 사우나 내부 참고(공사 개방 여부 현장 확인)"},{"src":"https://upload.wikimedia.org/wikipedia/commons/b/b7/Tennisbana_Varberg.jpg","cap":"야외 하드 테니스 코트 전경 참고"},{"src":"https://upload.wikimedia.org/wikipedia/commons/0/0b/Yuk_Po_Court_Tennis_Court%2C_Spring_Riders%2C_Roundabout_and_Outdoor_Car_Park.jpg","cap":"콘도 단지 야외 테니스장 부감 참고"}]},{"title":"🍳 2510호 풀키친 가전 & 생활(오븐·밥솥·분쇄기·쓰레기·에어컨)","badge":"미국식 가전 초보 매뉴얼 · 라나이 안전","emblem":"키친·생활","hours":"2510호 객실 내 상시 이용","fee":"비품 무료 · 전기포트·Pack 'n Play 프런트 무료 요청","img":"https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/f178d2ad.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","imgQuery":"Aston Waikiki Sunset 1 bedroom full kitchen condo","review":"미국 콘도 주방은 한국과 조금 다른 장치(화씨 오븐, 싱크대 음식물 분쇄기, 복도 쓰레기 슈트, 발코니 에어컨 센서)가 있습니다. 아래 표만 한 번 읽어두면 집처럼 편하게 쓰실 수 있어요!","bullets":["🍚 기본 구비 가전: 풀사이즈 냉장고(냉동고+제빙기), 전기레인지+오븐, 전자레인지, 전기밥솥, 커피메이커, 토스터, 냄비·프라이팬·식기","⚠️ 없는 것: 식기세척기 없음(수세미·주방세제 소량 준비 추천), 전기포트는 프런트 무료 요청","❄️ [에어컨이 갑자기 꺼졌다면?] 라나이(발코니) 미닫이문 센서가 열려 있으면 중앙 에어컨이 자동 차단! 문을 끝까지 \"찰칵\" 닫고 잠그면 다시 작동","🗑️ [쓰레기 버리는 법] 25층 복도 엘리베이터 근처 [TRASH] 문 열고 은색 슈트 손잡이 당겨 묶은 봉투만 쏙 떨어뜨리면 끝! (병·박스 금지)"],"table":{"title":"미국 콘도 주방 가전 · 분쇄기 · 금고 초보 사용법","checkable":false,"headers":["기기 / 장치","버튼 & 사용 순서","초보 주의사항"],"rows":[["전기레인지 · 오븐\n(Stove / Oven)","• 상판: 다이얼 누르고 돌리면 가열(화력 1–10 / HI)\n• 오븐: [BAKE] → 화씨 온도(℉) → [START]\n  (350℉=175℃ / 400℉=205℃ / 425℉=220℃)","• 끄고 나서도 상판이 뜨거우니 \"HOT SURFACE\" 불 꺼질 때까지 아이 손 주의!\n• 요리 시 환풍기(FAN) 꼭 켜기(화재경보기 울림 방지)"],["음식물 분쇄기\n(Garbage Disposal)","① 수도꼭지 **찬물** 틀기 → ② 싱크대 옆 벽 스위치 켜기(\"드르륵\" 소리) → ③ 작은 음식 찌꺼기 흘려보내기 → ④ 소리 맑아지면 스위치 끄고 물 5초 더 틀기","🚨 절대 넣지 말 것: 뼈, 과일 껍질(바나나·망고·파인애플), 달걀 껍데기, 섬유질 채소, 기름! (고장·막힘 원인 → 일반 쓰레기로)"],["전기밥솥\n(Rice Cooker)","쌀 씻고 물 맞춘 뒤 레버를 아래([COOK])로 내리면 취사 시작 → 다 되면 자동으로 [WARM](보온)으로 올라감","• 한국 밥솥과 원리 동일! 다 되면 10분 뜸 들인 뒤 코드 뽑기"],["복도 쓰레기 슈트\n(Trash Chute)","25층 복도 [TRASH] 실 문 열기 → 쓰레기봉투 입구 꽉 묶기 → 벽면 금속 문(Chute) 손잡이 당겨 봉투 넣고 문 닫기","• 유리병·피자박스·큰 상자는 슈트가 막히므로 슈트 옆 바닥에 두거나 1층 분리수거함 이용"],["객실 금고\n(In-Room Safe)","• 잠그기: 여권·현금 넣고 문 닫기 → 원하는 숫자 4자리 입력 → [#] 또는 [LOCK] 버튼\n• 열기: 설정한 4자리 입력 (자동 열림)","• 체크아웃 전 반드시 금고 안 여권·지갑 비우고 문 열어두기!"]]},"details":["🔒 [25층 고층 라나이 아이 안전] 25층은 매우 높으므로 라나이(발코니) 문 위쪽 보조 잠금장치까지 항상 걸어두고, 만 5·2세 아이가 혼자 나가거나 의자 위에 절대 올라가지 않도록 주의하세요.","🔌 [콘센트 & 전압] 미국은 110V(11자 돼지코 어댑터 필요). 스마트폰·노트북 충전기(100–240V 프리볼트)는 11자 변환 플러그만 끼워 바로 사용 가능합니다. (한국 고출력 드라이기/고데기는 사용 불가 — 객실 드라이기 비치!)"],"gallery":[{"src":"https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/f178d2ad.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","cap":"전자레인지·오븐·싱크대·커피메이커가 구비된 풀키친"},{"src":"https://pictures.escapia.com/CaptCook/259300/5695270424.jpg","cap":"와이키키 선셋 25층(2514호) 실제 라나이·다이아몬드 헤드 전망"},{"src":"https://a0.muscache.com/im/pictures/09f2b1e7-24d2-440d-b887-925bfee79e7d.jpg?im_w=720","cap":"와이키키 선셋 1-Bedroom 콘도 거실·식탁 실내"},{"src":"https://a0.muscache.com/im/pictures/ae6fad98-6c13-4f2d-9c49-50789a395440.jpg?im_w=720","cap":"와이키키 선셋 고층 리모델링 콘도 실내 및 전망"},{"src":"https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/386a6132.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","cap":"소파베드와 식탁이 있는 1-Bedroom 거실"},{"src":"https://upload.wikimedia.org/wikipedia/commons/6/62/Apartment_Kitchen_with_Sink_and_Oven.jpg","cap":"미국식 콘도 풀키친(싱크대·오븐·스토브·전자레인지) 구조"},{"src":"https://www.nz.kayak.com/rimg/himg/bc/30/d0/ice-35536-0fd056-839033.jpg?width=836&height=607&crop=true","cap":"아침 커피와 간식을 즐기기 좋은 프라이빗 라나이"},{"src":"https://cf.bstatic.com/xdata/images/hotel/max1024x768/903261274.jpg?k=ec2e29196e668a3c62eb6ecf281a5ed94c175cd2d804f12c2c1b0397f6cda320&o=","cap":"아일랜드 바와 넓은 주방·거실 동선"}]},{"title":"🎟️ 어메니티 피($35+세금) 무료 입장 혜택 (비숍·HoMA)","badge":"4인 가족 약 $85–$95 바로 절약!","emblem":"무료혜택","hours":"투숙 기간 중 객실 키 제시 시 적용","fee":"어메니티 피 $35+세금(약 $41.55/박) 포함 혜택","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_exterior.jpg?width=800","imgQuery":"Bishop Museum Honolulu Museum of Art Aston Waikiki Sunset","review":"어메니티 피에 포함된 비숍 박물관과 호놀룰루 미술관 무료 입장 혜택만 챙겨도 4인 가족 기준 약 $85–$95를 바로 아낄 수 있습니다! 매표소에서 객실 키만 보여주면 끝!","bullets":["🏛️ 비숍 박물관(Bishop Museum): 객실 키 제시 시 **성인 1인 + 만 17세 미만 자녀 전원 무료** (성인 1명분만 결제!)","🎨 호놀룰루 미술관(HoMA): 객실 키 제시 시 **성인 1인 + 만 18세 미만 자녀 전원 무료** (성인 1명분만 결제!)","📶 기타 포함 혜택: 객실 Wi-Fi, 4층 비치/풀 타월, 객실 금고, 커피·티 패킷 보충, 시내 전화, 체크인 쉘 레이","📅 휴관일 주의: 비숍 박물관 12/24–25 휴관 / 호놀룰루 미술관 매주 월·화요일 및 12/25 휴관"],"table":{"title":"무료 입장 혜택 1→4단계 현장 사용법","checkable":false,"headers":["단계","어떻게 쓰나요?","영어를 모를 때 보여줄 문장"],"rows":[["1. 체크인 시 확인","1층 프런트 체크인할 때 \"박물관 무료 입장은 객실 키만 보여주면 되나요?\" 확인","\"Do we just show our room key for free admission to Bishop Museum and HoMA?\""],["2. 출발 시 지참","Aston Waikiki Sunset 객실 키카드(또는 키 홀더) + 여권/신분증 챙겨 출발","※ 키카드 겉면에 호텔 이름이 안 적혀 있으면 체크인 키 종이 케이스도 함께 지참!"],["3. 매표소 제시","박물관/미술관 매표소(Ticket Counter)에서 키카드 보여주며 성인 2명 + 아이 2명(5·2세)이라고 말하기","\"We are staying at Aston Waikiki Sunset. Free admission for 1 adult and kids, please.\""],["4. 절약 확인","성인 1인 + 자녀 2인 무료 적용 → 나머지 성인 1인 입장권만 카드 결제!","비숍(약 $60–$70 절약) + HoMA($25 절약) = 총 $85–$95 절약!"]]},"details":["🦕 [비숍 박물관 아이 추천] 하와이안 홀(거대 향유고래 모형) + 사이언스 어드벤처 센터(화산 용암 분출 체험) + 플라네타리움 별자리 쇼까지 만 5세 연석이가 정말 좋아하는 실내 명소라 비 오는 날·오후 일정에 최고입니다.","🌿 [호놀룰루 미술관 아이 추천] 야외 중정(Courtyard) 정원과 분수대가 예쁘고 한적해 유모차로 천천히 산책하기 좋습니다."],"gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_exterior.jpg?width=800","cap":"숙소 키로 무료 혜택 받는 비숍 박물관 본관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_-_Hawaiian_Hall_(22471241648).jpg?width=800","cap":"비숍 박물관 하와이안 홀 거대 향유고래 전시"},{"src":"https://live.staticflickr.com/5628/22268425673_bb373f0b11_o.jpg","cap":"비숍 박물관 하와이안 홀 3층 목조 갤러리 전경"},{"src":"https://upload.wikimedia.org/wikipedia/commons/9/91/Hawaiian_Hall_-_heiau_recreation_in_miniature.jpg","cap":"비숍 박물관 하와이안 홀 헤이아우 미니어처 전시"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_Planetarium_(22701536840).jpg?width=800","cap":"비숍 박물관 플라네타리움 지구 영상 구체"},{"src":"https://upload.wikimedia.org/wikipedia/commons/4/47/Richard_T._Mamiya_Science_Adventure_Center_interior.jpg","cap":"비숍 박물관 사이언스 어드벤처 센터(어린이 체험관)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_Museum_of_Art_-_entrance_veranda.JPG?width=800","cap":"숙소 키로 무료 혜택 받는 호놀룰루 미술관 입구"},{"src":"https://upload.wikimedia.org/wikipedia/commons/1/12/Rain_at_the_Honolulu_Museum_of_Art.jpg","cap":"호놀룰루 미술관 고요한 중정(Courtyard) 풍경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Fountain_in_Honolulu_Museum_of_Art_designed_by_John_Hara,_c._1973.JPG?width=800","cap":"호놀룰루 미술관 중정 분수대"}]}];
// === V43_PATCH_END ===
})();
