// 하와이 가족 여행 2026 — 6번째 탭 '쇼핑' 데이터 (v24)
// 간편식(4) · 과일·식재료(4) · 선물(5) · 득템(4) 총 17개 카드 + 검증된 다중 사진 + 라이트박스/구글 이미지/공식 사이트 확장
(function () {
  const M = 'https://maps.google.com/?q=';
  const W = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
  const wf = (file) => W + encodeURIComponent(file.replace(/ /g, '_')) + '?width=800';

  if (!window.TIPS_DATA) window.TIPS_DATA = {};

  window.TIPS_DATA.shopping = {
    // =========================================================================
    // 1. 간편식 (instant) — 4개 카드
    // =========================================================================
    instant: [
      {
        title: '코스트코 Iwilei 즉석 델리 & 베이커리',
        badge: '가성비 최강 · 2510호 오븐/전자레인지 직행',
        hours: '월–금 10:00–20:30 · 토 09:30–19:00 · 일 10:00–19:00 (12/24 10:00–17:00 · 12/25 휴무)',
        fee: '$4.99–$22.99 (로티세리 치킨 $4.99 · 파스타/맥앤치즈 $13–$20)',
        img: wf('Costco_rotisserie_chicken_packaging.jpg'),
        imgQuery: 'Costco rotisserie chicken alfredo mac and cheese croissant poke',
        officialUrl: 'https://www.costco.com/w/-/hi/iwilei/687',
        mapUrl: M + 'Costco+Wholesale+525+Alakawa+St+Honolulu+HI+96817',
        review: '숙소에서 차로 약 18분 거리인 코스트코 이윌레이점은 첫날 장보기의 핵심입니다. 2510호 풀키친의 오븐과 전자레인지만으로 4인 가족 여러 끼니를 저렴하고 푸짐하게 해결할 수 있습니다.',
        bullets: [
          '🍗 로티세리 치킨 $4.99 / 치킨 샐러드 $2.99–$5.99/lb(약 $15) — 살만 발라 밥·크루아상에 활용',
          '🍝 치킨 알프레도 펜네 $4.49/lb($13–$20) · 맥앤치즈 $3.99/lb($13–$16) — 오븐·전자레인지 가열',
          '🥐 버터 크루아상 12개 $5.99 · 머핀 8개 $6.99 — 아침·간식 해결 (남으면 냉동 보관)',
          '🐟 코스트코 하와이 포케 $21.99–$22.99/lb · 갈릭 버터 새우 2lb 약 $16(팬 5–7분 조리)'
        ],
        details: [
          '운영 및 연말 일정: Costco Iwilei (525 Alakawa St, Honolulu). 12/24 크리스마스 이브에는 17:00 조기 마감, 12/25 당일은 주유소 포함 전관 휴무이므로 12/23–24 오전에 방문하는 것이 안전합니다.',
          '2510호 풀키친 활용법: 로티세리 치킨 껍질을 벗겨 가슴·다리살을 잘게 찢으면 만 2세·만 5세 아이 반찬으로 딱 좋습니다. 남은 치킨 샐러드는 버터 크루아상을 토스터/오븐에 2–3분 살짝 구워 샌드위치로 만들면 훌륭한 아침 식사가 됩니다.',
          '유아 식사 팁: 치킨 알프레도 펜네는 크림소스가 부드러워 아이들 선호도가 높습니다(만 2세는 펜네를 반으로 잘라 제공). 맥앤치즈에 로티세리 치킨 살을 섞어주면 단백질까지 한 번에 챙길 수 있습니다.',
          '참고 출처: Costco Iwilei 공식 안내(costco.com), Living in Hawaii, The Kitchn, Warehouse Runner, Sporked (2026 기준).'
        ],
        gallery: [
          { src: wf('Costco_rotisserie_chicken_packaging.jpg'), cap: '코스트코 $4.99 즉석 로티세리 치킨' },
          { src: wf('Fettuccine_Alfredo.jpg'), cap: '오븐에 데워 먹는 치킨 알프레도 파스타' },
          { src: wf('Baked_macaroni_and_cheese.jpg'), cap: '치즈 듬뿍 델리 맥앤치즈 트레이' },
          { src: wf('Croissant_(Michel_Roux_recipe)_(5676275698).jpg'), cap: '12개입 $5.99 버터 크루아상' },
          { src: wf('Ahi_poke_hawaiian-style.jpg'), cap: '하와이 코스트코 델리 아히 포케' },
          { src: wf('Eggs_in_Chicken_Salad.jpg'), cap: '크루아상에 곁들이기 좋은 로티세리 치킨 샐러드' }
        ]
      },
      {
        title: '전자레인지·오븐 냉동 간편식 (코스트코·타깃·세이프웨이)',
        badge: '비비고·와플·치킨너겟 · 5분 뚝딱 아이 식단',
        hours: '코스트코(10:00–20:30) · 타깃 알라모아나(07:00–22:00) · 세이프웨이 카파훌루(24시간)',
        fee: '$2.99–$20.42 (에고 와플 $2.99 · 비비고 완탕 $9.99 · 만두 $14.79)',
        img: wf('Korean_cuisine-Mandu_and_kimchi-01.jpg'),
        imgQuery: 'Costco Target frozen bibigo dumplings chicken nuggets eggo waffles',
        officialUrl: 'https://www.target.com/sl/oahu-honolulu-ala-moana/2870',
        mapUrl: M + 'Target+1450+Ala+Moana+Blvd+Honolulu+HI+96814',
        review: '물놀이 후 지쳐 숙소에 돌아왔을 때 2510호 전자레인지(1–3분)와 오븐(15–20분)으로 바로 차려줄 수 있는 검증된 유아·가족용 냉동 간편식 모음입니다.',
        bullets: [
          '🥟 비비고 치킨·야채 찐만두 36개 $14.79 / 미니 완탕 3lb $9.99 (코스트코) — 전자레인지 2분·만둣국',
          '🍗 Just Bare 치킨 청크 4lb $17.69(코스트코) · Tyson 공룡 너겟 29oz $6.99(타깃)',
          '🍳 아지노모토 야키토리 볶음밥 9oz×6 $14.99–$15.99(코스트코) · Eggo 와플 10개 $2.99(타깃)',
          '🍕 Bagel Bites 미니 피자 24개 $6.59 · Hot Pockets 4개 $5.29(타깃) · Kirkland 라자냐 6lb 2팩 $20.42'
        ],
        details: [
          '만 2세·만 5세 추천 TOP 3: (1) 비비고 찐만두·미니 완탕은 피가 부드럽고 맵지 않아 만 2세도 간장 없이 잘 먹습니다. (2) Eggo 냉동 와플($2.99)이나 팬케이크($3.79)를 토스터/전자레인지로 데운 뒤 애플 바나나·딸기를 얹어주면 5분 아침 완성. (3) Tyson 공룡 모양 Fun Nuggets($6.99)는 아이 식사 흥미 유도에 좋습니다.',
          '어른·가족 저녁용: Kirkland 소시지·비프 라자냐(6lb, 3lb×2팩 $20.42 / 세일 시 $15.42)는 오븐 60–75분 조리로 2끼 저녁을 해결합니다. 아지노모토 야키토리 치킨 볶음밥은 소포장 6봉이라 1봉씩 전자레인지 3분만 돌리면 됩니다.',
          '주의사항: Hot Pockets(전자레인지 2분)은 속 치즈·소스가 매우 뜨거우므로 만 5세 아이에게 줄 때는 반드시 식힌 후 반으로 잘라 주세요. 하와이 물류 특성상 미 본토 온라인 가격보다 매장가가 소폭 높을 수 있습니다.',
          '참고 출처: Target 공식몰(target.com), Warehouse Runner, Mojo Sales 2026 Costco Guide, The Takeout.'
        ],
        gallery: [
          { src: wf('Korean_cuisine-Mandu_and_kimchi-01.jpg'), cap: '전자레인지 2분 비비고 찐만두·완탕' },
          { src: wf('A_bowl_of_chicken_nuggets.jpg'), cap: '오븐 15–20분 바삭한 치킨 너겟·청크' },
          { src: wf('Chicken_Fried_rice.jpg'), cap: '소포장 전자레인지 3분 치킨 볶음밥' },
          { src: wf('Eggo_toaster_waffle.jpg'), cap: '아이 아침 필수템 Eggo 냉동 와플' },
          { src: wf('Lasagna_(3189217638).jpg'), cap: '3lb 2팩 구성 코스트코 오븐 라자냐' },
          { src: 'https://target.scene7.com/is/image/Target/GUEST_481f02a4-3698-4d0b-8551-940af0ce2e76', cap: '타깃 전자레인지 간편식 핫포켓(Hot Pockets)' }
        ]
      },
      {
        title: '바로 먹는 하와이 델리·샌드위치·무수비·포케',
        badge: '조리 0분 · 푸드랜드 · ABC 스토어 · 세이프웨이',
        hours: '푸드랜드 팜스(06:00–22:00, 12/25 휴무) · ABC 스토어(와이키키 전역 심야 운영)',
        fee: '$2.95–$29.99/lb (무수비 $2.95–$3.50 · 델리 치킨 8조각 $9.99)',
        img: wf('Different_sorts_of_Poke_fish,_Hawaii_(45553685834).jpg'),
        imgQuery: 'Foodland Farms Ala Moana poke bowl spam musubi ABC stores deli',
        officialUrl: 'https://shop.foodland.com/product/hot-spam-musubi-id-202641000009',
        mapUrl: M + 'Foodland+Farms+Ala+Moana+1450+Ala+Moana+Blvd+Honolulu+HI+96814',
        review: '체크인 직후나 해변 나들이 전후, 불을 쓰지 않고 바로 꺼내 먹기 좋은 하와이 마트·편의점 델리 라인업입니다. 어른은 포케, 아이는 무수비·가츠 도시락 조합이 최고입니다.',
        bullets: [
          '🐟 푸드랜드 팜스 포케: 해동 $14–$19.99/lb · 생참치(Fresh Ahi) $20–$29.99/lb · 포케볼 $7.99–$13.49',
          '🍙 무수비·도시락: 푸드랜드 치킨 무수비 $3.49 · 치킨가츠 미니벤토 $7.99 · 와이키키 전문점 $2.95–$3.50',
          '🥪 세이프웨이 카파훌루 델리: 맞춤 샌드위치 $8.99–$15.99 · 프라이드치킨 8조각 $9.99 (10:00 이후)',
          '🥗 ABC 스토어 그랩앤고: 컷팅 과일컵·조식류 $3–$5대 · Island Deli 버거·핫푸드 $12.99'
        ],
        details: [
          '푸드랜드 포케 주문 팁: 델리 카운터에서 번호표를 뽑고 고르면 됩니다. 햇반을 숙소에서 데워 포케만 파운드 단위로 사 오면 포케볼 단품보다 훨씬 푸짐하고 저렴하게 즐길 수 있습니다.',
          'ABC 스토어 무수비 꿀팁: 냉장 진열된 무수비는 밥이 다소 단단할 수 있으니 숙소 전자레인지에 20–30초만 데우면 갓 만든 것처럼 부드러워집니다. 만 2세 아이에게는 스팸 짠맛을 덜기 위해 계란 스팸 무수비($3.50)나 흰밥 비율을 높여 주세요.',
          '세이프웨이 델리 활용: 숙소에서 차로 7분 거리인 세이프웨이 카파훌루점 델리(07:00–19:00)에서는 터키·치즈 샌드위치를 마요·겨자 없이 아이 맞춤형으로 주문할 수 있고, 10시 이후 나오는 8조각 프라이드치킨($9.99)도 가성비가 뛰어납니다.',
          '참고 출처: Foodland 공식몰(shop.foodland.com), Safeway 공식(safeway.com), r/Hawaii 2026 포케 시세.'
        ],
        gallery: [
          { src: wf('Different_sorts_of_Poke_fish,_Hawaii_(45553685834).jpg'), cap: '푸드랜드 팜스 델리 진열대의 다양한 포케' },
          { src: wf('Poke_bowl_Maui_Hawaii_(45689701672).jpg'), cap: '밥 위에 듬뿍 올린 하와이 포케볼' },
          { src: wf('SPAM_omusubi@ABC_stores_(163504179).jpg'), cap: 'ABC 스토어 간편 스팸 무수비' },
          { src: wf('Spam_and_egg_musubi.jpg'), cap: '아이들이 잘 먹는 계란 스팸 무수비' },
          { src: wf('Club_sandwich.png'), cap: '세이프웨이·ABC 델리 클럽 샌드위치' },
          { src: wf('CFC_fried_chicken_Bandung.JPG'), cap: '세이프웨이 8조각 $9.99 델리 프라이드 치킨' }
        ]
      },
      {
        title: '한식 간편식 & 아이 밥반찬 (H마트·돈키호테·팔라마)',
        badge: '햇반·백김치·미역국 · 한식 수혈 필수',
        hours: '돈키호테(24시간 · 12/24 23시 마감 · 12/25 08–22) · H마트(08:00–22:00) · 팔라마(08:00–21:00)',
        fee: '$1.99–$21.99 (햇반 18입 $18.49–$21.99 · 사골곰탕 6팩 $14.79)',
        img: 'https://www.donquijotehawaii.com/sites/default/files/styles/image_1070x700/public/images/store/Kaheka%20Store%20Front-small.jpg?itok=RmhQLJhj',
        imgQuery: 'H Mart Kakaako Don Quijote Honolulu Palama Supermarket Korean food',
        officialUrl: 'https://www.donquijotehawaii.com/store-locations',
        mapUrl: M + 'H+Mart+Kakaako+458+Keawe+St+Honolulu+HI+96813',
        review: '13박 장기 체류 중 아이들이 현지 음식에 지칠 때 가장 큰 힘이 되는 한식 간편식 거점입니다. 특히 돈키호테 카헤카점은 12/25 크리스마스 당일에도 문을 열어 비상 보급에 최고입니다.',
        bullets: [
          '🍚 CJ 햇반 6입 $11.69 / 18입 박스 $18.49–$21.99 — 13박 가족 일정엔 18입 박스가 가장 경제적',
          '🥬 종가 백김치 17.6oz $8.29–$10.99 / 맛김치 300g $7.79 · 조미김·김자반 $2.99–$6.10',
          '🍲 비비고 미역국 파우치 $3.89–$7.79 / 사골곰탕 6팩 $14.79 — 미니 완탕·햇반 넣으면 5분 유아식',
          '🍜 종가 미역국 컵라면 6입 $11.99 · 신라면 6입 $10.99 · 야채김밥 $3.99 · 즉석 반찬 $5.29–$6.99'
        ],
        details: [
          '매장별 특징: (1) 돈키호테 카헤카(801 Kaheka St, 숙소 7분, 무료 주차)는 평소 24시간·12/25 08:00–22:00 영업하며 일본·한국 식료품과 선물을 한 번에 사기 좋습니다. (2) H마트 카카아코(458 Keawe St 2층, 숙소 12분, 주차 1시간 무료)는 2층 푸드코트(지오바니 새우트럭 등)와 즉석 반찬·김치가 가장 다양합니다. (3) 팔라마 마켓 마칼로아점(1670 Makaloa St, 08:00–21:00)은 와이키키에서 가장 가까운 한인 마트입니다.',
          '만 2세·만 5세 한식 꿀조합: 냄비에 비비고 사골곰탕 파우치를 붓고 코스트코에서 산 비비고 미니 완탕 몇 알을 넣어 3분만 끓이면 영유아 완탕 만둣국이 완성됩니다. 맵지 않은 종가 백김치와 조미김, 팔라마 마켓 즉석 반찬(연근조림·계란말이·멸치볶음)을 함께 챙기세요.',
          '한국에서 챙겨갈 품목 비교: 현지에서도 햇반·김·라면을 다 팔지만 짐 여유가 있다면 어린이용 저염 김이나 참치캔 몇 개만 가져가고 부피 큰 햇반·국·김치는 현지 구매가 편합니다(※ 소고기 육수 성분 반입 규정은 현지 소비용엔 무관, 귀국 시 반입 금지).',
          '참고 출처: Don Quijote Hawaii(donquijotehawaii.com), H Mart US(hmart.com), Palama Market(palamamarket.com), Weee!.'
        ],
        gallery: [
          { src: 'https://www.donquijotehawaii.com/sites/default/files/styles/image_1070x700/public/images/store/Kaheka%20Store%20Front-small.jpg?itok=RmhQLJhj', cap: '12/25에도 영업하는 돈키호테 호놀룰루 카헤카점' },
          { src: 'https://hmartus.vtexassets.com/arquivos/ids/180363/1000_COOKEDWHITERICE_18PK.png?v=639144563371270000', cap: '13박 필수템 CJ 햇반 18입 박스' },
          { src: wf('Gimbabcheonguk-gimbap-seoul-2019-7-28.jpg'), cap: '외출·비치 피크닉용 한식 김밥' },
          { src: wf('Korean_cuisine-Packed_gim.jpg'), cap: '아이 밥반찬 필수품 소포장 조미김' },
          { src: wf('Bibimbap,_miyeok-guk,_and_mandu.jpg'), cap: '미역국과 만두로 차리는 숙소 한식' },
          { src: wf('Korean.food-Bibimbap.Kimchi.Jjigae.Banchan.jpg'), cap: 'H마트·팔라마 마켓 즉석 반찬 구성' }
        ]
      }
    ],

    // =========================================================================
    // 2. 과일·식재료 (groceries) — 4개 카드
    // =========================================================================
    groceries: [
      {
        title: '하와이 필수 열대 과일 (애플 바나나·파인애플·파파야)',
        badge: '유아 간식 · 12월 제철 & 후숙·손질 팁',
        hours: '푸드랜드 · 돈키호테 · 코스트코 과일 코너 (연중 상시)',
        fee: '$1–$8 (파파야 $1–$2/개 · 애플 바나나 $2–$3/lb · 베리류 약 $8)',
        img: wf('Starr-120606-7055-Musa_x_paradisiaca-Dwarf_Brazilian_Apple_bunch-Laulima_Farm_Kipahulu-Maui_(24849079830).jpg'),
        imgQuery: 'Hawaii apple banana gold pineapple solo papaya local fruit',
        officialUrl: 'https://www.livinginhawaii.com/front-page/grocery-shopping-hawaii-tips-best-prices-2026/',
        mapUrl: M + 'Don+Quijote+Honolulu+801+Kaheka+St+Honolulu+HI+96814',
        review: '하와이에 왔다면 매일 아침 냉장고에 채워둘 로컬 과일! 특히 12월은 망고 비수기이므로 쫀득하고 달콤한 애플 바나나, 골드 파인애플, 솔로 파파야 위주로 고르는 것이 가장 맛있고 경제적입니다.',
        bullets: [
          '🍌 애플 바나나 $2–$3/lb (1송이 $3–$5) — 껍질에 검은 반점이 살짝 올라왔을 때 가장 달고 쫀득',
          '🍍 골드 파인애플 생과 (간편 캔 코스트코 8캔 $12.49–$16.99) — 밑동 향이 진하고 황금빛인 것 선택',
          '🍈 솔로 파파야 $1–$2/개 (약 $1/lb) — 씨를 긁어내고 라임즙을 살짝 뿌리면 특유의 향이 사라짐',
          '🫐 딸기·블루베리 소포장 약 $8 / 망고 $1–$3/lb(5–9월 제철, 12월엔 수입산이라 고가)'
        ],
        details: [
          '애플 바나나 (Apple Banana): 일반 바나나보다 크기가 아담하고 식감이 쫀득하며 은은한 사과 산미가 있어 만 2세·만 5세 아이들이 정말 좋아합니다. 덜 익은 초록색 송이를 사서 객실 식탁에 1–2일 두면 금방 익습니다.',
          '골드 파인애플 & 파파야 손질법: 파인애플은 수확 후 후숙이 안 되므로 마트에서 겉이 노랗고 달콤한 향이 나는 것을 고르세요. 파파야는 껍질이 70–80% 노랗고 살짝 말랑할 때 세로로 반 갈라 숟가락으로 검은 씨를 긁어내고 라임즙을 짜 먹으면 아침 디저트로 일품입니다.',
          '베리류 구매 팁: 딸기·블루베리는 미 본토 항공 운송 품목이라 일반 마트 소포장이 $8대로 비싼 편입니다. 아이들이 잘 먹는다면 코스트코 이윌레이 대용량 팩으로 구매하는 것이 훨씬 유리합니다.',
          '검역 주의: 한국 귀국 시 모든 생과일(파인애플·파파야·바나나·망고)은 반입이 엄격히 금지되므로 12/27 출국 전 숙소에서 모두 소비하세요.',
          '참고 출처: Living in Hawaii 2026 Grocery Guide, Dwell Hawaii, Foodland, Warehouse Runner.'
        ],
        gallery: [
          { src: wf('Starr-120606-7055-Musa_x_paradisiaca-Dwarf_Brazilian_Apple_bunch-Laulima_Farm_Kipahulu-Maui_(24849079830).jpg'), cap: '하와이 로컬 애플 바나나 송이' },
          { src: wf('Ananas_comosus,_Dole_Pineapple_Plantation,_Oahu,_Hawaii,_USA2.jpg'), cap: '달콤한 오아후 골드 파인애플' },
          { src: wf('Papaya_half.jpg'), cap: '라임즙 곁들여 먹는 완숙 솔로 파파야' },
          { src: wf('Strawberries_and_blueberries_(748900850).jpg'), cap: '코스트코 대용량이 유리한 딸기·블루베리' },
          { src: wf("'Chaunsa'_mango_(sliced).jpg"), cap: '망고 (12월은 비수기라 수입산 위주)' }
        ]
      },
      {
        title: '6층 무료 가스 BBQ용 고기 & 채소 (Aston 2510호 특권)',
        badge: '6F BBQ 그릴 · 프라임 스테이크·LA갈비·호일',
        hours: '숙소 6층 무료 공용 가스 그릴 이용 (저녁 시간대 선착순·예약 여부는 프론트 확인)',
        fee: '$4.99–$22.99/lb (LA갈비 $9.49/lb · 채끝 $18.99/lb · 립아이 $22–$22.99/lb)',
        img: wf('Ribeye-MCB-MaggieO.jpg'),
        imgQuery: 'Costco prime ribeye NY strip steak flanken LA galbi asparagus grill',
        officialUrl: 'https://www.eatlikenoone.com/price-guide-to-buying-beef-at-costco.htm',
        mapUrl: M + 'Aston+Waikiki+Sunset+229+Paoakalani+Ave+Honolulu+HI+96815',
        review: '애스턴 와이키키 선셋 6층 수영장 옆에는 투숙객 무료 가스 BBQ 그릴이 있습니다! 1인 $50–$80씩 하는 와이키키 스테이크하우스 대신 코스트코 프라임 등급 소고기로 가족 만찬을 열어보세요.',
        bullets: [
          '🥩 코스트코 USDA Prime 채끝(NY Strip) $18.99/lb (Choice $13.99/lb) · 립아이 $22–$22.99/lb',
          '🍖 코스트코 생 LA갈비(Choice Flanken) $9.49/lb / 돈키호테·H마트 양념 불고기·LA갈비 소포장',
          '🌭 하와이 로컬 포르투갈 소시지(Redondo\'s Mild 추천) 12oz $5–$7 — 그릴·아침 반찬 겸용',
          '🌽 구이 채소(아스파라거스 $4.99/lb·통옥수수) + 필수 준비물: 두꺼운 쿠킹호일(Heavy Duty Foil)'
        ],
        details: [
          '그릴 직화 vs 호일 필수 팁: Aston 2510호 같은 콘도 렌털 객실에는 쿠킹호일·식용유·소금·후추·지퍼백이 기본 제공되지 않는 경우가 일반적입니다. 공용 가스 그릴 위생을 위해서도 마트에서 두꺼운 쿠킹호일(Heavy Duty Aluminum Foil)과 소금·후추·참기름을 꼭 함께 사세요.',
          '만 5세·만 2세 고기 추천: 어른용으로 마블링 풍부한 립아이나 채끝을 굽고, 아이들용으로는 기름기가 적고 달짝지근한 H마트·돈키호테 간장 양념 불고기나 뼈 없는 살코기 부위를 호일에 올려 구우면 정말 잘 먹습니다.',
          '남은 고기 활용법: 코스트코 스테이크 팩은 양이 많으므로 반만 구워 먹고, 남은 고기는 지퍼백에 소분해 냉동하거나 다음 날 잘게 썰어 2510호 프라이팬에서 볶음밥·소고기 미역국 고명으로 활용하면 낭비가 제로입니다.',
          '참고 출처: Eat Like No One Else 2026 Costco Beef Guide, Tasting Table, Hawaii Guide, Captain Cook Resorts.'
        ],
        gallery: [
          { src: wf('Ribeye-MCB-MaggieO.jpg'), cap: '코스트코 USDA 프라임 립아이 스테이크' },
          { src: wf('Steak_and_asparagus_on_the_grill.jpg'), cap: '6층 가스 그릴 스테이크 & 아스파라거스' },
          { src: wf('Korean_barbecue-Galbi-01.jpg'), cap: '아이·어른 모두 좋아하는 LA갈비 구이' },
          { src: wf('Korean_barbeque-Bulgogi-17.jpg'), cap: '만 2세·만 5세 인기 메뉴 양념 불고기' },
          { src: wf('Grilled_Corn_on_the_cob.JPG'), cap: '버터 발라 그릴에 굽는 통옥수수' }
        ]
      },
      {
        title: '2510호 풀키친 아침·간단 요리 식재료',
        badge: '밥솥·오븐·풀사이즈 냉장고 · 13박 생활 필수',
        hours: '코스트코 · 푸드랜드 · 세이프웨이 · 돈키호테',
        fee: '$3.79–$10.06 (스팸 $3.79 · 계란 12구 $7.87–$10.06 · 생수 40병 $3.99)',
        img: wf('Bowl_of_white_rice_01.jpg'),
        imgQuery: 'Calrose rice Spam less sodium Hawaiian sweet rolls Kirkland water',
        officialUrl: 'https://www.livinginhawaii.com/front-page/grocery-shopping-hawaii-tips-best-prices-2026/',
        mapUrl: M + 'Safeway+888+Kapahulu+Ave+Honolulu+HI+96816',
        review: '2510호에는 전기밥솥·오븐·전자레인지·풀사이즈 냉장고가 모두 갖춰져 있습니다(식기세척기 미보유). 13박 동안 아침밥과 야식을 알뜰하게 해결할 기본 식재료 시세입니다.',
        bullets: [
          '🍚 칼로스 쌀 5lb 소포장 또는 햇반 추천 (50lb 대포대는 코스트코 $32–$38로 단기 여행엔 과다)',
          '🥚 계란 12구 호놀룰루 평균 본토산 $7.87 / 로컬산 $10.06 · 베이컨 12oz $6.99(세이프웨이)',
          '🥫 스팸(저염 25% Less Sodium 추천) 12oz 푸드랜드 $3.79–$3.99 / 세이프웨이 $4.99',
          '🍞 하와이안 스위트롤 24입 약 $7.99 · 우유 1갤런 $5–$8 · 코스트코 생수 500mL×40병 $3.99'
        ],
        details: [
          '아침 식단 꿀조합: King\'s Hawaiian 스위트롤($7.99)에 버터·스크램블 에그·저염 스팸을 굽고 애플 바나나와 우유를 곁들이면 10분 만에 훌륭한 하와이식 조식이 완성됩니다.',
          '생수 & 우유 전략: 도착 첫날 코스트코에서 Kirkland 생수 40병($3.99) 1박스와 우유 1갤런($5–$6)을 사서 숙소 냉장고·렌터카 트렁크에 실어두면 13박 내내 편의점 물값(병당 $2–$3)을 크게 아낄 수 있습니다.',
          '간단 한 끼 파스타: 푸드랜드 유기농 파스타면 1lb($4.49) + 마리나라 소스($7.49) 또는 타깃·세이프웨이 자체 브랜드(PB) 소스로 15분 만에 아이들 토마토 파스타를 만들 수 있습니다(식기세척기가 없으니 원팬 조리가 설거지 부담이 적습니다).',
          '참고 출처: 하와이주 농무부(2026 Q2 호놀룰루 계란 소매가), Foodland, Safeway, Living in Hawaii, Warehouse Runner.'
        ],
        gallery: [
          { src: wf('Bowl_of_white_rice_01.jpg'), cap: '밥솥에 갓 지은 칼로스 쌀 흰쌀밥' },
          { src: wf('Spam_musubi_001.jpg'), cap: '저염 스팸으로 만드는 홈메이드 무수비' },
          { src: wf('Eggs_and_Bacon.jpg'), cap: '계란과 베이컨으로 차리는 숙소 아침' },
          { src: wf('Hawaiian_sweet_bread_rolls.jpg'), cap: '아이들이 좋아하는 킹스 하와이안 스위트롤' },
          { src: wf('Ingredients_for_spaghetti_with_tomato_sauce.jpg'), cap: '간편 원팬 토마토 스파게티 식재료' }
        ]
      },
      {
        title: '오아후 5대 마트 비교 (거리·주차·12/24–25 시간)',
        badge: '동선 최적화 · 크리스마스 영업시간 필독',
        hours: '12/25 오픈: 돈키호테(08:00–22:00)·세이프웨이(단축) / 휴무: 코스트코·타깃·푸드랜드',
        fee: '전 매장 무료 주차 (H마트만 주차타워 1시간 무료)',
        img: wf('Inside_Costco_Wholesale_Sun_Prairie_-_panoramio_(1).jpg'),
        imgQuery: 'Costco Iwilei Don Quijote Honolulu H Mart Kakaako Target Ala Moana Safeway',
        officialUrl: 'https://corporate.target.com/press/fact-sheet/2026/11/holiday-shopping-information',
        mapUrl: M + 'Don+Quijote+Honolulu+801+Kaheka+St+Honolulu+HI+96814',
        review: 'Aston Waikiki Sunset(229 Paoakalani Ave) 출발 기준으로 5대 핵심 마트의 차량 이동 시간, 주차, 그리고 12월 크리스마스 연휴 영업 여부를 한눈에 정리했습니다.',
        bullets: [
          '🛒 Costco Iwilei (차량 18분 · 무료 지상주차): 12/24 10:00–17:00, 12/25 휴무 — 대량 생수·고기·델리',
          '🐧 Don Quijote Kaheka (차량 7분 · 무료 주차장): 평소 24시간, 12/24 –23:00, 12/25 08:00–22:00 오픈!',
          '🇰🇷 H Mart Kaka\'ako (차량 12분 · 1시간 무료 주차타워): 08:00–22:00 (연휴 단축 여부는 방문 전 확인)',
          '🎯 Target & Foodland Ala Moana (차량 6–7분 · 무료): 12/25 휴무 / Safeway Kapahulu (차량 7분): 12/25 단축 오픈'
        ],
        details: [
          '12/24–25 크리스마스 연휴 장보기 전략: 12/25(금)에는 코스트코·타깃·푸드랜드 팜스가 모두 문을 닫습니다. 따라서 대량 장보기는 12/23(수) 또는 12/24(목) 오전에 마치고, 12/25 당일 긴급 식재료는 돈키호테 카헤카점(08:00–22:00)이나 세이프웨이 카파훌루점을 이용하세요.',
          '렌터카 높이 제한 참고: Aston Waikiki Sunset 주차장 높이 제한은 6ft(약 183cm)지만, 위 5대 마트 중 코스트코·돈키호테·세이프웨이는 지상 야외 주차장이 넓고 알라모아나 센터도 야외/저층 구역 이용이 수월합니다(H마트 주차타워는 Pohukaina St 진입).',
          '동선 묶기 추천: (1) 알라모아나 센터(타깃+푸드랜드+빅아일랜드캔디스+알로하컬렉션+예티), (2) 카헤카 일대(돈키호테+팔라마 마칼로아점), (3) 카카아코(H마트+칠드런스 디스커버리 센터).',
          '참고 출처: Target Corporate Holiday Hours 2026, Costco Iwilei, Don Quijote Hawaii, Ala Moana Center, Safeway.'
        ],
        gallery: [
          { src: wf('Inside_Costco_Wholesale_Sun_Prairie_-_panoramio_(1).jpg'), cap: '대량 장보기 성지 코스트코 창고형 매장' },
          { src: wf('Biki_Station_at_Don_Quijote_2021-03-03.jpg'), cap: '12/25에도 영업하는 돈키호테 호놀룰루' },
          { src: wf('20140809-0072_Diamond_Jamboree.JPG'), cap: '한식·반찬 보급처 H마트 매장 외관' },
          { src: wf('Ala_Moana_Center_Stage_(23087254924).jpg'), cap: '타깃·푸드랜드 팜스 입점 알라모아나 센터' },
          { src: wf('21st_century_Safeway_store.jpg'), cap: '숙소 7분 거리 세이프웨이 카파훌루' }
        ]
      }
    ],

    // =========================================================================
    // 3. 선물 (gifts) — 5개 카드
    // =========================================================================
    gifts: [
      {
        title: '호놀룰루 쿠키 컴퍼니 (2026 Mele 홀리데이·코스트코)',
        badge: '하와이 대표 선물 · 12월 한정 패키지',
        hours: '와이키키 매장(09:00–22:00) · 알라모아나 마카이 마켓(10:00–20:00)',
        fee: '$5.95–$34.95 (코스트코 16oz 미니 바이츠 $9.99–$10.39)',
        img: 'https://www.honolulucookie.com/images/holiday-2026/assets/images/products-red/Mele-Peppermint-Macadamia-Mini-Bites-1200.jpg',
        imgQuery: 'Honolulu Cookie Company 2026 Holiday Mele collection Costco mini bites',
        officialUrl: 'https://www.honolulucookie.com/category/holiday-collection/',
        mapUrl: M + 'Honolulu+Cookie+Company+Royal+Hawaiian+Center+Honolulu',
        review: '하와이 귀국 선물의 부동의 1위! 2026년 12월에는 하와이 로컬 브랜드 NOHO HOME과 협업한 홀리데이 Mele 컬렉션이 출시되어 연말 선물용으로 패키지 완성도가 매우 높습니다.',
        bullets: [
          '🎄 2026 홀리데이 한정 맛: 다크초콜릿 페퍼민트 마카다미아 · 화이트초콜릿 진저스파이스 · 펌킨',
          '🎁 소형 선물: 5개입 박스 $5.95 · 6개입 틴 $9.95 · 8개입 윈도우 박스 $9.95 · 미니 바이츠 7oz $8.95',
          '🍍 중·대형 선물: 12개입 $19.95 · 트리 틴 14개입 $18.95 · 24개입 박스 $26.95 · 30개입 대용량 틴 $34.95',
          '🛒 코스트코 미니 바이츠(16oz 대용량 백): $9.99–$10.39 (할인 시 $2.97–$7.99) — 가성비 최고'
        ],
        details: [
          '매장 위치 팁: 와이키키 내 로열 하와이안 센터, 인터내셔널 마켓 플레이스, 아웃리거 와이키키, 와이키키 비치 워크 등 도보권 매장이 매우 많고, 알라모아나 센터 마카이 마켓 푸드코트 다이아몬드헤드 쪽에도 입점해 있습니다.',
          '현명한 구매 배분: 직장 동료·지인 낱개 나눔이나 가족 간식용은 코스트코 16oz 대용량 미니 바이츠($9.99대)로 채우고, 시댁·친정이나 소중한 분께 드릴 선물은 공식 매장에서 12월 한정 Mele 틴 케이스나 파인애플 박스를 고르세요.',
          '항공 수하물 팁: 개별 포장된 쿠키라 기내 반입·위탁 수하물 모두 문제없으나, 초콜릿 코팅 제품은 직사광선이나 고온에 녹지 않도록 주의하고 틴 케이스는 파손 방지를 위해 옷 사이에 넣어 위탁하세요.',
          '참고 출처: Honolulu Cookie Company 2026 Holiday Collection(honolulucookie.com), NOHO HOME 협업 안내, Warehouse Runner.'
        ],
        gallery: [
          { src: 'https://www.honolulucookie.com/images/holiday-2026/assets/images/products-red/Mele-Peppermint-Macadamia-Mini-Bites-1200.jpg', cap: '2026 홀리데이 한정 Mele 페퍼민트 미니 바이츠' },
          { src: 'https://nohohomehawaii.com/cdn/shop/files/HonoluluCookieCompany_L9A2094.jpg?v=1792982409&width=2400', cap: '2026 NOHO HOME 협업 홀리데이 컬렉션' },
          { src: 'https://d4y0xvy7dr31n.cloudfront.net/images/pineapple-window-box-202208-cookies-p-400.jpg?v=3999157527', cap: '시그니처 파인애플 윈도우 기프트 박스' },
          { src: 'https://irp.cdn-website.com/0e650340/dms3rep/multi/opt/Thisweek_1-1920w.jpg', cap: '파인애플 모양 쇼트브레드 쿠키 어소트먼트' },
          { src: wf('2021-10-12 13 03 16 A pineapple-shaped chocolate chip cookie from the Honolulu Cookie Company served aboard a Hawaiian Airlines flight from Hawaii to California.jpg'), cap: '개별 포장된 초콜릿 칩 마카다미아 쿠키' },
          { src: wf('2021-10-12 13 03 38 A pineapple-shaped chocolate chip cookie from the Honolulu Cookie Company served aboard a Hawaiian Airlines flight from Hawaii to California.jpg'), cap: '파인애플 쇼트브레드 실물 클로즈업' },
          { src: wf('Ala Moana Centerstage at the Ala Mona Center.jpg'), cap: '매장이 입점한 알라모아나 센터 전경' }
        ]
      },
      {
        title: '빅 아일랜드 캔디스 (알라모아나 1층 VIP 선물)',
        badge: '오아후 유일 매장 · 부모님·VIP 1순위',
        hours: '매일 10:00–20:00 (알라모아나 센터 1층 센터스테이지 인근 #1230)',
        fee: '$14.50–$50대 (2026 Tropical Midnight Box 24입 $32.50)',
        img: 'https://www.hawaiibusiness.com/content/uploads/2025/09/f/w/2025-09-18-native-content-2.jpg',
        imgQuery: 'Big Island Candies Ala Moana Center shortbread cookies gift box',
        officialUrl: 'https://www.alamoanacenter.com/en/directory/14221/',
        mapUrl: M + 'Big+Island+Candies+1450+Ala+Moana+Blvd+Honolulu+HI+96814',
        review: '전 세계 오프라인 매장이 빅아일랜드 힐로 본점과 알라모아나 센터 1층 단 2곳뿐입니다. 진한 리얼 버터와 100% 코나 커피, 프리미엄 초콜릿을 사용해 부모님·은사님·VIP 선물로 격이 다릅니다.',
        bullets: [
          '📍 오아후 유일 매장: Ala Moana Center 1층 Street Level (#1230, 센터스테이지 앞)',
          '🍪 2026 확인 소매가: Tropical Midnight Box(쿠키 22+브라우니 2) $32.50 / 대형 시즌 기프트 박스 약 $50대',
          '🎀 소형 참고가: 5.8oz 소형 기프트 박스(쿠키 4+브라우니 2 등) $14.50대 (매장 시점에 따라 변동 가능)',
          '✨ 추천 구성: 마카다미아 쇼트브레드(다크·밀크·화이트 디핑) + 쫀득한 초콜릿 브라우니 콤보'
        ],
        details: [
          '호놀룰루 쿠키와의 차이: 호놀룰루 쿠키가 아삭하고 가벼운 대중적 선물이라면, 빅 아일랜드 캔디스는 훨씬 도톰하고 버터 풍미가 깊으며 선물 상자 패키지가 고급스럽습니다.',
          '알라모아나 쇼핑 동선: 알라모아나 센터 1층 센터스테이지 바로 근처에 있어, 2층 타깃·푸드랜드나 3층 알로하 컬렉션·예티 매장과 함께 한 번에 둘러보기 좋습니다.',
          '구매 팁: 인기 시즌 박스는 연말에 조기 품절되는 경우가 있으니 알라모아나 방문 초반에 먼저 들르거나, 귀국 2–3일 전 구매해 숙소 시원한 실내에 보관하세요.',
          '참고 출처: Ala Moana Center 공식 디렉터리, Hawaii Business Magazine, Givebutter 2026 리테일 표기, Big Island Candies 카탈로그.'
        ],
        gallery: [
          { src: 'https://www.hawaiibusiness.com/content/uploads/2025/09/f/w/2025-09-18-native-content-2.jpg', cap: '빅 아일랜드 캔디스 시즌 한정 기프트 박스' },
          { src: 'https://bigisland.org/wp-content/uploads/2022/11/20211210_133931-1025x461.jpg', cap: '다양한 선물 상자가 진열된 매장 쇼룸' },
          { src: 'https://ak-d.tripcdn.com/images/1mi3o224x9bdfmw7e8EED.jpg?proc=resize%2Fm_z%2Cw_375%2Ch_0%3Bformat%2Ff_webp%2C9C2E', cap: '알라모아나 센터 1층 빅 아일랜드 캔디스 매장' },
          { src: 'https://assets.st-note.com/production/uploads/images/175635828/rectangle_large_type_2_7cebe7c78e5526d36053fcc13d0ba9d4.jpeg?width=1200', cap: '마카다미아넛 쇼트브레드 선물 패키지' },
          { src: wf('Ala Moana Center Stage (23087254924).jpg'), cap: '매장 바로 앞 알라모아나 센터스테이지' },
          { src: wf('Shortbread cookies stacked on a wire rack.jpg'), cap: '두툼하고 진한 버터 쇼트브레드 참고 이미지' }
        ]
      },
      {
        title: '마카다미아넛 & 초콜릿 (Mauna Loa·Hawaiian Host)',
        badge: '코스트코 vs 돈키호테 vs ABC 가격 비교',
        hours: '코스트코 · 돈키호테(24시간) · ABC 스토어(와이키키 전역)',
        fee: '멀티팩 개당 약 $4.2–$5.0 (ABC 단품 $10.49 대비 절반 이하!)',
        img: 'https://cdn11.bigcommerce.com/s-do3nxddvbo/images/stencil/1280x1280/products/7860/15456/62000-ML-SingleCup-Natural-s26__83191.1767145137.jpg?c=1',
        imgQuery: 'Mauna Loa macadamia nuts Hawaiian Host AlohaMacs Costco Don Quijote',
        officialUrl: 'https://hawaiianhost.com/collections/mauna-loa',
        mapUrl: M + 'Don+Quijote+Honolulu+801+Kaheka+St+Honolulu+HI+96814',
        review: '같은 마카다미아넛·초콜릿이라도 어디서 사느냐에 따라 가격이 2배 이상 차이 납니다. 대량 나눔용은 무조건 코스트코 멀티팩이나 돈키호테 전단 특가를 노리세요.',
        bullets: [
          '🥜 Mauna Loa 코스트코: 6컵 버라이어티팩(4–5oz×6) $25.29–$32.99 / 4oz 6캔 박스 $29.99 (개당 $4.2–$5)',
          '🍫 Hawaiian Host 코스트코: AlohaMacs 다크 6oz×6박스 $27.79(박스당 $4.63) / Aloha Gems 8oz×3팩',
          '🏪 돈키호테·공식몰: 컵·박스 단품 $8.49–$10.99, 7oz 파우치 $13.99 (돈키호테 주간 전단 특가 활용)',
          '⭐ 추천 맛: 마우이 어니언&갈릭(맥주 안주 1위) · 허니 로스티드(아이·가족 추천) · 마우이 카라맥스'
        ],
        details: [
          '채널별 가격 전략: 와이키키 ABC 스토어에서 4oz 마우나로아 싱글컵을 1개씩 사면 온라인 기준 $10.49로 비쌉니다(매장 내 멀티팩 세일 제외). 직장·모임 나눔용으로 6개 이상 구매할 때는 코스트코 이윌레이점 대용량 박스를 사면 개당 $4–$5선으로 절반 이하에 구매할 수 있습니다.',
          '맛 고르기 팁: 마우나로아의 Maui Onion & Garlic은 짭짤하고 감칠맛이 강해 어른들 간식·안주로 인기가 높고, Honey Roasted는 달콤고소해 아이들도 잘 먹습니다. 초콜릿은 통 마카다미아가 2알씩 들어간 Hawaiian Host AlohaMacs(밀크/다크)나 캐러멜이 더해진 Maui Caramacs가 정석입니다.',
          '참고 출처: Warehouse Runner Costco 가격 트래커, Hawaiian Host/Mauna Loa 공식몰(hawaiianhost.com), ABC Stores 공식몰, Don Quijote Hawaii 전단.'
        ],
        gallery: [
          { src: 'https://cdn11.bigcommerce.com/s-do3nxddvbo/images/stencil/1280x1280/products/7860/15456/62000-ML-SingleCup-Natural-s26__83191.1767145137.jpg?c=1', cap: '마우나로아 마카다미아넛 4oz 싱글컵' },
          { src: 'https://hawaiianhost.com/cdn/shop/files/24_5OZ_MauiCaramac_360x.webp?v=1794963262', cap: '하와이안 호스트 마우이 카라맥스 5oz 박스' },
          { src: 'https://gdx-assets.costco.com/adobe/assets/urn:aaid:aem:5001f04d-aa4a-4ac0-b584-afa841d558ba/as/100662852-847__1.avif?width=727&height=727&fit=contain', cap: '코스트코 하와이안 호스트 알로하 젬스 3팩' },
          { src: 'https://cdn11.bigcommerce.com/s-fnc0mtzrrh/images/stencil/640x640/products/3310/13623/macnuts-chocolate-lifestyle-3__22191.1755299022.jpg?c=1', cap: '달콤고소한 초콜릿 코팅 마카다미아넛' },
          { src: wf('Macadamia integrifolia.jpg'), cap: '하와이 특산물 마카다미아 열매' },
          { src: wf('Macadamia nuts.jpg'), cap: '껍질을 벗긴 마카다미아넛 알맹이' },
          { src: wf('ABC Stores (15383628951).jpg'), cap: '와이키키 ABC 스토어 매장' }
        ]
      },
      {
        title: '하와이 커피 & 릴리코이 버터·유기농 꿀',
        badge: '100% 코나 vs 10% 블렌드 · 미식 선물',
        hours: '돈키호테 · 푸드랜드 · ABC · 공식 온라인/매장',
        fee: '$12.79–$34.95 (라이언 바닐라 마카다미아 10oz $13.95 · 100% 코나 7oz $34.95)',
        img: 'https://www.lioncoffee.com/wp-content/uploads/FLAV-VanillaMac-10oz-GRND-Angle-800px__54603.1564097243.1280.1280.jpg_c_22526_ga_2.185448233.1816539156.1589827548-198775971__02761.1606181023.1280.1280-370x370.jpg',
        imgQuery: 'Lion Coffee Vanilla Macadamia Royal Kona 100% Aunty Lilikoi Big Island Bees',
        officialUrl: 'https://www.lioncoffee.com/',
        mapUrl: M + 'Don+Quijote+Honolulu+801+Kaheka+St+Honolulu+HI+96814',
        review: '커피 애호가에게 주는 100% 코나 싱글 오리진부터 달콤한 향의 가향 블렌드, 요거트·스콘에 발라 먹는 릴리코이 버터와 화이트 허니까지 감각적인 식료품 선물입니다.',
        bullets: [
          '☕ 100% 코나 vs 10% 블렌드: 2026년 기준 "Kona Blend"는 코나 원두 10%만 섞여도 표기 가능(51% 의무화는 2027년 시행 예정)',
          '🦁 Lion Coffee: 바닐라 마카다미아 10oz $13.95(24oz $31.95) / 24k Gold 100% 코나 7oz $34.95',
          '👑 Royal Kona: 바닐라 마카다미아 10% 블렌드 8oz $13.95 / 프라이빗 리저브 100% 코나 7oz $34.95',
          '🍯 Aunty Lilikoi 릴리코이 버터 10oz $12.79–$16.50 · Big Island Bees 오히아 레후아 꿀 9oz 약 $15.50(3병 $40)'
        ],
        details: [
          '커피 고르는 법: 원두 본연의 깊은 산미·풍미를 즐기는 분께는 패키지 전면에 "100% Kona Coffee"가 적힌 제품($34.95대, 7oz)을, 사무실이나 가볍게 향긋한 모닝커피를 즐기는 분께는 Lion Coffee·Royal Kona의 바닐라 마카다미아($13.95대)를 추천합니다(분쇄 여부 Ground vs Whole Bean 확인).',
          '릴리코이 버터 & 오히아 레후아 꿀: 카우아이산 Aunty Lilikoi 패션프루트 버터는 새콤달콤해 팬케이크·토스트에 찰떡이며, 빅아일랜드 고유종 꽃에서 채밀한 오히아 레후아 꿀은 크리미한 흰색 질감이 특징입니다.',
          '수하물 주의: 릴리코이 버터와 꿀은 10oz/9oz 유리병(액체·젤류)이므로 100mL 기내 반입이 불가합니다. 반드시 에어캡이나 옷으로 단단히 감싸 위탁 수하물에 넣으세요.',
          '참고 출처: Lion Coffee 공식몰, Royal Kona 공식몰, Sprudge 하와이 코나 법안 보도, Big Island Bees, The Compleat Kitchen Hawaii.'
        ],
        gallery: [
          { src: 'https://www.lioncoffee.com/wp-content/uploads/FLAV-VanillaMac-10oz-GRND-Angle-800px__54603.1564097243.1280.1280.jpg_c_22526_ga_2.185448233.1816539156.1589827548-198775971__02761.1606181023.1280.1280-370x370.jpg', cap: '라이언 커피 바닐라 마카다미아 10oz' },
          { src: 'https://www.royalkonacoffee.com/wp-content/uploads/Reg8oz_FIN3_VanMacNut__54061.1718759743.1280.1280.png', cap: '로열 코나 바닐라 마카다미아 10% 블렌드' },
          { src: 'https://sprudge.com/wp-content/uploads/2015/10/Sprudge-TylerZimmerQA-EvanCJones-Kaldis_QA_Kona_Coffee_Bag_Evan_Jones_14.jpg', cap: '100% 코나 싱글 오리진 원두 패키지' },
          { src: 'https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/photosV2/6e1962b2-9d1b-4394-a384-e501a47ffff1-retina-large.jpg', cap: '앤티 릴리코이 패션프루트 버터 10oz' },
          { src: wf('Growing Kona Coffee (5077679000).jpg'), cap: '하와이 코나 커피 농장 원두' }
        ]
      },
      {
        title: '한국 귀국 검역 & 면세 주의사항 (2026 공식 기준)',
        badge: '공항 압수·과태료 방지 · 스팸 5kg 신고 필수',
        hours: '귀국 12/27 KE052 입국 전 수하물 최종 점검 필수',
        fee: '면세 한도 1인 $800 + 주류 2L($400 이하) · 미신고 과태료 최대 1,000만 원',
        img: wf('인천국제공항 세관검색대 01.jpg'),
        imgQuery: 'Incheon airport customs Korea quarantine spam canned meat duty free',
        officialUrl: 'https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=2837&cntntsId=829',
        mapUrl: M + 'Incheon+International+Airport+Terminal+2',
        review: '하와이에서 사 온 소중한 선물을 공항에서 폐기하거나 과태료를 물지 않도록, 농림축산검역본부(APQA)와 관세청 2026 공식 규정을 가족 단위로 꼭 체크하세요.',
        bullets: [
          '🚫 절대 반입 금지: 생과일(파인애플·망고·파파야), 육포·소시지·햄·베이컨 (미신고 시 최대 1,000만 원 과태료)',
          '✅ 반입 가능 (가공식품): 밀봉 쿠키·초콜릿 · 로스팅 커피 · 볶은 마카다미아 · 식용 꿀·잼(품목당 5kg 이내)',
          '🥫 스팸(SPAM) 통조림 조건부 가능: 100% 돼지고기 멸균 캔 5kg 이하만 입국 시 검역 자진신고 후 반입',
          '🛂 2026 면세 한도(성인 1인): 기본 $800 + 주류 총 2L($400 이하, 병수 무관) · 향수 100mL · 담배 200개비'
        ],
        details: [
          '육가공품 & 스팸 주의: 소시지·포르투갈 소시지·베이컨·비프 저키(육포)는 진공포장·가열 제품이라도 반입이 금지됩니다. 스팸 캔은 소고기 성분 미함유(100% 돼지고기) + 상업적 멸균 실온 보관 통조림에 한해 5kg 이하까지 허용되나 반드시 입국장 검역대에 자진신고해 확인을 받아야 합니다.',
          '농축수산물 면세 한도: 식용 꿀·릴리코이 버터·마카다미아 등 농축수산물은 품목당 5kg, 총 40kg 및 해외취득가 합계 10만 원 이내에서 면세됩니다(2026년부터 양봉용 벌꿀·화분은 동물검역 대상).',
          '가족 면세 한도 계산: 만 19세 미만 자녀(만 5세·만 2세)는 주류·담배 면세 한도가 제외되며, 기본 $800 한도는 1인당 적용되나 1개 단일 고가 물품($800 초과)을 가족이 합산해 분할 면세 받을 수는 없습니다. 초과 시 자진신고하면 관세 30%(최대 20만 원) 감면 혜택을 받습니다.',
          '참고 출처: 관세청 여행자 휴대품 통관 안내(customs.go.kr), 농림축산검역본부·대한민국 정책브리핑, 농림축산식품부 2026 보도자료.'
        ],
        gallery: [
          { src: wf('인천국제공항 세관검색대 01.jpg'), cap: '인천국제공항 입국장 세관 검색대' },
          { src: wf('Few people in arrival hall at Incheon International Airport Terminal 1 during the coronavirus outbreak 20200306 114257.jpg'), cap: '인천국제공항 입국장 검역·세관 통과 구역' },
          { src: wf('Spam Can in the Spam Shack, SPAM Museum, Austin MN (33527236353).jpg'), cap: '스팸 캔 (돼지고기 100%·5kg 이하 자진신고 시 가능)' },
          { src: 'https://www.customs.go.kr/images/common/cstms/img_020303_1.png', cap: '관세청 여행자 휴대품 통관 공식 안내' },
          { src: 'https://www.korea.kr/newsWeb/resources/attaches/2023.04/15/20230303_023719.jpg', cap: '농림축산검역본부 반입 금지 생과일·식물 단속' },
          { src: 'https://www.pigpeople.net/data/photos/20260730/art_17848042100513_485e0a.jpg?iqs=0.8289361762292468', cap: '2026 농축산물 해외여행객 특별검역 안내' }
        ]
      }
    ],

    // =========================================================================
    // 4. 득템 (mustBuys) — 4개 카드
    // =========================================================================
    mustBuys: [
      {
        title: '알로하 컬렉션 (ALOHA Collection 방수 파우치·토트)',
        badge: '방수 타이벡 소재 · 육아·비치 만능템',
        hours: '모아니 서프라이더(09:00–22:00) · 알라모아나 3층 플래그십(10:00–20:00)',
        fee: '$26–$80 (Small $36–$40 · Mid $46–$50 · MAX $48–$52 · Day Tripper $76–$80)',
        img: 'https://cdn.shopify.com/s/files/1/1119/6322/files/cc_sunny_dots_pink_1_op_b6adcc6a-18af-47e4-9b4c-26cf61987c4e.jpg?v=1780958378',
        imgQuery: 'ALOHA Collection Waikiki Moana Surfrider Ala Moana pouch tote',
        officialUrl: 'https://aloha-collection.com/pages/store-locator',
        mapUrl: M + 'ALOHA+Collection+2369+Kalakaua+Ave+Honolulu+HI+96815',
        review: '가볍고 물에 강한 타이벡(Splash-Proof) 소재라 하와이 물놀이 후 젖은 유아 수영복, 기저귀, 간식을 분리 수납하기에 최고입니다. 하와이 현지 매장에서만 파는 한정 프린트를 노려보세요.',
        bullets: [
          '📍 오아후 매장: 와이키키 모아니 서프라이더(2369 Kalākaua Ave) / 알라모아나 센터 3층 Unit 3703',
          '👛 파우치 2026 정가: Mini $26–$28 · Small $36–$40 · Mid $46–$50 · MAX $48–$52',
          '👜 토트백 정가: Holo Holo(오픈형 비치백) $68 · Day Tripper(지퍼형) $76–$80 · Go-To Tote $78',
          '👶 가족 활용: Small(유아 젖은 수영복) · Mid(기저귀·물티슈·여벌옷) · MAX(비치타월·모래놀이)'
        ],
        details: [
          '사이즈 선택 가이드: 만 2세·만 5세 동반 가족이라면 기저귀와 물티슈·여벌옷이 딱 들어가는 Mid Pouch(11.5"×8.5")와 비치타월·장난감이 들어가는 MAX Pouch(14.5"×11.5"), 그리고 상단 지퍼가 있어 기내가방·유모차 가방으로 쓰기 좋은 Day Tripper 토트 조합이 가장 실용적입니다.',
          '한정판 팁: 알라모아나 3층 플래그십 매장은 규모가 크고 오프라인 매장 한정(In-Store Exclusive) 패턴 재고가 가장 풍부합니다.',
          '참고 출처: ALOHA Collection 공식몰(aloha-collection.com), Nordstrom.'
        ],
        gallery: [
          { src: 'https://cdn.shopify.com/s/files/1/1119/6322/files/cc_sunny_dots_pink_1_op_b6adcc6a-18af-47e4-9b4c-26cf61987c4e.jpg?v=1780958378', cap: '알로하 컬렉션 공식 방수 파우치 라인업' },
          { src: 'https://cdn.shopify.com/s/files/1/1119/6322/files/1_Blog_D_78d8a779-fc71-4ab5-be60-812a782c5d84.jpg?v=1793404428', cap: '가족 비치 나들이용 방수 토트·파우치' },
          { src: 'https://cdn.shopify.com/s/files/1/1119/6322/files/MAX_Tahaa_Chocolate_CU1_opt_7e435978-d547-4180-ba41-f9314a1a3f23.jpg?v=1782831455&width=184&height=184&crop=center', cap: '비치타월 수납용 MAX 방수 파우치' },
          { src: wf('Moana Surfrider, A Westin Resort & Spa, Waikiki Beach.jpg'), cap: '와이키키 매장이 있는 모아니 서프라이더' },
          { src: wf('Ala Moana Center packed before Hurricane Lane (43869925284).jpg'), cap: '3층 플래그십이 위치한 알라모아나 센터' }
        ]
      },
      {
        title: '파타고니아 파탈로하 & 하와이 한정 캐릭터 굿즈',
        badge: '할레이바·워드·ABC · 오아후 현지 한정',
        hours: '파타고니아 워드(10–19) · 스누피 서프숍 할레이바(11:00–17:00) · ABC(심야)',
        fee: '$4–$50대 (파탈로하 티 약 $40–$50 · 스누피 토트 $20–$38 · 태닝 헬로키티 키링 $9.99)',
        img: 'https://halehawaiian.com/cdn/shop/files/ABCMiniCanvasTote-pink.jpg?v=1769937890&width=1200',
        imgQuery: 'Patagonia Haleiwa Pataloha Snoopys Surf Shop ABC suntan Hello Kitty',
        officialUrl: 'https://store.snoopysurf.com/en',
        mapUrl: M + 'Patagonia+Honolulu+535+Ward+Ave+Honolulu+HI+96814',
        review: '온라인 직구가 불가능한 하와이 매장 전용 파타고니아 파탈로하(Pataloha)와 노스쇼어 스누피 서프숍, ABC 스토어 태닝 헬로키티 등 하와이 감성 100% 한정 굿즈입니다.',
        bullets: [
          '🏔️ 파타고니아 파탈로하(할레이바·워드점): 반팔 티셔츠 $40–$50대(세일 코너 $23–$30) · 토트 약 $30대',
          '🏄 스누피 서프숍(할레이바 11:00–17:00 · 다이아몬드헤드 10:00–16:00): 토트 $20–$38 · 티 $35 · 키링 $4',
          '🎀 ABC 스토어 태닝 헬로키티: 4인치 인형 $18.99 · 미니 캔버스 토트 $16.99 · 키링 $9.99 · 폴더블 백 $14.99',
          '💡 태닝 스누피는 Moni Honolulu(와이키키), 서핑 스누피는 스누피 서프숍으로 매장이 다름'
        ],
        details: [
          '파타고니아 매장 팁: 할레이바(66-250 Kamehameha Hwy)와 호놀룰루 워드점(535 Ward Ave) 두 곳 모두 Pataloha 로고 한정판이 들어오지만 인기 사이즈(M/L)는 오전에 빠지므로 일찍 들르는 것이 좋습니다.',
          '아이·엄마 취향 저격: ABC 스토어 카운터 근처에 진열된 구릿빛 피부의 태닝 헬로키티 미니 캔버스 토트($16.99)와 마스코트 키링($9.99)은 가격 부담 없이 기념품으로 챙기기 좋습니다.',
          '참고 출처: Patagonia 공식, Snoopy\'s Surf Shop 공식(store.snoopysurf.com), ABC Stores 공식, Moni Honolulu.'
        ],
        gallery: [
          { src: 'https://halehawaiian.com/cdn/shop/files/ABCMiniCanvasTote-pink.jpg?v=1769937890&width=1200', cap: 'ABC 스토어 한정 태닝 헬로키티 미니 캔버스 토트' },
          { src: 'https://dis-eu.patagonia.com/dw/image/v2/bdjb_PRD/on/demandware.static/-/Library-Sites-PatagoniaShared/default/dwc1123702/images/stores/Haleiwa_johnson_jeff_1843.jpg?q=85&sw=334&', cap: '노스쇼어 파타고니아 할레이바 공식 매장' },
          { src: wf('North Shore Haleiwa Hawaii Oahu (33673671985).jpg'), cap: '파타고니아·스누피 서프숍이 있는 할레이바 타운' },
          { src: 'https://store.snoopysurf.com/cdn/shop/files/DSC03598_4ca28166-55f6-430f-be53-1db048a28547_300x300.jpg?v=1614350305', cap: '스누피 서프숍 하와이 공식 굿즈' },
          { src: wf('ABC Store in Waikiki.jpg'), cap: '태닝 헬로키티를 파는 와이키키 ABC 스토어' }
        ]
      },
      {
        title: '하와이 바디케어 & 리프 세이프 선케어',
        badge: '유아용 논나노 징크 선크림 · 쿠쿠이 넛 오일',
        hours: 'ABC 스토어 · 롱스드럭스(Longs Drugs) · 타깃 · 돈키호테',
        fee: '$5.99–$34.99 (쿠쿠이 오일 $19.99 · Baby Bum $10.99 · Kōkua SPF 50 $29.99–$34.99)',
        img: 'https://cdn11.bigcommerce.com/s-do3nxddvbo/products/6941/images/12397/59804-PacificMist-OOA-OrganicKukuiMoisturizingCream-4oz__28423.1706748956.386.513.jpg?c=1',
        imgQuery: 'Oils of Aloha Kukui Nut Oil Maui Babe Kokua Sun Care Island Soap',
        officialUrl: 'https://www.kokuasuncare.com/collections/all',
        mapUrl: M + 'Longs+Drugs+Ala+Moana+1450+Ala+Moana+Blvd+Honolulu+HI+96814',
        review: '하와이는 산호초 보호법상 화학 자외선 차단제 판매가 금지되어 있어, 아이들과 안전하게 쓸 미네랄 선크림과 건조·일광 진정용 하와이 로컬 바디케어를 현지에서 사는 것이 좋습니다.',
        bullets: [
          '🌿 Oils of Aloha: 쿠쿠이 넛 오일 4oz $19.99 · 로션 $15.99 · 크림 $16.99 (무향 버전 유아 보습 추천)',
          '☀️ 리프 세이프 선크림: 하와이산 Kōkua SPF 50 $29.99–$34.99 / 타깃 Baby Bum $10.99 · Sun Bum 미네랄 $17.49',
          '🧴 Island Soap & Candle Works: 로션 8.5oz $15.99 · 2oz 4팩 $23.99 · 서퍼스 살브 $8.49 · 비누 $7',
          '🤎 Maui Babe 브라우닝 로션 4oz: ABC $13.99 (온라인 $10.69) · 3팩 기프트 세트 $30.49 (성인 태닝용)'
        ],
        details: [
          '유아 선크림 선택 팁: Kōkua Sun Care(논나노 징크 옥사이드 25%)는 하와이 로컬 브랜드로 눈시림이 없고 백탁이 적어 아이·어른 겸용으로 인기가 높습니다. 가성비로는 타깃·롱스드럭스의 Baby Bum SPF 50($10.99)이 좋습니다.',
          '쿠쿠이 넛 오일: 하와이 주 나무인 쿠쿠이 열매 오일은 피부 진정·보습력이 뛰어나며 무향(Fragrance Free) 제품이 있어 아기 건조 부위나 엄마 페이스·바디 오일로 안성맞춤입니다.',
          '참고 출처: ABC Stores 공식몰, Kōkua Sun Care, Target, Island Soap & Candle Works, Maui Babe.'
        ],
        gallery: [
          { src: 'https://cdn11.bigcommerce.com/s-do3nxddvbo/products/6941/images/12397/59804-PacificMist-OOA-OrganicKukuiMoisturizingCream-4oz__28423.1706748956.386.513.jpg?c=1', cap: 'Oils of Aloha 쿠쿠이 넛 보습 크림 4oz' },
          { src: 'https://cdn11.bigcommerce.com/s-do3nxddvbo/products/3054/images/7799/3-Pack-4-oz__51992.1656709065.386.513.png?c=1', cap: 'Maui Babe 브라우닝 로션 4oz 3팩 세트' },
          { src: 'https://cdn11.bigcommerce.com/s-yycsbb8w/images/stencil/original/y/organzas__71156.original.jpg', cap: 'Island Soap & Candle Works 하와이 바디케어' },
          { src: 'https://i5.walmartimages.com/seo/Surfer-s-Salve-Hawaiian-Skin-Care-Secret-Island-Soap-and-Candleworks_b3d1c281-1af0-4a51-a6c9-b0a859d4ee17.1150b3f1f35bcd698f6633b37094691d.jpeg?odnHeight=328&odnWidth=328&odnBg=FFFFFF', cap: '피부 진정 멀티밤 서퍼스 살브' },
          { src: 'https://www.kokuasuncare.com/cdn/shop/files/Kokua-SPF-50-Beach-Diamond-Head-Web-HighresUpdated2023.jpg?v=1685637141', cap: '리프 세이프 미네랄 선크림 Kōkua SPF 50' }
        ]
      },
      {
        title: '미국 마트 가족 실속템 & 하와이 한정 텀블러',
        badge: '어린이 비타민·유아복 · 스타벅스·YETI·하이드로플라스크',
        hours: '타깃 알라모아나(07:00–22:00) · 예티 알라모아나 3층(10:00–20:00) · T&C Surf',
        fee: '$4–$64 (Cat & Jack 티 $4–$8 · L\'il Critters $10.99 · YETI $35–$64)',
        img: 'https://tcsurf.com/cdn/shop/files/20CapeTaupe_362e81fe-0f6b-4aa1-a0f8-326a51289f65.jpg?v=1796133426&width=1080',
        imgQuery: 'Target Lil Critters SmartyPants YETI Ala Moana Starbucks Hawaii Hydro Flask',
        officialUrl: 'https://www.yeti.com/honolulu-store.html',
        mapUrl: M + 'YETI+1450+Ala+Moana+Blvd+Honolulu+HI+96814',
        review: '미국 본토 마트(타깃·코스트코)에서만 누리는 어린이 비타민 구미·유아복 가성비와, 매일 손이 가는 하와이 한정 텀블러 컬렉션을 한 번에 정리했습니다.',
        bullets: [
          '🧸 어린이 비타민 구미: L\'il Critters 190정 $10.99(타깃)/300정(코스트코) · SmartyPants 90정 $18.39–$22.99',
          '👕 유아·키즈 의류(타깃): Cat & Jack 반팔티 $4–$8 · Carter\'s Just One You 파자마 $10–$12대',
          '☕ 스타벅스 하와이 Discovery Series: 하와이·호놀룰루·와이키키 머그·텀블러·콜드컵 (매장별 재고 확인)',
          '🧊 YETI & 하이드로플라스크: YETI 알라모아나 3층 $35–$55 (T&C Surf 커스텀 $46–$64) · 하이드로플라스크 한정 $49.95–$51.95'
        ],
        details: [
          '어린이 비타민 주의: L\'il Critters(만 2세 이상)와 SmartyPants(만 4세 이상)는 한국 직구가 대비 현지 마트 가격이 매우 저렴합니다. 한국 입국 시 자가 소비용 건강기능식품 면세 통관 기준은 일반 1인당 6병 이내입니다.',
          '한정 텀블러 구매 팁: YETI 호놀룰루 플래그십(알라모아나 3층 Spc 3100)에서는 기본 램블러($35–$55)에 하와이 한정 각인/컬러를 고를 수 있고, 같은 알라모아나 센터 내 T&C Surf Designs에서는 서핑 로고가 들어간 하와이 커스텀 YETI(20oz $46 / 26oz $54 / 36oz $64)를 판매합니다.',
          '스타벅스 하와이 한정: 와이키키·알라모아나 지점마다 Discovery Series 디자인과 파인애플·리프 프린트 콜드컵 재고가 다르니 보이는 매장에서 바로 구매하는 것이 안전합니다.',
          '참고 출처: Target, Costco, YETI Honolulu Store, T&C Surf Designs, Maui Now.'
        ],
        gallery: [
          { src: 'https://tcsurf.com/cdn/shop/files/20CapeTaupe_362e81fe-0f6b-4aa1-a0f8-326a51289f65.jpg?v=1796133426&width=1080', cap: 'T&C Surf 하와이 커스텀 YETI 20oz 텀블러' },
          { src: 'https://tcsurf.com/cdn/shop/files/AlaMoana_Store.jpg?v=1640125729&width=1080', cap: '하와이 커스텀 보틀 판매 알라모아나 T&C Surf' },
          { src: 'https://gdx-assets.costco.com/adobe/assets/urn:aaid:aem:cf2d1cea-8dcb-48e0-8965-d8ee34503963/as/100403712-847__1.avif?width=727&height=727&fit=bounds&canvas=727%2C727', cap: '코스트코 대용량 L\'il Critters 비타민 구미 300정' },
          { src: 'https://corporate.target.com/getmedia/fcae961b-4b48-46b5-a9b6-2f51c6acb5a4/gigglescape-target-brand-overview.jpg?width=1144', cap: '가성비 좋은 타깃 유아·키즈 PB 상품군' },
          { src: wf('Costco Exterior.jpg'), cap: '대용량 가족 실속템을 채우는 코스트코 매장' }
        ]
      }
    ]
  };

  // =========================================================================
  // v24 쇼핑 모달 라이트박스 · 깨진 이미지 숨김 · 구글 이미지 · 공식 사이트 버튼
  // =========================================================================
  function findV24ShoppingItem(title) {
    const shop = window.TIPS_DATA && window.TIPS_DATA.shopping;
    if (!shop) return null;
    const all = []
      .concat(shop.instant || [])
      .concat(shop.groceries || [])
      .concat(shop.gifts || [])
      .concat(shop.mustBuys || []);
    return all.find((x) => x && (x.title === title || x.name === title)) || null;
  }

  function openLightboxV24(photos, startIndex) {
    if (!photos || !photos.length) return;
    let idx = Math.max(0, Math.min(startIndex || 0, photos.length - 1));
    const old = document.getElementById('v24-lb-overlay');
    if (old) old.remove();

    const ov = document.createElement('div');
    ov.id = 'v24-lb-overlay';
    ov.className = 'lb-overlay';
    ov.innerHTML =
      '<div class="lb-top">' +
        '<span class="lb-count"></span>' +
        '<button type="button" class="lb-close" aria-label="닫기">✕</button>' +
      '</div>' +
      '<div class="lb-stage">' +
        '<button type="button" class="lb-nav lb-prev" aria-label="이전 사진">‹</button>' +
        '<img class="lb-img" alt="">' +
        '<button type="button" class="lb-nav lb-next" aria-label="다음 사진">›</button>' +
      '</div>' +
      '<div class="lb-cap"></div>';
    document.body.appendChild(ov);

    const imgEl = ov.querySelector('.lb-img');
    const capEl = ov.querySelector('.lb-cap');
    const cntEl = ov.querySelector('.lb-count');
    const prevBtn = ov.querySelector('.lb-prev');
    const nextBtn = ov.querySelector('.lb-next');

    const renderLb = () => {
      const p = photos[idx];
      imgEl.src = p.src;
      imgEl.alt = p.cap || '';
      capEl.textContent = p.cap || '';
      cntEl.textContent = (idx + 1) + ' / ' + photos.length;
      const multi = photos.length > 1;
      prevBtn.style.display = multi ? 'flex' : 'none';
      nextBtn.style.display = multi ? 'flex' : 'none';
    };

    const close = () => {
      ov.remove();
      document.removeEventListener('keydown', onKey);
    };
    const go = (d) => {
      idx = (idx + d + photos.length) % photos.length;
      renderLb();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    };

    ov.querySelector('.lb-close').addEventListener('click', close);
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); go(-1); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); go(1); });
    ov.addEventListener('click', (e) => {
      if (e.target === ov || e.target === ov.querySelector('.lb-stage')) close();
    });

    let sx = 0;
    ov.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    ov.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener('keydown', onKey);
    renderLb();
  }

  function enhanceV24Sheet(sheet) {
    if (!sheet || sheet.dataset.v24Done === '1') return;
    const h3 = sheet.querySelector('h3');
    if (!h3) return;
    const item = findV24ShoppingItem(h3.textContent.trim());
    if (!item) return;
    sheet.dataset.v24Done = '1';

    const hasGallery = Array.isArray(item.gallery) && item.gallery.length > 0;
    let getVisiblePhotos = () => (hasGallery ? item.gallery.slice() : (item.img ? [{ src: item.img, cap: item.title }] : []));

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
            vis.forEach((c, i) => {
              const spans = c.querySelectorAll('span');
              if (spans.length >= 2) spans[spans.length - 1].textContent = (i + 1) + ' / ' + vis.length;
            });
            if (vis.length === 0) galBox.style.display = 'none';
          };
          getVisiblePhotos = () =>
            cards
              .map((c, i) => ({ card: c, photo: item.gallery[i] }))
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
              openLightboxV24(getVisiblePhotos(), pos >= 0 ? pos : 0);
            });
          });
          refreshCount();
        }
      }
    }

    const hero = sheet.querySelector('.sheet-img');
    if (hero) {
      hero.style.cursor = 'zoom-in';
      hero.addEventListener('click', () => openLightboxV24(getVisiblePhotos(), 0));
    }

    let btnRow = null;
    const mapLink = sheet.querySelector('a.btn.ocean');
    if (mapLink && mapLink.parentElement) {
      btnRow = mapLink.parentElement;
    } else {
      const divs = Array.from(sheet.children).filter((el) => el.tagName === 'DIV');
      btnRow = divs[divs.length - 1];
    }

    if (btnRow) {
      if (item.imgQuery && !btnRow.querySelector('[data-v24-imgbtn]')) {
        const imgBtn = document.createElement('a');
        imgBtn.className = 'btn';
        imgBtn.setAttribute('data-v24-imgbtn', '1');
        imgBtn.href = 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(item.imgQuery);
        imgBtn.target = '_blank';
        imgBtn.rel = 'noopener noreferrer';
        imgBtn.textContent = '구글 이미지 더보기 ↗';
        btnRow.appendChild(imgBtn);
      }
      if (item.officialUrl && !btnRow.querySelector('[data-v24-offbtn]')) {
        const offBtn = document.createElement('a');
        offBtn.className = 'btn';
        offBtn.setAttribute('data-v24-offbtn', '1');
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
        delete sheet.dataset.v24Done;
        enhanceV24Sheet(sheet);
      });
      obs.observe(sheet, { childList: true, subtree: false });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startObs);
    } else {
      startObs();
    }
  }
})();