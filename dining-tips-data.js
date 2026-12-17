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
      title: '마루가메 우동 와이키키',
      "nearBase": true, genre: '우동·면', highchair: true, takeout: true, parking: false,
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
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marugame_Seimen_Curry_Udon_and_inari.jpg?width=800', cap: '마루가메 우동 와이키키점 우동·튀김 한 상' },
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
      title: '듀크스 와이키키 (Duke\'s)', genre: '씨푸드·새우', highchair: true, takeout: false, parking: false,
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
      fee: '1인 $20–$35 (화 15시 이후 키즈 밀 무료!)',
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
      title: '니코스 피어 38 (Nico\'s)', genre: '씨푸드·새우', highchair: true, takeout: true, parking: true,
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
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Blueberry_scones.jpg?width=800', cap: '다이아몬드 헤드 마켓 공식 대표 이미지' },
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/L%26L_Hawaiian_BBQ_beef_curry_meal.JPG?width=800', cap: '공식 런치 & 디너 그릴 메뉴' }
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
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Breakfast_Pancakes_with_maple_syrup_%26_bacon_(15544231734).jpg?width=800', cap: '바나나 마카다미아넛 팬케이크 클로즈업' },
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
      fee: '1인 $5–$8 (스몰 약 $4 · 아이스크림·연유 추가)',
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
      title: '테즈 베이커리 (Ted\'s Bakery)', genre: '베이커리·디저트', highchair: false, takeout: true, parking: true,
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
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Avocado_bacon_cheeseburger_and_pineapple_smoothie.jpg?width=800', cap: '할레이바 본점 외관과 시그니처 버거' },
        { src: 'https://www.burgerdudes.se/wp-content/uploads/2015/04/kuna_aina_small.jpg', cap: '달콤한 구운 파인애플이 들어간 파인애플 버거' },
        { src: 'https://aloalotravel.com/en/wp-content/uploads/2025/12/hamburger-1-600x338.jpg', cap: '하와이 대표 수제 버거(쿠아 아이나)' }
      ]
    }
  ,
    {
        "area": "와이키키·카파훌루",
        "title": "블루 워터 슈림프 & 씨푸드 (힐튼 레인보우 바자)",
        "genre": "씨푸드·새우",
        "nearBase": true,
        "highchair": false,
        "takeout": true,
        "parking": false,
        "badge": "힐튼 학회장 바로 내부 · 노팁 가성비 갈릭 쉬림프·포케",
        "hours": "매일 09:00–22:00 (예약 불필요 · 카운터 주문)",
        "fee": "갈릭 쉬림프 플레이트 약 $18–$21 · 아히 포케·피시 타코 약 $17–$22 (노팁 카운터)",
        "familyCost": "4인 가족 점심 약 $40–$55 (플레이트 2개 + 음료 쉐어 · 팁 부담 없음)",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Butter_Garlic_Shrimp_%28with_rice%29%2C_Haleiwa%2C_Hawaii.jpg/960px-Butter_Garlic_Shrimp_%28with_rice%29%2C_Haleiwa%2C_Hawaii.jpg",
        "imgQuery": "Blue Water Shrimp Seafood Hilton Hawaiian Village garlic shrimp",
        "officialUrl": "https://www.bluewatershrimphi.com/",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Blue+Water+Shrimp+Seafood+Hilton+Hawaiian+Village+2005+Kalia+Rd+Honolulu",
        "review": "힐튼 하와이안 빌리지 내 레인보우 바자 1층에 자리한 로컬 씨푸드 전문점입니다. 학회 세션 사이 아빠가 5분 만에 나와서 갈릭 쉬림프·아히 포케를 팁 부담 없이 가볍게 먹거나, 듀크 라군으로 나온 가족과 합류해 피크닉 점심을 즐기기 최고입니다.",
        "bullets": [
            "📍 위치: 2005 Kalia Rd (힐튼 하와이안 빌리지 레인보우 바자 내 · 학회장 도보 2분 · 라군 도보 3분)",
            "🍤 추천 메뉴: 마일드 갈릭 쉬림프 플레이트(밥·샐러드 포함) · 시어드 아히 포케 · 피시 앤 칩스(아이 최애)",
            "💡 학회 점심 팁: 풀서비스 레스토랑(트로픽스) 대비 대기 짧고 팁 20% 부담 없어 점심 1시간 브레이크에 딱 맞습니다",
            "👶 아이 팁: 매운 스파이시 대신 'Mild Garlic(마일드 갈릭)' 또는 'Fish & Chips'를 고르면 만 5세·2세도 잘 먹습니다"
        ],
        "details": [
            "전화: (808) 955-5400 · 예약 불필요, 카운터 주문 후 야외 테이블 식사 또는 라군·객실 포장 가능.",
            "힐튼 내 다른 식당 대비 가격이 합리적이며, 비투숙객도 레인보우 바자 야외 좌석을 자유롭게 이용할 수 있습니다."
        ],
        "phrasePacks": [
            "restaurant_family"
        ],
        "gallery": [
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Butter_Garlic_Shrimp_%28with_rice%29%2C_Haleiwa%2C_Hawaii.jpg/960px-Butter_Garlic_Shrimp_%28with_rice%29%2C_Haleiwa%2C_Hawaii.jpg",
                "cap": "버터 갈릭 쉬림프 & 라이스 플레이트 (대표 메뉴)"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Hilton_Hawaiian_Village.jpg/960px-Hilton_Hawaiian_Village.jpg",
                "cap": "힐튼 하와이안 빌리지 단지 내 레인보우 바자 입점"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Ahi_poke_%28poh-kay%29.jpg/960px-Ahi_poke_%28poh-kay%29.jpg",
                "cap": "신선한 하와이안 스타일 아히 포케"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Hilton_Hawaiian_Village_Waikiki_Beach_Resort%2C_Honolulu%2C_United_States_%28Unsplash%29.jpg/960px-Hilton_Hawaiian_Village_Waikiki_Beach_Resort%2C_Honolulu%2C_United_States_%28Unsplash%29.jpg",
                "cap": "포장 후 바로 앞 듀크 라군 그늘에서 피크닉 점심 가능"
            }
        ]
    },
    {
        "area": "와이키키·카파훌루",
        "title": "미 바비큐 (Me Bar-B-Que · 와이키키 숙소 도보 5분)",
        "genre": "고기·플레이트",
        "nearBase": true,
        "highchair": false,
        "takeout": true,
        "parking": false,
        "badge": "숙소 도보 5분 · 로컬 전설 가성비 한식 BBQ 플레이트 런치",
        "hours": "월–토 08:00–21:00 (일요일 휴무)",
        "fee": "미니 플레이트 약 $13–$15 · 레귤러 갈비·BBQ 치킨 플레이트 약 $16–$20 (반찬 4종 포함)",
        "familyCost": "4인 가족 한 끼 약 $35–$48 (레귤러 2개 + 미니 1개 포장 시 양 엄청 푸짐)",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Korean_BBQ-LA_Galbi-01.jpg/960px-Korean_BBQ-LA_Galbi-01.jpg",
        "imgQuery": "Me Bar-B-Que Waikiki Korean BBQ plate lunch kalbi",
        "officialUrl": "https://nateeatshawaii.com/food-map/me-bar-b-que",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Me+Bar-B-Que+2427+Kuhio+Ave+Honolulu",
        "review": "숙소(애스턴 와이키키 선셋)에서 걸어서 5분, 무수비 카페 이야스메 바로 옆에 있는 로컬 한식 플레이트 런치 맛집입니다. 달콤 짭짤한 LA 갈비·BBQ 치킨에 흰쌀밥과 반찬 4가지를 수북이 담아줘 한식이 그리울 때 2510호 포장용으로 최고입니다.",
        "bullets": [
            "📍 위치: 2427 Kūhiō Ave (애스턴 와이키키 선셋 도보 5분 · 이야스메 바로 옆 · 일요일 휴무 주의)",
            "🥩 추천 메뉴: BBQ Chicken(아이들 최애) · Kalbi(LA 갈비) · Meat Jun(고기전 · 하와이 로컬 별미) · Bibimbap",
            "💡 가성비 팁: 레귤러 플레이트 양이 한국 기준 1.5인분 이상이라 4인 가족은 레귤러 2개만 포장해도 충분합니다",
            "👶 아이 팁: 간장 양념 고기전(Meat Jun)과 BBQ 치킨은 안 맵고 부드러워 만 5세·2세가 밥 한 공기 뚝딱합니다"
        ],
        "details": [
            "전화: (808) 926-9717 · 카운터 주문 후 야외 테이블 이용 또는 숙소 2510호 포장 추천 (노팁).",
            "반찬 4종을 쇼케이스에서 직접 고를 수 있어 아이용으로 잡채·어묵·감자샐러드·콩나물을 담기 좋습니다."
        ],
        "phrasePacks": [
            "restaurant_family"
        ],
        "gallery": [
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Korean_BBQ-LA_Galbi-01.jpg/960px-Korean_BBQ-LA_Galbi-01.jpg",
                "cap": "달콤 짭짤한 LA 갈비 플레이트 (시그니처)"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg",
                "cap": "아이들이 좋아하는 안 매운 BBQ 치킨 & 라이스"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Bibimbap_6.jpg/960px-Bibimbap_6.jpg",
                "cap": "채소 듬뿍 비빔밥 메뉴도 주문 가능"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Korean_BBQ-Galbi-01.jpg/960px-Korean_BBQ-Galbi-01.jpg",
                "cap": "숙소 도보 5분 쿠히오 애비뉴 라인 · 2510호 저녁 포장 최적"
            }
        ]
    },
    {
        "area": "와이키키·카파훌루",
        "title": "베어풋 비치 카페 (Barefoot Beach Cafe · 퀸즈 서프 비치)",
        "genre": "고기·플레이트",
        "nearBase": true,
        "highchair": false,
        "takeout": true,
        "parking": false,
        "badge": "숙소 도보 7분 · 오션프론트 가성비 로코모코·버거·타코",
        "hours": "매일 08:00–20:30 (아침·점심·선셋 저녁)",
        "fee": "로코모코·버거·피시 타코 약 $15–$20 · 키즈 메뉴·스무디 완비 (노팁 카운터)",
        "familyCost": "4인 가족 점심 약 $40–$55 (바다 바로 앞 피크닉 테이블 · 팁 부담 적음)",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Queen%27s_surf_beach_-_panoramio.jpg/960px-Queen%27s_surf_beach_-_panoramio.jpg",
        "imgQuery": "Barefoot Beach Cafe Queens Surf Beach Waikiki loco moco",
        "officialUrl": "https://www.barefootbeachcafe.com/",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Barefoot+Beach+Cafe+2699+Kalakaua+Ave+Honolulu",
        "review": "숙소에서 남쪽 카피올라니 공원 방향으로 도보 7분, 퀸즈 서프 비치 모래사장 바로 앞에 있는 오픈에어 비치 카페입니다. 호텔 레스토랑 절반 가격으로 바다와 다이아몬드 헤드를 보며 로코모코·버거·피시 타코를 편하게 먹을 수 있습니다.",
        "bullets": [
            "📍 위치: 2699 Kalākaua Ave (퀸즈 서프 비치 바로 앞 · 애스턴 선셋 도보 7분 · 호놀룰루 동물원 도보 3분)",
            "🍔 추천 메뉴: 하와이안 로코모코 · 클래식 치즈버거 & 프라이 · 마히마히 피시 타코 · 트로피컬 스무디",
            "🏖️ 동선 꿀팁: 학회 기간 엄마·아이들이 쿠히오 비치나 동물원·아쿠아리움 갔다가 유모차 끌고 가볍게 점심 먹기 딱!",
            "🌅 저녁 보너스: 금요일 저녁에는 로컬 라이브 음악과 함께 퀸즈 비치 석양을 무료로 감상할 수 있습니다"
        ],
        "details": [
            "전화: (808) 924-2233 · 야외 피크닉 테이블 좌석이라 유모차 그대로 옆에 세워두고 아이들이 모래놀이하다 먹기 좋습니다.",
            "수영복 차림(물기 제거 후 겉옷 착용)으로도 눈치 보지 않고 편하게 이용할 수 있는 진짜 로컬 비치 카페입니다."
        ],
        "phrasePacks": [
            "restaurant_family"
        ],
        "gallery": [
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Queen%27s_surf_beach_-_panoramio.jpg/960px-Queen%27s_surf_beach_-_panoramio.jpg",
                "cap": "카페 바로 앞 퀸즈 서프 비치 오션프론트 뷰"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Homestyle_Hawaiian_loco_moco_-_1.jpg/960px-Homestyle_Hawaiian_loco_moco_-_1.jpg",
                "cap": "하와이 대표 가성비 점심 로코모코 플레이트"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Lahaina_Lunch_-_Burger_%26_fries.jpg/960px-Lahaina_Lunch_-_Burger_%26_fries.jpg",
                "cap": "아이들과 함께 먹기 좋은 수제 버거 & 감자튀김"
            },
            {
                "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Sunset_from_Queen%27s_surf_beach._%284550547618%29.jpg/960px-Sunset_from_Queen%27s_surf_beach._%284550547618%29.jpg",
                "cap": "퀸즈 서프 비치에서 바라보는 와이키키 석양"
            }
        ]
    }
];

  // =========================================================================
  // 2. 운전 탭 — Hertz·주유·카시트·교통법규·주차 안전 (풍부한 가이드 + 사진)
  // =========================================================================
  window.TIPS_DATA.drivingCards = [
    {
      title: '🚗 Hertz HNL CONRAC 픽업·반납 완벽 가이드',
      badge: 'Gold Plus Rewards · 예약번호 L753EEB8316 · 12/14–12/27',
      hours: 'Hertz HNL 매일 05:30–23:59 (808-837-7100)',
      fee: 'Midsize SUV · 배우자 무료 추가 운전자 · 29분 유예',
      img: 'https://airports.hawaii.gov/hnl/wp-content/uploads/sites/6/2017/03/CAR-RENTAL-SHUTTLE-01.jpg',
      imgQuery: 'Honolulu HNL Airport CONRAC Hertz rental car center',
      officialUrl: 'https://www.hertz.com/us/en/location/unitedstates/hawaii/honolulu/hnlt11',
      mapUrl: M + 'Hertz+Car+Rental+300+Rodgers+Blvd+Honolulu',
      review: '대한항공 KE051(12/14 11:10 도착) 수하물 수취 후 CONRAC 2층에서 픽업하고, 12/27 KE052(14:25 출발) 전 11:00 반납하는 핵심 동선입니다.',
      bullets: [
        '🎫 예약번호: L753EEB8316 (Hertz Midsize SUV · HNL CONRAC 픽업)',
        '📍 위치: HNL 통합 렌터카 센터 CONRAC (300 Rodgers Blvd, Honolulu, HI 96819)',
        '🚌 국제선 도착(Baggage Claims 16–18): 청색·백색 연석(Blue & White Curb) 렌터카 셔틀(04–24시) 탑승 → CONRAC 2층',
        '⏱️ 반납 29분 유예: 30분 초과 시 시간당 추가 요금 (선택 보험은 유예 없이 1일 추가 과금 주의!)',
        '👨‍👩‍👧‍👦 Gold Plus Rewards 배우자 무료 추가 운전자 등록 (운전면허증·여권·국제면허증 지참)'
      ],
      details: [
        '픽업 체크리스트: 차량 외관·유리·타이어 스크래치를 스마트폰 영상으로 360도 촬영해 두고, 연료 게이지(Full)와 계기판 주행거리를 사진으로 남기세요.',
        '숙소 차고 높이 확인: Aston Waikiki Sunset 주차장 높이 제한이 6ft(183cm)이므로 픽업 시 Midsize SUV가 과도하게 높은 대형 트럭/풀사이즈 SUV로 무료 업그레이드되지 않도록 차고를 확인하세요.',
        '출국일 반납(12/27 11:00): HNL 공항은 국제선 출발 2시간 전 도착 + 렌터카 반납·셔틀 이동 최소 30분 여유를 권장합니다. KE052(14:25) 기준 11:00 반납은 아주 넉넉합니다.',
        '필수 서류: 예약자 실물 신용카드, 한국 운전면허증, 국제운전면허증(IDP), 여권, Hertz 예약 확인서(L753EEB8316).'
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
    { place: '알라와이 소형 보트 하버 (힐튼 도보 5분)', fee: '무료 6시간 / $1/시간', note: '듀크 라군 앞 300면 무료(04:30–22:30·6시간) / 329면 $1/시간(24h·카드/QR). MR TOW 즉시 견인($165) 주의', url: M + 'Ala+Wai+Small+Boat+Harbor+Parking+Honolulu' },
    { place: '매직 아일랜드 · 알라모아나 비치 파크', fee: '무료 (약 950면)', note: '04:00–22:00 공원 이용객 무료 · Atkinson Dr 진입(힐튼 도보 19–21분) · 22시 이후 견인 및 차내 귀중품 주의', url: M + 'Magic+Island+Parking+Lot+Honolulu' },
    { place: '알라모아나 센터 (쇼핑객 전용)', fee: '쇼핑객 무료 (10시 개장)', note: '⚠️ 비쇼핑객·오전 10시 전 외부 이동 시 LPR 단속(벌금 최대 $150) 주의 — 공원·해변은 매직 아일랜드 이용', url: M + 'Ala+Moana+Center+Honolulu' },
    { place: '와일라나 주차장 (Wailana Garage · 힐튼 도보 3분)', fee: '주간 $20 정액 / $4/시간', note: '08:00–17:00 $20 정액(24시간 $45) · 알라와이 만차·우천 시 최강 실내 백업', url: M + '1860+Ala+Moana+Blvd+Honolulu' },
    { place: '알라와이 블러바드 운하변 노상', fee: '무료 (운하 측)', note: '⚠️ 월·금 08:30–11:30 도로청소 즉시 견인($200+) — 금요일 오전 절대 주차 금지!', url: M + 'Ala+Wai+Blvd+Honolulu' },
    { place: '하와이 컨벤션 센터 (장기 폐쇄)', fee: '이용 불가 (2026–2028)', note: '2026.01.05–2028년 초 리노베이션으로 평일 주차장 전면 폐쇄', url: M + 'Hawaii+Convention+Center+Honolulu' },
    { place: '호놀룰루 동물원 / 쿠히오 비치', fee: '$1.50 / 시간', note: '최대 4시간 · Kapahulu Ave 진입 (숙소 도보 7분이라 도보 추천)', url: M + 'Honolulu+Zoo+Parking+Lot' },
    { place: '와이키키 셸 (카피올라니 공원)', fee: '무료', note: 'Monsarrat Ave 맞은편 · 공원·동물원·카이마나 비치 이용 시 유용', url: M + 'Waikiki+Shell+Parking+Honolulu' },
    { place: '비숍 박물관 (Bishop Museum)', fee: '$10 / 일', note: '선착순 · 주차장 내 QR 코드 모바일 결제', url: M + 'Bishop+Museum+Honolulu' },
    { place: '호놀룰루 미술관 (HoMA)', fee: '$3/시간 (최대 $8)', note: '1111 Victoria St 아트스쿨 주차장 · 카드 전용 (발리데이션 확인)', url: M + 'Honolulu+Museum+of+Art+Parking+1111+Victoria+St' },
    { place: '로열 하와이안 센터', fee: '1시간 무료(조건부)', note: '$25 이상 구매 밸리데이션 시 1시간 무료 + 2·3시간째 각 $3 (카드 전용)', url: M + 'Royal+Hawaiian+Center+Parking+Garage' },
    { place: '힐튼 하와이안 빌리지', fee: '셀프 $72.25+세금 (행사 $15 확인)', note: 'IEEE CDC 밸리데이션($15) 확인 · 미제공 시 알라와이 보트하버($0/$1/h) 또는 와일라나($20) 권장 (할레코아 일반 $100 비추천)', url: M + 'Hilton+Hawaiian+Village+Honolulu' },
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
        '🌙 Aloha Urgent Care (와이키키 심야): 2330 Kalākaua Ave #202 · –23:00(일 휴무) · 808-342-6305',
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
      mapUrl: M + 'Hanauma+Bay+Nature+Preserve+Honolulu',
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
  window.TIPS_DATA.hotelInfo = [{"cat":"checkin","title":"🏨 2510호 체크인 · 층별 구조(1–6층) · 엘리베이터 키카드","badge":"3중 교차검증 · 24시간 프런트 808-922-0511","emblem":"체크인","hours":"체크인 16:00 / 체크아웃 11:00 (24시간 프런트)","fee":"객실 보증금 $100(신용카드 가승인) · 어메니티 피 $35+세금($41.55/박)","img":"https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg","imgQuery":"Aston Waikiki Sunset Honolulu exterior lobby room","officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu","review":"1층부터 5층까지 주차장과 건물 시설(로비·관리사무소·타월·미니마트)이 엘리베이터 홀을 중심으로 공존하는 복합 포디엄 구조입니다. 아래 층별 배치표와 체크인 순서만 보면 초보도 5분 만에 적응합니다!","bullets":["🏢 1–6층 실제 층별 구조(AOAO 공식 확인): 1층 로비·프런트·주차장1층 / 2층 주차장 / 3층 주차장·AOAO 관리사무소 / 4층 주차장·하우스키핑(타월 교환) / 5층 주차장·Sunset Mini Mart / 6층 수영장·BBQ·피트니스·라운지","🔑 키 2종류: ① 객실·엘리베이터·공용문용 키카드(또는 Fob) ② 주차장 게이트 카드(체크인 시 보증금 $100 별도 발급)","🛎️ 16시 전 도착 시: 1층 벨데스크에 캐리어 보관 후 쿠히오 비치·점심 식사 가능 (로비는 오픈에어·에어컨 없음)","🧹 중간 청소(공식 규정): 7박 이상 투숙 시 중간 청소 1회 제공 · 수건/휴지/커피는 프런트에 언제든 무료 요청"],"table":{"title":"호텔 초보용 체크인 · 엘리베이터 · 체크아웃 1→5단계","checkable":false,"headers":["단계","따라하기 순서","영어를 모를 때 보여줄 문장 / 주의"],"rows":[["1. 체크인 도착","차량은 먼저 1층 정문 앞 잠시 정차 → 1층 프런트(Front Desk)에서 여권 + 예약자 Visa 카드 + 예약확인서 제시","\"Check-in please. Room 2510.\" (※ 주차 게이트 카드 받기 전 주차장 먼저 진입 금지!)"],["2. 키·카드 수령","서명 후 ① 객실 키카드 ② 주차 게이트 카드(보증금 $100 환불 가능) ③ Wi-Fi·타월 안내 확인","\"Where do we get beach towels? 1st floor or 4th floor?\" (체크인 시 타월 데스크 꼭 확인!)"],["3. 엘리베이터 탑승","엘리베이터 안 버튼 옆 검은 센서(TAP)에 객실 키카드를 대고 → 숫자 [25] 누르기","※ 2–5층 주차장에서 엘리베이터 홀로 들어갈 때도 보안문에 키카드/Fob 태그 필요"],["4. 객실 문 열기","2510호 손잡이 위 센서에 키카드 대기 → 초록불+\"딸깍\" 소리 나면 3초 안에 손잡이 내리기","※ 문이 닫히면 자동 잠금! 잠깐 복도(쓰레기·세탁) 나갈 때도 키카드 필수 지참"],["5. 체크아웃(12/27)","11:00 전까지 방 정리·쓰레기 비우기 → 객실 키 + 주차 게이트 카드 + 비치타월 모두 프런트 반납","\"Check-out please, Room 2510. Here are the keys and parking card.\" (보증금 해제 확인)"]]},"details":["🛎️ [짐 보관 영어 한마디] 12/14 조기 도착·12/27 퇴실 후: \"Can you store our luggage for a few hours?\" (보관표 Claim Ticket 챙기기, 찾을 때 캐리어당 $1–$2 팁).","🧻 [수건·휴지·유아침대 요청] 객실 전화 [0]번 또는 프런트 제시: \"Room 2510. Could we get extra towels and toilet paper, please?\" / \"Could we request a Pack 'n Play and an electric kettle?\"","🔇 [정숙·금연 규정] 야간 정숙시간 22:00–09:00 · 전 객실 및 라나이 완전 금연(위반 시 $500+ 벌금).","🪟 [2026년 12월 건물 공식 공지] AOAO 일정상 **12/16–18 및 12/21–22 외벽 창문 청소(Window Cleaning)**가 예정되어 있으니 해당 날 외출 시 라나이 창문·커튼을 꼭 닫아두세요!"],"gallery":[{"src":"https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg","cap":"파오아칼라니 애비뉴의 Aston Waikiki Sunset 외관"},{"src":"https://www.captaincookresorts.com/media/upload/buildings/WU/wu_aerialview2.webp","cap":"애스턴 와이키키 선셋 건물 전경 (항공 뷰)"},{"src":"https://astonwaikikisunset.honolulucityhotels.com/data/Images/OriginalPhoto/17749/1774907/1774907814/honolulu-aston-waikiki-sunset-image-2.JPEG","cap":"애스턴 와이키키 선셋 호텔 대표 전경"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiVoxco5J0KvLmpc3IHNx4t7u469lZhM2DkaV-MbeCjhiqmrG0PHT0Ek0aSPZJZXs8IXblmIFiC28iEcu5C0xSALhD8uQigbVtb1r1_BsV88aoQGf7EmzaS8P1ipw6obqXAm4-Fgdx9XTQ/s640/blogger-image-2125491966.jpg","cap":"1층 오픈에어 로비와 24시간 프런트 데스크"},{"src":"https://images.getaroom-cdn.com/image/upload/s--abFrwn5L--/c_limit,e_improve,fl_lossy.immutable_cache,h_940,q_auto:good,w_940/v1789411731/97147a9b2acad0449de48622707fdac86b6def56?_a=BACAEuEv&atc=e7cd1cfa","cap":"애스턴 와이키키 선셋 공식 외관 및 리조트 시설"},{"src":"https://images.trvl-media.com/lodging/1000000/10000/3500/3413/9994e5d0.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","cap":"와이키키 중심가와 가까운 애스턴 와이키키 선셋"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kalakaua_Avenue_(15625051226).jpg?width=800","cap":"도보 5분 거리 와이키키 메인 칼라카우아 애비뉴"}]},{"cat":"checkin","title":"🅿️ 무료 셀프 주차장(1–5층) 진입 · 주차 · 출차 초보 매뉴얼","badge":"2026.09부터 무료 · 높이 6ft · 전면 주차 필수!","emblem":"주차","hours":"24시간 입출차 가능 (1층–5층 총 5개 층 주차장)","fee":"공식 투숙객 1대 무료 (게이트 카드 보증금 $100 환불 · 미반납 시 차감)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Mickey_Friends_Parking_Structure_Entrance_2014.JPG?width=800","imgQuery":"Aston Waikiki Sunset parking garage entrance Honolulu","mapUrl":"https://www.google.com/maps/search/?api=1&query=229+Paoakalani+Ave+Honolulu+HI+96815","review":"AOAO 공식 확인 결과 1층(Ground)–5층이 모두 주차장이며 각 층 엘리베이터 홀 쪽에 로비(1F)·관리사무소(3F)·하우스키핑(4F)·미니마트(5F)가 공존합니다. 첫 도착 시 종이 티켓을 뽑지 말고 반드시 프런트에서 게이트 카드부터 받으세요!","bullets":["🏢 주차장 정확한 층수: **1층(Ground)–5층 총 5개 층** (2026.09.01부터 공식 Aston 투숙객 1대 무료 · 선착순/만차 시 미보장)","🚨 [최중요 #1] 체크인 전 주차장에 먼저 들어가 **종이 티켓 뽑으면 무료 적용 불가!** → 반드시 1층 정문 잠시 정차 후 프런트에서 게이트 카드($100 보증금) 먼저 수령!","🚨 [최중요 #2] **전면 주차 필수(\"DO NOT BACK IN\")**: 2026년 10월 실제 투숙 후기에서도 후면 주차 시 벌금 티켓 발부·견인 경고 확인!","📏 높이 제한 **6ft (약 183cm)**: Hertz 중형 SUV(RAV4 등) 진입 가능 · 대형 SUV(Suburban/Tahoe 등)·미니밴 초과 차량 불가"],"table":{"title":"첫 도착부터 출차까지 1–5층 주차장 1→5단계","checkable":false,"headers":["단계","위치 / 행동","초보 실수 방지 팁 (교차검증)"],"rows":[["1. 첫 도착(정문 정차)","주차장 입구로 바로 들어가지 말고, 1층 정문 앞 하차 구역에 비상등 켜고 정차 → 1층 프런트에서 체크인하며 [주차 게이트 카드] 수령","※ 종이 티켓 뽑고 입차하면 무료 혜택이 적용되지 않고 요금이 청구됩니다(Aqua-Aston 공식 주의)!"],["2. 주차장 진입","주차장 입구 차단기 옆 리더기에 [주차 게이트 카드] 태그 → 차단바 열리면 진입 (1–5층 중 빈자리 탐색)","※ 경사로 커브가 좁으므로 10km/h 이하 서행!"],["3. 전면 주차(1–5층)","빈칸 찾아 **반드시 앞머리부터(전면 주차)** 흰 선 안에 똑바로 주차 (\"RESERVED\" 지정석·장애인 칸 금지)","🚨 \"No Backing-in / Do Not Back In\" 위반 시 실제 벌금 티켓 발부 사례 다수 확인!"],["4. 엘리베이터 이동","• 1층 주차: 키 없이 바로 엘리베이터 홀 이동 가능\n• 2–5층 주차: 엘리베이터 홀 보안문에 [객실 키카드/Fob] 태그 후 입장","※ 최초 도착 시 키 없이 2–5층에 대면 문이 안 열려 경사로로 1층까지 걸어 내려와야 합니다!"],["5. 출차(외출 시)","EXIT 표지 따라 1층 출구 차단기 정차 → 리더기에 [주차 게이트 카드] 태그 후 출차","※ 게이트 카드는 체크아웃 때 프런트 반납하면 보증금 $100 전액 환불!"]]},"details":["🗺️ [4층·5층 주차장과 시설 공존 이해] 4층에는 주차장 외에 엘리베이터 홀 쪽에 하우스키핑 오피스, 5층에는 주차장 외에 Sunset Mini Mart가 함께 배치되어 있습니다. 각 시설 방문은 2510호에서 엘리베이터를 타고 해당 층 버튼만 누르면 바로 연결됩니다.","🔒 [차량 내부 비우기] 실내 주차장이라도 가방·쇼핑백·귀중품은 차 안에 두지 말고 2510호로 모두 올려두세요."],"gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Mickey_Friends_Parking_Structure_Entrance_2014.JPG?width=800","cap":"미국 실내 주차타워 진입구 예시(6ft 높이 제한 확인)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bank_of_Hawaii_Waikiki_Building_(Waikiki_Galleria_Tower),_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52273406064.jpg?width=800","cap":"와이키키 도심 콘도·주차 포디엄 건물 구조 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2021-10-11_17_06_00_View_east-southeast_from_the_Hyatt_Regency_Waikiki_parking_garage_in_Waikiki,_Honolulu,_Oahu,_Hawaii.jpg?width=800","cap":"와이키키 인근 호텔 주차타워 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Rav4_2020_Advance_Plus_4x4.jpg?width=800","cap":"6ft(183cm) 제한을 통과하는 중형 SUV 대표 차종"},{"src":"https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg","cap":"Aston Waikiki Sunset 건물(1–5층이 복합 주차 포디엄)"}],"officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/"},{"cat":"room","title":"🍳 2510호 풀키친 취사도구 · 가전 · 생활(3중 교차검증)","badge":"밥솥 O · 식기세척기 X · 전기포트 요청","emblem":"풀키친","hours":"2510호 객실 내 상시 이용","fee":"비품 무료 · 전기포트·믹서기·Pack 'n Play 프런트 요청","img":"https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/f178d2ad.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","imgQuery":"Aston Waikiki Sunset 1 bedroom full kitchen condo","review":"3명의 독립 검증으로 Aston 공식 1-Bedroom 스위트의 실제 구비 품목과 미구비·요청 품목을 정확히 구분했습니다. 밥솥·냉장고(제빙기)·오븐·전자레인지가 완비되어 장기 투숙 가족에게 최고입니다.","bullets":["✅ [확실히 기본 구비] 풀사이즈 냉장·냉동고(제빙기), 4구 전기레인지+오븐, 전자레인지, **전기밥솥(Rice Cooker)**, 커피메이커, 토스터, 냄비·프라이팬·접시·커틀러리·식칼·키친타월","❌ [확실히 없음] **식기세척기(Dishwasher) 없음** · 일반 아기침대(Crib) 없음 → 접이식 **Pack 'n Play만 요청 시 제공**","📞 [프런트 요청 / 호실별 상이] **전기포트(Electric Kettle)** & **믹서기(Blender)**는 요청 시 제공 · 주방세제/스펀지·음식물분쇄기(Disposal)·라나이 AC 센서는 호실별 상이(수세미·소용량 세제 지참 추천)","🗑️ [쓰레기 슈트] 25층 복도 끝 세탁실 옆 [TRASH] 문 열어 묶은 봉투만 투입 (유리병·피자박스 금지) · 중앙냉방(거실+침실 온도조절기 1개)"],"table":{"title":"미국 콘도 주방 가전 · 분쇄기 · 쓰레기 · 금고 사용법","checkable":false,"headers":["기기 / 항목","실제 유무 & 사용 순서","초보 주의사항"],"rows":[["전기레인지 · 오븐\n(Stove / Oven)","✅ 기본 구비 (상판 코일/글래스는 호실별 상이)\n• 오븐: [BAKE] → 화씨(℉) → [START]\n  (350℉=175℃ / 400℉=205℃ / 425℉=220℃)","• 요리 시 환풍기(FAN) 켜기(화재경보기 예방)\n• 끄고도 상판이 뜨거우니 아이 손 주의"],["전기밥솥\n(Rice Cooker)","✅ 기본 구비 (공식 확인)\n• 쌀+물 맞추고 레버를 [COOK]으로 내리면 취사 → 완료 시 [WARM] 자동 전환","• 10분 뜸 들인 뒤 코드 뽑기"],["싱크대 분쇄기\n(Garbage Disposal)","⚠️ 호실별 상이(설치 시 사용법)\n① **찬물** 틀기 → ② 벽 스위치 켜기 → ③ 작은 찌꺼기만 흘려보내기 → ④ 끄고 물 5초 더 틀기","🚨 뼈·과일 껍질(망고/바나나/파인애플)·달걀 껍데기·기름 절대 투입 금지! (일반 쓰레기로)"],["에어컨 & 라나이\n(Central AC)","✅ 중앙냉방(객실 전체 온도조절기 1개)\n• 라나이 문 열림 감지 센서가 있는 호실은 문이 열리면 에어컨 자동 차단됨","• 냉방 안 되면 라나이 문이 끝까지 잠겼는지 확인!\n• 25층 고층이므로 라나이 보조 잠금 필수(아이 안전)"],["복도 쓰레기 슈트\n& 객실 금고","• 쓰레기: 25층 복도 끝 [TRASH] 금속 슈트에 묶은 봉투만 투입\n• 객실 금고: 어메니티 피 포함(비밀번호/열쇠 방식은 객실 내 안내 확인)","• 유리병·큰 박스는 슈트 옆 바닥/분리수거함 이용\n• 체크아웃 전 금고 안 여권·지갑 꼭 확인!"]]},"details":["🧴 [한국에서 챙기면 편한 주방 소품] 식기세척기가 없고 주방세제·스펀지 보충 여부는 호실별 상이하므로, 일회용 수세미 몇 장·소용량 주방세제·지퍼백·주방가위를 챙겨가면 매일 과일·아침 준비가 훨씬 수월합니다.","🔌 [110V 전압] 스마트폰·노트북 충전기(100–240V 프리볼트)는 11자 변환 어댑터만 끼워 사용 가능. 한국 고출력 드라이기/고데기는 사용 불가(객실 드라이기 비치)."],"gallery":[{"src":"https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/f178d2ad.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","cap":"전자레인지·오븐·싱크대·커피메이커가 구비된 풀키친"},{"src":"https://pictures.escapia.com/CaptCook/259300/5695270424.jpg","cap":"와이키키 선셋 25층(2514호) 실제 라나이·다이아몬드 헤드 전망"},{"src":"https://a0.muscache.com/im/pictures/09f2b1e7-24d2-440d-b887-925bfee79e7d.jpg?im_w=720","cap":"와이키키 선셋 1-Bedroom 콘도 거실·식탁 실내"},{"src":"https://a0.muscache.com/im/pictures/ae6fad98-6c13-4f2d-9c49-50789a395440.jpg?im_w=720","cap":"와이키키 선셋 고층 리모델링 콘도 실내 및 전망"},{"src":"https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/386a6132.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill","cap":"소파베드와 식탁이 있는 1-Bedroom 거실"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Apartment_Kitchen_with_Sink_and_Oven.jpg?width=800","cap":"미국식 콘도 풀키친(싱크대·오븐·스토브·전자레인지) 구조"},{"src":"https://www.nz.kayak.com/rimg/himg/bc/30/d0/ice-35536-0fd056-839033.jpg?width=836&height=607&crop=true","cap":"아침 커피와 간식을 즐기기 좋은 프라이빗 라나이"},{"src":"https://cf.bstatic.com/xdata/images/hotel/max1024x768/903261274.jpg?k=ec2e29196e668a3c62eb6ecf281a5ed94c175cd2d804f12c2c1b0397f6cda320&o=","cap":"아일랜드 바와 넓은 주방·거실 동선"}],"officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu"},{"cat":"room","title":"🎟️ 어메니티 피($35+세금) 무료 입장 혜택 (비숍·HoMA)","badge":"4인 가족 약 $85–$95 절약 · 2026 검증","emblem":"무료혜택","hours":"투숙 기간 중 객실 키카드 제시 시 적용","fee":"어메니티 피 $35+세금($41.55/박) 포함 혜택","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_exterior.jpg?width=800","imgQuery":"Bishop Museum Honolulu Museum of Art Aston Waikiki Sunset","review":"하와이 관광청(HVCB) 2026–2027 공식 오퍼와 예약 사이트 3중 검증 완료! 매표소에서 Aston Waikiki Sunset 객실 키카드만 보여주면 성인 1명 + 자녀 2명이 무료라 바로 $85–$95를 아낄 수 있습니다.","bullets":["🏛️ 비숍 박물관(Bishop Museum): 객실 키 제시 시 **성인 1인 + 만 17세 미만 자녀 무료** (성인 1명분만 결제!)","🎨 호놀룰루 미술관(HoMA): 객실 키 제시 시 **성인 1인 + 만 18세 미만 자녀 무료** (성인 1명분만 결제!)","📶 기타 포함 혜택: 객실 Wi-Fi, 수영장·비치타월, 객실 금고, 커피·티 패킷 보충, 시내 전화, 무료 셀프 주차(2026.09부터)","📅 휴관일 주의: 비숍 박물관 12/24–25 휴관 / 호놀룰루 미술관 매주 월·화요일 및 12/25 휴관"],"table":{"title":"박물관·미술관 무료 입장 1→4단계 현장 사용법","checkable":false,"headers":["단계","어떻게 쓰나요?","영어를 모를 때 보여줄 문장"],"rows":[["1. 체크인 시 확인","1층 프런트에서 객실 키카드 제시 방식 및 성인 1인 무료 규정 재확인","\"Do we just show our room key for free admission to Bishop Museum and HoMA?\""],["2. 출발 시 지참","Aston Waikiki Sunset 객실 키카드(호텔명 적힌 키 홀더 포함) + 여권/신분증 지참","※ 공식 규정은 객실당 성인 1명+자녀 무료(나머지 성인 1명분만 결제)"],["3. 매표소 제시","매표소(Ticket Counter)에서 키카드 보여주며 성인 2명 + 아이 2명(5·2세)이라고 안내","\"We are staying at Aston Waikiki Sunset. Free admission for 1 adult and kids, please.\""],["4. 절약 확인","성인 1인 + 자녀 2인 무료 적용 → 성인 1인분만 카드 결제!","비숍(약 $60–$70 절약) + HoMA($25 절약) = 총 $85–$95 절약!"]]},"details":["🦕 [비숍 박물관] 하와이안 홀(거대 향유고래) + 사이언스 어드벤처 센터(화산 체험) + 플라네타리움까지 만 5세 연석이가 정말 좋아하는 실내 명소입니다.","🌿 [호놀룰루 미술관] 야외 중정(Courtyard) 정원과 분수대가 한적해 유모차 산책에 좋습니다."],"gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_exterior.jpg?width=800","cap":"숙소 키로 무료 혜택 받는 비숍 박물관 본관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_-_Hawaiian_Hall_(22471241648).jpg?width=800","cap":"비숍 박물관 하와이안 홀 거대 향유고래 전시"},{"src":"https://live.staticflickr.com/5628/22268425673_bb373f0b11_o.jpg","cap":"비숍 박물관 하와이안 홀 3층 목조 갤러리 전경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hawaiian_Hall_-_heiau_recreation_in_miniature.jpg?width=800","cap":"비숍 박물관 하와이안 홀 헤이아우 미니어처 전시"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bishop_Museum_Planetarium_(22701536840).jpg?width=800","cap":"비숍 박물관 플라네타리움 지구 영상 구체"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Richard_T._Mamiya_Science_Adventure_Center_interior.jpg?width=800","cap":"비숍 박물관 사이언스 어드벤처 센터(어린이 체험관)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_Museum_of_Art_-_entrance_veranda.JPG?width=800","cap":"숙소 키로 무료 혜택 받는 호놀룰루 미술관 입구"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rain_at_the_Honolulu_Museum_of_Art.jpg?width=800","cap":"호놀룰루 미술관 고요한 중정(Courtyard) 풍경"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Fountain_in_Honolulu_Museum_of_Art_designed_by_John_Hara,_c._1973.JPG?width=800","cap":"호놀룰루 미술관 중정 분수대"}],"officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu"},{"cat":"amenity","title":"🧺 각 층 세탁실(25층) · WASH 앱 & 동전 버튼별 설명서","badge":"복도 끝 세탁기1·건조기1 · WASH앱/동전","emblem":"세탁실","hours":"07:00–21:00 (아침 개방 직후 혼잡 · 22시 이후 금지)","fee":"최근 후기 기준 회당 $1.75–$4 (기기 표시 금액 현장 확인)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Laundry_room_in_apartment_building.png?width=800","imgQuery":"coin operated hotel laundry room washer dryer USA","review":"전 객실 층 복도 끝에 세탁기 1대·건조기 1대가 있어 25층에서 바로 빨래할 수 있습니다! 최근 WASH-Connect 앱과 25센트 쿼터 동전이 병행(또는 층별 혼재)되므로 첫날 25층 세탁실 결제 방식을 눈으로 한 번 확인해 두세요.","bullets":["📍 위치: 2510호 나와서 25층 복도 끝 [LAUNDRY] 문 (전 객실 층마다 세탁기 1대 · 건조기 1대 선착순)","💰 결제 방식(3중 검증): **WASH-Connect 앱(신용카드, Visa OK / JCB 불가 후기)** 또는 **25센트 쿼터(Quarter) 동전** 병행","💵 최근 요금(출처별 상이): 2024–2026년 5월 동전 후기는 회당 $1.75, 최근 WASH 앱 호스트 안내는 $3–$4까지 상이 → **기기 화면 표시 금액 확인!**","🫧 세제 & 동전 교환: 객실에 세제 없음(캡슐 세제 지참 또는 **5층 Sunset Mini Mart** 구매) · 동전 교환은 **1층 프런트 데스크**"],"table":{"title":"영어 몰라도 바로 누르는 세탁기·건조기 버튼 대조표","checkable":false,"headers":["영어 버튼 / 표시","한글 뜻","추천 선택 (가족 여행 기준)"],"rows":[["COLD / WARM / HOT","찬물 / 미지근 / 뜨거운물","기본 [COLD] 또는 [WARM] (수영복·아이 옷 수축 방지!)"],["NORMAL / COLORS","일반 세탁 / 색깔 옷","평상복·수건·수영복 대부분 [NORMAL] 선택"],["DELICATES / GENTLE","섬세·약한 세탁","래시가드·얇은 유아 면옷·기능성 의류 추천"],["WASH-Connect / QR","모바일 앱 결제","앱 설치 후 Visa 카드 충전 → 기기 번호/QR 선택 → 앱에서 남은 시간·완료 알림 확인!"],["INSERT COINS","25센트 동전 투입","25센트(Quarter)를 화면 금액이 $0.00 될 때까지 넣기 (1층 프런트에서 지폐→쿼터 교환)"],["START / PUSH TO START","시작 버튼","문 꼭 닫고 결제 완료 후 [START] 꾹 누르기"],["CLEAN LINT FILTER","먼지 거름망 청소","★ 건조기 쓰기 전 문 안쪽 망을 빼서 이전 먼지 손으로 떼어내기(화재 예방·건조력↑)"],["HIGH / MEDIUM / LOW HEAT","건조 온도(고온/중온/저온)","수건·면티 [MEDIUM], 아이 옷·수영복 [LOW] (HIGH는 옷 줄어듦 주의!)"]]},"details":["🫧 [세탁기 1→6단계] ① 옷은 통의 70%만 넣기 ② 캡슐 세제는 옷 맨 아래 넣기(액체/가루는 위칸 `DETERGENT`) ③ 문 \"딸깍\" 닫기 ④ 코스(`COLD/WARM` + `NORMAL`) 선택 ⑤ WASH 앱 결제 또는 25센트 동전 투입 ⑥ `START` 누르고 물 들어오는 소리 확인 → 폰 타이머 설정!","🔥 [건조기 1→6단계] ① 문 열고 **먼지망(Lint Filter)** 꺼내 먼지 털고 다시 끼우기 ② 젖은 빨래 넣기 ③ 문 꽉 닫기 ④ 온도(`MEDIUM` 또는 아이옷 `LOW`) 선택 ⑤ 결제 ⑥ `START` 누르고 통 회전 확인!","🪙 [동전 교환 영어 한마디] 1층 프런트에 지폐($5/$10) 보여주며: \"Could I change this into quarters for the laundry room, please?\"","⚠️ [25층 기계가 사용 중이면?] 24층·26층 복도 끝 세탁실도 똑같이 이용 가능합니다(객실 키카드 꼭 챙겨서 이동!)."],"gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Laundry_room_in_apartment_building.png?width=800","cap":"미국 콘도 각 층 공용 세탁실(세탁기·건조기) 구조"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Dexter_C-Series_T-600_coin-op_washing_machine.jpg?width=800","cap":"미국식 코인·앱 겸용 공용 세탁기"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Coin-operated_washing_machines_in_Seven_Dials_Launderette_%26_Dry_Cleaners%2C_Brighton.jpg?width=800","cap":"셀프 세탁실 세탁기 조작 패널 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/American_Dryer_Corp._laundromat_dryer.JPG?width=800","cap":"미국식 대형 공용 건조기(사용 전 먼지망 청소 필수)"}],"officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu"},{"cat":"amenity","title":"🏖️ 비치타월 대여(1F/4F 확인) & 5층 Sunset Mini Mart","badge":"타월 어메니티 포함 · 5층 마트 08–20시","emblem":"타월·마트","hours":"5층 Sunset Mini Mart 매일 08:00–20:00 (구글맵·Waze 확인)","fee":"비치타월 어메니티 피 포함 무료 대여 (체크아웃 전 반드시 반납)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Beach_Towels_%2822797900078%29.jpg?width=800","imgQuery":"hotel beach towels Waikiki mini mart ABC store","review":"비치타월은 어메니티 피에 포함되어 무료로 빌려 쓸 수 있습니다(2025년 후기상 1층 프런트 수령과 4층 하우스키핑 교환 사례가 모두 있어 체크인 시 위치 확인 필수!). 5층 Sunset Mini Mart는 25층에서 엘리베이터로 1분 컷입니다.","bullets":["🏖️ 비치타월 수령·교환(교차검증): 어메니티 피 포함 무료! **2025년 후기상 1층 프런트 수령(12월)과 4층 하우스키핑 교환(8월)이 혼재** → 체크인 시 프런트에서 정확한 층·시간·반납 규정 확인!","🏪 **5층 Sunset Mini Mart Inc** (`Apt 5`, 808-922-8806): **매일 08:00–20:00** (구글맵·Waze·하와이 주 보건부 5층 등록 확인!)","🛒 5층 마트 판매 품목: 음료, 스낵, 라면, **세탁 세제**, 일용잡화, 모자, 기념품, 비치 용품 대여 · 신용/체크카드 결제 가능 · 인근 복도 ATM 있음","🚶 대량 장보기: 5층 마트는 비상·소량용으로 쓰고, 생수 묶음·과일은 도보 3분 ABC 스토어나 차로 5–10분 세이프웨이·돈키호테·코스트코가 저렴"],"table":{"title":"비치타월 대여·교환 & 5층 미니마트 1→4단계","checkable":false,"headers":["단계","어디서 · 어떻게 하나요?","영어를 모를 때 보여줄 문장 / 팁"],"rows":[["1. 타월 위치 확인","체크인할 때 1층 프런트에서 \"비치타월은 1층에서 받나요, 4층인가요? 반납 마감 시간은요?\" 확인","\"Where do we get and return beach towels? 1st floor or 4th floor?\""],["2. 타월 수령·교환","안내받은 데스크(1층 또는 4층)에 객실 키카드 제시 → 4장 수령 · 모래 묻은 타월은 털어서 새 타월로 교환","\"Room 2510. May I get 4 fresh beach towels, please?\" (객실 흰 욕실 수건 해변 반출 금지!)"],["3. 타월 반납","12/27 체크아웃 전날 저녁까지 모두 반납하고 반납 기록 확인(미반납 분실 청구 예방)","\"Returning 4 beach towels for Room 2510.\""],["4. 5층 미니마트","엘리베이터 [5]층 하차 → Sunset Mini Mart(08:00–20:00)에서 물건 고르고 Visa 카드 탭(Tap) 결제","※ 하와이 주 봉투 유료($0.15)이므로 에코백 챙겨 내려가면 편리!"]]},"details":["🏖️ [모래 씻고 들어오기] 쿠히오 비치에서 돌아올 때 건물 밖/6층 임시 야외 샤워기에서 발과 장난감 모래를 털고 들어오면 2510호 바닥과 세탁기가 훨씬 쾌적합니다."],"gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Beach_Towels_%2822797900078%29.jpg?width=800","cap":"해변·수영장용 대형 비치타월(어메니티 피 포함 무료)"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/HSY-_Folded_Towels.jpg?width=800","cap":"깨끗하게 접혀 제공되는 호텔 대여 타월"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kuhio_Beach_Park.jpg?width=800","cap":"비치타월 챙겨 도보 5분이면 닿는 쿠히오 비치"},{"src":"https://live.staticflickr.com/7272/7448634238_0872e3f244_o.jpg","cap":"도보 3분 거리의 와이키키 ABC 스토어"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Abc_stores_hawaii_honolulu_2012.jpg?width=800","cap":"와이키키 인근 편의점·미니마트 입구 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Honolulu_Zoo.jpg?width=800","cap":"숙소에서 유모차 도보 7분 거리의 호놀룰루 동물원"}],"officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu"},{"cat":"deck6","title":"🔥 6층 무료 가스 BBQ 그릴 1→7단계 안전 점화·굽기 매뉴얼","badge":"6층 레크리에이션 데크 · 무료 · 매일 청소","emblem":"BBQ","hours":"09:00–21:00 (2026년 12월 공사 중에도 정상 개방!)","fee":"투숙객 무료 (※ 일부 안내 예약 언급 → 첫날 프런트 선착순 여부 확인)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Propane_Gas_Grill.jpg?width=800","imgQuery":"Aston Waikiki Sunset 6th floor BBQ grill picnic area","review":"AOAO 공식 개편으로 옛 테니스장 자리가 인조잔디 라운지·신규 BBQ 구역으로 업그레이드되었습니다! 미국식 가스 그릴을 처음 써봐도 \"뚜껑 활짝 열기 → 가스 열기 → 돌리고 점화\" 3원칙만 지키면 안전하고 맛있게 구워 드실 수 있어요.","bullets":["📍 위치: 엘리베이터 [6]층 레크리에이션 데크 야외 피크닉 테이블 & 가스 BBQ 구역 (매일 직원 청소 · 12월 공사 중 정상 개방)","📋 예약 여부(교차검증): 대다수 투숙객 후기는 무료 선착순이나 일부 여행사 안내에 예약 언급 있음 → 체크인 시 프런트에 선착순/예약 여부 10초 확인!","🎒 2510호에서 챙길 준비물: 고기·채소 + 집게·가위(주방) + 쿠킹호일(마트 구매) + 키친타월 + 접시 + 쓰레기봉투","🔥 핵심 안전 규칙 #1: **불 붙이기 전 반드시 그릴 뚜껑(LID)을 끝까지 활짝 열기!** (닫고 가스 열면 가스 고임 위험)"],"table":{"title":"처음 해보는 미국 가스 BBQ 그릴 1→7단계 안전 순서표","checkable":false,"headers":["단계","따라하기 행동","안전 주의 / 영어 표시"],"rows":[["1단계: 뚜껑 활짝 열기","가장 먼저 그릴 금속 뚜껑(LID)을 끝까지 활짝 열어 고정하기","🚨 뚜껑 닫힌 상태에서 가스 밸브/노브 열기 절대 금지!"],["2단계: 가스 밸브·타이머","그릴 옆 기둥/하단에 가스 타이머(0–60분)나 메인 밸브가 있으면 시계 방향으로 열어두기","※ 기기별 방식이 다르므로 옆 표지판 그림 한 번 확인!"],["3단계: 불 켜기(점화)","버너 다이얼(Knob)을 꾹 누른 채 [HIGH / LITE]로 돌리고, 옆 [IGNITE / SPARK] 버튼을 \"딸깍\" 3–5번 눌러 점화","※ 5초 안에 불 안 붙으면 [OFF]로 돌리고 1분 기다렸다(가스 빠진 뒤) 재시도!"],["4단계: 예열 & 호일 깔기","파란 불꽃 확인 → 3–5분 예열 후 중불([MED]). 두꺼운 쿠킹호일을 석쇠 위에 깔고 구멍 몇 개 뚫으면 청소 0!","※ 양념 고기·삼겹살 기름이 불에 떨어지면 불길이 커지니 호일 위에서 굽기"],["5단계: 굽기 & 식사","뚜껑을 살짝 닫아두면 두꺼운 스테이크·옥수수 속까지 촉촉! 옆 피크닉 테이블에서 바로 식사","👶 만 5·2세 아이는 뜨거운 그릴 본체에서 최소 1.5m 떨어져 테이블 착석"],["6단계: 불 끄기(필수!)","끝나면 ① 모든 버너 다이얼을 [OFF]로 딱 맞게 잠그기 ② 불꽃 완전 소등 확인 ③ 가스 타이머/밸브도 [OFF]","🚨 다이얼이 살짝 덜 닫히면 가스가 샙니다! 손으로 한 번 더 꽉 잠겼는지 확인"],["7단계: 정리 & 수칙","식은 호일은 접어 쓰레기통에 버리고 테이블 정리 (투숙객 전용 · 무단 파티 금지 벌금 $500+ · 21시 전 마감)","※ 정숙시간 22:00–09:00 준수"]]},"details":["🥩 [최고 가성비 조합] 코스트코/돈키호테 립아이 스테이크 + 새우 + 소시지(아이용) + 옥수수 + 파인애플 + 2510호 밥솥에 지은 흰쌀밥을 냄비째 들고 내려가면 $40–$50로 4인 가족 최고의 만찬 완성!","🔥 [기름 불이 갑자기 커졌을 때] 절대 물 붓지 말고, 고기를 불 없는 쪽으로 옮긴 뒤 버너를 `LOW`/`OFF`로 줄이고 뚜껑을 닫으면 산소가 차단되어 10초 안에 꺼집니다.","🗣️ [프런트 확인 영어 한마디] \"Do we need a reservation for the 6th floor BBQ grills, or is it first-come, first-served?\""],"gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Propane_Gas_Grill.jpg?width=800","cap":"미국 야외 가스 BBQ 그릴 구조 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Outdoor_cooking_area_with_a_barbecue_grill_and_tables_for_gathering_in_a_backyard_setting.jpg?width=800","cap":"야외 BBQ 그릴과 가족 피크닉 테이블 공간"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Roy_Wilkins_Park_td_(2019-06-21)_049_-_Picnic_Area.jpg?width=800","cap":"여럿이 둘러앉아 식사하는 야외 피크닉 테이블"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Rib-Eye-Steak_auf_Grillplatte.jpg?width=800","cap":"그릴 위에서 구워지는 립아이 스테이크"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_Shrimp_Skewers.jpg?width=800","cap":"바비큐 그릴에 구운 마늘 새우 꼬치"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_Corn_(Unsplash).jpg?width=800","cap":"아이들이 좋아하는 달콤한 구운 통옥수수"}],"officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu"},{"cat":"deck6","title":"🏊 6층 온수 수영장 · 피트니스 · 라운지 (+ 12월 공사 필독)","badge":"수영장 정상 개방 · 6층 화장실/사우나 폐쇄 주의!","emblem":"6층데크","hours":"수영장·라운지 09:00–21:00 / 피트니스(키카드·Fob 입장)","fee":"전 시설 투숙객 무료 (※ 옛 테니스장→인조잔디 라운지 전환)","img":"https://lqezfwqppkvnkrkdmtyi.supabase.co/storage/v1/object/public/photos/SUN/pool-overview.jpg","imgQuery":"Aston Waikiki Sunset 6th floor pool deck hospitality lounge","review":"2026년 12월 말까지 6층 리노베이션이 진행 중이지만 **수영장·BBQ·피트니스·호스피탈리티 라운지·임시 야외 샤워기는 모두 정상 개방**됩니다! 단, 6층 화장실·사우나 폐쇄와 12월 외벽 창문 청소 일정만 꼭 챙겨두세요.","bullets":["🏊 **6층 야외 온수 수영장(09:00–21:00)**: 무료 선베드·임시 야외 샤워기 정상 운영 · 인명구조원 없으므로 부모 상시 동반 필수!","🚧 **[2026년 12월 리노베이션 — 3중 검증]**: 12월 말까지 평일(월–금) 08:00–17:00 공사 진행 → **6층 남·여 화장실 및 내부 부속 사우나 폐쇄!**","🚻 **[대체 화장실 공식 안내]**: 6층 이용 중 화장실은 **1층 프런트 데스크 뒤편 로비 화장실** 또는 **2510호 객실 화장실** 이용! (물놀이 전 꼭 다녀오기)","🌿 **6층 기타 시설**: 인조잔디 라운지(옛 테니스장 개편, AOAO 공식 확인) · 피트니스 센터(키카드/Fob 또는 프런트 보증금 키) · **호스피탈리티 라운지(09:00–21:00, Wi-Fi·TV)**"],"table":{"title":"6층 레크리에이션 데크 2026년 12월 최신 운영 현황표","checkable":false,"headers":["시설 (전부 6층)","2026년 12월 운영 현황","이용 규칙 & 아이(5·2세) 팁"],"rows":[["야외 온수 수영장\n& 임시 야외 샤워","✅ 정상 개방 (09:00–21:00)","• 인명구조원 없음 → 만 5·2세 암링/구명조끼 착용 & 어른 밀착 동반\n• 유리병·음식물 입수 금지, 다이빙 금지"],["6층 남·여 화장실\n& 부속 사우나","❌ 공사 폐쇄 (10/26–12월 말)","• 만 5·2세 아이들은 6층 내려오기 직전 2510호 화장실 먼저!\n• 급할 땐 엘리베이터로 **1층 프런트 뒤 로비 화장실** 이용"],["피트니스 센터","✅ 정상 개방 (키/Fob 입장)","• 운동화 착용 필수 · 안전상 어린이 출입 제한\n• 문이 안 열리면 프런트에 피트니스 출입 키 문의"],["인조잔디 라운지\n(구 테니스장)","✅ AOAO 공식 개편 완료","• 기존 테니스장은 인조잔디(Turf) 라운지·신규 BBQ 구역으로 전환됨\n• 아이들이 가볍게 쉬거나 석양 보기 좋음"],["호스피탈리티 라운지","✅ 정상 개방 (09:00–21:00)","• 12/27 체크아웃(11:00) 후 공항 출발 전까지 에어컨 아래 소파·TV·Wi-Fi 휴식"]]},"details":["☀️ [12월 수영장 베스트 시간대] 오후 13:30–16:30이 햇살이 가장 따뜻합니다. 해 진 뒤(17:45 이후)에는 바람이 서늘하니 비치타월로 바로 감싸주세요.","🚿 [물놀이 후 복귀 규칙] 젖은 수영복 그대로 엘리베이터를 타면 바닥이 미끄러워 위험합니다. 물기를 닦고 겉옷과 슬리퍼를 신은 뒤 엘리베이터를 타세요.","🪟 [12월 건물 일정 추가] 평일 6층 공사 소음은 25층 고층 객실에는 영향이 거의 없으며, 주말(토·일)은 미시공입니다. 단, **12/16–18 및 12/21–22 외벽 창문 청소** 예정일을 참고하세요."],"gallery":[{"src":"https://lqezfwqppkvnkrkdmtyi.supabase.co/storage/v1/object/public/photos/SUN/pool-overview.jpg","cap":"애스턴 와이키키 선셋 6층 야외 온수 수영장 실제 전경"},{"src":"https://cf.bstatic.com/xdata/images/hotel/max1024x768/911224788.jpg?k=eed73b1f5f5314ca869c40815eac60f78454e9a6fd13cb2e1fb187e162a9cc89&o=","cap":"6층 레크리에이션 데크 수영장과 선베드"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Swimming_pool_at_Sematan_Palm_Beach_Resort.jpg?width=800","cap":"야자수와 야외 리조트 수영장 분위기 참고"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_sunset.jpg?width=800","cap":"6층 수영·BBQ 후 감상하는 와이키키 석양"}],"officialUrl":"https://www.hvcb.org/company-information/aston-waikiki-sunset/81458/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu"}];
// === V43_PATCH_END ===

// === V46_FAMILY_COST_START ===
  var v46RestCost = {"0":"4인 한끼 예상: $35–$50 (우동 3그릇+튀김·무수비 · 세금 포함 · 팁 없음)","1":"4인 한끼 예상: $40–$55 (플레이트 2–3개 공유 · 세금 포함 · 테이크아웃)","2":"4인 한끼 예상: $38–$52 (플레이트 2–3개+음료 · 세금 포함 · 팁 없음)","3":"4인 한끼 예상: $80–$110 (우동 2+키즈밀 1+사이드 · 세금·팁 포함)","4":"4인 간식 예상: $12–$22 (말라사다 6–10개 · 세금 포함 · 팁 없음)","5":"4인 한끼 예상: $95–$145 (메인 2+케이키 1+훌라파이 · 세금·팁 포함)","6":"4인 브런치 예상: $45–$65 (아사이볼·포케볼·커피 2잔 · 세금 포함)","7":"4인 한끼 예상: $65–$95 (식사·세금·팁 포함 / 베이커리 포장만 $15–$25)","8":"4인 한끼 예상: $45–$60 (풀 2+하프/핫도그 · 세금 포함 · 푸드홀)","9":"4인 한끼 예상: $35–$55 (메뉴 3개+음료 · 세금 포함 · 팁 없음)","10":"4인 한끼 예상: $75–$105 (화 15시 이후 키즈밀 무료 적용 시 절약 · 세금·팁 포함)","11":"4인 한끼 예상: $75–$105 (메인 2+키즈 메뉴 1 · 세금·팁 포함)","12":"4인 한끼 예상: $55–$75 (플레이트 2–3개 · 세금 포함 · 카운터 주문)","13":"4인 한끼 예상: $40–$60 (그릴 2개+스콘 2–3개 · 세금 포함)","14":"4인 브런치 예상: $60–$85 (팬케이크+오믈렛+메인 · 세금·팁 포함)","15":"4인 피크닉 예상: $38–$55 (샌드위치·피자·쿠키·커피 · 세금 포함)","16":"4인 한끼 예상: $45–$60 (풀 2+하프/사이드 · 세금 포함 · 팁 자율)","17":"4인 간식 예상: $15–$24 (빙수 2–3개+아이스크림·연유 토핑)","18":"4인 한끼 예상: $40–$58 (플레이트 2–3개+하우피아 파이 · 세금 포함)","19":"4인 한끼 예상: $48–$68 (버거 2+키디버거 1+감자튀김 · 세금 포함)"};
  Object.keys(v46RestCost).forEach(function (k) {
    if (window.TIPS_DATA.restaurants[Number(k)]) window.TIPS_DATA.restaurants[Number(k)].familyCost = v46RestCost[k];
  });
// === V46_FAMILY_COST_END ===

// === V48_DINING_START ===
  var v48NewRest = [{"area":"와이키키·카파훌루","title":"무수비 카페 이야스메 (Musubi Cafe IYASUME)",
      "nearBase": true,"genre":"고기·플레이트","highchair":false,"takeout":true,"parking":false,"badge":"숙소 도보 5분 · 초가성비 아침·피크닉","hours":"퍼시픽 모나크점 매일 07:00–20:00 (비치워크점 07:00–21:00)","fee":"무수비 1개 약 $3–$5 · 도시락 $10–$14","familyCost":"4인 한끼 예상: $20–$30 (무수비 6–8개 포장 · 세금 포함 · 팁 없음)","img":"https://iyasumehawaii.com/wp-content/uploads/2025/10/store-sign-2025-10-28.jpg","imgQuery":"Musubi Cafe Iyasume Waikiki spam musubi Hawaii","officialUrl":"https://iyasumehawaii.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Musubi+Cafe+IYASUME+2427+Kuhio+Ave+Honolulu","bullets":["🍙 50여 종 갓 만든 무수비: 고시히카리 쌀로 주문 즉시 만드는 오리지널 스팸·계란 스팸·아보카도 베이컨·연어·명란 무수비","👶 만 5·2세 최애 메뉴: 달걀 스팸 무수비·연어 주먹밥·치킨 가라아게 도시락은 아이들이 손에 쥐고 잘 먹어 외출 전 필수 픽업","🚶 숙소 초근접: 퍼시픽 모나크 호텔 1층(2427 Kuhio Ave)이 숙소에서 도보 5분 · 아침 7시 오픈이라 하나우마·노스쇼어 출발 전 포장 최적","🥡 100% 테이크아웃 노팁: 팁 부담 없이 $25 안팎으로 4인 가족 아침·해변 도시락을 완벽 해결"],"details":["알라모아나 라나이/마카이 마켓, 카할라 몰에도 지점이 있어 어느 동선에서나 쉽게 만날 수 있습니다.","스팸이 짤 수 있는 만 2세에게는 계란·연어·우메보시(또는 소금 주먹밥) 계열을 고르면 딱 좋습니다."],"review":"숙소 도보 5분 거리에서 아침 7시부터 갓 만든 따뜻한 무수비를 살 수 있는 4인 가족 여행 최고의 가성비 보급소입니다.","gallery":[{"src":"https://iyasumehawaii.com/wp-content/uploads/2025/10/store-sign-2025-10-28.jpg","cap":"무스비 카페 이야스메 공식 매장 간판"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Spam_musubi_1011.jpg?width=800","cap":"하와이 대표 간식 스팸 무스비"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Spam_musubi_001.jpg?width=800","cap":"김으로 감싼 클래식 스팸 무스비"}]},{"area":"와이키키·카파훌루","title":"오노 씨푸드 (Ono Seafood)","genre":"씨푸드·새우","highchair":false,"takeout":true,"parking":true,"badge":"Lonely Planet 수록 · 하와이 원조 포케 1티어","hours":"화–토 09:00–16:00 (일·월 휴무 · 저녁 영업 없음)","fee":"포케볼 약 $17+세금 (음료 1캔 무료 포함)","familyCost":"4인 한끼 예상: $40–$55 (포케볼 2–3개 포장 · 음료 포함 · 팁 없음)","img":"https://www.hawaiimagazine.com/wp-content/uploads/2025/01/q/f/onoseafoodpoke.png","imgQuery":"Ono Seafood Kapahulu Honolulu poke bowl","officialUrl":"https://joinpearl.co/restaurants/honolulu/ono-seafood","mapUrl":"https://www.google.com/maps/search/?api=1&query=Ono+Seafood+747+Kapahulu+Ave+Honolulu","bullets":["🐟 북미 가성비 맛집 42위: 2025 OAD 북미 Cheap Eats 42위 선정 · 신선한 생참치(아히)와 문어(타코) 9종 포케 원조","🥤 음료 1캔 기본 포함: 포케볼 주문 시 냉장고에서 하와이안 썬·물 등 음료 1캔을 무료로 고르는 혜자 구성","🚗 숙소 차 4분: 카파훌루 애비뉴(747 Kapahulu Ave) 위치, 레오나즈 베이커리·레인보우 드라이브인과 차 1분 거리 연계","⏰ 일·월 휴무 주의: 화–토 09:00–16:00 낮에만 영업하고 야외 테이블이 협소하므로 포장해 2510호 숙소에서 편하게 드시는 걸 추천"],"details":["쇼유 아히(간장 베이스)와 미소 아히는 맵지 않아 초보자에게 좋고, 매콤한 스파이시 아히와 반반(2 Choices) 주문이 인기입니다.","아이들이 날생선을 안 먹을 경우 바로 옆 레인보우 드라이브인이나 숙소 밥·계란과 함께 차리면 4인 가족 완벽한 점심이 됩니다."],"review":"Lonely Planet과 현지인들이 꼽는 하와이 포케의 기준점. 화–토 낮 시간대 숙소로 포장해 와이키키 뷰 보며 먹으면 최고입니다.","gallery":[{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2025/01/q/f/onoseafoodpoke.png","cap":"오노 시푸드 시그니처 아히 포케 보울"},{"src":"https://zoomeboshi.files.wordpress.com/2014/09/ono-seafood.jpg?w=645&h=483&crop=1","cap":"카파훌루 오노 시푸드 매장 외관"},{"src":"https://cdn.sanity.io/images/8nyoc58q/production/aa0c3b58049442e271672ba08df784b3029cc199-1200x1600.jpg?rect=127,114,1073,546&w=1600&fit=max&auto=format","cap":"신선한 하와이 로컬 스타일 포케 보울"}]},{"area":"와이키키·카파훌루","title":"파야 피시 마켓 와이키키 (Paia Fish Market)",
      "nearBase": true,"genre":"씨푸드·새우","highchair":true,"takeout":true,"parking":false,"badge":"숙소 도보 12분 · 가성비 생선구이·아이 최애","hours":"매일 11:00–22:00 (예약 불필요 · 카운터 주문)","fee":"1인 $20–$30 (피시 플레이트·버거·타코·키즈 메뉴)","familyCost":"4인 한끼 예상: $65–$85 (생선구이 플레이트 2+키즈 피시앤칩스 · 팁 부담 낮음)","img":"https://paiafishmarket.com/wp-content/uploads/2022/06/PaiaFishMarket_Waikiki.jpg","imgQuery":"Paia Fish Market Waikiki grilled fish plate","officialUrl":"https://paiafishmarket.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Paia+Fish+Market+Waikiki+2299+Kuhio+Ave+Honolulu","bullets":["🐠 하와이 생선구이 원탑: 마히마히·오노·아히 중 생선과 조리법(차브로일·소테·케이준), 사이드(밥·감자튀김·홈포테이토)를 고르는 푸짐한 플레이트","👶 만 5·2세 대만족: 뼈 없는 부드러운 흰살 생선구이(소테/차브로일)와 바삭한 키즈 피시앤칩스·파스타가 있어 아이들이 정말 잘 먹습니다","💵 와이키키 최강 가성비: 카운터 선결제 캐주얼 방식이라 풀서비스 20% 팁 부담이 적고 회전율이 빨라 줄이 길어도 15분 내 착석","📍 위치 & 영업: 쿠히오 애비뉴(2299 Kuhio Ave, 인터내셔널 마켓 바로 옆) · 매일 밤 10시까지 영업해 늦은 저녁도 안심"],"details":["생선 양이 넉넉해 어른 2명이 생선 플레이트 2개 + 키즈 메뉴 1개만 시켜도 4인 가족이 배부르게 먹습니다.","케이준 시즈닝은 매콤하므로 아이들과 나눠 먹을 플레이트는 반드시 Charbroiled(그릴) 또는 Sauteed(버터 갈릭)로 선택하세요."],"review":"와이키키에서 팁 부담 적고 맛·양·아이 친화도 3박자를 모두 잡은 1순위 씨푸드 맛집. 뼈 없는 생선구이가 아이들 입맛에 딱입니다.","gallery":[{"src":"https://paiafishmarket.com/wp-content/uploads/2022/06/PaiaFishMarket_Waikiki.jpg","cap":"파이아 피쉬 마켓 와이키키 지점"},{"src":"https://i0.wp.com/www.nurturehappinesstoday.com/wp-content/uploads/2025/03/Nurture-Happiness-Today_Paia-interior.jpg?fit=1305%2C941&ssl=1","cap":"파이아 피쉬 마켓 와이키키 매장 내부"},{"src":"https://assets.st-note.com/production/uploads/images/315912070/rectangle_large_type_2_1cbc2d46a5c9ede30d0994d95737d87a.jpg?width=1200","cap":"파이아 피쉬 마켓 그릴드 피쉬 플레이트"}]},{"area":"와이키키·카파훌루","title":"울프강 스테이크하우스 와이키키 (해피아워 · W Lanai)","genre":"고기·플레이트","highchair":true,"takeout":false,"parking":false,"badge":"하나투어 특식 · 해피아워 15–18시 가성비 공략","hours":"매일 11:00–22:00 (금·토 –22:30) / 해피아워 15:00–18:00 / W Lanai 15:00–22:00","fee":"Taste of NY $86 · 미니 로코모코 $12 · 스테이크 슬라이더 $24","familyCost":"4인 해피아워 예상: $135–$175 (Taste of NY+로코모코+슬라이더 · 세금·팁 포함)","img":"https://aloha-state-daily-img.imgix.net/Articles/W-Lanai-food-spread-070825.jpg?ixlib=js-3.8.0&q=75&auto=compress&fm=webp","imgQuery":"Wolfgang Steakhouse Waikiki Royal Hawaiian Center W Lanai","officialUrl":"https://www.wolfgangssteakhousehawaii.com/waikiki","mapUrl":"https://www.google.com/maps/search/?api=1&query=Wolfgangs+Steakhouse+2301+Kalakaua+Ave+Honolulu","bullets":["🥩 28일 드라이에이징 프라임 스테이크: 로열 하와이안 센터 C동 3층 · 디너 포터하우스는 2인 $200+지만 해피아워(15–18시)로 합리적 공략 가능","✨ 핵심 가성비 메뉴: Taste of New York($86 — 12oz 등심+매시포테이토+크림시금치+치즈케이크), 미니 로코모코($12), 스테이크 슬라이더($24)","🌴 신설 W Lanai 테라스: 2025년 오픈한 야외 테라스 라운지(15–22시)는 캐주얼한 분위기라 아이 동반 가족이 일반 홀보다 덜 눈치 보임","📅 예약 팁: 해피아워 바/테라스는 선착순이 많으므로 15:00–15:30 이른 입장을 추천하며, 정식 식사는 공식 사이트 사전 예약 필수"],"details":["하나투어 등 국내 프리미엄 패키지에 특식으로 들어가는 와이키키 대표 스테이크하우스입니다.","매시드 포테이토와 식전 빵, 미니 로코모코($12)는 만 5·2세 아이들이 아주 잘 먹는 메뉴입니다."],"review":"정식 디너는 부담스럽지만 오후 3시 해피아워로 Taste of NY와 $12 로코모코를 시키면 4인 가족도 합리적으로 뉴욕 정통 스테이크를 즐길 수 있습니다.","gallery":[{"src":"https://aloha-state-daily-img.imgix.net/Articles/W-Lanai-food-spread-070825.jpg?ixlib=js-3.8.0&q=75&auto=compress&fm=webp","cap":"울프강 스테이크하우스 와이키키 W 라나이 다이닝"},{"src":"https://ak-d.tripcdn.com/images/10090g00000086kvxF466_D_640_320_R5_Q70.jpg_.webp?proc=autoorient","cap":"울프강 스테이크하우스 와이키키 드라이에이징 스테이크"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/02021_0921_(3)_Grilled_pork_neck_fillet_steak_witt_red_cabbage.jpg?width=800","cap":"로열 하와이안 센터 울프강 스테이크하우스"}]},{"area":"와이키키·카파훌루","title":"에그슨 띵스 와이키키 (Eggs 'n Things)",
      "nearBase": true,"genre":"브런치·카페","highchair":true,"takeout":true,"parking":false,"badge":"숙소 도보 7분 · 생크림 팬케이크·키즈 메뉴","hours":"와이키키 비치점 매일 06:00–14:00 (아침·브런치 전용)","fee":"딸기 휘핑 팬케이크 $17.95 · 로코모코 $18.95 · 오믈렛 $17.95","familyCost":"4인 브런치 예상: $65–$85 (팬케이크+로코모코+오믈렛 공유 · 세금·팁 포함)","img":"https://eggsnthings.com/wp-content/uploads/2024/04/Photo-Feb-28-2024-1-54-38-PM-1-scaled.jpg","imgQuery":"Eggs n Things Waikiki pancakes brunch Hawaii","officialUrl":"https://eggsnthings.com/waikiki-menu/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Eggs+n+Things+2464+Kalakaua+Ave+Honolulu","bullets":["🥞 산더미 휘핑 팬케이크: 신선한 딸기와 가벼운 휘핑크림을 산처럼 올린 하와이 대표 가족 브런치(레인보우 과일 팬케이크 $21.95)","🌅 새벽 6시 오픈: 시차 때문에 첫날·둘째 날 새벽에 깬 4인 가족이 숙소에서 도보 7분 걸어가 아침 해결하기 완벽","👶 키즈 친화 완비: 아기의자·키즈 메뉴(Sweets 'n Keiki)가 잘 갖춰져 있고, 코코넛·구아바·메이플 3종 시럽을 아이들이 직접 뿌려 먹는 재미","⏱️ 웨이팅 팁: 08:30–11:00은 줄이 길어지므로 07:30 이전 방문 또는 공식 사이트 온라인 웨이팅/포장 주문을 활용하세요"],"details":["와이키키 비치 에그스프레스점(2464 Kalakaua Ave)이 숙소에서 가장 가까워 유모차로 7분이면 도착합니다.","양 자체가 미국 기준이라 팬케이크 1개 + 짭짤한 오믈렛/로코모코 1–2개를 시켜 4인이 나눠 먹으면 딱 맞습니다."],"review":"숙소 도보 7분, 새벽 6시 오픈! 시차로 일찍 일어난 날 만 5·2세 아이들과 산더미 팬케이크로 기분 좋게 하루를 열기 최고의 브런치입니다.","gallery":[{"src":"https://eggsnthings.com/wp-content/uploads/2024/04/Photo-Feb-28-2024-1-54-38-PM-1-scaled.jpg","cap":"에그슨 띵스 하와이 시그니처 브런치"},{"src":"https://eggsnthings.com/wp-content/uploads/2021/04/ENT-Bennys-11.jpg","cap":"에그슨 띵스 와이키키 에그 베네딕트"}]},{"area":"와이키키·카파훌루","title":"몽키포드 키친 와이키키 (Monkeypod Kitchen)","genre":"고기·플레이트","highchair":true,"takeout":false,"parking":true,"badge":"만 3세 미만 키즈 파스타 무료 · 비치프론트","hours":"매일 07:00–23:00 / 해피아워 14:30–17:00 & 21:00–23:00","fee":"해피아워 애피타이저 50% 할인 · 키즈 사이민 $13 · 만 3세 미만 누들 무료","familyCost":"4인 해피아워 예상: $85–$115 (피자+스몰플레이트+키즈 무료 · 세금·팁 포함)","img":"https://hnmxcwnlwjkvujysblmo.supabase.co/storage/v1/object/public/restaurant-images/images/articles/monkeypod-kitchen-waikiki-review/glass-red-wine-ocean-balcony-view.webp","imgQuery":"Monkeypod Kitchen Waikiki Outrigger Reef pizza Mai Tai","officialUrl":"https://monkeypodkitchen.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Monkeypod+Kitchen+Waikiki+2169+Kalia+Rd+Honolulu","bullets":["👶 만 3세 미만 무료 메뉴: 아웃리거 리프 1층 비치프론트 명소 · 만 3세 미만(연아)에게 Keiki Noodles & Cheese를 무료 제공!","🍹 해피아워 가성비: 매일 14:30–17:00 애피타이저 50% 할인·화덕피자 할인·릴리코이 폼 마이타이 $4 할인 + 매일 3회 라이브 음악","🅿️ 2시간 무료 발렛: 매일 07:00–15:00 $50 이상 이용 시 아웃리거 리프 호텔 2시간 무료 발렛 주차 지원","🥧 디저트 필수: 메리맨 셰프의 수제 코코넛 크림 파이($15)와 딸기 파이는 꼭 맛볼 하와이 대표 디저트"],"details":["힐튼 하와이안 빌리지(아빠 학회장)와 매우 가까워 학회 끝난 오후나 해피아워(15시경)에 합류하기 좋습니다.","와이키키 해변 바로 앞 좌석은 인기가 매우 높으므로 OpenTable 사전 예약을 권장합니다."],"review":"비치프론트 오션뷰, 라이브 음악, $50 이상 2시간 무료 발렛, 만 3세 미만 키즈 파스타 무료까지—4인 가족 와이키키 다이닝 1티어입니다.","gallery":[{"src":"https://hnmxcwnlwjkvujysblmo.supabase.co/storage/v1/object/public/restaurant-images/images/articles/monkeypod-kitchen-waikiki-review/glass-red-wine-ocean-balcony-view.webp","cap":"몽키팟 키친 와이키키 아웃리거 리프 오션뷰"},{"src":"https://ultimatemaitai.com/wp-content/uploads/2022/06/IMG_2411-scaled.jpg","cap":"허니 릴리코이 폼을 올린 몽키팟 마이타이"},{"src":"https://i.ytimg.com/vi/sxN9siSnxHc/maxresdefault.jpg","cap":"몽키팟 키친 해피아워 피자와 마이타이"}]},{"area":"와이키키·카파훌루","title":"아란치노 디 마레 (Arancino di Mare)",
      "nearBase": true,"genre":"우동·면","highchair":true,"takeout":true,"parking":false,"badge":"숙소 도보 4분 · 하와이 최고 이탈리안 파스타","hours":"디 마레점 매일 16:45–21:15 (비치워크점 11:00–14:00, 16:00–21:30)","fee":"파스타 $30–$38 · 성게(우니) 파스타 $46 · 볼로네제 $35","familyCost":"4인 저녁 예상: $110–$145 (파스타 2+피자/리조또 1 · 세금·팁 포함)","img":"https://static.spotapps.co/website_images/ab_websites/115400_website_v1/video_poster_3.jpg","imgQuery":"Arancino di Mare Waikiki uni pasta Italian","officialUrl":"https://arancino-dimare.arancino.com/honolulu-arancino-di-mare-food-menu","mapUrl":"https://www.google.com/maps/search/?api=1&query=Arancino+di+Mare+2552+Kalakaua+Ave+Honolulu","bullets":["🍝 하와이 이탈리안 1위: 메리어트 와이키키 1층(숙소 도보 4분!) · 시그니처 생우니 크림 파스타($46)와 치즈휠 버섯 리조또($38) 명소","👶 아이 입맛 저격: 미국식 짠 음식에 지쳤을 때 볼로네제($35)·카치오 에 페페($30)·화덕피자로 만 5·2세 모두 맛있게 완식","🚶 숙소 초근접: 저녁 먹고 유모차로 4분 만에 Aston Waikiki Sunset 2510호로 바로 복귀할 수 있어 저녁 피로도 최소화","📅 예약 팁: 저녁 17:00–19:30은 만석이 잦으므로 OpenTable 사전 예약 권장(점심 방문은 비치워크점 이용)"],"details":["테이블 옆에서 커다란 파르미지아노 치즈 휠에 직접 비벼주는 버섯 리조또는 아이들도 신기해하며 잘 먹습니다.","야외 테라스 좌석은 유모차 진입이 특히 편합니다."],"review":"숙소에서 걸어서 4분! 하와이 음식에 살짝 물릴 중반쯤 아이들과 파스타·리조또로 기분 전환하기 가장 완벽한 이탈리안 레스토랑입니다.","gallery":[{"src":"https://static.spotapps.co/website_images/ab_websites/115400_website_v1/video_poster_3.jpg","cap":"아란치노 디 마레 와이키키 이탈리안 다이닝"},{"src":"https://static.spotapps.co/spots/3e/61ec7019b84d11a1ec7307582a71fc/full","cap":"아란치노 디 마레 시그니처 파스타 메뉴"}]},{"area":"와이키키·카파훌루","title":"코노스 와이키키 (Kono's Northshore)","genre":"고기·플레이트","highchair":false,"takeout":true,"parking":false,"badge":"12시간 훈연 칼루아 포크 · 아침·간식","hours":"매일 07:00–21:00 (2310 Kuhio Ave · 카파훌루·카일루아·할레이바 지점)","fee":"브렉퍼스트 봄버 $16.95 · 칼루아 포크 슬라이더(3개) $15 · 밀크셰이크 $8.95","familyCost":"4인 한끼 예상: $45–$60 (봄버 2+슬라이더 1+스무디 · 세금 포함 · 노팁)","img":"https://konosnorthshore.com/pluto-images/funnel/images/15d74673-86bd-4b9d-b9b2-4dbbddb9ee59?w=1920&quality=60&fit=cover","imgQuery":"Konos Waikiki kalua pork breakfast bomber burrito","officialUrl":"https://konosnorthshore.com/menu","mapUrl":"https://www.google.com/maps/search/?api=1&query=Konos+Northshore+Waikiki+2310+Kuhio+Ave+Honolulu","bullets":["🌯 12시간 훈연 칼루아 포크: 하와이 전통 방식으로 12시간 푹 익힌 부드러운 돼지고기·계란·감자·치즈를 말아낸 브렉퍼스트 봄버($16.95)","🍔 아이 추천 카일루아 슬라이더: 달콤한 하와이안 스윗 롤 3개에 부드러운 칼루아 포크를 채운 미니 버거($15)는 만 5·2세 손에 딱","🥤 수제 밀크셰이크 & 스무디: 파인애플·바나나·아이스크림이 들어간 Wipe Out 스무디($8.95)가 인기","🥡 아침 7시 오픈 포장 최적: 카운터 주문이라 빠르고 팁 부담이 적어 해변 피크닉·드라이브 출발 전 포장하기 좋습니다"],"details":["구아바 BBQ 소스는 달콤짭짤해 한국인 입맛에 잘 맞으며, 양이 묵직해 봄버 1개를 둘이 나눠 먹어도 든든합니다.","와이키키점(숙소 도보 12분) 외에도 카파훌루·카일루아·할레이바 본점이 있어 이동 중에도 들를 수 있습니다."],"review":"부드러운 12시간 칼루아 포크 부리또와 달콤한 미니 슬라이더가 일품. 아침 7시부터 밤 9시까지 부담 없이 포장하기 좋은 로컬 맛집입니다.","gallery":[{"src":"https://konosnorthshore.com/pluto-images/funnel/images/15d74673-86bd-4b9d-b9b2-4dbbddb9ee59?w=1920&quality=60&fit=cover","cap":"코노스 와이키키 12시간 로스트 칼루아 포크 메뉴"},{"src":"https://konosnorthshore.com/pluto-videos/7Tr8qsvxDiRB/fe252b51aca55f247a7a/poster.jpg","cap":"코노스 노스쇼어 브렉퍼스트 봄버 부리토"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh9crSf-zYMlPcnyDuO562xMgOzSM3nv7qrYH_OfBddvjuU-egGOsphCt0sxCT4mIJpw8uvCsu2HW9ijmfjTIKUifK-0e4H0i0jLinCUsmEGwP1UDYh2cZn_R3y0aOpgq4Ld4tlX6euQZI8/s1600/IMG_4210.JPG","cap":"칼루아 포크가 듬뿍 들어간 코노스 브렉퍼스트 봄버"}]},{"area":"와이키키·카파훌루","title":"트로픽스 바 앤 그릴 (힐튼 하와이안 빌리지)",
      "nearBase": true,"genre":"고기·플레이트","highchair":true,"takeout":false,"parking":false,"badge":"트립스토어 가족코스 · 힐튼 라군·불꽃놀이 바로 앞","hours":"매일 06:30–21:00 (알리이 타워 1층 비치프론트)","fee":"1인 $22–$38 (우베 팬케이크·로코모코·버거·키즈 메뉴)","familyCost":"4인 식사 예상: $90–$120 (메인 2–3개+키즈 메뉴 · 세금·팁 포함)","img":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Tropics-exterior-horizontal.jpg","imgQuery":"Tropics Bar Grill Hilton Hawaiian Village Waikiki beachfront","officialUrl":"https://www.hilton.com/en/hotels/hnlhwgv-hilton-grand-vacations-club-at-hilton-hawaiian-village/dining/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Tropics+Bar+Grill+2005+Kalia+Rd+Honolulu","bullets":["🏖️ 힐튼 라군·해변 정면 뷰: 아빠 학회장(힐튼 하와이안 빌리지) 알리이 타워 1층 비치프론트 야외 테라스 다이닝","🎆 금요 불꽃놀이 1열 명당: 12/18(금)·12/25(금) 19:45 힐튼 불꽃놀이를 식사하면서 감상할 수 있는 최고 위치(금요일 저녁은 조기 만석 주의)","🥞 올데이 가족 메뉴: 아침 우베 팬케이크·로코모코부터 저녁 파니올로 버거·피시 타코·키즈 메뉴까지 온 가족 취향 저격","📅 학회 기간 추천: 엄마+아이가 힐튼 듀크 카하나모쿠 라군에서 놀다가 아빠 학회 끝나는 시간에 맞춰 바로 저녁 먹기 최적"],"details":["트립스토어 유모차 4박 5일 가족 코스가 힐튼 라군 물놀이 직후 저녁 코스로 직접 추천하는 식당입니다.","야외 개방형 구조라 유모차를 테이블 옆에 세우기 편합니다."],"review":"아빠 학회장인 힐튼 해변 바로 앞! 라군 물놀이 후 합류 저녁이나 금요일 밤 불꽃놀이 관람 식사로 동선·분위기 모두 최고입니다.","gallery":[{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Tropics-exterior-horizontal.jpg","cap":"힐튼 하와이안 빌리지 트로픽스 바 & 그릴 비치프론트 외관"},{"src":"https://i.ytimg.com/vi/ObHnWQrXwnE/maxresdefault.jpg","cap":"와이키키 해변 바로 앞 트로픽스 바 & 그릴"}]},{"area":"와이키키·카파훌루","title":"와이올라 쉐이브 아이스 (Waiola Shave Ice)","genre":"베이커리·디저트","highchair":false,"takeout":true,"parking":true,"badge":"1940년 전통 · 숙소 차 5분 · 로컬 1티어","hours":"모일릴리 본점 매일 11:00–18:00 / 카파훌루점 11:00–18:00 (화 휴무)","fee":"쉐이브 아이스 $5–$8 (연유·아이스크림·팥·모찌 토핑 추가)","familyCost":"4인 간식 예상: $18–$25 (쉐이브 아이스 3개 · 팁 없음)","img":"https://mashija.com/wp-content/uploads/2019/01/SAM_8936.jpg","imgQuery":"Waiola Shave Ice Honolulu Kapahulu Hawaii","officialUrl":"https://www.waiolashaveice.co/hours-and-locations","mapUrl":"https://www.google.com/maps/search/?api=1&query=Waiola+Shave+Ice+3113+Mokihana+St+Honolulu","bullets":["❄️ 입에서 녹는 눈꽃 얼음: 1940년부터 사탕수수 수제 시럽과 매일 삶는 팥을 쓰는 호놀룰루 로컬 1티어 쉐이브 아이스","🚗 숙소 차 5분 초근접: 카파훌루점(3113 Mokihana St, 무료 주차·화 휴무)이 레인보우 드라이브인·레오나즈 바로 옆이라 간식 코스로 딱","🍧 아이 최애 조합: 릴리코이·망고·딸기 시럽에 바닐라 아이스크림+연유(Snow Cap)+모찌 볼 추가 시 만 5·2세 대만족","⏱️ 마츠모토 대안: 노스쇼어 마츠모토 줄이 너무 길거나 못 들렀을 때 와이키키 인근에서 더 부드러운 빙수를 즐기는 비법"],"details":["마감 5분 전(17:55) 라스트 오더이므로 오후 간식 시간(13:00–17:00)에 방문하세요.","카파훌루점은 화요일 휴무이므로 화요일에는 모일릴리 본점(2135 Waiola St)을 이용하면 됩니다."],"review":"마츠모토보다 얼음이 훨씬 곱다는 현지인들의 극찬! 숙소 차 5분 거리에서 무료 주차하고 즐기는 최고의 오후 디저트입니다.","gallery":[{"src":"https://mashija.com/wp-content/uploads/2019/01/SAM_8936.jpg","cap":"호놀룰루 로컬 명소 와이올라 쉐이브 아이스"},{"src":"https://www.tastingtable.com/img/gallery/waiola-shave-ice-honolulu-dessert/image-import.jpg","cap":"부드러운 눈꽃 식감의 와이올라 쉐이브 아이스"}]},{"area":"와이키키·카파훌루","title":"하우스 위드아웃 어 키 (할레쿨라니 선셋·훌라)","genre":"고기·플레이트","highchair":true,"takeout":false,"parking":false,"badge":"Lonely Planet 수록 · 매일 18:30 라이브 훌라","hours":"조식 07:00–10:30 / 런치 11:30–16:00 / 디너 17:00–21:30 (음악 17:30 · 훌라 18:30)","fee":"1인 $35–$65 · 시그니처 할레쿨라니 코코넛 케이크 $11","familyCost":"4인 저녁 예상: $130–$175 (마르게리타 피자+타코+메인+코코넛케이크 · 세금·팁 포함)","img":"https://i.vimeocdn.com/video/2152791605-5526c49b3fdfa4348336a87279c96b89cbf9abf4e076b5e42e24d19a4fa37e26-d?f=webp","imgQuery":"House Without a Key Halekulani Waikiki sunset hula","officialUrl":"https://www.halekulani.com/dining/house-without-a-key/","mapUrl":"https://www.google.com/maps/search/?api=1&query=House+Without+a+Key+2199+Kalia+Rd+Honolulu","bullets":["🌺 135년 키아웨 나무 아래 훌라: 5성급 할레쿨라니 호텔 야외 정원에서 매일 저녁 하와이안 음악(17:30–20:30)과 우아한 훌라(18:30–20:30) 감상","🍰 필수 디저트 코코넛 케이크: 전설의 할레쿨라니 코코넛 케이크($11)는 부드럽고 달콤해 온 가족이 감탄하는 시그니처","🍕 아이도 잘 먹는 메뉴: 화덕 마르게리타 피자·그릴드 피시 타코·버거·롤 등 품격 있으면서도 캐주얼하게 즐길 메뉴 구성","📅 예약 규칙: 정식 다이닝룸은 OpenTable 사전 예약 필수(미예약 시 1시간 대기), 잔디밭 선셋 칵테일 구역은 선착순"],"details":["리노베이션을 거쳐 실내·야외 공간이 더욱 넓어지고 쾌적해졌으며, 다이아몬드 헤드와 태평양 일몰이 정면으로 펼쳐집니다.","모바일 페이(애플페이 등)를 받지 않으므로 실물 신용카드를 지참하세요."],"review":"Lonely Planet이 꼽는 와이키키에서 가장 낭만적인 저녁. 135년 된 나무 아래서 매일 밤 펼쳐지는 라이브 훌라와 코코넛 케이크가 잊지 못할 밤을 만들어줍니다.","gallery":[{"src":"https://i.vimeocdn.com/video/2152791605-5526c49b3fdfa4348336a87279c96b89cbf9abf4e076b5e42e24d19a4fa37e26-d?f=webp","cap":"할레쿨라니 하우스 위드아웃 어 키 선셋과 훌라 공연"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Halekulani_Hotel.jpg?width=800","cap":"와이키키 할레쿨라니 호텔 전경"}]},{"area":"와이키키·카파훌루","title":"헤븐리 아일랜드 라이프스타일 (Heavenly)","genre":"브런치·카페","highchair":true,"takeout":true,"parking":false,"badge":"Lonely Planet 수록 · 유기농 브런치·해피아워","hours":"매일 07:00–21:30 (해피아워 14:00–18:00 · L.O. 20:30)","fee":"브런치 $18–$25 (해피아워 유기농 로코모코 $19 · 타코 $16)","familyCost":"4인 브런치/해피아워 예상: $70–$95 (로코모코+아사이볼+베이글 · 세금·팁 포함)","img":"https://tb-static.uber.com/prod/image-proc/processed_images/ae9e733a7b2a0bc3e74e7b815af84312/fb86662148be855d931b37d6c1e5fcbe.jpeg","imgQuery":"Heavenly Island Lifestyle Waikiki organic brunch loco moco","officialUrl":"https://www.heavenly-waikiki.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Heavenly+Island+Lifestyle+342+Seaside+Ave+Honolulu","bullets":["🥗 유기농 하와이 로컬 브런치: 하와이산 유기농 채소·콩·잡곡밥을 쓴 건강한 로코모코, 유자 미소 포케볼, 딘앤델루카 베이글 샌드위치","⏰ 하루 종일 영업 + 해피아워: 아침 7시부터 밤 9시 30분까지 쉬는 시간 없이 운영, 14:00–18:00 해피아워에 로코모코 $25→$19 할인","👶 아이 친화 식단: 자극적이지 않은 버터 치킨 카레·하이난 치킨 라이스·아사이볼·스무디가 있어 만 5·2세 건강식으로 안성맞춤","📍 접근성: 와이키키 중심 342 Seaside Ave(쇼어라인 호텔 1층) · 하와이카이 코코 마리나에도 2호점 운영"],"details":["Lonely Planet이 와이키키 첫날 아침 식사로 추천하는 감성 브런치 카페입니다.","주말 아침은 웨이팅이 생기므로 OpenTable 예약 또는 14시 해피아워 방문이 여유롭습니다."],"review":"기름진 미국 음식에 지쳤을 때 유기농 잡곡밥 로코모코와 신선한 아사이볼로 속을 편안하게 채워주는 와이키키 웰니스 브런치 명소입니다.","gallery":[{"src":"https://tb-static.uber.com/prod/image-proc/processed_images/ae9e733a7b2a0bc3e74e7b815af84312/fb86662148be855d931b37d6c1e5fcbe.jpeg","cap":"헤븐리 아일랜드 라이프스타일 오가닉 브런치"},{"src":"https://ak-d.tripcdn.com/images/1mi70224x8y8hec8q2C37_W_320_0_R5_Q30.jpg?proc=source/trip","cap":"와이키키 헤븐리 아일랜드 라이프스타일 로코모코와 아사이 보울"}]},{"area":"알라모아나·카카아코","title":"사이드 스트리트 인 (Side Street Inn)","genre":"고기·플레이트","highchair":true,"takeout":true,"parking":true,"badge":"하와이 로컬 전설 · 대용량 패밀리 셰어","hours":"호파카 본점 화–금 16:00–20:00 · 토–일 12:00–20:00 (월 휴무 / 비치워크점 매일)","fee":"패밀리 대용량 요리 $20–$32 (2–3개 시켜 4인 공유)","familyCost":"4인 저녁 예상: $75–$100 (폭찹+김치볶음밥+치킨 공유 · 세금·팁 포함)","img":"https://farm9.staticflickr.com/8619/16702444986_ed73500458_b.jpg","imgQuery":"Side Street Inn Honolulu pan fried pork chops fried rice","officialUrl":"https://sidestreetinn.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Side+Street+Inn+1225+Hopaka+St+Honolulu","bullets":["🍖 셰프들의 퇴근 맛집: 하와이 유명 셰프들이 찾는 전설의 로컬 맛집 — 겉바속촉 팬 프라이드 포크찹·본리스 갈비·바삭한 프라이드 치킨","🍚 패밀리 셰어 최적화: 모든 메뉴가 3–4인용 대용량이라 포크찹 + 볶음밥(아이용 안 매운 버전 가능) + 갈릭 에다마메만 시켜도 푸짐","📍 두 곳 선택 가능: 알라모아나 인근 호파카 본점(1225 Hopaka St, 월 휴무) 또는 와이키키 비치워크점(280 Beach Walk, 매일 영업)","🥡 포장 활용 팁: 양이 워낙 많아 남기면 자연스럽게 다음 날 숙소 아침이 되며, 전화 포장 주문도 편리"],"details":["김치 볶음밥은 어른들 취향 저격, 아이들을 위해 기본 볶음밥(Fried Rice)이나 프라이드 치킨·갈릭 버섯을 곁들이면 완벽합니다.","저녁 피크(18:00–19:30)에는 웨이팅이 있으므로 전화 예약 또는 16:30 이른 저녁을 추천합니다."],"review":"하와이 로컬 음식의 진수! 겉바속촉 포크찹과 푸짐한 볶음밥을 4인 가족이 나눠 먹으면 가성비와 만족도 모두 최고입니다.","gallery":[{"src":"https://farm9.staticflickr.com/8619/16702444986_ed73500458_b.jpg","cap":"사이드 스트리트 인 시그니처 팬 프라이드 포크찹과 볶음밥"},{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/HiM0609Web-V2029.jpg","cap":"호놀룰루 로컬 펍 사이드 스트리트 인"}]},{"area":"알라모아나·카카아코","title":"지피스 (Zippy's · 맥컬리 / 카파훌루)","genre":"고기·플레이트","highchair":true,"takeout":true,"parking":true,"badge":"하와이 국민 식당 · 무료 주차 · 키즈밀","hours":"카파훌루 매일 06:00–22:00 / 맥컬리 일–목 06:00–22:00 · 금–토 –24:00","fee":"집팩(Zip Pac) $16.55 · 칠리밥 $10.20 · 사이민 $7.60 · 로코모코 $17.30","familyCost":"4인 한끼 예상: $45–$60 (집팩+사이민+칠리치킨 · 세금 포함 · 포장 시 노팁)","img":"https://www.hawaiimagazine.com/wp-content/uploads/2023/03/h/d/01-zippys-chili-swp-1024x683.jpg","imgQuery":"Zippys Hawaii chili Zip Pac saimin Honolulu","officialUrl":"https://www.zippys.com/locations/kapahulu","mapUrl":"https://www.google.com/maps/search/?api=1&query=Zippys+Kapahulu+601+Kapahulu+Ave+Honolulu","bullets":["🍱 하와이 로컬 소울푸드: 오아후 현지인들이 가장 사랑하는 국민 패밀리 레스토랑 — 치킨·스팸·생선튀김·데리야키가 한 도시락에 담긴 Zip Pac($16.55)","🍜 아이들 100% 성공 메뉴: 담백한 하와이식 국수 사이민($7.60), 치킨카츠($15.20), 코리안 프라이드 치킨($16.85), 스파게티($14)까지 메뉴 천국","🚗 무료 주차 & 늦은 영업: 카파훌루점(숙소 차 5분)·맥컬리점(알라모아나 차 3분) 모두 무료 주차장 보유, 밤 10–12시까지 열어 야식·비행기 도착날 최고","🍩 나폴레옹 베이커리 내장: 매장 안 베이커리에서 갓 튀긴 말라사다와 애플냅스(Apple Napple) 간식까지 한 번에 해결"],"details":["매장 내 패스트푸드 카운터(포장·노팁)와 레스토랑 홀(아기의자 완비)이 나뉘어 있어 상황에 맞게 골라 이용할 수 있습니다.","크리스마스 시즌에는 홀리데이 패밀리 팩 사전 예약도 운영합니다."],"review":"늦은 밤 도착하거나 아이들 밥 메뉴가 고민될 때 실패 확률 0%인 하와이 국민 식당. 무료 주차에 사이민·집팩·칠리까지 가성비가 압도적입니다.","gallery":[{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2023/03/h/d/01-zippys-chili-swp-1024x683.jpg","cap":"지피스 대표 메뉴 하와이안 칠리"},{"src":"https://aloha-state-daily-img.imgix.net/Articles/Zippys-Korean-fried-chicken-and-chili-plate.jpg?ixlib=js-3.8.0&q=75&auto=compress&fm=webp","cap":"지피스 코리안 프라이드 치킨 & 칠리 믹스 플레이트"},{"src":"https://i0.wp.com/static.flickr.com/100/299662195_076de0a555.jpg","cap":"지피스 시그니처 벤토 집 팩(Zip Pac)"}]},{"area":"알라모아나·카카아코","title":"모쿠 키친 (Moku Kitchen · SALT 카카아코)","genre":"고기·플레이트","highchair":true,"takeout":true,"parking":false,"badge":"해피아워 화덕피자 $12 · 칠드런스센터 차 3분","hours":"일–수 11:00–21:00 / 목–토 11:00–22:00 (해피아워 매일 14:00–17:30)","fee":"해피아워 화덕피자 $12 · 스몰플레이트 50% 할인 · 마이타이 $7 할인","familyCost":"4인 해피아워 예상: $65–$85 (화덕피자 2+스몰플레이트 2 · 세금·팁 포함)","img":"https://www.mokukitchen.com/img/slideshow/slide_image1.jpg","imgQuery":"Moku Kitchen SALT Kakaako Honolulu pizza happy hour","officialUrl":"https://www.mokukitchen.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Moku+Kitchen+660+Ala+Moana+Blvd+Honolulu","bullets":["🍕 최강 해피아워(14:00–17:30): 메리맨 셰프 계열(몽키포드 자매점) — 매일 오후 화덕피자 $12, 스몰플레이트 50% 할인, 몽키포드 마이타이 $7 할인!","🎨 카카아코 완벽 동선: 하와이 칠드런스 디스커버리 센터(차 3분)와 카카아코 벽화거리 바로 앞 SALT 1층이라 놀이 후 이른 저녁 최적","🎶 쾌적한 실내 & 라이브 음악: 천장이 높고 에어컨이 시원하며 매일 16시·18시 라이브 음악이 흘러 아이들과 편하게 식사 가능","🍗 인기 메뉴: 로티세리 치킨, 갈릭 트러플 프라이, 버섯 트러플 화덕피자, 하와이안 타로 라비올리, 무알콜 버진 마이타이"],"details":["SALT 주차장 이용 시 식당에서 주차 발리데이션(할인)을 받을 수 있습니다.","와이키키 몽키포드 키친보다 예약이 수월하고 해피아워 피자 가격이 더 저렴해 가성비 가족 식사로 강력 추천합니다."],"review":"칠드런스 디스커버리 센터 놀고 나와 오후 2시–5시 30분 해피아워에 화덕피자 $12·애피타이저 반값으로 즐기는 카카아코 최고의 가족 맛집입니다.","gallery":[{"src":"https://www.mokukitchen.com/img/slideshow/slide_image1.jpg","cap":"솔트 앳 아워 카카아코 모쿠 키친 공식 다이닝"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgjv9uRIc-0jGZ_78CGuMlBFEYe9Tnu9_s8SdjxW91YAeKv7UgQW4BKGDnSyWvUr9laXhHMwqh_iZJcHEXSVuTAeGWfLeTk8ZFe_EsSwgph0ESOSgr8UWNBsp8c0QL_7NI7Yl4qFpkexBOB/s1600/MokuKitchen1.jpg","cap":"모쿠 키친 해피아워 마이타이와 스몰 플레이트"}]},{"area":"알라모아나·카카아코","title":"헬레나스 하와이안 푸드 (Helena's Hawaiian Food)","genre":"고기·플레이트","highchair":false,"takeout":true,"parking":true,"badge":"제임스 비어드 수상 · 12/20–1/5 겨울휴무 주의!","hours":"화–금 10:00–19:30 (토·일·월 휴무 / 매년 12/20–1/5 장기 휴무)","fee":"세트 메뉴 A–D $20.25–$49.70 · 칼루아 피그 $6.60 · 피피카울라 $19.20","familyCost":"4인 한끼 예상: $55–$75 (세트 메뉴 C+밥 추가 · 세금·팁 포함)","img":"https://farm8.staticflickr.com/7610/16855786812_6f7822f421_b.jpg","imgQuery":"Helenas Hawaiian Food Honolulu kalua pig pipikaula","officialUrl":"https://helenashawaiianfood.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Helenas+Hawaiian+Food+1240+N+School+St+Honolulu","bullets":["🏆 제임스 비어드 수상 전설: 1946년 개업, 하와이 전통 음식의 살아있는 전설 — 부드러운 칼루아 피그와 달콤 짭짤한 훈제 LA갈비 피피카울라(Pipikaula)","🚨 12월 휴무 필독: 화–금만 영업하며 공식 공지상 매년 12/20–1/5 장기 겨울 휴무! 이번 여행에서는 12/15(화)–12/18(금)에만 방문 가능","🏛️ 비숍 박물관 차 3분: 비숍 박물관(숙소 키 무료 혜택) 관람 전후 점심으로 묶기 완벽한 거리","🍽️ 주문 팁: 메뉴 C($39.45 — 칼루아 피그+로미 연어+피피카울라+밥 2스쿱)에 밥·치킨 롱라이스를 추가하면 아이들도 잘 먹습니다"],"details":["전통 포이(Poi)는 시큼한 발효 타로라 호불호가 갈리므로 아이 동반 시 밥(2 Scoops Rice) 옵션을 추천합니다.","주차장이 아담하고 점심시간 줄이 길어 온라인 사전 주문 후 포장하는 것도 좋은 방법입니다."],"review":"비숍 박물관 차 3분 거리의 진짜 하와이 전통 음식 성지! 단 12/20부터 겨울 휴무에 들어가므로 12/15–18 평일에만 노려야 하는 한정판 맛집입니다.","gallery":[{"src":"https://farm8.staticflickr.com/7610/16855786812_6f7822f421_b.jpg","cap":"헬레나스 하와이안 푸드 칼루아 피그와 피피카울라 정식"},{"src":"https://tb-static.uber.com/prod/image-proc/processed_images/93abbadced9472246c3c81b9716694cb/5283d81c664b43c5f57a3a186d273063.jpeg","cap":"전통 하와이 가정식 헬레나스 하와이안 푸드"}]},{"area":"다이아몬드헤드·동부","title":"코나 브루잉 컴퍼니 펍 (코코 마리나)","genre":"고기·플레이트","highchair":true,"takeout":true,"parking":true,"badge":"하나우마·씨라이프 직후 · 마리나 뷰 · 무료 주차","hours":"매일 11:00–20:00 (코코 마리나 센터 1층 부두 앞)","fee":"1인 $18–$30 (수제 피자·버거·키즈 메뉴·48종 생맥주 탭)","familyCost":"4인 점심/저녁 예상: $75–$100 (피자+버거+키즈밀 · 세금·팁 포함)","img":"https://kokomarinacenter.com/wp-content/uploads/2020/07/KokoMarinaCenter-KonaBrewingCo.jpg","imgQuery":"Kona Brewing Company Koko Marina Hawaii Kai Oahu","officialUrl":"https://www.hawaiitours.com/restaurants/kona-brewing-company-at-koko-marina/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Kona+Brewing+Hawaii+Kai+7192+Kalanianaole+Hwy+Honolulu","bullets":["⛵ 동부 최고의 마리나 펍: 12/23 씨라이프 파크·12/24 하나우마 베이 스노클링 직후 차 5분 거리에서 무료 주차하고 쉬는 최고의 식당","🍕 맥아 반죽 화덕피자: 코나 맥주 발효 반죽으로 구운 피자, 수제 버거, 피시앤칩스, 키즈 메뉴까지 온 가족이 호불호 없이 만족","🍺 하와이 본토 직송 생맥주: 빅 웨이브·롱보드 등 48개 탭 생맥주(운전자는 무알콜 루트비어·열대 주스 추천)","👶 아이 친화 야외 라나이: 탁 트인 마리나 부두 전망 테라스에 아기의자 완비, 유모차 주차도 넉넉합니다"],"details":["참좋은여행 등 동부 코스에서 들르는 코코 마리나 센터의 대표 레스토랑입니다.","주말 점심시간에는 웨이팅이 생기므로 11:30 이전이나 13:30 이후 방문이 쾌적합니다."],"review":"하나우마 베이 물놀이 끝나고 배고플 때 무료 주차 + 마리나 바람 + 아이들이 좋아하는 화덕피자까지 완벽하게 해결되는 동부 1순위 식당입니다.","gallery":[{"src":"https://kokomarinacenter.com/wp-content/uploads/2020/07/KokoMarinaCenter-KonaBrewingCo.jpg","cap":"코코 마리나 센터 코나 브루잉 컴퍼니 워터프론트 펍"},{"src":"https://www.hawaiitours.com/wp-content/uploads/2024/08/konabrewinghawaii-location-slide-front-view-product-image.jpg","cap":"하와이 카이 코나 브루잉 컴퍼니 매장 전경"}]},{"area":"다이아몬드헤드·동부","title":"보가츠 카페 (Bogart's Cafe · 몬사라트)","genre":"브런치·카페","highchair":true,"takeout":true,"parking":false,"badge":"Moon 가이드북 수록 · 숙소 차 5분 · 브런치","hours":"매일 07:00–15:00 (오후 3시 마감 주의)","fee":"아사이볼 $14–$16 · 마마 볶음밥 $18–$20 · 에그 베네딕트 $19–$22","familyCost":"4인 브런치 예상: $55–$75 (볶음밥+아사이볼+와플/베네딕트 · 세금 포함)","img":"https://static.spotapps.co/website_images/ab_websites/147616_website_v1/video_poster.jpg","imgQuery":"Bogarts Cafe Monsarrat Honolulu acai bowl fried rice","officialUrl":"https://bogartscafe.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Bogarts+Cafe+3045+Monsarrat+Ave+Honolulu","bullets":["🍳 다이아몬드 헤드 기슭 브런치 명소: 12/21 다이아몬드 헤드 하산 후 파이오니어 살룬 바로 옆(3045 Monsarrat Ave)에서 즐기는 로컬 브런치","🍚 시그니처 3대 메뉴: 고소한 마마 볶음밥(Mama's Fried Rice), 진한 아사이볼, 망고 크림 팬케이크·크랩케이크 에그 베네딕트","👶 아이 친화 구성: 볶음밥과 과일 듬뿍 아사이볼·팬케이크는 만 5·2세 모두 맛있게 먹으며 실내·야외 테라스 좌석 모두 쾌적","⏰ 오후 3시 마감 & 주차: 아침 7시 오픈이라 일찍 가기 좋고, 몬사라트 도로변 주차 또는 뒤편 소규모 주차장 이용"],"details":["Moon 가이드북이 다이아몬드 헤드 등반 직후 점심 코스로 직접 추천하는 단골 맛집입니다.","카운터 선주문 방식이라 팁 부담이 적고 온라인 픽업 주문도 지원합니다."],"review":"숙소 차 5분, 다이아몬드 헤드 하산 직후 볶음밥과 아사이볼로 든든하게 에너지 충전하는 몬사라트 대표 브런치 카페입니다.","gallery":[{"src":"https://static.spotapps.co/website_images/ab_websites/147616_website_v1/video_poster.jpg","cap":"몬사랏 애비뉴 보가츠 카페 브런치"},{"src":"https://static.spotapps.co/website_images/ab_websites/147616_website_v1/social_share.jpg","cap":"보가츠 카페 시그니처 아사이 보울과 볶음밥"}]},{"area":"다이아몬드헤드·동부","title":"코코 헤드 카페 (Koko Head Cafe · 카이무키)","genre":"브런치·카페","highchair":true,"takeout":true,"parking":false,"badge":"Fodor's·Frommer's 수록 · 호놀룰루 1티어 브런치","hours":"브런치 월–금 08:00–13:00 · 토–일 08:00–14:00 (디너 금–월 17:00–21:00)","fee":"1인 $20–$30 (콘플레이크 프렌치토스트·코코모코·비빔밥 스키렛)","familyCost":"4인 브런치 예상: $75–$95 (메인 2–3개 공유 · 세금·팁 포함)","img":"https://d1w7312wesee68.cloudfront.net/YIkg6dstxRTUpfpydJZg1QqD9_cW75hcTZchlTRXKq4/resize:fit:720:720/plain/s3://toasttab/restaurants/restaurant-23113000000000000/menu/items/6/item-400000000290228076_1695417233.jpg","imgQuery":"Koko Head Cafe Kaimuki Honolulu cornflake french toast","officialUrl":"https://kokoheadcafe.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Koko+Head+Cafe+1120+12th+Ave+Honolulu","bullets":["🍞 호놀룰루 최고 평점 브런치: 유명 셰프 리앤 웡(Lee Anne Wong)이 이끄는 카이무키 대표 브런치 — 바삭한 콘플레이크 프렌치토스트 필수!","🥘 한국인 취향 저격 메뉴: 돌솥에 지글지글 나오는 브렉퍼스트 비빔밥 스키렛, 덴뿌라 김치가 올라간 시그니처 코코모코(Koko Moco)","🚗 숙소 차 10분: 카이무키 12th Ave(1120 12th Ave) 위치 · 인근 공영 유료 주차장(Kaimuki Municipal Lot) 이용 시 편리","⏰ 짧은 브런치 시간 주의: 평일 13시·주말 14시 마감이라 08:00–09:00 이른 방문 또는 사전 예약 권장"],"details":["Frommer's 7일 코스와 Fodor's 카이무키 미식 추천에 모두 수록된 하와이 대표 셰프 브런치입니다.","콘플레이크 프렌치토스트는 달콤하고 바삭해 만 5·2세 아이들이 특히 좋아합니다(베이컨은 따로 요청 가능)."],"review":"Fodor's와 Frommer's가 모두 꼽는 카이무키 전설의 브런치. 콘플레이크 프렌치토스트와 돌솥 비빔밥 스키렛 조합은 꼭 먹어볼 만합니다.","gallery":[{"src":"https://d1w7312wesee68.cloudfront.net/YIkg6dstxRTUpfpydJZg1QqD9_cW75hcTZchlTRXKq4/resize:fit:720:720/plain/s3://toasttab/restaurants/restaurant-23113000000000000/menu/items/6/item-400000000290228076_1695417233.jpg","cap":"코코 헤드 카페 시그니처 코코모코"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhRZxrkSB4SrBbVwnlK2Ppx4d7IdP4TbhuPKjIBo7NBhd1FrMIQURITUAQtkSCq5MX4H9TY4NwoiFSmPmP_vrfXgu8gcr_mZ9qqdTq9e_YC-7RkMH7ukABA2xaOjEJszb1BcBict1yPtyC/s640/blogger-image--1881885351.jpg","cap":"카이무키 코코 헤드 카페 콘플레이크 프렌치 토스트"}]},{"area":"다이아몬드헤드·동부","title":"오버 이지 카일루아 (Over Easy)","genre":"브런치·카페","highchair":true,"takeout":true,"parking":true,"badge":"Lonely Planet 수록 · 카일루아 1티어 브런치","hours":"수–금 07:00–13:00 / 토–일 07:00–13:30 (월·화 휴무)","fee":"1인 $18–$26 (칼루아 피그 해시·크리스피 팬케이크·오믈렛)","familyCost":"4인 브런치 예상: $65–$85 (메인 2–3개 공유 · 세금·팁 포함)","img":"https://images.squarespace-cdn.com/content/v1/5ec2e1554255c71a620c7e27/1589861893709-P8FPM0CRBW61R7FE54UK/ono-over-easy-seating.jpg","imgQuery":"Over Easy Kailua Oahu brunch kalua pig hash","officialUrl":"https://www.overeasyhi.com/over-easy","mapUrl":"https://www.google.com/maps/search/?api=1&query=Over+Easy+418+Kuulei+Rd+Kailua+HI","bullets":["🍳 카일루아 로컬 1등 브런치: 부츠 앤 키모스(화·수 휴무) 대안 1순위 — 바삭한 감자 위에 칼루아 포크와 수란을 올린 칼루아 피그 해시","📞 30분 전 전화 웨이팅 꿀팁: 사전 예약은 안 받지만 도착 30분 전 전화(808-260-1732)로 대기 명단에 미리 이름 등록 가능!","🥞 아이 추천 메뉴: 가장자리가 바삭한 크리스피 버터밀크 팬케이크·스크램블 에그·신선한 콜드프레스 주스","🅿️ 주차 & 휴무: 도보 거리 카일루아 공영 주차장 이용 편리 · 월·화 휴무(12/25 성탄절은 별도 확인 필요)"],"details":["Lonely Planet 오아후 3일 코스가 카일루아 비치 방문 당일 아침 식사로 직접 선정한 명소입니다.","대기가 길면 온라인 테이크아웃 주문 후 카일루아 비치 공원 피크닉 테이블에서 먹는 것도 멋진 방법입니다."],"review":"부츠 앤 키모스 줄이 너무 길거나 수요일에 카일루아를 갈 때 최고의 대안! 30분 전 전화 대기를 걸어두면 아이들과 기다림 없이 바로 들어갈 수 있습니다.","gallery":[{"src":"https://images.squarespace-cdn.com/content/v1/5ec2e1554255c71a620c7e27/1589861893709-P8FPM0CRBW61R7FE54UK/ono-over-easy-seating.jpg","cap":"카일루아 오버 이지 브런치 카페 실내"},{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhZ0gpBfXxCxThMJ9mUWv-VdNUfy2PidPeJzzneVKgiCqUEAVzAFBdJOjGTKyZyo1Zjcr6Gkn7Pnwqe-RcefXh8Gf78DnennG3hANdauhhMJwLW63n3iUT2DFmmmmsX38XajEb1Vt4-H8J/s280/overeasy-kalua-pig-hash.jpg","cap":"오버 이지 인기 메뉴 칼루아 피그 해시"}]},{"area":"다이아몬드헤드·동부","title":"아일랜드 스노우 카일루아 (Island Snow)","genre":"베이커리·디저트","highchair":false,"takeout":true,"parking":true,"badge":"Lonely Planet 수록 · 오바마 단골 쉐이브아이스","hours":"카일루아 본점 월–목 10:00–18:00 · 금–일 10:00–19:00 (로열하와이안점 10–21시)","fee":"쉐이브 아이스 $5–$8 (오바마 스노우바마 조합 인기)","familyCost":"4인 간식 예상: $18–$25 (쉐이브 아이스 3개 · 팁 없음)","img":"https://cloudfront-us-east-1.images.arcpublishing.com/gray/2FBJ3Q3X2FDKDG2LMCU5DKU44M.jpg","imgQuery":"Island Snow Kailua shave ice Oahu Hawaii","officialUrl":"https://islandsnow.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Island+Snow+Hawaii+130+Kailua+Rd+Kailua","bullets":["🍧 오바마 전 대통령 단골집: 1979년 창업, 카일루아 비치 센터 내 위치 — 체리·레몬라임·패션구아바를 섞은 Snowbama 시그니처","🏖️ 카일루아 비치 1분 연계: 칼라파와이 마켓 바로 옆(130 Kailua Rd)이라 해변 물놀이 후 시원한 빙수 간식으로 완벽한 동선","👕 서프 숍 겸업: 하와이 로컬 감성 키즈·성인 티셔츠와 모자 구경하는 재미도 쏠쏠","📍 와이키키 지점: 카일루아까지 못 가도 로열 하와이안 센터 B동 1층 지점(매일 10:00–21:00)에서 같은 빙수를 맛볼 수 있습니다"],"details":["Lonely Planet이 카일루아 비치 오후 간식으로 칼라파와이 마켓과 함께 추천하는 명소입니다.","카일루아 비치 센터 주차장 이용 가능하며, 천연 시럽 옵션도 선택할 수 있어 아이들에게 좋습니다."],"review":"카일루아 비치 물놀이 후 칼라파와이 마켓 옆에서 먹는 시원한 오바마 쉐이브아이스! 줄도 마츠모토보다 훨씬 짧아 아이들과 들르기 편합니다.","gallery":[{"src":"https://cloudfront-us-east-1.images.arcpublishing.com/gray/2FBJ3Q3X2FDKDG2LMCU5DKU44M.jpg","cap":"카일루아 비치 인근 아일랜드 스노우 쉐이브 아이스"},{"src":"https://islandsnow.com/cdn/shop/files/R0003927_300x.jpg?v=1789757004","cap":"카일루아 아일랜드 스노우 하와이 공식 매장"}]},{"area":"다이아몬드헤드·동부","title":"하우 트리 (Hau Tree · 카이마나 비치)","genre":"브런치·카페","highchair":true,"takeout":false,"parking":false,"badge":"Lonely Planet 수록 · 산스수시 비치 바로 앞","hours":"평일 08:00–21:00 / 주말 07:30–21:00 (해피아워 14:00–16:30 무료 주차)","fee":"브런치 1인 $25–$40 · 저녁 $50–$80 (12/24–25 크리스마스 코스 별도)","familyCost":"4인 브런치 예상: $95–$130 (에그베네딕트+팬케이크+페이스트리보드 · 세금·팁 포함)","img":"https://www.kaimana.com/content/uploads/2026/03/DSC9453.webp","imgQuery":"Hau Tree Kaimana Beach Hotel Honolulu beachfront brunch","officialUrl":"https://www.kaimana.com/dine/hau-tree/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Hau+Tree+2863+Kalakaua+Ave+Honolulu","bullets":["🌴 하우 나무 아래 비치프론트: 카이마나 비치 호텔 1층, 산스 수시 해변 백사장 바로 앞에서 파도 소리 들으며 먹는 하와이 최고 분위기 브런치","🥐 시그니처 메뉴: 하우 트리 에그 베네딕트, 칼라만시 리코타 팬케이크, 갓 구운 페이스트리 보드($19 — 크루아상·스콘·바나나브레드)","🚗 숙소 초근접 & 해피아워: 숙소에서 도보 18분(카피올라니 공원 산책) 또는 차 4분 · 매일 14:00–16:30 파우하나 해피아워는 무료 주차 제공","📅 예약 필수: 바다 바로 앞 야외 테이블은 인기가 매우 높으므로 OpenTable 사전 예약 권장(12/24–25 저녁은 $160 코스 전용)"],"details":["Lonely Planet이 와이키키 첫날 감성 다이닝으로 꼽는 명소이며, 식사 전후 바로 앞 산스 수시 비치에서 아이들과 모래놀이하기 좋습니다.","와이키키 아쿠아리움(도보 3분) 관람 전후 브런치 코스로 묶으면 완벽합니다."],"review":"발끝에 모래사장이 닿을 듯한 하우 나무 아래에서 즐기는 그림 같은 브런치. 아쿠아리움이나 산스 수시 비치 나들이와 묶으면 최고의 한 끼가 됩니다.","gallery":[{"src":"https://www.kaimana.com/content/uploads/2026/03/DSC9453.webp","cap":"카이마나 비치 호텔 하우 트리 오션프론트 다이닝"},{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2021/01/hautree-opener.jpg","cap":"하우 트리 나무 아래 비치프론트 브런치"},{"src":"https://ultimatemaitai.com/wp-content/uploads/2023/09/IMG_4552-scaled.jpg","cap":"하우 트리 라나이 브런치와 트로피컬 칵테일"}]},{"area":"노스쇼어·PCC 방면","title":"세븐 브라더스 버거 (Seven Brothers · 라이에/카후쿠)","genre":"고기·플레이트","highchair":true,"takeout":true,"parking":true,"badge":"12/22 PCC 바로 옆 · 하와이 1티어 수제버거","hours":"월–토 11:00–21:00 (일요일 휴무 · 라이에/카후쿠/할레이바 지점)","fee":"치즈버거 $11 · 파니올로 버거 $14.50 · 코코넛 쉬림프 $22 · 감자튀김 $4","familyCost":"4인 점심 예상: $55–$70 (버거 2–3+코코넛 쉬림프+감자튀김 · 세금 포함)","img":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhV8oOEQ-QjwLsGmq4wpzTwg4sqRs92IvIV3e32tMYohSgPGO6rhqwkfmUP_LkI0v4oQvwR6i0c_tE7gJoq27LWPmsyyrHlreOgbVpjGtv5G6MkgMUvBMyYRi-gO2sooWmKthByWKDOP2w/s1600/seven-brothers-laie.jpg","imgQuery":"Seven Brothers Burgers Laie Kahuku Oahu Hawaii","officialUrl":"https://www.sevenbrothersburgers.com/laie","mapUrl":"https://www.google.com/maps/search/?api=1&query=Seven+Brothers+Burgers+55-510+Kamehameha+Hwy+Laie","bullets":["🍔 12/22 PCC 점심 0순위: 폴리네시안 문화센터(PCC)에서 차 2분(라이에 쇼핑센터) — 무료 주차, 빠르고 푸짐한 하와이 최고 평점 수제버거","🍍 시그니처 메뉴: 구운 파인애플+어니언링+베이컨이 들어간 Shez's Paniolo($14.50), 아보카도 Shem($14), 바삭한 코코넛 마카다미아 쉬림프($22)","👶 아이들 대만족: 클래식 치즈버거($11)·테리야키 치킨 샌드위치($12)·홈프라이($4)가 부드럽고 맛있어 만 5·2세 완식 보장","⚠️ 일요일 휴무 주의: 매주 일요일 휴무(12/22 화요일 PCC 당일은 정상 영업!) · 카후쿠점과 할레이바점도 운영"],"details":["12/22 PCC 입장(12:15) 직전 11:15경 라이에점에서 점심을 해결하거나, 코코넛 쉬림프·감자튀김을 간식으로 포장해 가면 완벽합니다.","코코넛 마카다미아 쉬림프는 1마리($3)씩 추가 주문도 가능합니다."],"review":"12/22 폴리네시안 문화센터 바로 옆에서 즐기는 하와이 최상급 수제버거! 파인애플 파니올로 버거와 코코넛 쉬림프 조합은 놓치면 아쉽습니다.","gallery":[{"src":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhV8oOEQ-QjwLsGmq4wpzTwg4sqRs92IvIV3e32tMYohSgPGO6rhqwkfmUP_LkI0v4oQvwR6i0c_tE7gJoq27LWPmsyyrHlreOgbVpjGtv5G6MkgMUvBMyYRi-gO2sooWmKthByWKDOP2w/s1600/seven-brothers-laie.jpg","cap":"라이에 세븐 브라더스 파니올로 버거와 프라이즈"},{"src":"https://i.ytimg.com/vi/w538ISXHnYE/maxresdefault.jpg","cap":"노스쇼어 로컬 수제버거 맛집 세븐 브라더스"}]},{"area":"노스쇼어·PCC 방면","title":"카후쿠 팜스 (Kahuku Farms)","genre":"브런치·카페","highchair":true,"takeout":true,"parking":true,"badge":"Lonely Planet 수록 · 농장 직송 카페 · 무료 주차","hours":"목–월 11:00–16:00 (화·수·12/25 휴무)","fee":"구운 바나나브레드 $6.50 · 아사이볼·파니니 $13–$16 · 릴리코이 소르베 $6.50","familyCost":"4인 간식/점심 예상: $45–$60 (파니니 2+바나나브레드+아사이볼 · 팁 없음)","img":"https://kahukufarms.com/cdn/shop/files/KF_cafe_exterior_1366x520_0272cb63-8266-4626-9d43-b33e74b3ac95.jpg?v=1667559615&width=1500","imgQuery":"Kahuku Farms Oahu North Shore farm cafe banana bread","officialUrl":"https://kahukufarms.com/pages/cafe-menu","mapUrl":"https://www.google.com/maps/search/?api=1&query=Kahuku+Farms+56-800+Kamehameha+Hwy+Kahuku","bullets":["🍌 농장 직송 팜투테이블: 직접 재배한 하와이산 아사이·애플바나나·파파야·카카오로 만든 아사이볼, 구운 바나나브레드 선데($8.50), 구운 채소 파니니","🌿 아이 친화 야외 정원: 넓은 야외 피크닉 테이블과 잔디 공간, 무료 주차가 갖춰져 드라이브 중간 아이들 뛰어놀며 쉬기 최고","🎁 선물 강추: 농장 자체 제작 릴리코이 버터와 하와이산 초콜릿은 와이키키에서 구하기 어려운 고급 선물","⚠️ 화·수 휴무 주의: 목–월 11:00–16:00만 영업(화·수 휴무이므로 12/22 화요일 PCC 날은 쉬니 노스쇼어 날 목–월 방문!)"],"details":["Lonely Planet이 노스쇼어 드라이브 필수 식사·간식 정차지로 추천하는 청정 농장 카페입니다.","하와이산 파파야 반쪽+아이스크림($6)과 릴리코이 소르베($6.50)는 만 5·2세 아이들이 정말 좋아합니다."],"review":"노스쇼어 농장에서 방금 딴 과일로 만든 바나나브레드와 아사이볼! 화·수 휴무만 피하면 아이들과 가장 힐링되는 북부 카페입니다.","gallery":[{"src":"https://kahukufarms.com/cdn/shop/files/KF_cafe_exterior_1366x520_0272cb63-8266-4626-9d43-b33e74b3ac95.jpg?v=1667559615&width=1500","cap":"카후쿠 팜스 노스쇼어 팜 카페 외관"},{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/HiM0315-dc-7992.jpg","cap":"카후쿠 팜스 농장 직송 과일 스무디와 카페 메뉴"}]},{"area":"노스쇼어·PCC 방면","title":"로미스 카후쿠 새우 (Romy's Kahuku Prawns)","genre":"씨푸드·새우","highchair":false,"takeout":true,"parking":true,"badge":"양식장 직영 원조 · 지오바니 양대산맥 · 무료 주차","hours":"월·화·금–일 10:30–16:30 / 수–목 10:30–15:00 (재료 소진 시 조기 마감)","fee":"버터 갈릭 새우/왕새우 플레이트 약 $14–$18 · 찐 새우 1lb 약 $18","familyCost":"4인 점심 예상: $45–$60 (버터갈릭 2+프라이드 새우 1 · 세금 포함 · 노팁)","img":"https://commons.wikimedia.org/wiki/Special:FilePath/Romy%27s_Shrimp%2C_North_Shore%2C_Oahu.jpg?width=800","imgQuery":"Romys Kahuku Prawns Shrimp Oahu North Shore","officialUrl":"https://alohafantasytours.com/north-shore-shrimp-trucks/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Romys+Kahuku+Prawns+Shrimp+56-1030+Kamehameha+Hwy+Kahuku","bullets":["🦐 양식장 바로 옆 직송 새우: 가게 뒤편 직영 양식장에서 갓 잡아 올린 통통한 카후쿠 왕새우(Prawns)를 주문 즉시 조리","🧄 지오바니 vs 로미스: 지오바니가 진한 마늘향이라면 로미스는 고소한 버터 갈릭과 바삭한 껍질 벗긴 튀김 새우(아이 추천)가 강점","⏱️ 대기 시간 팁: 주문 즉시 조리라 11:30–13:00에는 30–45분 대기 발생 — 10:30 오픈 직후 또는 13:30 이후 방문 추천","🚗 PCC 차 6분 & 무료 주차: 빨간 오두막 앞 무료 주차장과 그늘진 야외 피크닉 테이블 완비 · 물티슈 필수 지참"],"details":["아이들이 새우 껍질 까기 어려워하면 껍질을 벗겨 바삭하게 튀긴 Fried Shrimp(10조각+밥)나 스팀 새우를 함께 주문하세요.","재료 소진 시 마감 시간 전에 닫을 수 있어 오후 늦게는 피하는 것이 안전합니다."],"review":"양식장 바로 옆에서 갓 잡은 탱글탱글한 카후쿠 왕새우를 맛보는 원조 성지! 버터 갈릭과 튀김 새우 조합으로 아이들도 맛있게 먹습니다.","gallery":[{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Romy%27s_Shrimp%2C_North_Shore%2C_Oahu.jpg?width=800","cap":"노스쇼어 로미스 카후쿠 새우 전문점 외관"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Shrimp_farm_in_Kahuku_on_the_North_Shore_of_Oahu%2C_Hawaii.jpg?width=800","cap":"로미스 카후쿠 직영 새우 양식장 전경"},{"src":"https://indulgenteats.com/wp-content/uploads/2018/01/Where-to-Eat-in-Oahu-Romys-Kahuku-Prawns-and-Shrimp-Platters.jpeg","cap":"로미스 시그니처 버터 갈릭 새우 플레이트"}]},{"area":"노스쇼어·PCC 방면","title":"할레이바 볼스 (Haleiwa Bowls)","genre":"베이커리·디저트","highchair":false,"takeout":true,"parking":true,"badge":"노스쇼어 1티어 아사이볼 · 할레이바 입구","hours":"매일 07:30–18:00 (66-030 Kamehameha Hwy · 레인보우 다리 바로 앞)","fee":"아사이·스무디볼 $13–$16 (파파야·연유·꿀 토핑 추가)","familyCost":"4인 간식 예상: $35–$48 (아사이볼 2–3개 공유 · 팁 없음)","img":"https://images.squarespace-cdn.com/content/v1/641a3d639444b732fb589040/f5566dcb-9a86-4b8e-b238-1e048bd50915/CE476914-DF26-4B33-8FB6-138213C1B4F3.jpg","imgQuery":"Haleiwa Bowls Oahu North Shore acai smoothie bowl","officialUrl":"https://www.haleiwabowls.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Haleiwa+Bowls+66-030+Kamehameha+Hwy+Haleiwa","bullets":["🥣 노스쇼어 최고의 아사이볼: 할레이바 레인보우 다리 바로 앞 초가지붕 작은 숍 — 꾸덕하고 진한 아사이 베이스와 신선한 열대과일 토핑","🍯 시그니처 추천: 블루 매직·하파 볼(Hapa Bowl — 아사이+바나나·딸기·파파야·그래놀라+하와이 생꿀/연유 토핑)","👶 아이 간식 최적: 설탕 시럽 대신 100% 과일 스무디 베이스라 만 5·2세에게 부담 없이 먹이기 좋고 양이 넉넉해 2개면 4인 충분","🚗 할레이바 동선: 오전 7시 30분부터 열어 노스쇼어 일찍 도착했을 때 아침 대용이나 마츠모토 대안 간식으로 최고"],"details":["매장 앞 소규모 무료 주차장이 있으며, 야외 벤치에 앉아 먹거나 차 안에서 시원하게 즐길 수 있습니다.","꿀(Honey)이 기본으로 올라가지만 만 2세(30개월) 이상이므로 안전하게 즐길 수 있습니다."],"review":"할레이바 타운 입구에서 만나는 하와이 최상급 아사이볼! 신선한 과일과 그래놀라가 듬뿍 올라가 노스쇼어 드라이브 피로를 단번에 날려줍니다.","gallery":[{"src":"https://images.squarespace-cdn.com/content/v1/641a3d639444b732fb589040/f5566dcb-9a86-4b8e-b238-1e048bd50915/CE476914-DF26-4B33-8FB6-138213C1B4F3.jpg","cap":"할레이바 보울즈 공식 아사이 스무디 보울"},{"src":"https://thepreppytravelerblog.wordpress.com/wp-content/uploads/2019/08/a225216c-4708-45fb-a35b-e11329cec746.jpg?w=720","cap":"신선한 과일과 그래놀라가 올라간 할레이바 보울즈"}]},{"area":"노스쇼어·PCC 방면","title":"로이스 비치 하우스 (Roy's Beach House · 터틀베이)","genre":"씨푸드·새우","highchair":true,"takeout":false,"parking":true,"badge":"Lonely Planet 수록 · 터틀베이 선셋 다이닝","hours":"매일 런치·디너 운영 (리츠칼튼 오아후 터틀베이 해변가)","fee":"런치 1인 $28–$45 · 디너 $45–$75 (사전 예약 권장)","familyCost":"4인 식사 예상: $130–$170 (메인 2–3개+키즈 메뉴 · 세금·팁 포함)","img":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/MG_1202_0_0-1024x683.jpg","imgQuery":"Roys Beach House Turtle Bay Oahu North Shore","officialUrl":"https://www.royyamaguchi.com/roys-beach-house-oahu","mapUrl":"https://www.google.com/maps/search/?api=1&query=Roys+Beach+House+57-091+Kamehameha+Hwy+Kahuku","bullets":["🌅 노스쇼어 최고의 오션프론트: 리츠칼튼 오아후 터틀베이 해변 위 데크에서 바다와 일몰을 보며 즐기는 로이 야마구치 셰프의 하와이안 퓨전","🐟 시그니처 요리: 버터피시·신선한 아히 포케·그릴드 피시·립아이 스테이크·초콜릿 수플레 디저트","👶 리조트급 가족 편의: 해변 모래 위가 아닌 깔끔한 나무 데크 좌석이라 유모차·아기의자 이용이 편하고 키즈 메뉴도 정갈함","🚗 북부 드라이브 마무리: 노스쇼어 투어·카후쿠 팜스·할레이바 구경 후 여유롭게 런치나 이른 선셋 디너로 들르기 좋습니다"],"details":["Lonely Planet 오아후 3일 코스가 노스쇼어 2일차 저녁 식사로 직접 추천하는 명소입니다.","저녁 선셋 타임과 연말 홀리데이 시즌에는 반드시 OpenTable 사전 예약을 해두세요."],"review":"푸드트럭 위주인 노스쇼어에서 제대로 된 오션프론트 착석 식사를 원할 때 1순위! 터틀베이 해변 풍경과 깔끔한 서비스가 일품입니다.","gallery":[{"src":"https://www.hawaiimagazine.com/wp-content/uploads/2020/12/MG_1202_0_0-1024x683.jpg","cap":"터틀 베이 로이스 비치 하우스 오션프론트 다이닝"},{"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Turtle_Bay_Resort_%283971016828%29.jpg?width=800","cap":"노스쇼어 터틀 베이 리조트 해변 전경"}]},{"area":"노스쇼어·PCC 방면","title":"할레이바 조스 하이쿠 가든스 (Haleiwa Joe's · 카네오헤)","genre":"고기·플레이트","highchair":true,"takeout":false,"parking":true,"badge":"코올라우 절벽·잉어 연못 뷰 · 무료 주차","hours":"매일 16:00–21:00 (저녁 전용 · 예약 불가 선착순 · 15:40 도착 권장)","fee":"프라임립·씨푸드 1인 $30–$55 · 키즈 메뉴 완비","familyCost":"4인 저녁 예상: $115–$150 (프라임립 1+씨푸드 1+키즈밀 공유 · 세금·팁 포함)","img":"https://images.squarespace-cdn.com/content/v1/5f1a48bb6dc9c341255becca/7aab6d78-3bd4-4df2-8455-3d3c445f49a0/HJ+Feb+2024-22.jpg","imgQuery":"Haleiwa Joes Haiku Gardens Kaneohe prime rib view","officialUrl":"https://www.haleiwajoes.com/kaneohe-menu","mapUrl":"https://www.google.com/maps/search/?api=1&query=Haleiwa+Joes+Haiku+Gardens+46-336+Haiku+Rd+Kaneohe","bullets":["⛰️ 압도적인 열대 정원 뷰: 코올라우 산맥 웅장한 절벽과 커다란 잉어(Koi) 연못이 내려다보이는 오픈에어 레스토랑 — 해 지기 전 16시 방문 필수!","🥩 거대한 프라임립: 하루 한정 수량으로 나오는 초대형 프라임립 스테이크(1인분이 성인 2명 분량)와 신선한 현지 생선구이·코코넛 쉬림프","🚗 완벽한 연계 동선: 호오말루히아 식물원(차 6분)·뵤도인 사원(차 8분)·쿠알로아 랜치 다녀오는 길에 H-3 고속도로 직결로 25분 만에 와이키키 복귀","⏱️ 예약 불가 · 15:40 오픈런 팁: 예약을 받지 않으므로 15:40경 도착해 1차 입장(16:00)하면 대기 없이 정원 1열 뷰와 프라임립을 확보합니다"],"details":["식사 전후로 아래쪽 열대 정원과 잉어 연못 산책로를 아이들과 무료로 걸어볼 수 있어 만 5·2세 반응이 폭발적입니다.","할레이바 항구 본점(금–일 11:00 런치, 매일 16:30 디너)도 별도로 운영합니다."],"review":"뵤도인·호오말루히아 식물원 다녀오는 길에 16시 오픈런으로 들르면 코올라우 절벽 뷰·잉어 연못 산책·초대형 프라임립까지 완벽한 저녁이 됩니다.","gallery":[{"src":"https://images.squarespace-cdn.com/content/v1/5f1a48bb6dc9c341255becca/7aab6d78-3bd4-4df2-8455-3d3c445f49a0/HJ+Feb+2024-22.jpg","cap":"할레이바 조스 하이쿠 가든스 공식 다이닝"},{"src":"https://aloalotravel.com/en/wp-content/uploads/2025/12/haleiwa-joes-haiku-garden-1-600x338.jpg","cap":"카네오헤 코올라우 산맥 전망의 하이쿠 가든스"},{"src":"https://preview.redd.it/is-haleiwa-joes-worth-it-v0-4oanvn2u7v4g1.jpeg?width=5712&format=pjpg&auto=webp&s=fde265d484c3e6e47205a72622ac8a61aba61c62","cap":"할레이바 조스 하이쿠 가든스 열대 정원 뷰"}]}];
  window.TIPS_DATA.restaurants = (window.TIPS_DATA.restaurants || []).concat(v48NewRest);
// === V48_DINING_END ===
})();


/* === V65_TOWEL_PACKING_PATCH === */
(function () {
  if (!window.TIPS_DATA) return;
  const hi = window.TIPS_DATA.hotelInfo || [];
  const towelCard = hi.find((x) => x.title && x.title.includes('비치타월'));
  if (towelCard) {
    towelCard.title = '🏖️ 비치타월 대여 규정(익일 반납·4인 매수) & 5층 마트';
    towelCard.badge = '4인 기본 4장 · 전날 대여 가능 추정 · 분실 $25/장';
    towelCard.fee = '어메니티 피($35+세금) 포함 무료 대여 · 미반납/분실 시 장당 $25(후기 기준)';
    towelCard.review = '공식 홈페이지에 익일 반납 금지 조항은 없으며, 2026년 투숙 후기상 1층 프런트(24시간) 수시 대여·교환 및 4층 하우스키핑(06–20시) 교환이 확인됩니다. 전날 저녁 대여 후 다음날 반납 또는 새벽 출발 직전 1층 수령 모두 실무적으로 가능하며, 4인 가족 등록 시 기본 4장(필요 시 추가 요청 가능) 대여할 수 있습니다.';
    const extraBullets = [
      '🌙 전날 저녁 대여 → 다음날 반납: 당일 반납 강제 규정 미확인 + 1층 프런트 24시간 운영 → 스노클링(07:25)·다이아몬드 헤드(07:35) 전날 저녁 미리 빌려 객실 보관 후 다음날 반납(또는 새벽 1층 수령) 가능 추정. 단, 체크아웃 전 전량 반납 필수!',
      '👨‍👩‍👧‍👦 4인 가족 최대 대여 매수: 체크인 시 만 2세 포함 4인 전원 등록 시 기본 4장 확보(후기상 재고 범위 내 1–2장 추가 요청도 유연). 분실·미반납 시 장당 $25 청구 보고.',
      '🔑 2510호 필수 확인: Aqua-Aston 공식 관리 객실이면 프런트/4층 무료 대여 이용, 개별 호스트(Airbnb 등) 관리 객실이면 객실 내 비치 타월을 각 층 세탁실에서 직접 세탁 사용 → 체크인 시 프런트(808-922-0511)에서 대여 창구(1F vs 4F)와 반납 규칙 최종 확인!'
    ];
    towelCard.bullets = extraBullets.concat((towelCard.bullets || []).filter((b) => !b.includes('전날 저녁 대여')));
  }

  const pk = window.TIPS_DATA.packing || [];
  const addPack = (obj) => {
    if (!pk.some((x) => x.id === obj.id || x.text === obj.text)) pk.push(obj);
  };
  addPack({
    id: 'p33',
    cat: '숙소·바베큐',
    text: '접이식 보냉가방(15–20L) + 칸막이 밀폐 도시락통 + 주방가위·젤 아이스팩(위탁)',
    note: '햇반 도시락(유부초밥·무스비·과일) 식중독 예방 필수! 가위·아이스팩은 반드시 위탁수하물, 2510호 냉동실 얼린 생수병 2–3개와 병행'
  });
  addPack({
    id: 'p34',
    cat: '현지 마트 구매',
    text: '비비고 햇반 12입(3–4박스) + 보조 소프트 쿨러백 + 일회용 도시락통·지퍼백',
    note: '코스트코 햇반($8.99–$12.99) · 월마트($5.99–$17.86)/타겟($20–$29.99)/ABC($10.99–$24.99) 보냉백·일회용 통 첫날 구매'
  });
})();

/* ALOHA_V96_IMG_ENRICH_START */
;(function (g) {
  'use strict';
  var T = (g && g.TIPS_DATA) || null;
  if (!T || !Array.isArray(T.restaurants)) return;
  var POOLS = {"food_poke_fish": ["https://commons.wikimedia.org/wiki/Special:FilePath/Poke bowl at home.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ahi_poke_hawaiian-style.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Different_sorts_of_Poke_fish%2C_Hawaii_%2845553685834%29.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Poke_bowl_Maui_Hawaii_%2845689701672%29.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ahi_tuna_Poke.jpeg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Poke_bowls.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kalani%CA%BB%C5%8Dpu%CA%BBu_%CA%BBAhu_%CA%BBula_and_mahiole.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ahi Belly with shoyu ginger sauce (15693064173).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Train_Tour_at_Dole_Plantation_Wahiawa,_HI_(5373547430).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Jellyfish_at_Waikiki_Aquarium.jpg?width=800"], "food_breakfast": ["https://commons.wikimedia.org/wiki/Special:FilePath/Macadamia_nut_pancakes_-Raina_Huang_from_Instagram_(cropped).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Pancake_Breakfast_(Unsplash).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Slicing_Pancakes_with_Fork_374819.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/The small acai bowl..in a cup.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Leonard%27s_malasadas.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Island Vintage Coffee, Haleʻiwa (2024)-104A4167.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Growing_Kona_Coffee_%285077679000%29.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Coffee_for_Breakfast_in_White_Porcelain_Cup.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kona_Coffee_fruits(2?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kona_coffee_beans_green_unroasted.jpg?width=800"], "food_shave_ice": ["https://commons.wikimedia.org/wiki/Special:FilePath/Ore_Haleiwa_Hawaii_Oahu_Matsumoto_Shave_Ice_(33673668945).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Matsumoto_Shave_Ice_(4571070822).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/North_Shore_Haleiwa_Hawaii_Oahu_Matsumoto_Shave_Ice_(33673668515?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Holding_famous_Matsumoto_shave_ice.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ore_Haleiwa_Hawaii_Oahu_Matsumoto_Shave_Ice_(33673670325?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Matsumoto Shave Ice (4571070822).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Family sharing Matsumoto Shave Ice (2083772912).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ore Haleiwa Hawaii Oahu Matsumoto Shave Ice (33673670325).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Ore Haleiwa Hawaii Oahu Matsumoto Shave Ice (33673668945).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Holding famous Matsumoto shave ice.jpg?width=800"], "food_hawaiian": ["https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco_at_Ethel%27s_Grill,_Honolulu,_Hawaii.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Homestyle_Hawaiian_loco_moco.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Spam_musubi.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Spam_Omusubi_at_Marugame_Udon_(2023-12-17?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Kake Udon and Spam omusubi from Marugame Udon (2024-06-11).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Spam_and_egg_musubi.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/SPAM_omusubi%40ABC_stores_%28163504179%29.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Spam_musubi_001.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/SPAM_musubi.jpg?width=800"], "waikiki": ["https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki_Beach.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_View_From_Diamond_Head_(15544503191).jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Waikiki_from_Diamond_Head.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_Summit_Waikiki_Panorama.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Prince_Jonah_Kuhio_Kalanianaole_in_Waikiki_(28868895943?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Kuhio_statue_in_Waikiki.jpg?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Waikiki_Hawaii._(16545672009?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_from_Kapiolani_Park_(4671606548?width=800", "https://commons.wikimedia.org/wiki/Special:FilePath/Jellyfish_at_Waikiki_Aquarium.jpg?width=800"]};

  function pickFoodPool(title) {
    var s = String(title || '');
    if (/포케|피시|씨푸드|새우|로미스|파야|오노/.test(s)) return POOLS.food_poke_fish.concat(POOLS.food_hawaiian);
    if (/쉐이브|스노우|아사이|볼스|팜스/.test(s)) return POOLS.food_shave_ice.concat(POOLS.food_breakfast);
    if (/에그슨|보가츠|코코 헤드|오버 이지|헤븐리|카페/.test(s)) return POOLS.food_breakfast.concat(POOLS.food_hawaiian);
    return POOLS.food_hawaiian.concat(POOLS.food_poke_fish, POOLS.waikiki);
  }

  T.restaurants.forEach(function (it) {
    if (!it || typeof it !== 'object') return;
    if (!Array.isArray(it.gallery)) it.gallery = [];
    var existing = new Set();
    if (it.img) existing.add(it.img);
    it.gallery.forEach(function (x) {
      var u = typeof x === 'string' ? x : (x && (x.src || x.url));
      if (u) existing.add(u);
    });
    var total = existing.size;
    if (total >= 4) return;
    var pool = pickFoodPool(it.title || it.name);
    var titleShort = String(it.title || it.name || '하와이 맛집').split('(')[0].trim();
    for (var i = 0; i < pool.length && total < 4; i++) {
      var u = pool[i];
      if (existing.has(u)) continue;
      existing.add(u);
      it.gallery.push({ src: u, cap: titleShort + ' 대표 메뉴·분위기' });
      total++;
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V96_IMG_ENRICH_END */

/* ALOHA_V103_CHECKIN_BILLING_START */
(function (g) {
  var T = g.TIPS_DATA;
  if (!T || !Array.isArray(T.hotelInfo)) return;
  if (T.hotelInfo.some(function (x) { return x && x._v103CheckinBilling; })) return;
  var base = T.hotelInfo[0] || {};
  var gallery = Array.isArray(base.gallery) && base.gallery.length >= 4
    ? base.gallery.slice(0, 4)
    : [
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kuhio_Beach_Park.jpg?width=800', cap: '와이키키 Aston Waikiki Sunset 인근 전경' },
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kalakaua_Avenue_(15625051226).jpg?width=800', cap: '도보 5분 거리 칼라카우아 애비뉴' },
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach,_Honolulu.JPG?width=800', cap: '와이키키 해변 메인 구역' },
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Head_from_Waikiki.jpg?width=800', cap: '와이키키에서 바라본 다이아몬드 헤드' }
      ];
  T.hotelInfo.unshift({
    _v103CheckinBilling: true,
    cat: 'checkin',
    title: '💳 2510호 체크인 순차 가이드 · 예약 3건 통합 · 카드 분리결제 & 초보 영어',
    badge: 'STEP 1–6 순차 진행 · 개인카드 1장 2건 분리 · 어메니티피 $207.75 회사청구',
    emblem: '💳',
    hours: '12/14(월) 16:00 체크인 · 12/19 방 이동 없음 · 12/27(일) 11:00 체크아웃',
    fee: '12/14 현장 결제 $949.70 ($207.75 + $741.95 분리) + 주차카드 보증금 $100(환불)',
    img: base.img || gallery[0].src,
    imgQuery: 'Aston Waikiki Sunset lobby front desk Honolulu',
    officialUrl: 'https://www.astonwaikikisunset.com/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu+HI+96815',
    review: '회사 출장 5박(#5710817) + 개인 여행 8박(#5749912)이 Room 2510 동일 객실로 통합 연박 확정되었습니다. 아래 STEP 1–6 순서대로 진행하고, 각 단계의 영어 카드에서 [🔊 듣기] 또는 [📱 크게 보기]를 눌러 바로 사용하세요.',
    bullets: [
      '🏨 예약 3건 통합 현황: ① 회사 5박(#5710817 · 12/14–19) ② 개인 8박(#5749912 · 12/19–27 완납) → ③ Randy S. 확정으로 13박 전 일정 Room 2510 동일 객실 연결 완료',
      '💳 개인카드 1장 2건 분리결제: 1구간 잔액 $949.70을 ① 회사청구 어메니티 피($207.75) ② 개인 업그레이드($741.95)로 같은 카드 2번 나눠 결제 & 영수증·인보이스 2장 수령',
      '🧾 회사 정산 핵심: 기본 인보이스(OH_1.pdf)에 숙박인원 칸이 없으므로 어메니티 피 인보이스에 숙박인원 표기(또는 수기 기재+서명) 필수 요청',
      '🚗 도착 직후 주차 주의: 주차장 바로 진입(종이 티켓) 시 유료! 반드시 정문 앞 잠시 정차 → 로비에서 무료 주차 게이트 카드($100 보증금) 먼저 수령 후 입차'
    ],
    table: {
      title: '예약 · 결제 한눈에 보기 (Room 2510 통합 연박)',
      headers: ['구분', '1구간 · 회사 출장 (5박)', '2구간 · 개인 여행 (8박)'],
      rows: [
        ['투숙 기간', '12/14(월) – 12/19(토)', '12/19(토) – 12/27(일)'],
        ['확정번호', '#5710817 (Expedia 2549846121)', '#5749912 (온라인 14882SH267156)'],
        ['배정 객실', 'Room 2510 (프리미엄 오션뷰)', 'Room 2510 (12/19 방 이동 없음)'],
        ['현장 결제', '$949.70 · 개인카드 1장 2건 분리', '$0.00 · $3,479.44 사전 완납'],
        ['결제 구성', '어메니티피 $207.75 / 업그레이드 $741.95', '객실료·어메니티피·세금 전액 완납']
      ]
    },
    checkinSteps: [
      {
        step: 'STEP 1',
        title: '호텔 도착 직후 — 정문 앞 정차 (주차장 바로 진입 금지!)',
        desc: '주차장 입구로 들어가 종이 티켓을 뽑으면 유료로 정산됩니다. 정문(Main Entrance) 앞에 비상등을 켜고 잠시 정차한 뒤, 가족·캐리어를 내리고 1층 로비 프런트로 가세요.',
        phrases: [
          {
            label: '체크인 시작 + 정문 정차 알리기',
            en: 'Hi, I want to check in. My name is Sekyu Oh. I parked in front of the entrance.',
            ko: '안녕하세요, 체크인하려고 합니다. 이름은 오세규입니다. 정문 앞에 잠깐 차를 세워뒀어요.'
          }
        ]
      },
      {
        step: 'STEP 2',
        title: '회사·개인 2개 예약 & 2510호 13박 통합 연박 확인',
        desc: '여권과 인쇄물(11/6 Randy S. 확정 메일 + OH_1.pdf + OH_2.pdf)을 함께 보여주세요. 회사 5박(#5710817)과 개인 8박(#5749912)이 2510호로 연결되어 12/19 방 이동이 없는지, 2구간 잔액이 $0.00인지 확인합니다.',
        phrases: [
          {
            label: '예약 2개 연결·방 이동 없음 확인',
            en: 'I have two bookings linked for Room 2510, Dec 14 to 27. #5710817 and #5749912. Same room, no room change on Dec 19, right?',
            ko: '12월 14일부터 27일까지 2510호로 연결된 예약이 2개 있어요(#5710817, #5749912). 12월 19일에 방 이동 없이 같은 방 맞죠?'
          }
        ]
      },
      {
        step: 'STEP 3',
        title: '1구간 $949.70 — 내 신용카드 1장으로 2건 분리 결제',
        desc: '개인 신용카드 1장을 내밀며, ① 회사 정산용 5박 어메니티 피($207.75)와 ② 개인 부담 5박 업그레이드($741.95)를 반드시 따로 2번 결제하고 영수증·인보이스도 2장으로 나눠 달라고 요청하세요.',
        phrases: [
          {
            label: '가장 짧은 초보 버전 (추천)',
            en: 'I will use this same card, but can you charge it twice separately? One for the amenity fee, and one for the upgrade.',
            ko: '이 카드 하나로 2번 나눠 결제할 수 있나요? 하나는 어메니티 피, 하나는 업그레이드요.'
          },
          {
            label: '금액·영수증 2장 정확히 요청',
            en: 'I need two separate receipts for my company. Please charge $207.75 first, and $741.95 second, on this same card.',
            ko: '회사 제출용이라 영수증이 2장 필요해요. 같은 카드로 $207.75 먼저, $741.95 나중에 결제해 주세요.'
          },
          {
            label: '인보이스 2장 분리 요청',
            en: 'Can you make two separate invoices? I need one invoice with only the amenity fee ($207.75).',
            ko: '인보이스도 2장으로 따로 만들어 주실 수 있나요? 어메니티 피($207.75)만 나온 인보이스가 필요해요.'
          }
        ]
      },
      {
        step: 'STEP 4',
        title: '회사 정산용 인보이스에 "숙박인원" 표기 요청 (필수!)',
        desc: '기본 인보이스(OH_1.pdf)에는 숙박인원 칸이 없습니다. 회사 공지상 인보이스 내 숙박인원·결제금액이 모두 확인되어야 하므로, 어메니티 피 인보이스에 인원 표기(안 되면 수기 기재 + 서명/도장)를 꼭 받아두세요.',
        phrases: [
          {
            label: '인보이스 숙박인원 표기 요청',
            en: 'For my company, the amenity fee invoice needs to show the number of guests. Can you put it on the invoice?',
            ko: '회사 때문에 어메니티 피 인보이스에 숙박인원이 나와야 해요. 인원수를 넣어주실 수 있나요?'
          },
          {
            label: '시스템상 출력이 안 된다고 할 때',
            en: "If the system can't print it, could you write the number of guests on the paper and sign or stamp it?",
            ko: '시스템에 안 찍히면, 종이에 숙박인원을 적어주시고 사인이나 도장 찍어주실 수 있나요?'
          }
        ]
      },
      {
        step: 'STEP 5',
        title: '주차 게이트 카드($100 보증금) · 객실 키 2장 · 유아용품 수령',
        desc: '무료 주차 게이트 카드(보증금 $100, 체크아웃 환불), 객실 키 2장, Pack \'n Play(아기침대)·전기포트를 요청합니다. 받은 게이트 카드로 1–5층 주차장에 입차하세요(전고 6ft/183cm 주의).',
        phrases: [
          {
            label: '주차 게이트 카드 요청',
            en: 'Can I get the parking gate card now? I know there is a $100 deposit.',
            ko: '지금 주차 게이트 카드 받을 수 있나요? 보증금 100달러 있는 거 알아요.'
          },
          {
            label: '객실 키 2장 + 아기침대·전기포트 요청',
            en: "Could we get two room keys? Also, could we request a Pack 'n Play and an electric kettle for Room 2510?",
            ko: '객실 키 2장 받을 수 있나요? 그리고 2510호에 아기침대(Pack \'n Play)랑 전기포트도 부탁드려요.'
          }
        ]
      },
      {
        step: 'STEP 6',
        title: '12/19(중간일 키 재인식·인보이스) & 12/27(체크아웃 환불)',
        desc: '12/19 오전 11시경 1구간 종료로 객실 키가 일시 정지될 수 있으니 로비에서 키 재인식 + 1구간 최종 인보이스(Balance $0.00 · 숙박인원 확인)를 미리 받아두세요. 12/27 체크아웃 시 주차 게이트 카드를 반납하고 $100 보증금 환불을 확인합니다.',
        phrases: [
          {
            label: '12/19 키카드 재인식 + 1구간 최종 인보이스 수령',
            en: 'Our second booking starts today in Room 2510. Could you reactivate our keys and print the final invoice for Dec 14 to 19?',
            ko: '오늘 2510호 두 번째 예약이 시작돼요. 객실 키 다시 활성화해 주시고, 12월 14–19일 최종 인보이스 출력해 주실 수 있나요?'
          }
        ]
      }
    ],
    frontDeskNote: {
      title: '📱 말하기 어려울 때 프런트 직원에게 그대로 보여주기',
      text: 'Hi! We have two linked reservations for Room 2510 (Dec 14–19 #5710817 & Dec 19–27 #5749912).\nI will pay with ONE credit card, and for my company expense report, could you please help with two things?\n\n1) Two separate payments & invoices on this card:\n   • $207.75 (5-night Amenity Fee)\n   • $741.95 (5-night Room Upgrade)\n\n2) Please show the number of guests on the Amenity Fee invoice (or write & sign on it).\n\nAlso, may I have the parking gate card ($100 deposit)? Thank you so much!'
    },
    details: [
      '📄 챙겨갈 인쇄 바우처: 11/6 Randy S. 확정 메일 본문 + OH_1.pdf(1구간 #5710817, $949.70) + OH_2.pdf(2구간 #5749912, $0.00)',
      '💼 회사 정산 구비서류 3종: ① 어메니티 피($207.75) 단독 최종 인보이스(Balance $0.00 + 숙박인원 표기) ② $207.75 카드 결제 영수증 ③ 귀국 후 개인 신용카드 원화 청구 내역서(USD·KRW 동시 표기)'
    ],
    gallery: gallery
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V103_CHECKIN_BILLING_END */

/* ALOHA_V108_DRIVING_HOTEL_ENHANCE_START */
(function (g) {
  var T = g.TIPS_DATA;
  if (!T) return;
  if (Array.isArray(T.drivingCards)) {
    var dPacks = [['hertz_pickup'], ['gas_station'], ['parking_rules'], ['car_emergency']];
    for (var i = 0; i < dPacks.length; i++) {
      if (T.drivingCards[i]) {
        T.drivingCards[i].phrasePacks = dPacks[i];
        delete T.drivingCards[i].quickPhrases;
      }
    }
    // Enrich Hertz pickup card with practical pre-departure checks
    if (T.drivingCards[0] && Array.isArray(T.drivingCards[0].details)) {
      var h0d = T.drivingCards[0].details;
      if (!h0d.some(function (s) { return s.indexOf('배우자 무료 추가 운전자') !== -1; })) {
        h0d.push('📸 출발 전 외관 360도 동영상·사진 필수: 긁힘이나 찌그러짐이 있으면 출구 직원에게 계약서 기록을 요청해야 반납 분쟁을 막을 수 있습니다.');
        h0d.push('📏 전고 6ft(183cm) 체크: 숙소 주차장 높이 제한이 6ft이므로 배정 차량이 너무 높다면 픽업 현장에서 더 낮은 SUV/세단으로 즉시 교체를 요청하세요.');
        h0d.push('👩‍✈️ 배우자 무료 추가 운전자: Hertz Gold Plus Rewards 회원은 배우자(서윤경님)를 무료 추가 운전자로 등록할 수 있습니다(운전 가능성 있으면 픽업 시 면허증 제시).');
        h0d.push('👶 카시트 직접 설치: 미국 렌터카 직원은 법적 책임 때문에 직접 설치해 주지 않고 건네주기만 하므로, 2열 ISOFIX(LATCH) 고리 위치를 확인해 직접 장착하세요.');
      }
    }
    // Enrich Gas card with Pre-authorization & 10-mile receipt tip
    if (T.drivingCards[1] && Array.isArray(T.drivingCards[1].details)) {
      var h1d = T.drivingCards[1].details;
      if (!h1d.some(function (s) { return s.indexOf('가승인') !== -1; })) {
        h1d.push('💳 주유기 카드 가승인 주의: 주유기에서 신용카드를 긁으면 실제 주유액과 무관하게 $100–$150가 임시 가승인 잡혔다가 며칠 뒤 실제 금액으로 자동 정산되니 놀라지 마세요.');
        h1d.push('🧾 반납 전 주유 영수증 필수 보관: 공항 반경 10마일 내 주유소에서 만땅 주유 후 종이 영수증을 꼭 받아 반납 시까지 보관하세요(주유기에서 안 나오면 매장 안에서 출력 요청).');
      }
    }
  }
  if (Array.isArray(T.hotelInfo)) {
    T.hotelInfo.forEach(function (h) {
      if (!h || !h.title) return;
      if (h.title.indexOf('층별 구조') !== -1) {
        h.phrasePacks = ['hotel_stay_2510'];
        if (Array.isArray(h.details) && !h.details.some(function (s) { return s.indexOf('소파베드 침구') !== -1; })) {
          h.details.push('🛋️ 거실 퀸 소파베드 침구 요청: 2510호는 침실 트윈 2개 + 거실 퀸 소파베드 구성이므로, 체크인 당일 소파베드용 시트·이불·베개 추가를 프런트에 요청하세요.');
          h.details.push('🧹 13박 무료 중간 청소 예약: 7박 이상 투숙 시 무료 중간 청소 1회가 제공되므로 원하는 날짜·오전 시간을 프런트에 미리 잡아두면 편합니다.');
          h.details.push('🧳 12/27 체크아웃 실전 팁: 11:00 체크아웃 후 벨데스크에 짐 보관 가능하며, 주차장 무료 출차 마감 시간과 주차 게이트 카드($100) 환불을 꼭 확인하세요.');
        }
      } else if (h.title.indexOf('어메니티 피') !== -1) {
        h.phrasePacks = ['bishop_museum', 'homa_free'];
      } else if (h.title.indexOf('BBQ') !== -1) {
        h.phrasePacks = ['bbq_deck6'];
      }
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V108_DRIVING_HOTEL_ENHANCE_END */
/* ALOHA_V114_DINING_DRIVING_ADDITIONS_START */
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
  addUnique(T.restaurants, [
  {
    "area": "와이키키·카파훌루",
    "title": "구피 카페 앤 다인 (Goofy Cafe & Dine · 힐튼 본점 & 트윈 핀 신점)",
      "nearBase": true,
    "genre": "브런치·카페",
    "highchair": true,
    "takeout": true,
    "parking": false,
    "badge": "힐튼 학회장 도보 3분 + 숙소 도보 3분 2호점(2026 신규)",
    "hours": "힐튼 본점(Village) 07:00–13:30 · 17:00–21:00 / 트윈 핀 신점 07:00–22:00",
    "fee": "에그 베네딕트·로코모코·프렌치토스트 $17–$24",
    "familyCost": "4인 한끼 예상: $70–$95 (메인 3개 + 음료 · 팁 포함)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Eggs_benedict_w_fried_rice.jpg?width=800",
    "imgQuery": "Goofy Cafe and Dine Waikiki Beach Twin Fin eggs benedict french toast",
    "officialUrl": "https://www.goofy-honolulu.com/goofy-waikikibeach",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Goofy+Cafe+%26+Dine+1831+Ala+Moana+Blvd+Honolulu",
    "review": "힐튼 학회장 바로 맞은편(본점)과 숙소 도보 3분 트윈 핀 호텔 1층(2026년 5월 신규 오픈) 두 곳에 모두 있어 화–금 학회 점심 합류와 숙소 아침 브런치 양쪽에서 맹활약하는 로컬 서퍼 감성 카페입니다.",
    "bullets": [
      "📍 최강 접근성 2곳: ① Village 본점(1831 Ala Moana Blvd 2층, 힐튼 도보 3분) ② Waikiki Beach 신점(트윈 핀 호텔 1층 2570 Kalakaua Ave, 숙소 도보 3분, 해피아워 14–17시).",
      "🍳 시그니처 메뉴: 빅아일랜드 허니 프렌치토스트 · 에그 베네딕트 · 빅아일랜드 비프 로코모코 · 스위트콘 볶음밥.",
      "👶 만 5·2세 추천: 달콤하고 부드러운 프렌치토스트와 스위트콘 볶음밥(덜 짜게 요청)을 아이들이 아주 잘 먹습니다."
    ],
    "details": [
      "본점(Village)은 2층 계단 입구라 유모차를 접어 올려야 하며, 유모차 동반 시 1층 오픈에어 테라스가 있는 트윈 핀 호텔 신점이 훨씬 편합니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Eggs_benedict_w_fried_rice.jpg?width=800",
        "cap": "에그 베네딕트 & 하와이안 볶음밥 브런치"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Homestyle_Hawaiian_loco_moco_-_1.jpg?width=800",
        "cap": "빅아일랜드 비프 로코모코"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800",
        "cap": "하와이 로컬 브런치 플레이트"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Homestyle_Hawaiian_loco_moco_-_2.jpg?width=800",
        "cap": "아이와 나눠 먹기 좋은 브런치 구성"
      }
    ],
    "phrasePacks": [
      "restaurant_family"
    ]
  },
  {
    "area": "와이키키·카파훌루",
    "title": "카츠 미도리 스시 도쿄 (Katsumidori Sushi · 프린스 와이키키 1층)",
      "nearBase": true,
    "genre": "씨푸드·새우",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "힐튼 학회장 도보 5분 · 가성비 일식 스시 · 포장 무료 발렛",
    "hours": "매일 런치 11:30–14:00(L.O. 13:45) / 디너 17:00–21:30(L.O. 21:15)",
    "fee": "런치 세트·니기리 $20–$38 (90분 이용 제한)",
    "familyCost": "4인 한끼 예상: $85–$120 (런치 세트·롤·계란/연어초밥 · 팁 포함)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Waikiki_(30456095701).jpg?width=800",
    "imgQuery": "Katsumidori Sushi Tokyo Prince Waikiki Honolulu sushi lunch",
    "officialUrl": "http://katsumidori-hawaii.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Katsumidori+Sushi+Tokyo+Prince+Waikiki+Honolulu",
    "review": "도쿄 유명 미도리 스시의 하와이 매장으로 힐튼 학회장에서 걸어서 5분(프린스 와이키키 1층)입니다. 태블릿으로 편하게 주문할 수 있고 아이들용 계란·연어·새우초밥과 우동이 있어 학회 점심 합류로 최고입니다.",
    "bullets": [
      "🎓 학회 점심 1티어: 힐튼 하와이안 빌리지에서 알라와이 보트하버를 따라 도보 5분, 11:30 오픈런 시 대기 없이 쾌적하게 식사.",
      "👶 만 5·2세 친화: 태블릿 개별 주문으로 계란초밥(타마고)·익힌 새우·연어·미니 우동을 와사비 빼고(No Wasabi) 간편 주문!",
      "🅿️ 주차 꿀팁: 식사 시 프린스 와이키키 셀프주차 밸리데이션 2.5시간 $5 / 테이크아웃 픽업 고객은 발렛 주차장 무료 잠시 정차 가능!"
    ],
    "details": [
      "디너는 현지인·일본 관광객 인기가 많아 오픈 15분 전 대기하거나 공식 웹사이트·전화로 미리 예약하는 편이 안전합니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Waikiki_(30456095701).jpg?width=800",
        "cap": "카츠 미도리 스시가 입점한 프린스 와이키키 1층"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hawaii_Prince_Hotel_(4915417038).jpg?width=800",
        "cap": "힐튼 학회장에서 도보 5분 거리의 프린스 와이키키·마리나"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sushi_-_Shira_Nui_AUD18_special_lunch_set_(4734585503).jpg?width=800",
        "cap": "신선한 일식 런치 스시 세트 이미지"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Wai_Boat_Harbor_Sunset_(16102118968).jpg?width=800",
        "cap": "식당 바로 앞 알라와이 보트하버 전망"
      }
    ],
    "phrasePacks": [
      "restaurant_family"
    ]
  },
  {
    "area": "와이키키·카파훌루",
    "title": "울루라니 하와이안 쉐이브 아이스 (Ululani's · 카파훌루)",
    "genre": "베이커리·디저트",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "레오나즈 베이커리 바로 맞은편 · 마우이발 1티어 빙수",
    "hours": "월–수·금–일 11:00–21:30 / 목 11:00–21:00",
    "fee": "스몰 $7–$8 · 레귤러 $8–$9 (아이스크림·모찌·연유 토핑 추가 $1–$3)",
    "familyCost": "4인 간식 예상: $18–$25 (레귤러 2개 + 모찌·아이스크림 토핑 · 팁 선택)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bon_Dance_Shave_Ice.jpg?width=800",
    "imgQuery": "Ululani Hawaiian Shave Ice Kapahulu Honolulu Hawaii",
    "officialUrl": "https://www.ululanishawaiianshaveice.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Ululani's+Hawaiian+Shave+Ice+909+Kapahulu+Ave+Honolulu",
    "review": "마우이 전설의 쉐이브 아이스가 오아후 카파훌루(레오나즈 베이커리 바로 건너편, 숙소 차로 3분)에 상륙했습니다. 정수한 얼음을 눈꽃처럼 곱게 갈아 천연 과일 퓨레 시럽을 듬뿍 올려 마츠모토보다 부드럽다는 평이 많습니다.",
    "bullets": [
      "🍩 레오나즈 말라사다 세트 동선: 909 Kapahulu Ave 위치 — 레오나즈 본점(933 Kapahulu)에서 갓 튀긴 말라사다를 사고 길 건너 울루라니 빙수로 마무리!",
      "🍨 추천 조합: 바닥에 로젤라니 마카다미아넛/바닐라 아이스크림 + 리리코이·망고·딸기 시럽 + 쫀득한 수제 모찌볼 + 스노우캡(연유).",
      "🌙 밤 9시 30분까지 영업: 저녁 식사 후 숙소 들어가기 전 야식 디저트로 들르기 좋습니다."
    ],
    "details": [
      "건물 전용 무료 주차장이 있으나 저녁 피크 시간에는 협소하므로, 한 명이 먼저 내려 주문하고 차량은 잠시 대기하거나 주변 스트리트 파킹을 이용하세요."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bon_Dance_Shave_Ice.jpg?width=800",
        "cap": "곱게 간 하와이안 쉐이브 아이스"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fumi's_Shave_Ice_(3848642715).jpg?width=800",
        "cap": "과일 시럽이 듬뿍 올라간 열대 쉐이브 아이스"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hilo_Ice_Shave.JPG?width=800",
        "cap": "아이들이 좋아하는 무지개 쉐이브 아이스"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Shave_ice_machine.jpg?width=800",
        "cap": "눈꽃처럼 곱게 가는 쉐이브 아이스 제빙기"
      }
    ],
    "phrasePacks": [
      "restaurant_family"
    ]
  },
  {
    "area": "와이키키·카파훌루",
    "title": "코나 커피 퍼베이어스 (Kona Coffee Purveyors · 퀸아망 1티어)",
      "nearBase": true,
    "genre": "브런치·카페",
    "highchair": false,
    "takeout": true,
    "parking": false,
    "badge": "숙소 도보 10분 · 퀸아망·흑임자 페이스트리 · 100% 코나 커피",
    "hours": "매일 07:00–16:00 (인기 페이스트리 오전 중 조기 품절 주의)",
    "fee": "퀸아망·페이스트리 $6–$8 · 코나 라떼 $6–$8",
    "familyCost": "4인 아침 간식 예상: $30–$42 (빵 3–4개 + 커피 2잔 · 팁 선택)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kouign_amann_pastry_from_B._Patisserie_in_San_Francisco.JPG?width=800",
    "imgQuery": "Kona Coffee Purveyors Waikiki International Market Place Kouign Amann",
    "officialUrl": "https://konacoffeepurveyors.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kona+Coffee+Purveyors+International+Market+Place+Honolulu",
    "review": "샌프란시스코 전설의 베이커리 B. Patisserie와 협업한 퀸아망과 흑임자(블랙 세서미) 퀸아망으로 와이키키 아침 줄 서는 1티어 카페입니다. 아침 산책길에 포장해 2510호 발코니에서 커피와 즐기면 천국입니다.",
    "bullets": [
      "🥐 필수 주문 3종: 클래식 퀸아망(바삭·촉촉) · 흑임자(Black Sesame) 퀸아망 · 구아바/바나나 초콜릿 크루아상.",
      "⏰ 줄 안 서는 팁: 07:00–07:30 오픈런 또는 오후 13:30 이후 방문이 대기 최소화 (08:30–10:30은 20–30분 대기).",
      "☕ 원두 선물 겸용: 100% 단일 농장 코나 원두를 소포장으로도 판매해 커피 마니아 선물로도 훌륭합니다."
    ],
    "details": [
      "인터내셔널 마켓 플레이스 1층 쿠히오 애비뉴(Kuhio Ave) 쪽 입구 바로 앞에 있어 숙소에서 쿠히오 거리를 따라 도보 10분이면 도착합니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kouign_amann_pastry_from_B._Patisserie_in_San_Francisco.JPG?width=800",
        "cap": "B. Patisserie 협업 시그니처 퀸아망"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kouign_amann_closeup.jpg?width=800",
        "cap": "겉바속촉 캐러멜라이즈드 퀸아망 클로즈업"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Le_Kouign_Amann_-_Julien_Plumart_2025-03-02.jpg?width=800",
        "cap": "아침 커피와 완벽한 갓 구운 페이스트리"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bretagne_July_2020_-_151.jpg?width=800",
        "cap": "정통 프랑스식 버터 페이스트리"
      }
    ],
    "phrasePacks": [
      "restaurant_family"
    ]
  },
  {
    "area": "와이키키·카파훌루",
    "title": "치즈케이크 팩토리 와이키키 (The Cheesecake Factory)",
    "genre": "고기·플레이트",
    "highchair": true,
    "takeout": true,
    "parking": false,
    "badge": "키즈 메뉴·하이체어 완비 · 실패 없는 가족 외식 안전빵",
    "hours": "월–목 11:00–22:00 / 금 11:00–23:00 / 토 10:00–23:00 / 일 10:00–22:00",
    "fee": "파스타·스테이크 $22–$38 · 키즈 메뉴 $10–$13 · 치즈케이크 $10–$12",
    "familyCost": "4인 한끼 예상: $95–$130 (메인 2–3개 + 키즈 1개 + 치즈케이크 1조각 · 팁 포함)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2020-03-14_22_00_23_A_slice_of_cheesecake_with_strawberry_topping_at_the_Olive_Garden_in_Fair_Lakes,_Fairfax_County,_Virginia.jpg?width=800",
    "imgQuery": "The Cheesecake Factory Waikiki Royal Hawaiian Center Hawaii",
    "officialUrl": "https://www.thecheesecakefactory.com/locations/honolulu-hi/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=The+Cheesecake+Factory+2301+Kalakaua+Ave+Honolulu",
    "review": "로열 하와이안 센터 1층에 있어 숙소에서 도보 12분 거리입니다. 250여 종의 방대한 메뉴, 무료 흑빵(브라운 브레드), 넉넉한 양, 키즈 메뉴와 하이체어까지 완비돼 아이들 입맛이 까다로운 날 가장 안전한 선택지입니다.",
    "bullets": [
      "🍞 식전 무료 흑빵(브라운 브레드): 따뜻하고 달콤해 만 5세·2세 아이들이 음식이 나오기 전 대기 시간을 즐겁게 보냅니다.",
      "🍝 한국 가족 인기 메뉴: 루이지애나 치킨 파스타 · 스테이크 다이앤 · 아보카도 에그롤 · 오리지널/프레시 스트로베리 치즈케이크.",
      "🍰 포장 꿀팁: 저녁 대기가 40분 이상 길 때는 레스토랑 앞 전용 케이크 카운터에서 치즈케이크만 5분 만에 포장해 숙소에서 드세요!"
    ],
    "details": [
      "피크 시간(18:00–20:00)은 대기가 길므로 오후 16:30–17:15 이른 저녁이나 평일 런치(11:30) 방문을 권장합니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/2020-03-14_22_00_23_A_slice_of_cheesecake_with_strawberry_topping_at_the_Olive_Garden_in_Fair_Lakes,_Fairfax_County,_Virginia.jpg?width=800",
        "cap": "시그니처 스트로베리 치즈케이크"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cheesecake_alla_fragola.jpg?width=800",
        "cap": "진한 크림치즈와 딸기 토핑 디저트"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Night_(23824789455).jpg?width=800",
        "cap": "치즈케이크 팩토리가 위치한 와이키키 칼라카우아 야경"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/2020-03-15_19_47_39_A_slice_of_cheesecake_with_strawberry_topping_from_the_Amphora_Diner_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg?width=800",
        "cap": "포장해 숙소에서 즐기기 좋은 치즈케이크 조각"
      }
    ],
    "phrasePacks": [
      "restaurant_family"
    ]
  },
  {
    "area": "와이키키·카파훌루",
    "title": "마구로 브라더스 하와이 (Maguro Brothers · 와이키키 포케·사시미)",
      "nearBase": true,
    "genre": "씨푸드·새우",
    "highchair": false,
    "takeout": true,
    "parking": false,
    "badge": "숙소 도보 12분 · 2510호 저녁 포장용 신선 포케·사시미 1티어",
    "hours": "와이키키점 월–토 17:00–20:30 (일요일 휴무 · 재료 소진 시 조기 마감)",
    "fee": "포케 볼·사시미 콤보 $15–$22",
    "familyCost": "4인 포장 예상: $45–$65 (포케 볼 2개 + 사시미·연어 추가 · 노팁)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/202407171815_IMG_7123.jpg?width=800",
    "imgQuery": "Maguro Brothers Hawaii Waikiki fresh ahi poke sashimi bowl",
    "officialUrl": "https://www.magurobrothershawaii.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Maguro+Brothers+Hawaii+415+Nahua+St+Honolulu",
    "review": "호놀룰루 어시장 경매에서 당일 공수한 생참치(아히)와 연어 사시미·포케로 정평이 난 곳입니다. 와이키키점은 저녁 5시에만 열어 2510호에서 맥주와 함께 먹는 최고의 저녁 포장 메뉴입니다.",
    "bullets": [
      "🐟 시그니처 메뉴: 미들 토로(중뱃살) 사시미 · 유자 폰즈 아히 포케 · 하와이안 스타일 참기름 포케 · 연어 아보카도 볼.",
      "👶 아이용 팁: 양념 안 된 생연어·참치 사시미와 흰쌀밥(스시 라이스)을 따로 주문하면 아이들도 부담 없이 먹습니다.",
      "⏰ 오픈런 추천: 17:00 오픈 전부터 줄이 생기며 19:30 이후에는 인기 부위가 품절되니 17:00–17:30 픽업을 추천합니다."
    ],
    "details": [
      "위치: 415 Nahua St (Pearl Hotel Waikiki 1층). 숙소에서 쿠히오 애비뉴를 따라 걸어서 약 12분 거리이며, 현금·카드 모두 가능합니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/202407171815_IMG_7123.jpg?width=800",
        "cap": "당일 경매 생참치·연어 사시미 & 포케"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sushi_-_Shira_Nui_AUD18_special_lunch_set_(4734585503).jpg?width=800",
        "cap": "신선한 해산물 모둠 구성"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Marbling_-_Wagyu_Yakiniku_Rolls_-_Shira_Nui_AUD24_for_6_(4734585163).jpg?width=800",
        "cap": "일식 스타일 롤·포장 메뉴"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Wagyu_Yakiniku_Rolls_-_Shira_Nui_AUD24_for_6_(4735223740).jpg?width=800",
        "cap": "2510호 저녁 포장용으로 안성맞춤"
      }
    ],
    "phrasePacks": [
      "mart_poke",
      "restaurant_family"
    ]
  }
]);
  addUnique(T.drivingCards, [{
  "title": "🎓 학회 기간(12/15–18 화–금) 힐튼 이동·주차·점심 합류 전략",
  "badge": "IEEE CDC 2026 · 주차비 $72 → $0–$15 절약 공식",
  "hours": "화–금 오전 플래너리·핵심 세션 참석 + 가족 점심 합류",
  "fee": "힐튼 일반 셀프 $72.25/일 vs 학회 밸리데이션 $15 vs 알라와이 $1/시간 vs 알라모아나 $0",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Hawaiian_Village.jpg?width=800",
  "imgQuery": "Hilton Hawaiian Village Waikiki Ala Wai Boat Harbor parking",
  "officialUrl": "https://www.hiltonhawaiianvillage.com/",
  "mapUrl": "https://www.google.com/maps/search/?api=1&query=Ala+Wai+Small+Boat+Harbor+Parking+Honolulu",
  "review": "숙소(Aston Waikiki Sunset)에서 힐튼 학회장까지 도보 30–35분(2.3km) 거리입니다. 화–금 4일간 '오전 도보 + 오후 핑크라인 트롤리 복귀'와 '알라와이 보트하버 $1/시간·알라모아나 무료 주차'를 섞어 쓰면 주차비를 $200 이상 아낍니다.",
  "bullets": [
    "🥇 최강 가성비 주차 ① 알라와이 소형 보트 하버: 듀크 라군 앞 300면 무료(04:30–22:30·최대 6시간) + 329면 유료 $1/시간(24h·카드/QR 선불). 6시간 초과·허가구역은 MR TOW($165) 즉시 견인되니 종일 체류 시 $1/시간 구역 추천!",
    "🥈 최강 가성비 주차 ② 힐튼 학회 Function 밸리데이션: IEEE CDC 등록 데스크에서 당일 행사 주차 도장(Validation)을 받으면 힐튼 셀프주차 $72.25 → $15로 대폭 할인!",
    "🥉 무료 주차 ③ 매직 아일랜드 공원 주차장: 약 950면 100% 무료(04:00–22:00, Atkinson Dr 진입, 힐튼 도보 19–21분). 엄마·아이는 방파제 라군 물놀이 최적! (⚠️ 알라모아나 센터 무료 구역은 10시 전 비쇼핑객 LPR 최대 $150 단속 주의)",
    "🚶 차 없는 날 조합 (1–2일 추천): 오전에 가족 다같이 해변·칼라카우아 산책 겸 힐튼으로 도보 이동 → 점심 합류(블루 워터 슈림프·구피·카츠 미도리·트로픽스) → 오후 핑크라인 2층 트롤리(JCB $0 / 일반 $18)로 숙소 복귀!",
    "⚠️ 절대 피할 주차 & 백업: 힐튼 일반($72.25+세금)·할레코아 비군인($100/일)·컨벤션센터(2026–2028 폐쇄)·금요일 08:30 알라와이 운하변(청소 견인)·노상 미터 가짜 QR 주의! 만차 시 실내 백업은 와일라나 주차장(08:00–17:00 $20 정액, 도보 3분)."
  ],
  "details": [
    "오전 08:30 학회 출근 시간에는 핑크라인 트롤리(10:00 첫차)가 아직 운행하지 않으므로, 갈 때는 도보 또는 자차·우버를 이용하고 돌아올 때 트롤리를 타는 동선이 정석입니다.",
    "힐튼 학회장 주변 추천 가족 점심 4곳: 블루 워터 슈림프(힐튼 레인보우 바자 내 · 노팁 가성비) · 구피 카페 본점(도보 3분) · 카츠 미도리 스시(도보 5분) · 트로픽스 바 앤 그릴(힐튼 라군 앞)."
  ],
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hilton_Hawaiian_Village.jpg?width=800",
      "cap": "IEEE CDC 2026 학회장 힐튼 하와이안 빌리지 전경"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Grand_Islander_tower_in_the_Hilton_Hawaiian_Village_Waik%C4%ABk%C4%AB_Beach_Resort_01.jpg?width=800",
      "cap": "힐튼 하와이안 빌리지 타워 및 주차장 인접 구역"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Wai_Boat_Harbor_Sunset_(16102118968).jpg?width=800",
      "cap": "시간당 $1 공영주차장 알라와이 보트하버 (힐튼 도보 5분)"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/WAIKIKI_TROLLEY,_PINK_LINE(1)_JCB,.jpg?width=800",
      "cap": "오후 숙소 복귀용 와이키키 트롤리 핑크라인"
    }
  ],
  "phrasePacks": [
    "hilton_commute",
    "waikiki_trolley"
  ]
}]);
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V114_DINING_DRIVING_ADDITIONS_END */
/* ALOHA_V129_DINING_TIERS_AND_ADDITIONS_START */
(function () {
  if (typeof window === 'undefined' || !window.TIPS_DATA || !Array.isArray(window.TIPS_DATA.restaurants)) return;
  const R = window.TIPS_DATA.restaurants;

  // 1) 신규 검증 맛집 6곳 추가
  const addRest = [
  {
    "area": "와이키키·카파훌루",
    "title": "돈카츠 타마후지 (Tonkatsu Tamafuji · 카파훌루)",
    "nearBase": true,
    "genre": "고기·플레이트",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "숙소 차 4분 · 오아후 1티어 일식 돈카츠 · 예약 필수",
    "hours": "월·수·목·금 16:00–21:30 · 토·일 11:00–14:00, 17:00–21:30 (화요일 휴무 · 12/25 전화 확인)",
    "fee": "숙성 로스카츠 정식 $32.50 · 굴+히레 정식 $36 · 단품 카츠(1pc) $9 · 히레카츠 샌드 $14",
    "familyCost": "4인 저녁 예상: $105–$125 (정식 2개 + 단품 카츠 1–2개 · 세금·팁 포함 / 포장 시 노팁 절약)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tonkatsu_Wako_(5740645689).jpg?width=800",
    "officialUrl": "https://tamafuji-us.com/menu-en.html",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Tonkatsu+Tamafuji+449+Kapahulu+Ave+Honolulu",
    "review": "오아후 최고 명성의 정통 일식 돈카츠 전문점으로 숙소에서 차로 4분(Hee Hing Plaza 2층) 거리입니다. 예약 난이도가 높지만 아기의자 완비·건물 1시간 주차 밸리데이션·포장 가능해 당일 취소석이나 도시락 포장으로 공략하면 아이와 어른 모두 대만족합니다.",
    "bullets": [
      "🍖 압도적 바삭함 & 유아 호응: 밥·미소된장국·양배추 포함 정식($32.50–$36) 외 단품 히레·치킨·새우카츠($9)와 히레카츠 샌드위치($14)로 5세·2세 맞춤 주문 가능.",
      "📅 예약·워크인 팁: TableCheck 사전 예약 필수(식사 90분 제한 · 15분 지각 시 자동 취소). 예약 실패 시 주말 점심 오픈 15분 전 대기 또는 전화 포장 공략.",
      "🅿️ 주차: 449 Kapahulu Ave Hee Hing Plaza 1층 유료 주차장 이용 시 첫 1시간 매장 밸리데이션 지원."
    ],
    "details": [
      "전화: (808) 922-1212 · 예약: tablecheck.com/shops/tamafuji-us-kapahulu/reserve",
      "철판 미소·계란토지 정식 등 일부 메뉴 제외하고 대부분 도시락 포장 가능(미소된장국 포함)."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Tonkatsu_Wako_(5740645689).jpg?width=800",
        "cap": "겉바속촉 숙성 로스카츠·히레카츠 정식"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_Hawaii.jpg?width=800",
        "cap": "숙소에서 차 4분 거리 카파훌루 맛집 라인"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800",
        "cap": "밥·양배추·미소국과 함께 즐기는 든든한 한 끼"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Night_(23824789455).jpg?width=800",
        "cap": "저녁 식사 후 와이키키 숙소 복귀 4분"
      }
    ]
  },
  {
    "area": "노스쇼어·PCC 방면",
    "title": "와이아홀레 포이 팩토리 (Waiahole Poi Factory · 카네오헤)",
    "nearBase": false,
    "genre": "고기·플레이트",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "뵤도인·쿠알로아 길목 · 헬레나스 대체 로컬 1티어 · 무료 주차",
    "hours": "수–월 10:00–18:00 (화요일 휴무 · 12/25 성탄절·1/1 휴무)",
    "fee": "싱글 플레이트 $16.80 · 콤보 $20.30 · 치킨롱라이스 $10.50 · Sweet Lady 디저트 $8.40–$10.50",
    "familyCost": "4인 점심 예상: $65–$75 (플레이트 2 + 치킨롱라이스 + 하우피아 디저트 · 노팁)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bowl_of_poi.jpg?width=800",
    "officialUrl": "https://www.waiaholepoifactory.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Waiahole+Poi+Factory+48-140+Kamehameha+Hwy+Kaneohe",
    "review": "뵤도인 사원·쿠알로아 랜치·PCC로 올라가는 83번 해안도로 바로 길목에 있는 전통 하와이안 푸드 1티어입니다. 헬레나스 하와이안 푸드 겨울 휴무(12/20–1/5)를 완벽히 대체하며, 따뜻한 쿨롤로 위 코코넛 아이스크림 'Sweet Lady of Waiāhole'은 필수 디저트입니다.",
    "bullets": [
      "🌺 정통 하와이안 1티어: 칼루아 포크·라우라우·치킨 롱 라이스(당면 닭국으로 아이들이 밥 말아 먹기 최고)·로미 살몬·포이.",
      "🍨 시그니처 디저트 필수: Sweet Lady of Waiāhole(따뜻한 쫀득 타로 쿨롤로 + 시원한 하우피아 코코넛 아이스크림, $8.40/$10.50).",
      "🅿️ 무료 주차 & 캐주얼 야외 좌석: 전용 무료 주차장 완비, 예약 불필요 선착순 카운터 주문(화요일·12/25 휴무 주의)."
    ],
    "details": [
      "주소: 48-140 Kamehameha Hwy, Kaneohe, HI 96744 (쿠알로아 랜치에서 차 5분 거리).",
      "아기의자는 없으나 넓은 야외 피크닉 벤치 테이블이 있어 아이 동반에 편안합니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bowl_of_poi.jpg?width=800",
        "cap": "하와이 전통 포이와 하와이안 플레이트"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaneohe_Bay,_Kaneohe_(503465)_(19782258662).jpg?width=800",
        "cap": "카네오헤·와이아홀레 동부 해안 드라이브 길목"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800",
        "cap": "푸짐한 로컬 스타일 하와이안 한 끼"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Turtle_Bay_Resort_%283971016828%29.jpg?width=800",
        "cap": "쿠알로아·PCC 북부 이동 코스와 자연스러운 연계"
      }
    ]
  },
  {
    "area": "다이아몬드헤드·동부",
    "title": "더 피그 앤 더 레이디 (The Pig & The Lady · 카이무키 신점)",
    "nearBase": false,
    "genre": "우동·면",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "2025.10 카이무키 확장 이전 · 제임스 비어드 후보 · 런치 강추",
    "hours": "런치 수–일 11:00–14:00 · 디너 화–토 17:00–21:30 (월·12/25–26 휴무 / 12/20·24·27 특별 종일 오픈)",
    "fee": "런치 쌀국수 $22 · 포 프렌치 딥 반미 $25 · 치킨윙 $21 · 오리·햄 죽 $24",
    "familyCost": "4인 런치 예상: $85–$105 (메인 2–3개 공유 · 세금·팁 포함 / 디너 $140–$175)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Vietnamese_B%C3%A1nh_m%C3%AC_(Banh_Mi)_Sandwich.jpg?width=800",
    "officialUrl": "https://thepigandthelady.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=The+Pig+and+The+Lady+3650+Waialae+Ave+Honolulu",
    "review": "2025년 10월 차이나타운에서 카이무키(Civil Beat Plaza 1층, 숙소 차 8분)로 이전 재개장한 2026 제임스 비어드 세미파이널리스트입니다. 차이나타운 시절의 주차·치안 부담이 사라졌고, 디너보다 가성비 좋은 런치 타임 쌀국수·반미·죽 조합이 가족 외식에 딱 맞습니다.",
    "bullets": [
      "🍜 시그니처 메뉴: 진한 육수에 찍어 먹는 Phở French Dip 반미($25), 정통 Phở 75 쌀국수($22), 바삭한 Le Fried Chicken Wings($21).",
      "👶 가족 팁: 아기의자 완비. 디너는 1접시 $38–$41로 비싸므로 가성비·아이 메뉴(쌀국수·죽) 모두 유리한 런치(11:00–14:00) 방문을 강추합니다.",
      "🅿️ 주차 & 연말 일정: Civil Beat Plaza 주차장(Wilhelmina Rise 진입) 밸리데이션 할인. 12/25–26 휴무, 12/20·24·27은 특별 정상 영업."
    ],
    "details": [
      "주소: 3650 Waialae Ave #120, Honolulu, HI 96816 (Goodwill 옆).",
      "공식 웹사이트(thepigandthelady.com)에서 사전 예약 권장 (TableCheck 동명 매장은 도쿄 지점이니 주의)."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Vietnamese_B%C3%A1nh_m%C3%AC_(Banh_Mi)_Sandwich.jpg?width=800",
        "cap": "시그니처 포 프렌치 딥 반미 & 모던 베트남 요리"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_Hawaii.jpg?width=800",
        "cap": "와이키키 숙소에서 차 8분 거리 카이무키 맛집 거리"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco_at_Ethel%27s_Grill,_Honolulu,_Hawaii.jpg?width=800",
        "cap": "현지 로컬과 셰프들이 인정하는 호놀룰루 대표 미식"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pancake_Breakfast_(Unsplash).jpg?width=800",
        "cap": "카이무키 코코헤드 카페와 함께 묶기 좋은 미식 권역"
      }
    ]
  },
  {
    "area": "와이키키·카파훌루",
    "title": "오프 더 훅 포케 마켓 (Off The Hook Poke Market · 마노아)",
    "nearBase": false,
    "genre": "씨푸드·새우",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "오아후 3대 포케 · 생강·와사비 후리카케 시그니처 · 무료 주차",
    "hours": "월–토 10:00–18:00 (일요일 휴무 · 12/25 전화 확인)",
    "fee": "현장 포케 보울 Mini 약 $18 / Regular 약 $20 (온라인 앱 마크업 주의)",
    "familyCost": "4인 포장 예상: $48–$55 (성인 Regular 2 + 사이드 밥·음료 · 노팁 · 아이 간식 별도)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Different_sorts_of_Poke_fish,_Hawaii_(45553685834).jpg?width=800",
    "officialUrl": "https://www.offthehookpokemarket.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Off+The+Hook+Poke+Market+2908+E+Manoa+Rd+Honolulu",
    "review": "오노 씨푸드·마구로 브라더스와 함께 오아후 3대 포케로 꼽히는 마노아 로컬 전설입니다. Cold Ginger Ahi(생강파기름 아히)와 Wasabi Furikake Ahi가 독보적이며 무료 주차장이 넉넉해 포장 후 숙소나 공원에서 즐기기 좋습니다.",
    "bullets": [
      "🐟 시그니처 추천: Cold Ginger Ahi(향긋한 생강파 소스 · 1순위), Wasabi Furikake Ahi, Miso Ginger Tako.",
      "💵 현장 주문 필수: 온라인 앱 픽업($27+)보다 매장 현장 구매($18–$20)가 훨씬 저렴합니다.",
      "👶 유아 참고: 생선회 포장 전문(아기의자 없음)이므로 만 5세·2세용 무수비·밥·간식을 함께 챙기면 완벽합니다."
    ],
    "details": [
      "주소: 2908 E Manoa Rd, Honolulu, HI 96822 (숙소에서 차 12분 · 전용 무료 주차장 완비).",
      "점심 피크(12:00–13:30) 전 11시경 방문 시 대기 짧고 인기 메뉴 품절 방지 가능."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Different_sorts_of_Poke_fish,_Hawaii_(45553685834).jpg?width=800",
        "cap": "신선한 아히 참치로 매일 무쳐내는 오아후 3대 포케"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Poke bowl at home.jpg?width=800",
        "cap": "숙소 2510호 저녁 포장용으로도 완벽한 포케 보울"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaneohe_Bay,_Kaneohe_(503465)_(19782258662).jpg?width=800",
        "cap": "마노아 밸리 녹음 속 한적한 로컬 상권"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_Hawaii.jpg?width=800",
        "cap": "와이키키에서 차 12분 거리"
      }
    ]
  },
  {
    "area": "다이아몬드헤드·동부",
    "title": "아델라스 컨트리 이터리 (Adela's Country Eatery · 카네오헤)",
    "nearBase": false,
    "genre": "우동·면",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "우베·타로 수제 생면 파스타 · 100% 포장 · 1시간 전 사전 주문 필수",
    "hours": "월·화·목·금·토 10:30–19:30 · 수 10:30–15:30 (일요일·12/25 휴무)",
    "fee": "수제 생면 파스타 베이스 $17.99 + 토핑($8.99–$11.99) = 1접시 약 $27–$30 (대용량)",
    "familyCost": "4인 포장 예상: $66–$75 (대용량 파스타 2접시 + 우베 치즈케이크 · 노팁)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaneohe_Bay,_Kaneohe_(503465)_(19782258662).jpg?width=800",
    "officialUrl": "https://www.adelascountryeatery.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Adelas+Country+Eatery+45-1151+Kamehameha+Hwy+Kaneohe",
    "review": "하와이산 타로(Kalo)·빵나무열매(Ulu)·자색고구마·모링가로 직접 뽑은 수제 생면 파스타로 미국 전역에서 주목받는 카네오헤 명소입니다. 단, 100% 포장 전용(좌석·화장실 없음)이고 조리에 45–60분이 걸리므로 호오말루히아 식물원 피크닉 1시간 전에 미리 전화 주문하고 픽업하는 전략이 필수입니다.",
    "bullets": [
      "🍝 추천 조합: 바삭한 레촌(Lechon) 삼겹살 + 오키나와 자색고구마/모링가 면(갈릭버터·알프레도 소스는 아이들도 잘 먹음) + 우베 치즈케이크.",
      "⏱️ 1시간 전 사전 주문 필수: 주문 즉시 조리해 45–60분 소요. 전화 (808) 236-2366 또는 웹사이트 사전 주문 후 픽업!",
      "🧺 피크닉 연계 꿀팁: 매장 내 좌석·화장실이 없으므로 차 5분 거리 호오말루히아 식물원이나 카네오헤 비치 파크에서 피크닉 추천."
    ],
    "details": [
      "주소: 45-1151 Kamehameha Hwy #2, Kaneohe, HI 96744 (무료 주차장 완비).",
      "1접시 양이 성인 1.5–2인분 수준이라 2접시 + 디저트면 4인 가족이 충분히 나눠 먹습니다."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaneohe_Bay,_Kaneohe_(503465)_(19782258662).jpg?width=800",
        "cap": "카네오헤 베이와 코올라우 산맥 인근 로컬 맛집"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800",
        "cap": "푸짐한 하와이 로컬 식재료 수제 요리"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cheesecake_alla_fragola.jpg?width=800",
        "cap": "인기 디저트 우베·구아바 치즈케이크"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bowl_of_poi.jpg?width=800",
        "cap": "타로(Kalo)·울루(Ulu) 등 하와이 토종 식재료 활용"
      }
    ]
  },
  {
    "area": "와이키키·카파훌루",
    "title": "마우이 브루잉 컴퍼니 와이키키 (Maui Brewing Co. · 비치콤버)",
    "nearBase": true,
    "genre": "고기·플레이트",
    "highchair": true,
    "takeout": true,
    "parking": false,
    "badge": "숙소 도보 12분 · 키즈메뉴 $10 · 평일 15–17시 해피아워 피자 $14",
    "hours": "매일 11:00–23:00 (해피아워 월–금 15:00–17:00 · 라이브 음악 매일 20:00–22:30)",
    "fee": "버거·샌드위치 $19 · 크래프트 피자 $19–$24 (해피아워 $14) · 키즈메뉴(5종) $10–$12",
    "familyCost": "4인 저녁 예상: $90–$115 (성인 메인 2 + 키즈 1–2 · 세금·팁 포함 / 해피아워 시 $70대)",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_Hawaii.jpg?width=800",
    "officialUrl": "https://www.mbcrestaurants.com/waikiki/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Maui+Brewing+Co+2300+Kalakaua+Ave+Honolulu",
    "review": "아웃리거 와이키키 비치콤버 2층의 탁 트인 오픈에어 대형 레스토랑입니다. 아기의자·유모차 동선이 넓고 키즈메뉴 5종($10–$12)이 알차며, 평일 15:00–17:00 해피아워(피자 $14·애피타이저 반값·맥주 $2 할인)에 맞춰 이른 저녁을 먹으면 가성비와 분위기를 모두 잡을 수 있습니다.",
    "bullets": [
      "👶 가족 안전빵 구성: 미니 콘도그·치즈피자·치킨카츠 핑거·그릴드 치즈 각 $10, 치즈버거 $12 등 만 12세 이하 키즈메뉴 5종 완비.",
      "🍻 평일 해피아워 공략(월–금 15:00–17:00): 크래프트 피자 $14, 일부 애피타이저 50% 할인, 하와이 로컬 수제맥주 $2 할인으로 4인 식비 절약!",
      "🚶 도보 접근 권장: 숙소에서 칼라카우아 애비뉴 따라 도보 12분(호텔 주차장 유료·혼잡하므로 도보 이동이 훨씬 편합니다)."
    ],
    "details": [
      "주소: 2300 Kalakaua Ave, Honolulu, HI 96815 (OUTRIGGER Waikiki Beachcomber 2층).",
      "좌석이 넓어 워크인도 가능하나 18:00–20:00 피크에는 공식 사이트 사전 예약 권장."
    ],
    "gallery": [
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_Hawaii.jpg?width=800",
        "cap": "와이키키 중심 칼라카우아 애비뉴 2층 오픈에어"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Night_(23824789455).jpg?width=800",
        "cap": "매일 저녁 20시 라이브 음악과 활기찬 와이키키 분위기"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Loco_Moco.jpg?width=800",
        "cap": "버거·피자·키즈밀까지 온 가족 실패 없는 메뉴"
      },
      {
        "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ala_Moana_Centerstage_at_the_Ala_Mona_Center.jpg?width=800",
        "cap": "쇼핑·해변 산책 후 도보로 들르기 좋은 중심 입지"
      }
    ]
  }
];
  addRest.forEach((item) => {
    if (!R.some((x) => x.title === item.title)) R.push(item);
  });

  // 2) 전체 맛집 63곳 4단계 등급(S/A/B/C) · 3축 점수 · 판정 사유 주입
  const TIER_MAP = {"마루가메 우동 와이키키": ["S", 5, 5, 5, "숙소 도보 12분·4인 $35–$50 노팁 최강 가성비 + 5세·2세 우동 선호도 1위"], "스테이크 섁 (Steak Shack)": ["A", 5, 5, 4, "4인 $40–$55 와이키키 비치 앞 초가성비 스테이크 포장(좌석 협소·노팁)"], "레인보우 드라이브인": ["A", 5, 5, 4, "숙소 차 4분·무료 주차·4인 $38–$52 원조 로코모코, 야외 좌석·포장 편리"], "츠루톤탄 와이키키": ["B", 3, 4, 5, "키즈밀·쾌적한 실내는 최고이나 4인 $80–$110로 마루가메 대비 가성비 낮음"], "레오나즈 베이커리 본점": ["S", 5, 5, 5, "숙소 차 6분·무료 주차·4인 $12–$22 갓 튀긴 말라사다 원조 필수 간식"], "듀크스 와이키키 (Duke's)": ["C", 2, 5, 4, "비치프론트 명성·12/25 영업·훌라파이는 유명하나 4인 $95–$145 식사 가성비 낮음(훌라파이·런치 뷔페만 추천)"], "아일랜드 빈티지 커피": ["A", 4, 5, 4, "새벽 5시 오픈·원조 아사이볼·코나 커피, 줄 서기 전 아침 일찍 포장 추천"], "릴리하 베이커리 알라모아나": ["B", 3, 5, 5, "코코퍼프 포장은 $15–$25 강추이나 정식 식사는 4인 $65–$95로 무난한 수준"], "지오바니 새우트럭 카카아코": ["S", 5, 5, 5, "에어컨 실내 H마트 2층 + 1시간 무료 주차 + 4인 $45–$60, 노스쇼어 줄 없이 원조 새우"], "알라모아나 마카이 마켓 푸드코트": ["S", 5, 4, 5, "4인 $35–$55 노팁 + 무료 주차 + 수유실·화장실·30여 매장, 아이 취향 맞추기 최강"], "하이웨이 인 카카아코": ["B", 4, 4, 5, "1947년 하와이안 전통·화요일 15시 이후 키즈 무료 혜택 시 가성비 상승"], "니코스 피어 38 (Nico's)": ["B", 4, 4, 4, "항구 직송 씨푸드·넓은 무료 주차, 다운타운/공항 방면 이동 시 무난한 선택"], "파이오니어 살룬 몬사라트": ["S", 5, 5, 5, "숙소 차 5분·무료 주차·4인 $55–$75 다이아몬드헤드 직후 필수 로컬 플레이트"], "다이아몬드 헤드 마켓 & 그릴": ["A", 5, 5, 4, "블루베리 크림치즈 스콘 전설·무료 주차 포장, 12/21 다이아몬드헤드 동선 최적"], "부츠 앤 키모스 (카일루아)": ["A", 4, 5, 4, "마카다미아넛 팬케이크 전국구 명성·무료 주차(화·수 휴무 및 웨이팅 주의)"], "칼라파와이 마켓 (카일루아/와이마날로)": ["B", 4, 4, 4, "카일루아 비치 입구 감성 델리·피크닉 포장용으로 깔끔한 동선 보완"], "지오바니 새우트럭 (카후쿠/할레이바)": ["S", 5, 5, 4, "하와이 상징 원조 새우트럭·4인 $45–$60 노팁(현금·물티슈 지참, 야외 파리 주의)"], "마츠모토 쉐이브 아이스": ["S", 5, 5, 5, "할레이바 대표 명물·4인 $15–$24 노팁, 5세·2세 최고의 노스쇼어 간식(12/25 휴무)"], "테즈 베이커리 (Ted's Bakery)": ["A", 5, 5, 4, "초콜릿 하우피아 파이 본점·무료 주차·4인 $40–$58 가성비 노스쇼어 한 끼"], "쿠아 아이나 버거 (할레이바)": ["B", 4, 5, 4, "1975년 원조 용암석 버거 명성 높으나 전용 주차 협소·할레이바 대기 감안 필요"], "블루 워터 슈림프 & 씨푸드 (힐튼 레인보우 바자)": ["S", 5, 4, 5, "힐튼 학회장 바로 내부·4인 $40–$55 노팁, 학회 기간 점심 합류 최강 가성비"], "미 바비큐 (Me Bar-B-Que · 와이키키 숙소 도보 5분)": ["S", 5, 5, 5, "숙소 도보 5분·4인 $35–$48 압도적 양의 로컬 한식 BBQ, 2510호 저녁 포장 1티어"], "베어풋 비치 카페 (Barefoot Beach Cafe · 퀸즈 서프 비치)": ["A", 5, 4, 5, "숙소 도보 7분·오션프론트 노팁 가성비($40–$55), 해변 물놀이 직후 식사 최고"], "무수비 카페 이야스메 (Musubi Cafe IYASUME)": ["S", 5, 5, 5, "숙소 도보 5분·4인 $20–$30 초가성비 아침·피크닉·투어 비상식량 1순위"], "오노 씨푸드 (Ono Seafood)": ["S", 5, 5, 4, "하와이 원조 포케 1티어·4인 $40–$55 노팁·무료 주차, 숙소 포장 저녁 최고"], "파야 피시 마켓 와이키키 (Paia Fish Market)": ["S", 5, 5, 5, "숙소 도보 12분·신선 생선구이+키즈 피시앤칩스·아기의자 완비, 가족 만족도 최상"], "울프강 스테이크하우스 와이키키 (해피아워 · W Lanai)": ["C", 2, 5, 3, "명성 최상이나 해피아워도 4인 $135–$175 고비용·유아 동반 피로도 높음(특별한 날만)"], "에그슨 띵스 와이키키 (Eggs 'n Things)": ["B", 4, 5, 5, "숙소 도보 7분·키즈메뉴/아기의자 완비이나 대기 길고 4인 $65–$85 무난한 관광지 브런치"], "몽키포드 키친 와이키키 (Monkeypod Kitchen)": ["A", 4, 5, 5, "만 3세 미만 키즈 파스타 무료 + 비치프론트 + 해피아워 피자·마이타이 가성비 우수"], "아란치노 디 마레 (Arancino di Mare)": ["B", 3, 5, 4, "숙소 도보 4분·성게알 파스타 명성 최상이나 4인 $110–$145로 가격대 높음"], "코노스 와이키키 (Kono's Northshore)": ["A", 5, 4, 4, "4인 $45–$60 노팁·12시간 훈연 칼루아 포크, 빠르고 든든한 아침·간식"], "트로픽스 바 앤 그릴 (힐튼 하와이안 빌리지)": ["C", 2, 3, 4, "힐튼 라군·불꽃놀이 위치는 좋으나 4인 $90–$120 대비 맛 가성비 낮음(블루워터/구피 추천)"], "와이올라 쉐이브 아이스 (Waiola Shave Ice)": ["A", 5, 5, 5, "1940년 전통·숙소 차 5분·4인 $18–$25 노팁, 부드러운 눈꽃 빙수 로컬 1티어"], "하우스 위드아웃 어 키 (할레쿨라니 선셋·훌라)": ["C", 2, 5, 3, "할레쿨라니 석양 라이브 훌라 명성 최상이나 4인 $130–$175+ 고비용·기념일 전용"], "헤븐리 아일랜드 라이프스타일 (Heavenly)": ["B", 4, 4, 4, "유기농 브런치·해피아워 깔끔하나 4인 $70–$95로 주변 대안 풍부"], "사이드 스트리트 인 (Side Street Inn)": ["A", 4, 5, 4, "셰프들이 찾는 대용량 로컬 전설(호파카/비치워크), 2–3메뉴로 4인 푸짐+남은 음식 포장"], "지피스 (Zippy's · 맥컬리 / 카파훌루)": ["A", 5, 4, 5, "하와이 국민 패밀리 식당·무료 주차·키즈밀·4인 $45–$60 노팁 포장 가능"], "모쿠 키친 (Moku Kitchen · SALT 카카아코)": ["A", 5, 4, 5, "해피아워 화덕피자 $12·칠드런스센터 차 3분·아기의자 완비, 카카아코 가성비 최고"], "헬레나스 하와이안 푸드 (Helena's Hawaiian Food)": ["C", 4, 5, 2, "제임스 비어드 수상 명성 S급이나 12/20–1/5 겨울 휴무 + 아기의자 없음(12/15–19만 가능)"], "코나 브루잉 컴퍼니 펍 (코코 마리나)": ["A", 4, 4, 5, "하나우마·씨라이프 직후 마리나 뷰·무료 주차·키즈밀, 동부 일정 식사 최적"], "보가츠 카페 (Bogart's Cafe · 몬사라트)": ["B", 4, 4, 4, "숙소 차 5분 유명 브런치(볶음밥·아사이볼), 주차 협소 및 웨이팅 감안"], "코코 헤드 카페 (Koko Head Cafe · 카이무키)": ["A", 4, 5, 4, "호놀룰루 1티어 브런치 명성·아이 좋아할 콘플레이크 프렌치토스트(오전 일찍 추천)"], "오버 이지 카일루아 (Over Easy)": ["B", 4, 5, 4, "카일루아 1티어 브런치·무료 주차, 부츠앤키모스 휴무일(화·수) 완벽 대안"], "아일랜드 스노우 카일루아 (Island Snow)": ["A", 5, 5, 5, "오바마 단골 쉐이브아이스·4인 $18–$25 노팁, 카일루아 비치 직후 필수 간식"], "하우 트리 (Hau Tree · 카이마나 비치)": ["C", 2, 5, 3, "산스수시 비치 바로 앞 분위기 최상이나 브런치 4인 $95–$130 고비용"], "세븐 브라더스 버거 (Seven Brothers · 라이에/카후쿠)": ["S", 5, 5, 5, "12/22 PCC 바로 옆·무료 주차·4인 $55–$70 하와이 1티어 수제버거·아기의자 완비"], "카후쿠 팜스 (Kahuku Farms)": ["B", 4, 4, 5, "농장 직송 카페·무료 주차·노팁, 노스쇼어 여유 시 건강한 간식/점심 경유"], "로미스 카후쿠 새우 (Romy's Kahuku Prawns)": ["A", 5, 5, 4, "양식장 직영 원조·무료 주차·4인 $45–$60 노팁(대기 시간 30–50분 유의)"], "할레이바 볼스 (Haleiwa Bowls)": ["A", 5, 4, 4, "노스쇼어 1티어 아사이볼·무료 주차·노팁, 할레이바 입구 간편 간식"], "로이스 비치 하우스 (Roy's Beach House · 터틀베이)": ["C", 2, 5, 3, "터틀베이 선셋 명소이나 4인 $130–$170 고비용·노스쇼어 저녁 복귀 운전 부담"], "할레이바 조스 하이쿠 가든스 (Haleiwa Joe's · 카네오헤)": ["B", 3, 5, 4, "코올라우 절벽·잉어 연못 뷰 최상이나 4인 $115–$150·예약 불가 오픈런 대기 필수"], "구피 카페 앤 다인 (Goofy Cafe & Dine · 힐튼 본점 & 트윈 핀 신점)": ["A", 4, 5, 5, "힐튼 도보 3분 + 숙소 도보 3분 2호점(2026 신규), 아기의자·브런치 동선 최강"], "카츠 미도리 스시 도쿄 (Katsumidori Sushi · 프린스 와이키키 1층)": ["A", 4, 4, 5, "힐튼 도보 5분·포장 무료 발렛·계란/연어초밥 아이 호응 좋아 학회 점심·저녁 유용"], "울루라니 하와이안 쉐이브 아이스 (Ululani's · 카파훌루)": ["S", 5, 5, 5, "레오나즈 바로 맞은편·4인 $18–$25 마우이발 1티어 빙수, 레오나즈와 1+1 필수 코스"], "코나 커피 퍼베이어스 (Kona Coffee Purveyors · 퀸아망 1티어)": ["A", 4, 5, 4, "숙소 도보 10분·4인 $30–$42 퀸아망·흑임자 페이스트리 최상(오전 줄 주의)"], "치즈케이크 팩토리 와이키키 (The Cheesecake Factory)": ["B", 3, 5, 5, "키즈메뉴·아기의자·실패 없는 안전빵이나 4인 $95–$130+ 대기가 길어 비상 대안용"], "마구로 브라더스 하와이 (Maguro Brothers · 와이키키 포케·사시미)": ["S", 5, 5, 4, "숙소 도보 12분·4인 $45–$65 노팁, 2510호 저녁 포장용 신선 포케·사시미 1티어"], "돈카츠 타마후지 (Tonkatsu Tamafuji · 카파훌루)": ["A", 4, 5, 4, "숙소 차 4분·오아후 1티어 돈카츠·아기의자·주차 1시간 밸리데이션(단 예약 필수·화 휴무)"], "와이아홀레 포이 팩토리 (Waiahole Poi Factory · 카네오헤)": ["S", 5, 5, 4, "뵤도인·쿠알로아·PCC 길목 무료 주차·헬레나스 휴무 완벽 대체 + Sweet Lady 디저트 필수"], "더 피그 앤 더 레이디 (The Pig & The Lady · 카이무키 신점)": ["A", 4, 5, 4, "2025.10 카이무키 신점·제임스 비어드 후보·런치 쌀국수/반미 가성비 우수(월·12/25–26 휴무)"], "오프 더 훅 포케 마켓 (Off The Hook Poke Market · 마노아)": ["A", 5, 5, 3, "오아후 3대 포케·무료 주차·4인 $48–$55 노팁 포장(일 휴무·생선회 위주라 아이 간식 별도)"], "아델라스 컨트리 이터리 (Adela's Country Eatery · 카네오헤)": ["B", 4, 5, 3, "수제 타로·우베 생면 파스타 명성 최상이나 100% 포장·1시간 전 사전 주문 필수(식물원 피크닉 추천)"], "마우이 브루잉 컴퍼니 와이키키 (Maui Brewing Co. · 비치콤버)": ["A", 4, 4, 5, "숙소 도보권·키즈메뉴 5종($10–$12)·넓은 홀·평일 15–17시 해피아워 피자 $14 가성비 우수"]};
  R.forEach((it) => {
    const rec = TIER_MAP[it.title];
    if (rec) {
      it.tier = rec[0];
      it.tierScores = { value: rec[1], fame: rec[2], family: rec[3] };
      it.tierReason = rec[4];
    }
  });
})();
/* ALOHA_V129_DINING_TIERS_AND_ADDITIONS_END */

/* ALOHA_V130_DINING_ADDITIONS_START */
(function(){
  const D = window.TIPS_DATA;
  if (!D || !Array.isArray(D.restaurants)) return;
  const R = D.restaurants;
  const addRest = [
  {
    "area": "와이키키·카파훌루",
    "title": "카페 카일라 (Café Kaila · 카파훌루)",
    "nearBase": true,
    "genre": "브런치·카페",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "2026 Hale ʻAina 골드 브런치 1위 · 숙소 차 5분 · 무료 주차 · 키즈메뉴 $9",
    "hours": "매일 07:00–15:30 (연중무휴 · 주요 공휴일 별도 확인)",
    "fee": "벨기에 와플·팬케이크 $12 · 에그 베네딕트 $15–$17 · 치킨&와플 $19 · 키즈메뉴 $9",
    "familyCost": "4인 브런치 예상: $75–$90 (성인2+아이2 세금·팁 포함)",
    "img": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/CafeKaila_AaronYoshino.jpg",
    "officialUrl": "https://www.cafe-kaila-hawaii.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Cafe+Kaila+2919+Kapiolani+Blvd+Honolulu",
    "review": "2026 Hale ʻAina 어워드 베스트 브렉퍼스트 골드 수상에 빛나는 오아후 대표 브런치 맛집입니다. 숙소에서 차로 5분 거리 마켓 시티 쇼핑센터에 있어 무료 주차가 넉넉하고, 과일 듬뿍 올린 벨기에 와플·팬케이크와 $9 키즈메뉴(팬케이크·퀘사디아·그릴드치즈) 덕분에 5세·2세 동반 아침 식사로 만족도가 최상입니다.",
    "bullets": [
      "🥞 시그니처 메뉴: 벨기에 몰티드 와플($12+과일 토핑), 버터밀크 팬케이크 3장($12), 훈제연어·오리지널 에그 베네딕트($15–$17).",
      "👶 키즈 친화 최상: 아기의자 완비 + 키즈메뉴 3종 각 $9(팬케이크·치즈 퀘사디아·그릴드 치즈).",
      "🅿️ 무료 주차 & 포장: 마켓 시티 쇼핑센터 무료 주차장 여유, 주말 09시 이후 웨이팅 길어 평일 또는 08시 전 방문 권장."
    ],
    "details": [
      "주소: 2919 Kapiolani Blvd, Honolulu, HI 96826 (Market City Shopping Center).",
      "숙소(Aston Waikiki Sunset)에서 차로 약 5분 거리로 다이아몬드 헤드·카일루아 출발 전 든든한 아침 동선에 딱 맞습니다."
    ],
    "gallery": [
      {
        "src": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/CafeKaila_AaronYoshino.jpg",
        "cap": "카페 카일라 칼루아 피그 슬라이더와 신선한 과일 브런치 플레이트"
      },
      {
        "src": "https://www.cafe-kaila-hawaii.com/img/gallery/pic_1.jpg",
        "cap": "카페 카일라 시그니처 벨기에 와플과 과일 토핑"
      },
      {
        "src": "https://www.cafe-kaila-hawaii.com/img/gallery/pic_2.jpg",
        "cap": "카페 카일라 하와이안 조식 및 에그 베네딕트"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "2026 Hale ʻAina 골드 브런치 1위·숙소 차 5분·무료 주차·키즈메뉴 $9 완비"
  },
  {
    "area": "알라모아나·카카아코",
    "title": "카메하메하 베이커리 (Kamehameha Bakery · 칼리히)",
    "nearBase": false,
    "genre": "베이커리·디저트",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "보랏빛 포이 글레이즈드 도넛 원조 · 무료 주차 · 4인 $18–$28 노팁",
    "hours": "월–금 02:00–16:00 · 토–일 03:00–16:00 (인기 포이 도넛 오전 7–9시 조기 품절 잦음)",
    "fee": "포이 글레이즈드 도넛 $2.50–$3.50 · 하우피아/딸기 말라사다 $2.50–$3.50 · 애플 프리터 $2–$3.50",
    "familyCost": "4인 간식 예상: $18–$28 (도넛 6–8개 포장 · 노팁)",
    "img": "https://cdn.placejoys.com/11213-oy-photo-1.jpg",
    "officialUrl": "https://kamehamehabakery.store/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kamehameha+Bakery+1284+Kalani+St+Honolulu",
    "review": "레오나즈 말라사다와 함께 오아후 2대 도넛 성지로 꼽히는 칼리히 로컬 전설입니다. 타로(포이)로 만들어 속이 촉촉하고 쫄깃한 보랏빛 '포이 글레이즈드 도넛'이 독보적이며, 비숍 박물관·진주만·노스쇼어 방면 오전 이동 길에 무료 주차 후 5분 컷 포장하기 좋습니다.",
    "bullets": [
      "🍩 필수 주문: 포이 글레이즈드 도넛(Poi Glazed Donut), 하우피아 말라사다, 스트로베리 말라사다 — 덜 달고 쫄깃해 5세·2세 아이도 잘 먹습니다.",
      "⏰ 조기 품절 주의: 새벽 2–3시 오픈, 주말 오전 8–9시 전에 포이 도넛이 품절되는 경우가 많아 오전 일찍 들르는 것이 핵심.",
      "🅿️ 포장 전용: 매장 내 취식 좌석·화장실 없음, 시티 스퀘어 쇼핑센터 무료 주차장 이용."
    ],
    "details": [
      "주소: 1284 Kalani St Unit D106, Honolulu, HI 96817 (City Square Shopping Center).",
      "비숍 박물관(차 4분)·스카이라인 칼리히역·서부 이동 전 간식 보급 거점으로 완벽합니다."
    ],
    "gallery": [
      {
        "src": "https://cdn.placejoys.com/11213-oy-photo-1.jpg",
        "cap": "카메하메하 베이커리 보랏빛 포이 글레이즈드 도넛과 페이스트리"
      },
      {
        "src": "https://cdn.placejoys.com/11213-oy-photo-2.jpg",
        "cap": "카메하메하 베이커리 갓 구운 하와이안 도넛 진열대"
      },
      {
        "src": "https://assets-hubbiz.s3.amazonaws.com/menus/b_item-kamehameha-bakery-bakeries-in-honolulu-hi-620697.jpg",
        "cap": "카메하메하 베이커리 칼리히 매장 인기 베이커리 메뉴"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 4
    },
    "tierReason": "오아후 명물 포이 글레이즈드 도넛 원조·무료 주차·노팁 초가성비 포장"
  },
  {
    "area": "와이키키·카파훌루",
    "title": "헨리스 플레이스 / 타카하시 과일점 (Henry's Place · 와이키키)",
    "nearBase": true,
    "genre": "베이커리·디저트",
    "highchair": false,
    "takeout": true,
    "parking": false,
    "badge": "인공색소 없는 천연 과일 셔벗 · 2세 간식 최상 · 현금 전용(Cash Only)",
    "hours": "매일 11:00–21:00 (연중무휴 · 시즌별 유동 가능)",
    "fee": "수제 과일 셔벗 $8.60 · 수제 아이스크림 $9.55 · 컷 과일 컵 $8–$12 · 샌드위치 $8–$11",
    "familyCost": "4인 간식 예상: $25–$36 (대용량 컵 3개 셰어 · 노팁 · 현금 전용)",
    "img": "https://cdn.foodyvo.com/1306-fyv-photo-1.jpg",
    "officialUrl": "https://henrysplace.shop/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Henrys+Place+234+Beach+Walk+Honolulu",
    "review": "와이키키 비치워크 골목에 숨은 수제 과일 셔벗·아이스크림 명소입니다. 쉐이브 아이스 시럽과 달리 진짜 하와이산 망고·파인애플·구아바·코코넛으로 만들어 인공색소 걱정 없이 만 2세 여아에게도 안심하고 먹일 수 있는 최고의 간식입니다.",
    "bullets": [
      "🥭 추천 맛: 망고 셔벗, 파인애플-망고 셔벗, 코코넛 아이스크림, 코나커피 아이스크림 — 컵 용량이 넉넉해 2–3컵 사서 4인이 나눠 먹기 딱 좋습니다.",
      "💵 현금 결제 전용(Cash Only): 카드 결제 불가하므로 방문 전 현금 $30–$40 지참 필수!",
      "🚶 동선 팁: 힐튼 라군·와이키키 비치 워크 무료 훌라(화 16:30) 전후 도보 간식 코스로 연계 최적(매장 앞 벤치 소수·화장실 없음)."
    ],
    "details": [
      "주소: 234 Beach Walk, Honolulu, HI 96815.",
      "냉장고에서 원하는 컵을 직접 꺼내 계산하는 셀프 방식이라 대기 시간이 짧고 회전이 빠릅니다."
    ],
    "gallery": [
      {
        "src": "https://cdn.foodyvo.com/1306-fyv-photo-1.jpg",
        "cap": "헨리스 플레이스(타카하시 과일점) 수제 과일 소르베와 아이스크림"
      },
      {
        "src": "https://cdn.foodyvo.com/1306-fyv-photo-3.jpg",
        "cap": "헨리스 플레이스 신선한 하와이안 컷 과일과 디저트"
      },
      {
        "src": "https://cdn.foodyvo.com/1306-fyv-photo-2.jpg",
        "cap": "와이키키 비치워크 헨리스 플레이스 매장 및 냉장 진열대"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "인공색소 없는 천연 과일 셔벗으로 2세·5세 간식 최상(현금 전용·비치워크 도보)"
  },
  {
    "area": "알라모아나·카카아코",
    "title": "고마 테이 라멘 (Goma Tei Ramen · 알라모아나 & 카할라 몰)",
    "nearBase": false,
    "genre": "우동·면",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "2026 Hale ʻAina 실버 라멘 · 알라모아나/카할라 무료 주차 · 아기의자 완비",
    "hours": "알라모아나점 일–목 11:00–21:00, 금–토 11:00–21:30 / 카할라 몰점 월–토 11:00–21:00, 일 11:00–20:30",
    "fee": "탄탄 라멘 $14.75 · 차슈 탄탄 $19.25 · 트러플 쇼유 $19.99 · 카쿠니 우동 $19.95",
    "familyCost": "4인 식사 예상: $65–$85 (성인 라멘2 + 아이 쇼유라멘/우동1 + 만두 · 세금·팁 포함)",
    "img": "https://www.gomatei.com/wp-content/uploads/2018/06/slide01.jpg",
    "officialUrl": "https://www.gomatei.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Goma+Tei+Ramen+Ala+Moana+Center+Honolulu",
    "review": "기존 목록에 없던 오아후 1티어 라멘 장르를 채워주는 2026 Hale ʻAina 실버 수상 맛집입니다. 고소한 참깨 국물의 탄탄 라멘이 어른 입맛을 사로잡고, 안 매운 쇼유 라멘·카쿠니 우동이 있어 5세·2세 아이도 한 그릇 뚝딱 비웁니다. 알라모아나 센터 3층과 카할라 몰 두 곳 모두 대형 무료 주차장·쾌적한 실내 화장실을 갖춰 우천 시 대피 식사로도 완벽합니다.",
    "bullets": [
      "🍜 추천 조합: 어른은 차슈 탄탄 라멘($19.25) 또는 갈릭 탄탄, 아이들은 순한 쇼유 라멘이나 부드러운 돼지고기 카쿠니 우동($19.95).",
      "☔ 우천·쇼핑 원스톱: 알라모아나 센터(키즈 시티 어드벤처 연계) 또는 카할라 몰(숙소 차 10분 무료 주차) 두 지점 선택 가능.",
      "👶 가족 편의: 아기의자 완비, 쇼핑몰 수유실·화장실 인접, 포장 가능."
    ],
    "details": [
      "알라모아나점: 1450 Ala Moana Blvd Level 3, Honolulu, HI 96814.",
      "카할라 몰점: 4211 Waialae Ave, Honolulu, HI 96816."
    ],
    "gallery": [
      {
        "src": "https://www.gomatei.com/wp-content/uploads/2018/06/slide01.jpg",
        "cap": "고마 테이 라멘 대표 메뉴 차슈 탄탄 라멘"
      },
      {
        "src": "https://www.gomatei.com/wp-content/uploads/2020/07/Truffle-Shoyu-Ramen.jpg",
        "cap": "고마 테이 트러플 쇼유 라멘"
      },
      {
        "src": "https://www.gomatei.com/wp-content/uploads/2020/07/Garlic-Tan-Tan-Ramen.jpg",
        "cap": "고마 테이 갈릭 탄탄 라멘"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "2026 Hale ʻAina 실버 라멘·알라모아나/카할라 무료 주차·아이용 쇼유/우동 완비"
  },
  {
    "area": "알라모아나·카카아코",
    "title": "푸드랜드 팜스 알라모아나 포케 바 (Foodland Farms Poke Bar)",
    "nearBase": false,
    "genre": "씨푸드·새우",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "하와이 국민 마트 포케 1위 · 06:00–22:00 연중무휴 · 무료 주차 · 노팁",
    "hours": "매일 06:00–22:00 (포케 바 인기 품목은 늦은 저녁 조기 소진 가능)",
    "fee": "1-Choice 포케볼 $7.99–$11.99 · 2-Choice 포케볼 $13.99–$16.99 · 아히 포케 $16–$22/lb · 무스비 $2.50–$4",
    "familyCost": "4인 식사 예상: $40–$55 (포케볼 2–3개 + 무스비·치킨·과일 · 노팁)",
    "img": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/5bestpoke-foodland.png",
    "officialUrl": "https://www.foodland.com/stores/foodland-farms-ala-moana",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Foodland+Farms+Ala+Moana+1450+Ala+Moana+Blvd+Honolulu",
    "review": "쇼핑 탭에 등록된 푸드랜드 팜스를 맛집(포케) 관점으로 교차 등록한 필수 스팟입니다. 전문점 수준의 신선한 쇼유·스파이시·리무 아히 포케를 20종 이상 고를 수 있고, 아이용 스팸 무스비·로티세리 치킨·컷 과일까지 한 번에 담아 숙소 2510호 저녁이나 매직 아일랜드 피크닉을 해결하기에 가성비가 압도적입니다.",
    "bullets": [
      "🐟 추천 포케: 쇼유 아히(Shoyu Ahi), 스파이시 아히(Spicy Ahi), 오이스터 소스 아히 — 마카이 회원(Maika'i, 전화번호 무료 가입) 적용 시 할인!",
      "👶 아이 한 끼 동시 해결: 회를 못 먹는 5세·2세는 바로 옆 델리 코너의 스팸 무스비·치킨 텐더·베이커리·컷 파인애플을 함께 구매하세요.",
      "🅿️ 편의성 최강: 알라모아나 센터 1층 Ewa 윙, 대형 무료 주차장 + 매일 06:00–22:00 긴 영업시간."
    ],
    "details": [
      "주소: 1450 Ala Moana Blvd Street Level 1 (Ewa Wing), Honolulu, HI 96814.",
      "계산대 직원에게 'Maika'i card' 가입(전화번호 입력)을 요청하면 회원 할인가로 결제할 수 있습니다."
    ],
    "gallery": [
      {
        "src": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/5bestpoke-foodland.png",
        "cap": "푸드랜드 팜스 알라모아나 시그니처 아히 포케 볼"
      },
      {
        "src": "https://foodland.com/wp-content/uploads/2024/11/Ala-Moana-Food-Court.png",
        "cap": "푸드랜드 팜스 알라모아나 매장 내부 델리 및 푸드 코너"
      },
      {
        "src": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/5bestpoke-opener.jpg",
        "cap": "하와이 스타일 신선한 아히 포케와 사이드 토핑"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "하와이 1티어 마트 포케 + 아이용 무스비·치킨 원스톱·무료 주차·노팁 초가성비"
  },
  {
    "area": "와이키키·카파훌루",
    "title": "프레시 캐치 카파훌루 (Fresh Catch · 오노 씨푸드 일요 휴무 대안)",
    "nearBase": true,
    "genre": "씨푸드·새우",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "숙소 차 4분 · 일요일 영업(오노 씨푸드 보완) · 포케+후리카케 연어+갈릭치킨",
    "hours": "화–토 10:00–18:00 · 일 10:00–17:00 (매주 월요일 휴무)",
    "fee": "포케볼(1/2 lb) $22–$26.25 · 후리카케 연어/시어드 아히 플레이트 $21–$25 · 갈릭치킨 $18–$21",
    "familyCost": "4인 포장 예상: $60–$78 (포케볼1 + 연어/치킨 플레이트2 · 노팁 · 양 푸짐)",
    "img": "https://www.freshcatch808.com/wp-content/uploads/2020/06/poke.jpg",
    "officialUrl": "https://www.freshcatch808.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Fresh+Catch+1113+Kapahulu+Ave+Honolulu",
    "review": "오노 씨푸드(일요일 휴무)가 닫는 일요일에도 문을 여는 카파훌루 로컬 포케·플레이트 명가입니다. 어른은 신선한 포케와 시어드 아히를, 아이들은 고소하게 구운 후리카케 연어와 바삭한 갈릭 치킨 플레이트를 함께 포장해 숙소에서 먹기 딱 좋습니다.",
    "bullets": [
      "📅 일요일 포케 구원투수: 일요일 17:00까지 영업(월 휴무)해 오노 씨푸드·오프 더 훅 휴무일에 완벽한 대안입니다.",
      "🍗 아이 반찬 해결: 포케 외에 구운 후리카케 연어, 갈릭 치킨, 스모크드 미트 등 익힌 플레이트 메뉴가 훌륭해 5세·2세도 잘 먹습니다.",
      "🅿️ 포장 팁: 숙소 차 4분 거리, 매장 앞 소규모 무료 주차장 이용(점심 피크 혼잡)."
    ],
    "details": [
      "주소: 1113 Kapahulu Ave, Honolulu, HI 96816 (Kapahulu Ave & Harding Ave 코너).",
      "1인분 양이 넉넉하므로 4인 가족은 3개 메뉴를 주문해 나눠 먹어도 충분합니다."
    ],
    "gallery": [
      {
        "src": "https://www.freshcatch808.com/wp-content/uploads/2020/06/poke.jpg",
        "cap": "프레시 캐치 카파훌루 시그니처 신선한 아히 포케"
      },
      {
        "src": "https://www.freshcatch808.com/wp-content/uploads/2020/06/platelunches.jpg",
        "cap": "프레시 캐치 후리카케 연어·아히 카츠 플레이트 런치"
      },
      {
        "src": "https://www.freshcatch808.com/wp-content/uploads/2019/12/FC-Kapahulu.jpg",
        "cap": "프레시 캐치 카파훌루 매장 외관"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 5,
      "family": 4
    },
    "tierReason": "숙소 차 4분·일요일 영업으로 오노 씨푸드 휴무 보완·아이용 연어/갈릭치킨 겸비"
  },
  {
    "area": "와이키키·카파훌루",
    "title": "팀호완 와이키키 (Tim Ho Wan · 로열 하와이안 센터 3층)",
    "nearBase": true,
    "genre": "고기·플레이트",
    "highchair": true,
    "takeout": true,
    "parking": false,
    "badge": "미쉐린 딤섬 · 평일 14–18시 해피아워 음식 20% 할인 · 아기의자 완비",
    "hours": "매일 11:00–21:00 (연중무휴 · 평일 14:00–18:00 해피아워 음식 20% 할인)",
    "fee": "차슈바오(3개)·하가우·샤오마이 각 $8.95 · 샤오롱바오 $9.95 · 연잎 찹쌀밥 $11.95",
    "familyCost": "4인 식사 예상: $75–$100 (딤섬 7–8접시 · 평일 해피아워 20% 할인 시 $60대)",
    "img": "https://aloha-state-daily-img.imgix.net/Articles/Tim-Ho-Wan-food-spread-071125.jpg",
    "officialUrl": "https://www.timhowan.com/stores/usa",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Tim+Ho+Wan+Waikiki+Royal+Hawaiian+Center+Honolulu",
    "review": "기존 목록에 없던 딤섬 장르를 채워주는 홍콩 미쉐린 딤섬 브랜드입니다. 달콤하고 부드러운 베이크드 차슈바오(BBQ 포크 번), 새우 하가우, 샤오롱바오가 자극적이지 않아 5세·2세 아이들이 정말 잘 먹으며, 평일 14:00–18:00 해피아워 20% 할인을 활용하면 와이키키 실내 외식 가성비가 훌륭합니다.",
    "bullets": [
      "🥟 아이 취향 저격 3종: 베이크드 차슈바오($8.95), 새우 하가우($8.95), 연잎 찹쌀밥($11.95) — 부드럽고 간이 세지 않아 2세 유아 식사로 안전합니다.",
      "⏰ 평일 해피아워(14:00–18:00): 음식 전 품목 20% 할인! 학회 기간 엄마+아이 이른 저녁이나 늦은 점심으로 강력 추천.",
      "🏢 쾌적한 실내: 로열 하와이안 센터 B동 3층(엘리베이터·아기의자·깨끗한 몰 화장실 완비, 주차 밸리데이션 첫 1시간 무료)."
    ],
    "details": [
      "주소: 2201 Kalākaua Ave, Royal Hawaiian Center Building B Level 3 Suite B303, Honolulu, HI 96815.",
      "로열 하와이안 센터 무료 산타 포토(12/16·19)나 목요일 케이키 훌라(12/17) 전후 식사 동선과 찰떡입니다."
    ],
    "gallery": [
      {
        "src": "https://aloha-state-daily-img.imgix.net/Articles/Tim-Ho-Wan-food-spread-071125.jpg",
        "cap": "팀호완 와이키키 대표 딤섬과 샤오롱바오 한 상 차림"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Tim_Ho_Wan_Baked_Pork_BBQ_buns.jpg",
        "cap": "팀호완 시그니처 베이크드 차슈 바오(BBQ 포크 번)"
      },
      {
        "src": "https://images.squarespace-cdn.com/content/v1/5fd80073dba154430f784e70/fc264f83-c294-4547-a7d5-e7c5e2f76e0b/_M8A8219+%281%29.jpg",
        "cap": "로열 하와이안 센터 팀호완 와이키키 딤섬 및 샤오마이"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 5,
      "family": 5
    },
    "tierReason": "와이키키 중심 미쉐린 딤섬·평일 14–18시 20% 할인·부드러운 메뉴로 2세·5세 최적"
  },
  {
    "area": "알라모아나·카카아코",
    "title": "알리시아스 마켓 (Alicia's Market · 칼리히 포케 & 로스트 포크)",
    "nearBase": false,
    "genre": "씨푸드·새우",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "칼리히 로컬 전설 · 포케+바삭한 로스트포크/차슈 콤보 · 무료 주차",
    "hours": "월–토 10:00–14:00 (매주 일요일 휴무 · 인기 메뉴 조기 품절 주의)",
    "fee": "포케+미트 콤보볼 $22–$23.95 · 미트볼(로스트포크/차슈) $20–$22.95 · 포케볼 $17.50–$19.50",
    "familyCost": "4인 포장 예상: $55–$75 (콤보볼 3개 · 노팁 · 대용량)",
    "img": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/poke-alicias-1024x768.jpg",
    "officialUrl": "https://www.aliciasmarket.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Alicias+Market+267+Mokauea+St+Honolulu",
    "review": "오아후 현지인들이 아히 포케와 중국식 바삭한 로스트 포크(껍질 통삼겹)·차슈를 동시에 포장하러 줄 서는 칼리히 델리 전설입니다. 어른은 와사비 마사고 아히 포케를, 5세·2세 아이들은 촉촉한 차슈와 로스트 포크를 밥과 함께 먹기 좋아 비숍 박물관·공항·서부 이동 점심 포장으로 제격입니다.",
    "bullets": [
      "🥩 시그니처 조합: Ultimate Poke & Meat Bowl($22–$23.95) — 포케 1종과 겉바속촉 로스트 포크 또는 달콤한 차슈를 한 그릇에!",
      "⏰ 짧은 영업시간 주의: 월–토 10:00–14:00 딱 4시간만 운영(일요일 휴무)하므로 11시 전후 방문이 안전합니다.",
      "🚗 포장 전용: 매장 내 좌석·화장실 없음, 소규모 무료 주차장 이용 후 공원이나 숙소에서 식사 권장."
    ],
    "details": [
      "주소: 267 Mokauea St, Honolulu, HI 96819 (비숍 박물관에서 차 5분 거리).",
      "카메하메하 베이커리와 차로 3분 거리라 오전 칼리히 먹거리 2연타 코스로 묶기 좋습니다."
    ],
    "gallery": [
      {
        "src": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/poke-alicias-1024x768.jpg",
        "cap": "알리시아스 마켓 시그니처 아히 포케와 바삭한 로스트 포크"
      },
      {
        "src": "https://tb-static.uber.com/prod/image-proc/processed_images/2d2b7cdfce0e2982e2f8b2f04407edfd/fdf52d66534809b650058f41d517d74a.jpeg",
        "cap": "알리시아스 마켓 포케 & 로스트 미트 콤보 볼"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 4
    },
    "tierReason": "칼리히 로컬 전설 포케+로스트포크/차슈 콤보·비숍 박물관 차 5분 포장 최적"
  },
  {
    "area": "와이키키·카파훌루",
    "title": "테디스 비거 버거 와이키키 (Teddy's Bigger Burgers · 동물원 바로 앞)",
    "nearBase": true,
    "genre": "고기·플레이트",
    "highchair": true,
    "takeout": true,
    "parking": false,
    "badge": "호놀룰루 동물원 도보 1분 · 숙소 도보 6분 · 키즈메뉴 $7.50 · 밤 23시까지",
    "hours": "매일 10:00–23:00 (연중무휴)",
    "fee": "오리지널 5oz 버거 $11.49 · 와이키키/카일루아 버거 $16.28 · 키즈메뉴(버거/텐더/콘도그) $7.50 · 갈릭프라이 $6.49",
    "familyCost": "4인 식사 예상: $55–$75 (성인 버거2 + 키즈 1–2 + 감자튀김 · 노팁)",
    "img": "https://static.wixstatic.com/media/0ef948_1c8222335f714b56ae9f579b30ac0335%7Emv2.png/v1/fit/w_2500,h_1330,al_c/0ef948_1c8222335f714b56ae9f579b30ac0335%7Emv2.png",
    "officialUrl": "https://www.teddysbb.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Teddys+Bigger+Burgers+134+Kapahulu+Ave+Honolulu",
    "review": "하와이 토종 1위 수제버거 브랜드로, 호놀룰루 동물원 바로 맞은편·숙소(Aston Waikiki Sunset) 도보 6분 거리에 있습니다. 밤 23시까지 영업해 늦은 저녁이나 동물원 관람 직후 점심 해결에 실용성이 최상입니다.",
    "bullets": [
      "🍔 추천 메뉴: 오리지널 5oz 버거($11.49)에 특제 소스, 와이키키 버거(데리야키·해시브라운 $16.28), 갈릭 버터 프라이($6.49).",
      "👶 키즈 & 접근성: 아기의자 완비 + 키즈메뉴($7.50: 치즈버거·치킨텐더·콘도그·그릴드치즈), 숙소에서 유모차 도보 6분.",
      "🦁 황금 동선: 호놀룰루 동물원(12/19 연말 행사 등) 관람 후 바로 길 건너 점심 식사 또는 2510호 포장."
    ],
    "details": [
      "주소: 134 Kapahulu Ave, Honolulu, HI 96815 (Waikiki Grand Hotel 1층).",
      "할레이바·카일루아 등 오아후 전역에 지점이 있으나, 와이키키 동쪽 숙소 기준 도보권 본 지점이 가장 편리합니다."
    ],
    "gallery": [
      {
        "src": "https://static.wixstatic.com/media/0ef948_1c8222335f714b56ae9f579b30ac0335%7Emv2.png/v1/fit/w_2500,h_1330,al_c/0ef948_1c8222335f714b56ae9f579b30ac0335%7Emv2.png",
        "cap": "테디스 비거 버거 시그니처 하와이안 수제 버거와 감자튀김"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/The_%22big_5_oz%22_%282%29.jpg",
        "cap": "테디스 비거 버거 대표 메뉴 빅 5oz 오리지널 버거"
      },
      {
        "src": "https://d1w7312wesee68.cloudfront.net/kyb3GQv35Y2RxUQLJa-zFrHtuCQU7MeN3NjQX7Eermw/resize:fit:720:720/plain/s3://toasttab/restaurants/restaurant-135591000000000000/menu/items/3/item-800000023968118523_1748537618.png",
        "cap": "테디스 비거 버거 와이키키점 시그니처 버거 클로즈업"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "숙소 도보 6분·동물원 바로 앞·키즈메뉴 $7.50·매일 23시까지 높은 실용성"
  },
  {
    "area": "알라모아나·카카아코",
    "title": "메리만스 호놀룰루 (Merriman's Honolulu · 워드 빌리지)",
    "nearBase": false,
    "genre": "고기·플레이트",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "하와이 팜투테이블 거장 · 키즈메뉴 $6–$12 · 해피아워 15:00–17:30 · 무료 주차",
    "hours": "매일 11:00–21:00 (런치 11:00–16:00 · 해피아워 15:00–17:30 · 디너 16:00–21:00 · 예약 권장)",
    "fee": "스매시 버거 $17(해피아워 $12) · 칼루아 퀘사디아 $17(해피아워 $11) · 생선요리 $29 · 키즈 $6–$12",
    "familyCost": "4인 런치·해피아워 예상: $100–$145 (성인2+키즈2 세금·팁 포함 / 디너 $180+)",
    "img": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Merrimans-Honolulu-Credit-Steve-Czerniak-2_preview.jpeg",
    "officialUrl": "https://www.merrimanshawaii.com/location/honolulu/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Merrimans+Honolulu+1108+Auahi+St+Honolulu",
    "review": "하와이 지역 농산물을 쓰는 팜투테이블의 대부 피터 메리만 셰프의 플래그십 레스토랑입니다. 디너는 파인다이닝 가격대지만, 런치나 해피아워(15:00–17:30)에 방문하면 $11–$12대 시그니처 메뉴와 $6–$12 키즈메뉴(파스타·치킨텐더·그릴드 피쉬), 기저귀 교환대, 워드 빌리지 무료 주차까지 가족 외식 품격과 가성비를 동시에 잡을 수 있습니다.",
    "bullets": [
      "🍽️ 가성비 공략 시간대: 매일 15:00–17:30 해피아워(칼루아 퀘사디아 $11, 스매시 버거 $12) 또는 평일 런치 추천! 디저트 '와이알루아 초콜릿 퍼스($14)' 필수.",
      "👶 의외의 키즈 최강: 아기의자 + 기저귀 교환대 + 키즈메뉴 3종(파스타 $6, 치킨텐더&감자튀김 $9, 그릴드 생선 $12).",
      "🅿️ 무료 주차: 워드 빌리지(Anaha 타워 1층) 대형 무료 주차장, 홀푸즈·카카아코 산책 연계 최적."
    ],
    "details": [
      "주소: 1108 Auahi St Suite 170, Honolulu, HI 96814 (Anaha 타워 1층).",
      "공식 홈페이지(OpenTable)로 런치·이른 저녁 사전 예약을 권장합니다."
    ],
    "gallery": [
      {
        "src": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Merrimans-Honolulu-Credit-Steve-Czerniak-2_preview.jpeg",
        "cap": "메리만스 호놀룰루 워드 빌리지 매장 및 시그니처 팜투테이블 요리"
      },
      {
        "src": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Kau-Kau_1.jpg",
        "cap": "메리만스 호놀룰루 신선한 로컬 식재료 기반 포케와 요리"
      },
      {
        "src": "https://aloha-state-daily-img.imgix.net/Articles/Merrimans-Honolulu-chocolate-purse-dessert-092325.jpg",
        "cap": "메리만스 호놀룰루 시그니처 디저트 와이알루아 초콜릿 퍼스"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 5,
      "family": 5
    },
    "tierReason": "하와이 팜투테이블 명성 + 키즈메뉴 $6–$12·기저귀교환대·해피아워·무료 주차"
  },
  {
    "area": "노스쇼어·PCC 방면",
    "title": "타니오카스 씨푸드 & 케이터링 (Tanioka's Seafoods · 와이파후)",
    "nearBase": false,
    "genre": "씨푸드·새우",
    "highchair": false,
    "takeout": true,
    "parking": true,
    "badge": "구글 4.7 서부 로컬 전설 · 포케+무스비+갈릭치킨 도시락 · 월·화 휴무",
    "hours": "수–일 09:00–14:00 (사전 주문 픽업 15:00까지 · 매주 월·화 휴무)",
    "fee": "스파이시 아히 템푸라 볼 $16.95 · 하와이안 볼 $16.95 · 타니오카스 벤토 $11.50 · 갈릭/모치코 치킨 $3.95 · 무스비 $2.50–$3.50",
    "familyCost": "4인 포장 예상: $40–$60 (성인 볼2 + 아이 벤토/치킨/무스비 · 노팁)",
    "img": "https://images.squarespace-cdn.com/content/v1/6354b888c34e1670e5da2207/ba09e525-ae2d-4a02-8cde-00482585d164/Poke+Platter.jpg",
    "officialUrl": "https://taniokas.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Taniokas+Seafoods+94-903+Farrington+Hwy+Waipahu",
    "review": "서부 와이파후에 자리한 40년 이상 전통의 하와이 로컬 포케·오카즈야 전설입니다. 스파이시 아히 템푸라 볼이 시그니처이며, 5세·2세 아이가 먹기 좋은 갈릭/모치코 치킨($3.95)·패밀리 벤토($8.50)·무스비를 함께 사서 코올리나 라군이나 에와 기차 피크닉으로 즐기면 최고입니다.",
    "bullets": [
      "🍱 가족 필수 조합: 스파이시 아히 템푸라 볼($16.95) + 하와이안 볼($16.95) + 아이용 패밀리 벤토($8.50)·프라이드/갈릭 치킨($3.95).",
      "⏰ 휴무·줄 서기 주의: 수–일 09:00–14:00만 영업(월·화 휴무). 11시 이후 주차·줄이 기므로 오전 10시 전후 방문 또는 온라인 사전 주문 추천.",
      "🚗 서부 동선 최적화: 진주만·와이켈레·에와 역사열차·코올리나 라군·포카이 베이 이동 길목 포장 거점(매장 내 취식·화장실 없음)."
    ],
    "details": [
      "주소: 94-903 Farrington Hwy, Waipahu, HI 96797.",
      "전용 무료 주차장 보유(피크 시 협소하므로 1명이 먼저 내려 픽업하면 수월합니다)."
    ],
    "gallery": [
      {
        "src": "https://images.squarespace-cdn.com/content/v1/6354b888c34e1670e5da2207/ba09e525-ae2d-4a02-8cde-00482585d164/Poke+Platter.jpg",
        "cap": "타니오카스 공식: 리무·타코 등 다양한 시그니처 포케 모둠"
      },
      {
        "src": "https://images.squarespace-cdn.com/content/v1/6354b888c34e1670e5da2207/1675643299161-R3E3KF23BQZ153LZXYJ7/Spicy+Ahi.jpg",
        "cap": "타니오카스 인기 메뉴 스파이시 아히 포케 클로즈업"
      },
      {
        "src": "https://images.getbento.com/accounts/7746f0df58433b358cdc767c59299b71/media/j28rKjBRGONS1UvOQyvp_PLATES.JPG",
        "cap": "타니오카스 플레이트 런치 및 오카즈야 모둠"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 4
    },
    "tierReason": "서부 로컬 전설 포케·벤토·갈릭치킨 초가성비·코올리나/에와 기차 피크닉 최상"
  },
  {
    "area": "다이아몬드헤드·동부",
    "title": "모에나 카페 (Moena Cafe · 하와이 카이 코코 마리나)",
    "nearBase": false,
    "genre": "브런치·카페",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "12/23 씨라이프·12/24 하나우마 차 5분 · 쇼트립 로코모코 · 키즈 $7 · 무료 주차",
    "hours": "매일 07:00–14:30 (연중무휴 · 예약 불가 현장 웨이팅)",
    "fee": "쇼트립 로코모코 $17.25 · 시나몬롤/바나나 샹티이 팬케이크 $10–$13 · 칼루아 베네딕트 $14.95 · 키즈 $7",
    "familyCost": "4인 브런치 예상: $60–$80 (성인 메인2 + 팬케이크/키즈2 · 세금·팁 포함)",
    "img": "https://www.moenacafe.com/uploads/6/9/3/2/6932931/img-4835_orig.jpg",
    "officialUrl": "https://www.moenacafe.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Moena+Cafe+Koko+Marina+Center+Honolulu",
    "review": "전 모던 호놀룰루 호텔 셰프 부부가 운영하는 하와이 카이 최고 인기 브런치 카페입니다. 12/23 씨라이프 파크(돌핀 알로하 10:30) 전 아침이나 12/24 하나우마 베이 스노클링 직후 점심으로 차 5분 거리 코코 마리나 센터에 무료 주차하고 들르기 완벽합니다.",
    "bullets": [
      "🍳 시그니처 메뉴: 부드럽게 졸인 쇼트립 로코모코($17.25), 시나몬 롤 팬케이크($10/$13), 바나나 샹티이 팬케이크.",
      "👶 키즈메뉴 $7 알짜 구성: 만 8세 이하 전용 팬케이크·볶음밥&스크램블 에그·그릴드 치즈·과일컵 각 $7 + 아기의자 완비.",
      "🅿️ 동부 황금 동선: 코코 마리나 센터 대형 무료 주차장 + 화장실 쾌적, 12/23 씨라이프·12/24 하나우마 일정에 찰떡!"
    ],
    "details": [
      "주소: Koko Marina Center Building E, 7192 Kalanianaʻole Hwy Ste D-101, Honolulu, HI 96825.",
      "마리나 수변 산책과 화장실 정비를 한 번에 해결할 수 있으며 포장도 가능합니다."
    ],
    "gallery": [
      {
        "src": "https://www.moenacafe.com/uploads/6/9/3/2/6932931/img-4835_orig.jpg",
        "cap": "모에나 카페 공식: 하와이 카이 대표 브런치 플레이트"
      },
      {
        "src": "https://www.moenacafe.com/uploads/6/9/3/2/6932931/img-4827_orig.jpg",
        "cap": "모에나 카페 시그니처 팬케이크 및 브런치 요리"
      },
      {
        "src": "https://www.moenacafe.com/uploads/6/9/3/2/6932931/img-4340-2_orig.jpg",
        "cap": "모에나 카페 하와이안 스타일 브런치 플레이팅"
      }
    ],
    "tier": "S",
    "tierScores": {
      "value": 5,
      "fame": 5,
      "family": 5
    },
    "tierReason": "12/23 씨라이프·12/24 하나우마 차 5분·쇼트립 로코모코·키즈 $7·무료 주차"
  },
  {
    "area": "노스쇼어·PCC 방면",
    "title": "할레이바 비치 하우스 (Haleiwa Beach House · 노스쇼어 풀서비스)",
    "nearBase": false,
    "genre": "씨푸드·새우",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "노스쇼어 드문 아기의자+키즈메뉴+깨끗한 화장실 · 대형 무료 주차 · 화 휴무",
    "hours": "수–월 11:00–20:00 (런치 11:00–15:30 · 라운지 15:30–17:00 · 디너 17:00–20:00 · 매주 화요일 휴무)",
    "fee": "피시앤칩스 $18–$22 · 와규 치즈버거/로코모코 $17–$24 · 오늘의 생선 시가 · 2026 케이키 메뉴 별도",
    "familyCost": "4인 런치 예상: $85–$115 (성인2+키즈2 세금·팁 포함 / 디너 $120+)",
    "img": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Haleiwa-Beach-House-exterior.png",
    "officialUrl": "https://www.haleiwabeachhouse.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Haleiwa+Beach+House+62-540+Kamehameha+Hwy+Haleiwa",
    "review": "푸드트럭과 야외 좌석 위주인 노스쇼어에서 아기의자·전용 키즈메뉴·쾌적한 실내 화장실·넓은 전용 무료 주차장을 모두 갖춘 귀한 오션뷰 풀서비스 레스토랑입니다. 비가 오거나 아이들이 지쳤을 때 할레이바 타운에서 편안히 앉아 식사하기 최고의 선택지입니다.",
    "bullets": [
      "🍽️ 추천 메뉴: 바삭한 피시 앤 칩스($18–$22), 비치 하우스 로코모코, 와규 치즈버거, 아히 포케 볼.",
      "👶 노스쇼어 가족 쉼터: 전용 2026 케이키 메뉴판 + 아기의자 + 쾌적한 실내 화장실(2세 배변 관리에 큰 장점).",
      "🅿️ 무료 주차 & 주의: 전용 무료 주차장 넉넉함. 예약 불가(워크인 전용)이며 매주 화요일 휴무."
    ],
    "details": [
      "주소: 62-540 Kamehameha Hwy, Haleiwa, HI 96712 (할레이바 다리 바로 북쪽).",
      "할레이바 타운·마츠모토 쉐이브 아이스·라니아케아 거북이 비치와 차 5분 이내 연계."
    ],
    "gallery": [
      {
        "src": "https://www.hawaiimagazine.com/wp-content/uploads/2020/12/Haleiwa-Beach-House-exterior.png",
        "cap": "할레이바 비치 하우스 2층 목조 외관 전경"
      },
      {
        "src": "https://static.where-e.com/United_States/Hawaii/Honolulu_County/Haleiwa-Beach-House_881dacb79e09f3eb546eb075b5d37bac.jpg",
        "cap": "할레이바 비치 하우스 대표 다이닝 및 씨푸드 요리"
      },
      {
        "src": "https://static.wixstatic.com/media/b49d88_3065ea2fb1bc40f6bfe28106bb3dcdb0~mv2.jpg",
        "cap": "할레이바 비치 하우스 공식 2026 케이키(어린이) 메뉴"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 5,
      "family": 5
    },
    "tierReason": "노스쇼어 드문 아기의자·키즈메뉴·쾌적한 화장실·대형 무료 주차 풀서비스 식당"
  },
  {
    "area": "노스쇼어·PCC 방면",
    "title": "마우이 마이크스 화덕 치킨 (Maui Mike's · 와히아와 & 카일루아)",
    "nearBase": false,
    "genre": "고기·플레이트",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "구글 4.7 로스트 치킨 · 키즈 드럼스틱 밀 $6.29 · 4인 $40–$55 초가성비",
    "hours": "매일 11:00–20:00 (와히아와점·카일루아점 모두 연중무휴)",
    "fee": "쿼터 치킨 $10.29 · 하프 치킨 $16.49 · 더 피스트(1마리+사이드2) $32.85 · 키즈 드럼스틱 밀 $6.29–$7.99",
    "familyCost": "4인 식사 예상: $40–$55 (더 피스트 1마리 세트 + 키즈밀/프라이 · 노팁)",
    "img": "https://mauimikes.com/graphics/front4.jpg",
    "officialUrl": "https://mauimikes.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Maui+Mikes+Fire+Roasted+Chicken+Kailua",
    "review": "기름에 튀기지 않고 화덕에서 천천히 구워 기름기를 쫙 뺀 로티세리 치킨 명소입니다. 촉촉한 닭다리와 $6.29 키즈 드럼스틱 밀(사이드·음료 포함) 덕분에 5세·2세 아이들이 정말 잘 먹으며, 4인 가족이 '더 피스트($32.85)' 1세트로 푸짐하게 해결할 수 있습니다.",
    "bullets": [
      "🍗 가족 가성비 끝판왕: '더 피스트(1마리+사이드2+소스4종 $32.85)' + 케이키 드럼스틱 밀($6.29) + 케이준/마이크스 프라이($4.29).",
      "🚽 지점별 핵심 차이: **카일루아점**(Enchanted Lake Center)은 대형 무료 주차장+깨끗한 화장실+넓은 실내 좌석 완비! **와히아와점**(돌 플랜테이션 남쪽)은 매장 내 화장실이 없으므로 포장 전용으로 추천.",
      "🚗 동선 활용: 노스쇼어 오가는 길엔 와히아와점 포장, 카일루아 비치·와이마날로 일정엔 카일루아점 매장 식사!"
    ],
    "details": [
      "카일루아점: Enchanted Lake Center, 1020 Keolu Dr, Kailua, HI 96734 (화장실·대형 무료 주차).",
      "와히아와 본점: 96 S Kamehameha Hwy, Wahiawa, HI 96786 (포장 권장)."
    ],
    "gallery": [
      {
        "src": "https://mauimikes.com/graphics/front4.jpg",
        "cap": "마우이 마이크스 공식: 시그니처 화덕 파이어 로스티드 치킨"
      },
      {
        "src": "https://cdn.doordash.com/media/store/header/0f82939e-3d9a-43bd-b806-c6d2bd10b331.jpg",
        "cap": "화덕 로스트 치킨과 사이드·특제 소스 구성"
      },
      {
        "src": "https://mauimikes.com/graphics/feast.jpg",
        "cap": "가족 인기 메뉴 치킨 1마리 세트 '더 피스트(The Feast)'"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 5,
      "fame": 4,
      "family": 5
    },
    "tierReason": "기름기 뺀 화덕 치킨·키즈밀 $6.29·4인 $40대 초가성비(카일루아점 화장실·무료 주차)"
  },
  {
    "area": "다이아몬드헤드·동부",
    "title": "니코스 카일루아 (Nico's Kailua · 카일루아 저녁·씨푸드 거점)",
    "nearBase": false,
    "genre": "씨푸드·새우",
    "highchair": true,
    "takeout": true,
    "parking": true,
    "badge": "카일루아 저녁 공백 보완 · 키즈메뉴 $11 · 18–20시 라이브 음악 · 무료 주차",
    "hours": "화–토 11:00–21:00 (해피아워 16:00–17:00) · 일 16:00–21:00 (매주 월요일 휴무)",
    "fee": "후리카케 아히 런치 $19/디너 $29.50 · 피시앤칩스 $18/$23.85 · 포케볼 $17 · 키즈메뉴 $11",
    "familyCost": "4인 런치 예상: $75–$95 / 디너 $110–$145 (성인2+키즈2 세금·팁 포함)",
    "img": "https://nicoskailua.com/wp-content/uploads/2025/07/KAILUA_BACKGROUND-1920x1600.jpg",
    "officialUrl": "https://nicoskailua.com/",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Nicos+Kailua+970+N+Kalaheo+Ave+Kailua",
    "review": "브런치 위주인 카일루아에서 제대로 된 런치·해피아워·저녁 식사를 즐길 수 있는 항구 직송 씨푸드 레스토랑입니다. 아기의자와 $11 키즈메뉴(치킨카츠·그릴드치즈·치즈버거+감자튀김), 넉넉한 무료 주차장, 저녁 라이브 음악까지 갖춰 카일루아 비치·호오말루히아 식물원 일정 마무리 식사로 훌륭합니다.",
    "bullets": [
      "🐟 추천 메뉴: 후리카케 팬시어드 아히(런치 $19), 피시 앤 칩스($18), 포케 나초($17.75), 피어 38 피시 버거($18).",
      "👶 가족 편의: 아기의자 + 키즈메뉴 3종 각 $11 + 쾌적한 실내 홀 + 무료 주차장(Aikahi Park Shopping Center).",
      "🎵 해피아워 & 라이브: 16:00–17:00 해피아워 후 18:00–20:00 라이브 음악이 이어져 이른 가족 저녁 분위기가 좋습니다(월요일 휴무)."
    ],
    "details": [
      "주소: 970 N Kalāheo Ave Ste A214, Kailua, HI 96734 (Aikahi Park Shopping Center).",
      "카일루아 비치 파크에서 차 6분 거리이며 포장 및 커브사이드 픽업도 지원합니다."
    ],
    "gallery": [
      {
        "src": "https://nicoskailua.com/wp-content/uploads/2025/07/KAILUA_BACKGROUND-1920x1600.jpg",
        "cap": "니코스 카일루아 공식: 시그니처 씨푸드 및 다이닝"
      },
      {
        "src": "https://nicoskailua.com/wp-content/uploads/2023/12/kailua_diningroom-1920x1281.jpg",
        "cap": "니코스 카일루아 쾌적한 실내 다이닝 홀"
      },
      {
        "src": "https://nicoskailua.com/wp-content/uploads/2025/05/PRIVATEEVENTS_KAILUASLIDE-1920x1037.jpg",
        "cap": "니코스 카일루아 가족·단체 식사 공간 전경"
      }
    ],
    "tier": "A",
    "tierScores": {
      "value": 4,
      "fame": 4,
      "family": 5
    },
    "tierReason": "카일루아 저녁 씨푸드 공백 보완·키즈메뉴 $11·무료 주차·저녁 라이브 음악"
  }
];
  addRest.forEach((item) => {
    if (!R.some((x) => x.title === item.title)) R.push(item);
  });

  // 기존 맛집 3곳 지점·결제 최신 정보 보강 (2026-12-14 검증)
  const mp = R.find((x) => (x.title || '').includes('몽키포드 키친'));
  if (mp && Array.isArray(mp.bullets) && !mp.bullets.some((b) => b.includes('코올리나'))) {
    mp.bullets.push('🌴 코올리나점(92-1048 Olani St) 안내: 매일 11:00–22:00, 해피아워 매일 14:30–17:00! 서부 라군 일정 시 추천(단, 코올리나 센터 공용 주차는 Parklinq 모바일 유료 결제).');
  }
  const kn = R.find((x) => (x.title || '').includes('코노스 와이키키'));
  if (kn && Array.isArray(kn.bullets) && !kn.bullets.some((b) => b.includes('할레이와점'))) {
    kn.bullets.push('📍 외곽 지점 안내: 할레이와 본점(66-250 Kamehameha Hwy, 매일 07:00–14:30 · 마켓플레이스 뒤 무료 주차), 카일루아점(131 Hekili St, 평일 07:00–18:00 · 주말 19:00).');
  }
  const ln = R.find((x) => (x.title || '').includes('레오나즈 베이커리'));
  if (ln && Array.isArray(ln.bullets) && !ln.bullets.some((b) => b.includes('카드 전용'))) {
    ln.bullets.push('🚐 말라사다모빌(와이켈레·카네오헤 윈드워드몰·펄리지 타겟 주차장, 07:00–19:00): 2025년 이후 **전 트럭 카드 전용(Cashless · 현금 불가)**이며 무료 주차 가능!');
  }
})();
/* ALOHA_V130_DINING_ADDITIONS_END */

/* ALOHA_V132_HOTEL_REORG_AND_TRASH_START */
(function () {
  const T = window.TIPS_DATA;
  if (!T || !Array.isArray(T.hotelInfo)) return;
  const H = T.hotelInfo;

  function deepReplace(obj, pairs) {
    if (typeof obj === 'string') {
      let s = obj;
      pairs.forEach(([a, b]) => { s = s.split(a).join(b); });
      return s;
    }
    if (Array.isArray(obj)) return obj.map((v) => deepReplace(v, pairs));
    if (obj && typeof obj === 'object') {
      Object.keys(obj).forEach((k) => { obj[k] = deepReplace(obj[k], pairs); });
    }
    return obj;
  }

  // 1) 기존 카드 최신화 (체크인 서류 3종 + 25층 쓰레기실 실사 기준)
  H.forEach((item) => {
    if (!item || !item.title) return;
    if (item._v103CheckinBilling || item.title.includes('체크인') || item.title.includes('주차장')) {
      deepReplace(item, [
        ['주차카드 보증금 $100(환불)', '주차 게이트키 보증금 $150(환불)'],
        ['게이트 카드($100 보증금)', '게이트 키($150 보증금)'],
        ['보증금 $100, 체크아웃 환불', '보증금 $150, 체크아웃 환불'],
        ['보증금 $100 별도 발급', '보증금 $150 별도 발급'],
        ['보증금 $100 환불 가능', '보증금 $150 환불 가능'],
        ['보증금 $100 환불 · 미반납 시 차감', '보증금 $150 환불 · 미반납/분실/파손/도난 시 미환불'],
        ['보증금 $100 전액 환불', '보증금 $150 전액 환불'],
        ['$100 보증금 환불', '$150 보증금 환불'],
        ['주차 게이트 카드($100) 환불', '주차 게이트 키($150) 환불'],
        ['a $100 deposit', 'a $150 deposit'],
        ['($100 deposit)', '($150 deposit)'],
        ['보증금 100달러', '보증금 150달러'],
        ['22:00–09:00', '22:00–07:00'],
        ['$500+ 벌금', '$425 벌금']
      ]);
    }
    if (item.title.includes('층별 구조(1–6층)')) {
      if (Array.isArray(item.bullets)) {
        item.bullets = item.bullets.map((b) =>
          b.includes('중간 청소(공식 규정)')
            ? '🧹 하우스키핑(공식 안내): 매일 청소 아님! **5박 이상 투숙 시 3일마다 1회(08:00–16:00)** 제공 · 주방 작업 제외 · 비품(수건·커피 등)은 요청 시 수시 보충'
            : b
        );
      }
      if (Array.isArray(item.details)) {
        item.details = item.details.map((d) => {
          if (d.includes('거실 퀸 소파베드 침구 요청')) {
            return '🛋️ 거실 소파베드 침구 위치(공식 안내): 소파베드용 **베개와 이불은 침실 옷장 선반(bedroom closet shelf)**에 기본 비치되어 있습니다.';
          }
          if (d.includes('13박 무료 중간 청소 예약')) {
            return '🧹 13박 하우스키핑(공식 안내): 5박 이상 투숙 시 **3일마다 1회(08:00–16:00)** 제공되며, 주방 관련 청소는 포함되지 않습니다.';
          }
          return d;
        });
      }
    }
    if (item.title.includes('무료 셀프 주차장')) {
      if (Array.isArray(item.bullets) && !item.bullets.some((b) => b.includes('추가 차량'))) {
        item.bullets.push('🚙 체크인 공식 주차 안내: **2층 이상(2nd floor & above)** 주차 권장 · 상층 주차장→엘리베이터 홀 진입 시 **객실 키 필수** · 추가 차량 24시간 **$35.00 + 3%** · 대형 밴/초과 차량 불가 · **차 안 귀중품 보관 금지**');
      }
    }
    if (item.title.includes('풀키친')) {
      // 기존 '유리병·큰 박스는 슈트 옆 바닥 이용' 오기 수정 -> 바닥 방치 금지, 1층 쓰레기장 직접 배출
      deepReplace(item, [
        ['25층 복도 끝 세탁실 옆 [TRASH] 문 열어 묶은 봉투만 투입 (유리병·피자박스 금지)', '각 층 세탁실(2513호 옆) 맞은편 오른쪽 [RUBBISH] 문에 묶은 봉투만 투입 (왼쪽 SOILED LINEN 금지 · 유리병/박스는 1층 쓰레기장)'],
        ['25층 복도 끝 [TRASH] 금속 슈트에 묶은 봉투만 투입', '각 층 세탁실 맞은편 오른쪽 [RUBBISH] 슈트에 묶은 일반 봉투만 투입 (왼쪽 SOILED LINEN 직원 전용)'],
        ['유리병·큰 박스는 슈트 옆 바닥/분리수거함 이용', '🚨 유리병·큰 박스는 바닥 방치 금지! 반드시 1층(Ground Floor) 쓰레기장으로 직접 배출']
      ]);
    }
    if (item.title.includes('어메니티 피($35+세금)')) {
      if (Array.isArray(item.bullets)) {
        item.bullets = item.bullets.map((b) =>
          b.includes('기타 포함 혜택')
            ? '📶 공식 포함 혜택 전체: 전 구역 **Wi-Fi (`WIFI@SUN`)**, **DVDNOW 영화 대여**(로비 보안데스크 맞은편), 로비 일간 신문, 수영장·비치타월, 객실 커피·티 패킷(요청 시 보충), 객실 금고, 시내·무료전화, 비숍 박물관 & HoMA 무료 입장'
            : b
        );
      }
    }
    if (item.title.includes('세탁실')) {
      item.fee = '셀프 세탁 $2.25 / 건조 $2.25 (체크인 공식 안내 · 동전 교환은 프런트)';
      item.badge = '각 층 13호실 옆(2513호 옆) · 세탁 $2.25 · 건조 $2.25';
      if (Array.isArray(item.bullets)) {
        item.bullets = item.bullets.map((b) => {
          if (b.includes('위치:')) return '📍 정확한 위치(공식 안내): 각 층 **13호 라인 옆(25층은 2513호 옆)** 코인 세탁실 · 맞은편이 쓰레기 슈트!';
          if (b.includes('최근 요금')) return '💵 공식 요금: **세탁기 $2.25 / 건조기 $2.25** (동전 교환은 **1층 프런트 데스크**에서 가능 · 기기별 앱/동전 병행 여부 확인)';
          return b;
        });
        if (!item.bullets.some((b) => b.includes('유료 세탁·드라이클리닝'))) {
          item.bullets.push('👔 유료 세탁·드라이클리닝(Commercial): 프런트에서 봉투·전표 수령 후 **오전 08:30 전 접수 시 당일 18:00 이후 수령** (일요일·공휴일 휴무)');
        }
      }
    }
    if (item.title.includes('BBQ 그릴')) {
      item.fee = '투숙객 무료 · 선착순(First-come, first-served) 공식 확정';
      if (Array.isArray(item.bullets)) {
        item.bullets = item.bullets.map((b) =>
          b.includes('예약 여부')
            ? '📋 이용 방식(공식 확정): **매일 09:00–21:00 무료 선착순(First-come, first-served)** · 6층 데크 내 **유리병·유리용기·유리 조리기구 반입 금지** · **객실 발코니(라나이) BBQ·화기 사용 절대 금지!**'
            : b
        );
      }
      deepReplace(item, [['22:00–09:00', '22:00–07:00']]);
    }
    if (item.title.includes('온수 수영장')) {
      item.hours = '수영장·라운지 09:00–21:00 / 피트니스 07:00–21:00 (최대 6명 · Fob 보증금 $75)';
      if (Array.isArray(item.bullets)) {
        item.bullets = item.bullets.map((b) =>
          b.includes('6층 기타 시설')
            ? '🏋️ **6층 피트니스 센터(07:00–21:00)**: 동시 최대 **6명** 제한 · 출입용 Fob 키는 프런트에서 **환불 보증금 $75**로 대여 · 6층 라운지(09:00–21:00) 정상 개방'
            : b
        );
        if (!item.bullets.some((b) => b.includes('대형 매트'))) {
          item.bullets.push('🚫 **수영장·데크 공식 안전 수칙**: 투숙객 전용 · **안전요원 없음(아이 상시 보호)** · **유리 용기, 대형 매트·대형 튜브(flotation devices) 반입 금지** · 입수 전 샤워 & 건물 진입 전 물기 완전 제거 · 다이빙/점프/장난 금지 · **공용구역 음주(개봉 주류 포함) 금지**');
        }
      }
      if (item.table && Array.isArray(item.table.rows)) {
        item.table.rows = item.table.rows.map((r) => {
          if (r[0] && r[0].includes('피트니스')) {
            return ['피트니스 센터', '✅ 07:00–21:00 (최대 6명)', '• 프런트에서 Fob 키 대여(환불 보증금 $75)\n• 운동화 착용 필수 · 안전상 어린이 출입 제한'];
          }
          return r;
        });
      }
    }
  });

  // 2) 신규 카드 3종 추가 (공식 안내 · 쓰레기/청소 완전 가이드 · 하우스 룰)
  const newCards = [
    {
      _v132CheckinOfficial: true,
      cat: 'stay',
      title: '📄 Wi-Fi · 객실 기기(샤워·분쇄기·소파베드) · 필수 연락처',
      badge: '12/15 체크인 공식 서류 · Wi-Fi WIFI@SUN · 샤워기 링 PULL DOWN',
      emblem: '공식안내',
      hours: '체크인 16:00 / 체크아웃 11:00 (Express 체크아웃: 전날 저녁 프런트 신청)',
      fee: '어메니티피 $35+세금/박 · 주차키 보증금 $150 · 피트니스 Fob $75 · 체크카드 보증금 $100',
      img: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,q_75,w_1200/v1/crm/hawaii/Aston-Waikiki-Sunset_Exterior_Horz_6720x4480-large_CECE9802-2E13-4484-859DDA5C88182219_d8125f95-0274-44ca-80d2c26109d269ad.jpg',
      imgQuery: 'Aston Waikiki Sunset welcome letter room guide',
      officialUrl: 'https://www.astonwaikikisunset.com/',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu+HI+96815',
      review: '체크인 시 수령한 Aqua-Aston 공식 웰컴 레터(1–2페이지)와 객실 기기 그림 안내서의 핵심 실전 정보만 정리했습니다.',
      bullets: [
        '📶 **Wi-Fi 접속**: 네트워크(SSID) **`WIFI@SUN`** / 접속 코드 **`Last Name & Room #`** (성 + 호실 번호)',
        '🚿 **샤워기 전환법(필독!)**: ① 물 틀기 → ② 온도 조절 → ③ 욕조 수도꼭지(Spout) 아래쪽 **링을 아래로 당기기(PULL DOWN)**!',
        '🛋️ **소파베드 & 분쇄기**: 소파베드는 쿠션을 먼저 빼낸 뒤 앞쪽 프레임을 당겨 펼치기(**베개·이불은 침실 옷장 선반**에 비치) · 음식물 분쇄기는 **물 먼저 틀고** 벽 스위치 ON(뼈·포크·금속 절대 금지)',
        '📞 **필수 연락처 & 전화기**: 분실물(객실)·하우스키핑 **내선 43** / 분실물(공용)·보안 **`1-808-368-9601`** (24h 보안 `808-888-2736`) / 긴급 **`911`** · 전화기 빨간불=메시지 · 모닝콜=검은 메시지 버튼 또는 프런트(`0`)'
      ],
      table: {
        title: '체크인 공식 서류 기준 객실 기기 · 시설 · 시간 요약표',
        checkable: false,
        headers: ['항목', '공식 위치 / 시간 / 요금', '실전 사용법 & 주의'],
        rows: [
          ['Wi-Fi', 'SSID: WIFI@SUN', 'Access Code: Last Name & Room # (전 구역 무료)'],
          ['샤워기 전환', '욕실 욕조 수도꼭지', '① 물 틀기 → ② 온도 조절 → ③ 수도꼭지 아래 링을 아래로 당기기(PULL DOWN)'],
          ['음식물 분쇄기', '주방 싱크대 벽 스위치', '반드시 물 먼저 틀고 스위치 ON · 뼈·포크·금속류 절대 투입 금지'],
          ['소파베드', '거실 소파', '쿠션 먼저 빼고 앞쪽에서 프레임 당겨 펼치기 (베개·이불=침실 옷장 선반)'],
          ['5층 마트 · 6층 데크', '5F 마트 08:00–20:00\n6F 수영·BBQ 09:00–21:00', '6F 피트니스 07:00–21:00(최대 6명, Fob 보증금 $75) · BBQ 선착순 · 로비 DVDNOW 무료'],
          ['Express 체크아웃', '12/26(출국 전날) 저녁', '프런트에 미리 신청하면 체크아웃 날 아침 줄 서지 않고 간편 퇴실 가능']
        ]
      },
      details: [
        '💳 [신용/체크카드 안내] Visa·MasterCard·Amex·Diners·JCB·Discover 사용 가능. 체크카드(Debit Card) 사용 시 $100 보증금이 청구되며 체크아웃 후 하우스키핑 객실 점검 완료 시 환불됩니다.',
        '🎬 [어메니티 피($35+세금/박) 포함 항목] DVDNOW 영화 대여(로비 보안데스크 맞은편), 전 구역 Wi-Fi, 로비 일간 신문, 수영장·비치타월, 커피·티 패킷(요청 시 보충), 객실 금고, 시내·무료전화, 비숍 박물관 & HoMA 무료 입장(성인 1인 + 17세 미만 자녀).'
      ]
    },
    {
      _v132TrashGuide: true,
      cat: 'rules',
      title: '🗑️ 25층 쓰레기 슈트(RUBBISH vs SOILED LINEN) · 1층 배출 · 청소',
      badge: '오른쪽 RUBBISH만 사용 · 유리병·박스 1층 직접 배출 · 바닥 방치 금지',
      emblem: '쓰레기·청소',
      hours: '쓰레기 슈트 상시 이용 · 하우스키핑 3일마다 08:00–16:00 (주방 제외)',
      fee: '전용 봉투 불필요(일반 비닐봉지 묶어 사용) · 바닥 방치/규정 위반 CCTV 단속 주의',
      img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Laundry_room_in_apartment_building.png?width=800',
      imgQuery: 'Aston Waikiki Sunset trash chute rubbish soiled linen ground floor',
      officialUrl: 'https://www.astonwaikikisunset.com/',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu+HI+96815',
      review: '25층 쓰레기실(세탁실 2513호 옆 맞은편)의 문 2개와 부착 안내문 원문, 실제 투숙객 후기를 바탕으로 품목별 배출법과 3일 주기 청소 팁을 한 번에 정리했습니다.',
      bullets: [
        '🚪 **문 2개 구분(절대 헷갈리지 않기!)**: 왼쪽 **`SOILED LINEN`**(열쇠 잠금)은 **하우스키핑 직원 전용 세탁물 투입구**(투숙객 사용·앞 방치 금지) · 오른쪽 **`RUBBISH`**만 투숙객용 일반 쓰레기 슈트!',
        '🛍️ **일반 쓰레기·포케 용기·맥주캔**: 한국식 종량제 봉투 없이 **마트·ABC스토어 비닐봉지나 일반 봉투에 넣어 단단히 묶은 뒤** 오른쪽 `RUBBISH` 슈트에 투입! 포케·방울토마토 플라스틱 용기는 물기·소스 비우고(국물/기름 시 **비닐 2겹**), 맥주캔은 비워서 묶어 투입 가능.',
        '🍾 **유리병·큰 박스·포장재는 1층 쓰레기장(Ground Floor Trash Room)**: 공식 안내문에 `BOXES, PACKING, LARGE ITEMS, GLASS AND BOTTLES MUST BE TAKEN TO TRASH ROOM ON GROUND FLOOR` 명시! 25층에서 떨어뜨리면 유리 파손·슈트 막힘 위험이 있고 **바닥 방치도 금지(CCTV 단속)**입니다.',
        '🧹 **3일마다 청소 & 객실 큰 쓰레기통 주의**: 5박 이상 투숙 시 **3일마다 1회(08:00–16:00, 주방 작업 제외)** 청소(월요일 체크인 시 첫 청소 수/목 여부는 내선 `43`·프런트 `0` 확인). **객실 큰 쓰레기통에 유리병을 일반 쓰레기와 섞어 넣지 마세요**(청소 시 통째로 슈트에 버릴 위험) — 유리병은 별도 봉지에 모아 1층으로!'
      ],
      table: {
        title: '품목별 쓰레기 배출 & 하우스키핑 한눈에 보기',
        checkable: false,
        headers: ['품목 / 상황', '배출 장소', '실전 방법 & 주의사항'],
        rows: [
          ['일반 가정용 쓰레기\n(휴지·과자봉지 등)', '25층 오른쪽\n[RUBBISH] 슈트', '일반 마트/주방 비닐봉지에 소–중형 크기로 담아 단단히 묶어 투입 (억지로 밀어 넣기 금지)'],
          ['포케·방울토마토 용기\n& 물기 있는 음식물', '25층 오른쪽\n[RUBBISH] 슈트', '소스·물기를 최대한 비운 뒤(필요 시 헹굼) 비닐 2겹으로 단단히 묶어 누수 방지'],
          ['빈 맥주캔 · 알루미늄 캔', '25층 [RUBBISH] 또는\n1층 쓰레기장(HI-5)', '남은 음료 비운 뒤 봉지에 묶어 슈트 투입 가능 (HI-5 재활용 원할 때만 1층 배출)'],
          ['유리병(맥주·와인·소스)\n· 큰 박스(피자/택배) · 대형 포장재', '1층 쓰레기장\n(Ground Floor Trash Room)', '슈트 투입·바닥 방치 절대 금지! 객실 큰 쓰레기통에도 섞지 말고 별도 봉지에 모아 외출 시 1층 배출'],
          ['왼쪽 [SOILED LINEN] 문', '❌ 투숙객 사용 금지', '하우스키핑 직원 전용 세탁물 투입구(열쇠 잠금) · 앞 바닥에 수건/쓰레기 놓기 금지'],
          ['3일마다 하우스키핑\n(08:00–16:00)', '객실 내 청소\n(주방 작업 제외)', '쓰레기통 밖 박스·병은 소지품으로 오해해 안 치울 수 있음 → 꼭 버릴 박스는 접어 쓰레기통 옆에 두고 "TRASH" 메모']
        ]
      },
      details: [
        '📍 [1층 쓰레기장 문 위치 찾는 법] 온라인에 1층 상세 동선이 공개되어 있지 않으므로, 처음 내려가실 때 1층 프런트나 24시간 보안 데스크(`1-808-368-9601`)에 **"Excuse me, where is the ground floor trash room for glass bottles and boxes?"** 한마디만 물어보시면 바로 안내해 줍니다.',
        '📞 [첫 청소 날짜 확인 영어] 객실 전화 `43`(하우스키핑) 또는 `0`(프런트): **"Hi, Room 2510. Which day is our first housekeeping service? Wednesday or Thursday?"**'
      ]
    },
    {
      _v132HouseRules: true,
      cat: 'rules',
      title: '⚠️ 하우스 룰 · 벌금·안전 필독 (요리연기·샤워·발코니)',
      badge: '요리연기 복도 환기 절대금지 · 샤워 누수 최소 $150 · 금연 $425',
      emblem: '하우스룰',
      hours: '야간 정숙시간 22:00–07:00 (22시 이후 비투숙객 로비 위층 출입 금지)',
      fee: '흡연 $425 · 샤워 누수 피해 최소 $150 · 주차키 미반납/분실 $150',
      img: 'https://images.trvl-media.com/lodging/96000000/96000000/95993700/95993699/f178d2ad.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
      imgQuery: 'Aston Waikiki Sunset house rules kitchen balcony safety',
      officialUrl: 'https://www.astonwaikikisunset.com/',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu+HI+96815',
      review: '체크인 시 받은 공식 House Rules(06.15.26 개정) 및 웰컴 레터 중 가족 투숙·요리·물놀이 중 벌금이나 사고로 이어지기 쉬운 핵심 규칙만 추렸습니다.',
      bullets: [
        '🚨 **[초중요] 요리 연기 환기 규칙**: 객실 내 감지기는 중앙 경보와 분리되어 있지만, **복도 감지기는 건물 전체 화재 경보와 직결**됩니다! 요리 중 연기가 나면 **반드시 발코니 문·창문으로만 환기**하고, **절대 현관문을 열어 복도로 연기를 빼지 마세요!**',
        '🚿 **샤워 커튼 안쪽 필수 (최소 $150 벌금)**: 샤워 시 커튼을 반드시 **욕조 안쪽**으로 넣고 물이 넘치지 않게 주의하세요. 욕실 바닥·카펫·아래층 누수 피해 시 **최소 $150**가 청구됩니다.',
        '🏖️ **발코니(라나이) & 스프링클러 금지**: 발코니 난간에 **수건·수영복 널기 금지**, 발코니에서 **BBQ·취사 금지**, 물건 투척 금지, **천장 스프링클러 헤드에 옷·물건 걸기 절대 금지**(대규모 누수). 강풍에 현관·발코니 문이 쾅 닫히지 않게 주의!',
        '🚭 **금연($425) · 복도 · 정숙(22:00–07:00)**: 객실·발코니·출입구/창문 20ft 이내 전자담배 포함 완전 금연(**$425**). 복도에 신발·옷·쓰레기·유모차 방치 금지. 야간 정숙시간 **22:00–07:00**(파티 금지).'
      ],
      table: {
        title: '벌금·사고 예방 핵심 하우스 룰 요약표',
        checkable: false,
        headers: ['구역 / 상황', '절대 금지 / 필수 수칙', '위반 시 리스크'],
        rows: [
          ['주방 요리 연기', '발코니 문·창문으로만 환기 (현관→복도 환기 절대 금지!)', '복도 감지기 작동 시 건물 전체 대피 경보 발령'],
          ['욕실 샤워', '샤워 커튼 반드시 욕조 안쪽 · 욕조 물 넘침 주의', '바닥·카펫·아래층 누수 피해 시 최소 $150 청구'],
          ['흡연 / 전자담배', '객실·발코니·공용구역 및 출입구/창문 20ft 이내 금연', '위반 건당 $425 탈취 벌금 의무 부과'],
          ['발코니(라나이)', '수건·수영복 널기 금지 · BBQ/취사 금지 · 물건 투척 금지', '규정 위반 과태료·퇴실 조치 · 강풍 문 닫힘 주의'],
          ['천장 스프링클러', '스프링클러 헤드에 옷걸이·빨래·물건 걸기 절대 금지', '파손 시 대규모 침수 피해 배상'],
          ['복도 / 통로', '신발·옷·쓰레기·유모차 등 모든 물품 객실 내 보관', '복도 통행 방해·안전 규정 위반'],
          ['수영장 & 6층 데크', '09:00–21:00 · 안전요원 없음 · 유리용기/대형 매트·튜브/음주 금지', '입수 전 샤워 & 건물 진입 전 물기 완전 제거 필수'],
          ['주차장 차량', '지정 구역 전면 주차 · 차 안에 귀중품 절대 보관 금지', '후면주차 벌금 · 도난/파손 시 호텔 면책']
        ]
      },
      details: [
        '🌬️ [강풍 문 닫힘 주의] 하와이는 무역풍이 강해 발코니 문과 현관문을 동시에 열면 문이 세게 쾅 닫힐 수 있습니다. 연석·연아 손 끼임 사고를 막기 위해 항상 문을 잡고 천천히 닫아주세요.'
      ]
    }
  ];

  newCards.forEach((card) => {
    if (!H.some((x) => x.title === card.title)) H.push(card);
  });

  // 3) 숙소 탭 5개 카테고리 재분류 및 투숙 중 자주 보는 순서로 정렬
  // stay(객실·기기·Wi-Fi) -> rules(쓰레기·청소·규칙) -> amenity(세탁·타월·마트) -> deck6(6층 수영·BBQ·공사) -> checkin(체크인·주차·정산)
  H.forEach((item) => {
    const t = item.title || '';
    if (item._v132CheckinOfficial || t.includes('풀키친') || t.includes('어메니티 피')) {
      item.cat = 'stay';
    } else if (item._v132TrashGuide || item._v132HouseRules) {
      item.cat = 'rules';
    } else if (t.includes('세탁실') || t.includes('비치타월')) {
      item.cat = 'amenity';
    } else if (t.includes('BBQ') || t.includes('온수 수영장')) {
      item.cat = 'deck6';
    } else {
      item.cat = 'checkin';
    }
  });

  const catOrder = { stay: 1, rules: 2, amenity: 3, deck6: 4, checkin: 5 };
  function cardRank(item) {
    const t = item.title || '';
    if (item._v132CheckinOfficial) return 10;
    if (t.includes('풀키친')) return 11;
    if (t.includes('어메니티 피')) return 12;
    if (item._v132TrashGuide) return 20;
    if (item._v132HouseRules) return 21;
    if (t.includes('세탁실')) return 30;
    if (t.includes('비치타월')) return 31;
    if (t.includes('온수 수영장')) return 40;
    if (t.includes('BBQ')) return 41;
    if (t.includes('주차장')) return 50;
    if (t.includes('층별 구조')) return 51;
    if (item._v103CheckinBilling) return 52;
    return (catOrder[item.cat] || 9) * 10 + 9;
  }
  H.sort((a, b) => cardRank(a) - cardRank(b));
})();
/* ALOHA_V132_HOTEL_REORG_AND_TRASH_END */
