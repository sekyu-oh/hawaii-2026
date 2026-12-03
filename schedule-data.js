(function () {
  const M = 'https:' + '//maps.google.com/?q=';
  const W = 'https:' + '//commons.wikimedia.org/wiki/Special:FilePath/';
  window.SCHEDULE_DATA = {
    days: [
      { date: '12/14', label: '12/14(월)', sub: '도착·체크인', isOpenDay: false },
      { date: '12/15', label: '12/15(화)', sub: '학회 1일차', isOpenDay: false },
      { date: '12/16', label: '12/16(수)', sub: '학회 2일차', isOpenDay: false },
      { date: '12/17', label: '12/17(목)', sub: '학회 3일차', isOpenDay: false },
      { date: '12/18', label: '12/18(금)', sub: '학회·불꽃', isOpenDay: false },
      { date: '12/19', label: '12/19(토)', sub: '종일 빈 날', isOpenDay: true },
      { date: '12/20', label: '12/20(일)', sub: '스노클링', isOpenDay: false },
      { date: '12/21', label: '12/21(월)', sub: '다이아몬드헤드', isOpenDay: false },
      { date: '12/22', label: '12/22(화)', sub: 'PCC·하쇼', isOpenDay: false },
      { date: '12/23', label: '12/23(수)', sub: '씨라이프', isOpenDay: false },
      { date: '12/24', label: '12/24(목)', sub: '이브·빈 날', isOpenDay: true },
      { date: '12/25', label: '12/25(금)', sub: '성탄·불꽃', isOpenDay: true },
      { date: '12/26', label: '12/26(토)', sub: '종일 빈 날', isOpenDay: true },
      { date: '12/27', label: '12/27(일)', sub: '귀국·반납', isOpenDay: false }
    ],
    events: [
      {
        id: 'd14-1', date: '12/14', start: '11:10', end: '12:20', time: '11:10',
        title: '✈️ KE051 도착', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '호놀룰루 국제공항 (HNL)', booking: '대한항공 KE051 확정',
        mapUrl: M + 'Daniel+K.+Inouye+International+Airport+Honolulu',
        points: [
          '인천 12/14(월) 22:20(KST) 출발 → 호놀룰루 12/14(월) 11:10(HST) 도착',
          '입국 심사 후 수하물 수취대 26·31번 맞은편 횡단보도(또는 파란/흰 연석 무료 셔틀)로 CONRAC 이동'
        ],
        bring: ['4인 여권·ESTA 승인서', '세관 신고할 한국 식품 목록(육류 성분 금지)'],
        tips: ['기내에서 내리기 전 아이들 화장실·물 챙기기', '공항 도착 후 로밍/eSIM 데이터 개통 확인']
      },
      {
        id: 'd14-2', date: '12/14', start: '12:30', end: '15:30', time: '12:30',
        title: '🚗 Hertz 픽업·장보기', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '300 Rodgers Blvd (HNL CONRAC)', booking: 'Midsize SUV · Gold+',
        img: W + 'Gas-pump-Indiana-USA.jpg?width=640',
        mapUrl: M + '300+Rodgers+Blvd+Honolulu+HI+96819',
        points: [
          'Gold+ 회원: 주차 구역 Gold Board/Booth에서 배정 스톨 확인 (첫 대여·해외면허는 대면 확인 가능)',
          '배우자(서윤경) 무료 추가 운전자 적용 (본인 명의 신용카드·면허 지참)',
          '체크인(16:00) 전 공항 인근 코스트코 이윌레이점 또는 월마트에서 식재료·생수·과일 장보기 최적'
        ],
        bring: ['한국 면허증 + 국제운전면허증 + 여권 + 본인 신용카드', '만 2세 카시트 / 만 5세 부스터 시트 확인'],
        warn: ['Aston Waikiki Sunset 주차장 높이 제한 6ft(약 183cm) — 차량 높이 꼭 확인', '마트 주차 시 실내에 캐리어·가방 노출 절대 금지']
      },
      {
        id: 'd14-3', date: '12/14', start: '16:00', end: '17:50', time: '16:00',
        title: '🏨 Aston Sunset 체크인', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '229 Paoakalani Ave (2510호)', booking: '13박 동일 객실(리노베이션 오션뷰)',
        img: W + 'Waikiki_Beach_Honolulu._(53114898286).jpg?width=640',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        points: [
          '12/14–12/27 13박 방 이동 없음 (1-Bedroom 풀키친)',
          '무료 셀프 주차(2026.09.01부터 전환) — 체크인 시 주차 게이트 카드 수령',
          '냉장·냉동 식재료 먼저 정리 후 짐 풀기'
        ],
        tips: ['체크인 시 Pack \'n Play(아기 침대)와 전기포트 필요하면 함께 요청 (숙소 탭 영어카드 활용)', '5층 Sunset Mini Mart 매일 08:00–20:00 운영']
      },
      {
        id: 'd14-4', date: '12/14', start: '18:00', end: '20:30', time: '18:00–20:30',
        title: '🍽️ 첫날 저녁·휴식', type: 'open', whoLabel: '온 가족 4인',
        place: '숙소 2510호 / 와이키키 도보권', booking: '자유 일정',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        points: [
          '장거리 비행 직후라 무리한 이동 없이 가볍게 식사 후 일찍 취침 권장',
          '추천: 숙소 풀키친 간단 조리 또는 도보권 마루가메 우동·레인보우 드라이브인 포장'
        ],
        tips: ['시차 적응을 위해 현지 시각 20–21시경 취침하면 다음 날 컨디션이 좋습니다']
      },
      ...['12/15', '12/16', '12/17', '12/18'].flatMap((d) => {
        const list = [
          {
            id: `${d}-dad`, date: d, start: '08:30', end: '17:30', time: '08:30–17:30',
            title: '🎓 아빠: IEEE CDC', type: 'dad', whoLabel: '아빠 (오세규)',
            place: 'Hilton Hawaiian Village', booking: 'IEEE CDC 2026 확정',
            img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
            mapUrl: M + '2005+Kalia+Road+Honolulu+HI+96815',
            points: [
              '공식 기술 세션 08:30–17:30 (점심 12:00–13:30)',
              '학회 저녁 행사는 불참, 17:30 종료 후 18:10 전후 숙소 복귀'
            ],
            tips: ['점심이나 오후에 엄마+아이들이 힐튼 라군으로 오면 잠깐 합류하기 좋은 동선입니다']
          },
          {
            id: `${d}-mom`, date: d, start: '10:00', end: '16:30', time: '10:00–16:30',
            title: '👩‍👧‍👦 엄마+아이 자유', type: 'open', whoLabel: '엄마 + 연석(5세)·연아(2세)',
            place: '와이키키 도보권·근교', booking: '자유 일정',
            img: W + 'Honolulu_Zoo.jpg?width=640',
            mapUrl: M + 'Honolulu+Zoo+Waikiki',
            points: [
              '도보 추천: 호놀룰루 동물원(도보 5분), 와이키키 아쿠아리움, 카피올라니 공원, 숙소 6층 수영장',
              '단거리·우천 대안: 하와이 칠드런스 디스커버리 센터(화–금 09:00–13:00), 비숍 박물관, 포스터 식물원',
              '아빠 합류 추천: 힐튼 듀크 카하나모쿠 라군(파도 없는 안전 해수 라군)'
            ],
            tips: ['하단 [🌺 여행·행사 → 학회기간(엄마+아이)] 탭에서 요금·휴무·지도를 한눈에 볼 수 있습니다']
          }
        ];
        if (d === '12/18') {
          list.push({
            id: 'd18-fw', date: '12/18', start: '19:00', end: '20:30', time: '19:45',
            title: '🎆 힐튼 불꽃놀이', type: 'event', whoLabel: '온 가족 4인',
            place: 'Hilton Hawaiian Village 비치', booking: '무료 관람 (매주 금요일)',
            img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
            mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
            points: [
              '학회 마지막 날(금) 저녁 19:45 와이키키 해변 위로 올라가는 무료 불꽃놀이',
              '17:30 학회 종료 후 힐튼 인근에서 온 가족 합류해 저녁 식사 후 관람하면 완벽한 동선'
            ],
            tips: ['Steak Shack(2161 Kalia Rd)에서 스테이크 플레이트를 포장해 해변에서 먹으며 관람 추천', '19:20 전후에는 모래사장이나 라군 주변 자리 잡기']
          });
        } else {
          list.push({
            id: `${d}-eve`, date: d, start: '18:30', end: '20:30', time: '18:30–20:30',
            title: '🍽️ 가족 저녁·산책', type: 'open', whoLabel: '온 가족 4인',
            place: '숙소 6층 바베큐 / 와이키키', booking: '자유 일정',
            mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
            points: [
              '숙소 6층 무료 가스 바베큐 그릴에서 코스트코 스테이크 구워 먹기',
              '외식 추천: 마루가메 우동, 츠루톤탄(키즈메뉴), 레인보우 드라이브인, 듀크스 와이키키'
            ],
            tips: ['저녁 산책 겸 호놀룰루 시청(Honolulu City Lights, 22:00까지 점등) 방문도 좋습니다']
          });
        }
        return list;
      }),
      {
        id: 'd19-all', date: '12/19', start: '09:00', end: '19:00', time: '종일 빈 날',
        title: '🌴 빈 날 · 4인 자유', type: 'open', whoLabel: '온 가족 4인',
        place: '오아후 전역 (토요일)', booking: '자유 일정',
        img: W + '2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu%2C_Hawaii.jpg?width=640',
        mapUrl: M + 'Kualoa+Ranch+Kaneohe+HI',
        points: [
          '학회 종료 후 본격 4인 가족 자유 여행 첫날!',
          '추천 A (자연·체험): 오전 쿠알로아 랜치 Movie Sites 투어(만 2세 무료) + 호오말루히아 식물원(토요일 무료 낚시 체험)',
          '추천 B (스노클링): 하나우마 베이 (단, 12/17 목 07:00 HST 온라인 선착순 예약 성공 시)',
          '추천 C (가벼운 코스): 오전 KCC 파머스 마켓 + 오후 알라모아나 센터 산타 포토 & 쇼핑'
        ],
        tips: ['하단 [🌺 여행·행사 → 가족 추천코스] 탭에서 각 명소 사진·요금을 확인해 고르세요']
      },
      {
        id: 'd20-1', date: '12/20', start: '07:25', end: '12:00', time: '07:25–12:00',
        title: '🐢 거북이 스노클링', type: 'confirmed', whoLabel: '온 가족 4인 (예약자 오세규)',
        place: '숙소 앞 도로변 픽업 (07:30 대기)', booking: '블루오션 1부 · 마이리얼트립 완료',
        img: W + 'Hanauma_Bay%2C_Oahu%2C_Hawaii%2C_USA2.jpg?width=640',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        points: [
          '07:30까지 숙소 앞 도로변 대기 (픽업 07:35, 교통 상황에 따라 5–10분 지연 가능)',
          '바우처 불필요 — 기사님께 예약자 성함(오세규) 전달',
          '터틀 캐니언 스노클링, 해양 5종(수중스쿠터·카약·SUP 등), 컵라면·머핀 간식 포함, 약 12:00 복귀'
        ],
        bring: ['수영복 미리 착용 + 여벌 옷', 'Reef-Safe 미네랄 선크림, 비치타월, 방수팩, 멀미약(필요 시)'],
        warn: ['아이들 체온 유지를 위해 보트 위 바람막이·판초 타월 지참 권장']
      },
      {
        id: 'd20-2', date: '12/20', start: '12:30', end: '19:30', time: '12:30 이후',
        title: '🍧 오후 휴식·카파훌루', type: 'open', whoLabel: '온 가족 4인',
        place: '숙소 휴식 / 카파훌루 거리', booking: '자유 일정',
        img: W + 'Leonard%27s_malasadas.jpg?width=640',
        mapUrl: M + '933+Kapahulu+Ave+Honolulu+HI+96816',
        points: [
          '오전 물놀이 후 숙소에서 샤워·낮잠 휴식',
          '오후 추천: 레오나즈 베이커리 말라사다 + 레인보우 드라이브인 / 저녁 Honolulu City Lights 점등 구경'
        ]
      },
      {
        id: 'd21-1', date: '12/21', start: '07:35', end: '10:15', time: '07:35–10:15',
        title: '⛰️ 다이아몬드 헤드', type: 'confirmed', whoLabel: '온 가족 4인',
        place: 'Diamond Head State Monument', booking: '08:00–10:00 입장+주차 완료',
        img: W + 'Diamond_Head_Volcanic_Cone,_Honolulu_(503263)_(17246211086).jpg?width=640',
        mapUrl: M + 'Diamond+Head+State+Monument+Honolulu',
        points: [
          '07:35 숙소 출발 → 07:45 도착 (입장 예약 08:00–10:00, 연아 3세 이하 무료)',
          '왕복 약 1.6마일(편도 0.8마일, 고도 +560ft) 오르막 트레일, 10:15 숙소 복귀 예정'
        ],
        bring: ['운동화, 모자, 선크림, 시원한 생수 넉넉히, 아기띠(연아 피곤할 때 대비)'],
        warn: ['예약 시간 시작 후 30분 경과 시 입장 거절 — 08:00 전 도착 필수', '주차장 차 안에 가방·귀중품 절대 두지 않기']
      },
      {
        id: 'd21-2', date: '12/21', start: '10:30', end: '19:30', time: '10:30 이후',
        title: '🏖️ 카할라·동부 드라이브', type: 'open', whoLabel: '온 가족 4인',
        place: '몬사라트 / 카할라 / 카일루아', booking: '자유 일정',
        img: W + 'Kailua_Beach_lifeguard_tower_at_sunset.jpg?width=640',
        mapUrl: M + 'Kailua+Beach+Park+HI',
        points: [
          '하산 직후: 몬사라트 거리(파이오니어 살룬, 다이아몬드 헤드 마켓 스콘) 브런치',
          '오후 추천: 카일루아 비치 파크 모래놀이 + 칼라파와이 마켓 또는 마카푸우 등대 유모차 산책',
          '월요일은 하나우마 베이 정기 휴무'
        ]
      },
      {
        id: 'd22-1', date: '12/22', start: '07:30', end: '10:35', time: '10:45 출발',
        title: '🧳 PCC 출발 준비', type: 'open', whoLabel: '온 가족 4인',
        place: '숙소 2510호', booking: '10:45 자차 출발',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        points: [
          '숙소에서 여유롭게 아침 식사 후 10:45 자차 출발 (Laie까지 60–90분 소요)',
          '중간 드라이브 경유지: 쿠알로아 해변 공원(중국인 모자섬 사진) 또는 카후쿠 지오바니 새우트럭'
        ],
        bring: ['연아 실물 여권(만 2세 무료입장 증빙 필수!)', '예약자 사진 ID + 결제 카드 + 확인번호 1061995', '저녁 쇼 대비 얇은 겉옷·모기기피제']
      },
      {
        id: 'd22-2', date: '12/22', start: '10:45', end: '16:30', time: '10:45–16:30',
        title: '🌺 폴리네시안 문화센터', type: 'confirmed', whoLabel: '온 가족 4인 (연아 무료)',
        place: '55-370 Kamehameha Hwy, Laie', booking: '확인번호 1061995 (한국인 가이드)',
        mapUrl: M + 'Polynesian+Cultural+Center+Laie+HI',
        points: [
          '12:00 개장 입장 → 12:30 한국인 그룹 가이드 투어 → 13:00 Huki 카누 쇼',
          '16:30까지 폴리네시아 각 섬 마을 체험 관람'
        ],
        bring: ['확인번호 1061995 이메일, 사진 ID, 구매 카드, 연아 여권'],
        tips: ['체크인 카운터에서 한국인 가이드 집합 장소를 바로 확인하세요']
      },
      {
        id: 'd22-3', date: '12/22', start: '16:30', end: '21:00', time: '16:30–22:00',
        title: '🔥 뷔페 + HĀ 저녁 쇼', type: 'confirmed', whoLabel: '온 가족 4인 (연아 무릎좌석)',
        place: 'PCC 뷔페 · 극장 → 숙소 복귀', booking: '게이트웨이 뷔페 + HĀ 쇼 포함',
        mapUrl: M + 'Polynesian+Cultural+Center+Laie+HI',
        points: [
          '16:30–18:30 게이트웨이 뷔페 저녁 식사 (늦어도 18:30 이동)',
          '18:45 극장 입장 → 19:15–20:35 HĀ: Breath of Life 공연 관람',
          '20:45 출발 → 약 22:00 숙소 복귀 (야간 운전 약 65–100분)'
        ],
        warn: ['연아는 2세 무료 무릎 좌석이며, 밤 공연이라 얇은 담요·겉옷 챙기기']
      },
      {
        id: 'd23-1', date: '12/23', start: '09:15', end: '14:15', time: '09:15–14:15',
        title: '🐬 씨라이프 파크', type: 'confirmed', whoLabel: '온 가족 4인',
        place: 'Sea Life Park (Waimanalo)', booking: '돌핀 알로하 10:30 예약 완료',
        mapUrl: M + '41-202+Kalanianaole+Hwy+Waimanalo+HI',
        points: [
          '09:15 숙소 출발 → 09:50 도착 → 10:00 개장 입장',
          '10:30 돌핀 알로하(육상 20분 체험) → 11:00 펭귄 수유 → 11:30 몽크물범 → 12:15 돌고래 라군쇼',
          '점심은 파크 내 구매 (외부 음식은 영유아/식이 필요 시만 허용), 약 14:15 숙소 복귀'
        ],
        warn: ['주차비 1대 $18+세금(카드 결제만 가능)', '예약 확인 메일의 체크인 마감 시각을 출발 전 한 번 더 확인하세요']
      },
      {
        id: 'd23-2', date: '12/23', start: '14:30', end: '19:30', time: '14:30 이후',
        title: '🛒 성탄 장보기 (필수)', type: 'open', whoLabel: '온 가족 4인',
        place: '코스트코 / 월마트 / 타겟', booking: '12/24–25 대비 필수',
        mapUrl: M + 'Walmart+Honolulu+Keeauamoku',
        points: [
          '12/25(금) 코스트코·월마트·타겟·푸드랜드 전면 휴무, 12/24(목) 조기 마감!',
          '24–25일 이틀 치 스테이크(6층 바베큐용), 아침 식재료, 생수, 과일, 아이들 간식을 오늘 꼭 확보하세요'
        ],
        tips: ['씨라이프 파크에서 돌아오는 길 카일루아 타겟이나 호놀룰루 월마트·코스트코 경유 추천']
      },
      {
        id: 'd24-all', date: '12/24', start: '09:00', end: '19:30', time: '크리스마스 이브',
        title: '🎄 빈 날 · 이브 일정', type: 'open', whoLabel: '온 가족 4인',
        place: '알라모아나 · 와이메아 · 바베큐', booking: '조기 마감 주의',
        img: W + 'Dole_Pineapple_Plantation%2C_Oahu%2C_Hawaii%2C_USA1.jpg?width=640',
        mapUrl: M + 'Ala+Moana+Center+Honolulu',
        points: [
          '오전 추천: 하나우마 베이(12/22 07:00 예약 시), 돌 플랜테이션(16:00 마감), 알라모아나 산타 포토(마지막 날, 18:00 마감)',
          '저녁 추천: 숙소 6층 바베큐 파티 또는 사전 예약한 듀크스 와이키키 홀리데이 디너'
        ],
        warn: ['호오말루히아 식물원(목 휴무), 칠드런스 디스커버리 센터, 비숍 박물관 휴무', '코스트코 17:00 / 월마트·알라모아나 18:00 조기 마감']
      },
      {
        id: 'd25-all', date: '12/25', start: '09:00', end: '18:30', time: '크리스마스 당일',
        title: '🎅 빈 날 · 자연·해변', type: 'open', whoLabel: '온 가족 4인',
        place: '카일루아 비치 · 마카푸우 · 와이키키', booking: '공공 해변·트레일 정상 개방',
        img: W + 'Makapu%27u_Lighthouse_from_hiking_trail.JPG?width=640',
        mapUrl: M + 'Kailua+Beach+Park+HI',
        points: [
          '12/25(금)은 대부분 마트·쇼핑몰·유료 관광지(동물원·아쿠아리움·하나우마·쿠알로아·돌) 휴무',
          '정상 개방 추천: 마카푸우 등대 트레일(유모차 가능·혹등고래 관찰), 카일루아 비치 파크, 카피올라니 공원, 와이키키 비치, 호텔 6층 수영장·바베큐'
        ],
        tips: ['외식이 필요하면 듀크스 와이키키 등 호텔 내 레스토랑 사전 예약 필수']
      },
      {
        id: 'd25-fw', date: '12/25', start: '19:00', end: '20:30', time: '19:45',
        title: '🎆 성탄 힐튼 불꽃놀이', type: 'event', whoLabel: '온 가족 4인',
        place: 'Hilton Hawaiian Village 비치', booking: '무료 관람 (크리스마스 금요일)',
        img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
        mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
        points: [
          '크리스마스 당일(금) 밤 19:45 와이키키 해변 무료 불꽃놀이!',
          '성탄절 저녁을 특별하게 마무리하기 최고의 가족 이벤트'
        ],
        tips: ['성탄절 밤이라 평소보다 인파가 많으므로 19:15경 미리 자리 잡기 추천']
      },
      {
        id: 'd26-all', date: '12/26', start: '09:00', end: '19:00', time: '종일 빈 날',
        title: '🚗 빈 날 · 노스쇼어·쇼핑', type: 'open', whoLabel: '온 가족 4인',
        place: '할레이바 · 와이메아 · 알라모아나', booking: '자유 일정',
        img: W + 'Matsumoto_Shave_Ice_(4571070822).jpg?width=640',
        mapUrl: M + 'Haleiwa+Town+Oahu+HI',
        points: [
          '노스쇼어 추천: 돌 플랜테이션 기차 → 와이메아 밸리 폭포(유모차 가능) → 할레이바(지오바니 새우트럭, 마츠모토 쉐이브 아이스, 테즈 베이커리)',
          '쇼핑 추천: 12/26 박싱데이 세일(알라모아나 센터·월마트 기념품)',
          '저녁에는 귀국 짐 싸기 및 주차 게이트 카드·여권 확인'
        ]
      },
      {
        id: 'd27-1', date: '12/27', start: '09:30', end: '11:15', time: '09:30–11:00',
        title: '⛽ 체크아웃·주유·반납', type: 'confirmed', whoLabel: '온 가족 4인',
        place: 'Aston Sunset → Texaco → HNL CONRAC', booking: 'Hertz 11:00 반납 확정',
        img: W + 'Gas-pump-Indiana-USA.jpg?width=640',
        mapUrl: M + '986+Valkenburgh+St+Honolulu+HI+96818',
        points: [
          '공식 체크아웃 11:00이나 렌터카 반납(11:00)을 위해 09:30 숙소 출발 권장',
          '공항 직전 Texaco(986 Valkenburgh St)에서 Regular(87) Full 주유 후 CONRAC 반납',
          '반납 유예 시간 29분(30분 초과 시 추가 요금 발생)'
        ],
        bring: ['주차 게이트 카드 프런트 반납(보증금 환불)', '차량 내부 물건·카시트·트렁크 빠짐없이 확인']
      },
      {
        id: 'd27-2', date: '12/27', start: '14:25', end: '16:00', time: '14:25',
        title: '✈️ KE052 귀국 출발', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '호놀룰루 국제공항 (HNL)', booking: '대한항공 KE052 확정',
        mapUrl: M + 'Daniel+K.+Inouye+International+Airport+Honolulu',
        points: [
          'CONRAC 1층 중앙 엘리베이터 부근에서 터미널행 무료 전기 셔틀 탑승',
          '호놀룰루 12/27(일) 14:25(HST) 출발 → 인천 12/28(월) 20:20(KST) 도착'
        ],
        tips: ['면세점·기내 아이들 간식 및 여벌 옷 기내 가방에 따로 챙기기']
      }
    ]
  };
})();
