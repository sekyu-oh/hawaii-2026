(function () {
  const M = 'https:' + '//maps.google.com/?q=';
  const W = 'https:' + '//commons.wikimedia.org/wiki/Special:FilePath/';
  window.SCHEDULE_DATA = {
    days: [
      { date: '12/14', short: '14', dow: '월', label: '12/14(월)', sub: '도착·체크인', isOpenDay: false },
      { date: '12/15', short: '15', dow: '화', label: '12/15(화)', sub: '학회 1일', isOpenDay: false },
      { date: '12/16', short: '16', dow: '수', label: '12/16(수)', sub: '학회 2일', isOpenDay: false },
      { date: '12/17', short: '17', dow: '목', label: '12/17(목)', sub: '학회 3일', isOpenDay: false },
      { date: '12/18', short: '18', dow: '금', label: '12/18(금)', sub: '학회·불꽃', isOpenDay: false },
      { date: '12/19', short: '19', dow: '토', label: '12/19(토)', sub: '노스쇼어', isOpenDay: true },
      { date: '12/20', short: '20', dow: '일', label: '12/20(일)', sub: '스노클링', isOpenDay: false },
      { date: '12/21', short: '21', dow: '월', label: '12/21(월)', sub: '다이아몬드', isOpenDay: false },
      { date: '12/22', short: '22', dow: '화', label: '12/22(화)', sub: 'PCC·하쇼', isOpenDay: false },
      { date: '12/23', short: '23', dow: '수', label: '12/23(수)', sub: '씨라이프', isOpenDay: false },
      { date: '12/24', short: '24', dow: '목', label: '12/24(목)', sub: '하나우마·이브', isOpenDay: true },
      { date: '12/25', short: '25', dow: '금', label: '12/25(금)', sub: '성탄·불꽃', isOpenDay: true },
      { date: '12/26', short: '26', dow: '토', label: '12/26(토)', sub: '쿠알로아·비숍', isOpenDay: true },
      { date: '12/27', short: '27', dow: '일', label: '12/27(일)', sub: '귀국·반납', isOpenDay: false }
    ],
    quickPass: [
      { label: '출국·귀국 항공', value: '대한항공 KE051 (12/14 11:10 도착) · KE052 (12/27 14:25 출발)' },
      { label: '숙소 (13박 동일)', value: 'Aston Waikiki Sunset 2510호 (체크인 16:00 / 아웃 11:00)', copy: '229 Paoakalani Ave, Honolulu, HI 96815', sub: '프런트: (808) 922-0511 · 무료 셀프 주차(높이 6ft 이하) · 룸키로 비숍 박물관 무료' },
      { label: '렌터카 (Hertz Gold+)', value: 'Midsize SUV · 12/14 12:30 픽업 – 12/27 11:00 반납', copy: '300 Rodgers Blvd, Honolulu, HI 96819', sub: '배우자 무료 추가 운전자 · 반납 유예 29분' },
      { label: '12/20 거북이 스노클링', value: '블루오션 1부 · 07:30 숙소 앞 도로변 대기 (예약자 오세규 4명)' },
      { label: '12/21 다이아몬드 헤드', value: '08:00–10:00 입장+주차 예약 완료 (07:35 숙소 출발)' },
      { label: '12/22 폴리네시안 문화센터', value: '확인번호 1061995 (게이트웨이 뷔페 + HĀ 쇼 + 한국인 가이드)', sub: '연아(만 2세) 무료입장 증빙용 여권 원본 필수' },
      { label: '12/23 씨라이프 파크', value: '돌핀 알로하 10:30 (4인 완료 · 주차 $18+세금 카드만 가능)' }
    ],
    events: [
      {
        id: 'd14-1', date: '12/14', start: '11:10', end: '12:20', time: '11:10',
        title: 'KE051 호놀룰루 도착', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '호놀룰루 국제공항 (HNL)', booking: '대한항공 확정',
        mapUrl: M + 'Daniel+K.+Inouye+International+Airport+Honolulu',
        points: [
          '인천 12/14(월) 22:20(KST) 출발 → 호놀룰루 12/14(월) 11:10(HST) 도착',
          '수하물 수취대 26·31번 맞은편 횡단보도(또는 파란/흰 연석 무료 셔틀)로 CONRAC 이동'
        ],
        bring: ['4인 여권·ESTA 승인서', '세관 신고용 한국 식품(육류 성분 금지)']
      },
      {
        id: 'd14-2', date: '12/14', start: '12:30', end: '15:30', time: '12:30',
        title: 'Hertz 픽업·장보기', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '300 Rodgers Blvd (CONRAC)', booking: 'Midsize SUV · Gold+',
        mapUrl: M + '300+Rodgers+Blvd+Honolulu+HI+96819',
        jumpTab: { tab: 'driving', sub: 'hertz', label: 'Hertz 픽업·주유 가이드 보기' },
        points: [
          'Gold Board/Booth에서 배정 스톨 확인 (첫 대여·해외면허는 대면 확인 가능)',
          '배우자(서윤경) 무료 추가 운전자 적용 (본인 카드·면허 지참)',
          '16:00 체크인 전 코스트코 이윌레이점·월마트에서 스테이크·생수·과일 장보기 최적'
        ],
        bring: ['한국 면허증 + 국제운전면허증 + 여권 + 본인 카드', '만 2세 카시트 / 만 5세 부스터 확인'],
        warn: ['숙소 주차장 높이 제한 6ft(약 183cm) 확인', '마트 주차 시 차 안에 캐리어·가방 절대 노출 금지']
      },
      {
        id: 'd14-3', date: '12/14', start: '16:00', end: '17:50', time: '16:00',
        title: 'Aston Sunset 체크인', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '229 Paoakalani Ave (2510호)', booking: '13박 동일 객실 (풀키친)',
        img: W + 'Kuhio_Beach_Park.jpg?width=640',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        jumpTab: { tab: 'hotel', sub: 'phrases', label: '체크인·주차 영어카드 열기' },
        points: [
          '12/14–12/27 방 이동 없음 (리노베이션 오션뷰 1-Bedroom)',
          '무료 셀프 주차(2026.09.01부터 전환) — 주차 게이트 카드 수령',
          '냉장·냉동 식재료 먼저 정리 후 짐 풀기'
        ],
        tips: ['체크인 시 Pack \'n Play(아기침대)·전기포트 함께 요청', '5층 Sunset Mini Mart 매일 08:00–20:00 운영']
      },
      {
        id: 'd14-4', date: '12/14', start: '18:00', end: '20:30', time: '18:00–20:30',
        title: '첫날 저녁·휴식', type: 'open', whoLabel: '온 가족 4인',
        place: '숙소 2510호 / 와이키키', booking: '자유 일정',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        jumpTab: { tab: 'dining', area: '와이키키·카파훌루', label: '와이키키 가족 식당 보기' },
        points: ['비행 직후라 숙소 풀키친 조리 또는 도보권 마루가메 우동·레인보우 드라이브인 포장 추천', '현지 시각 20–21시 취침으로 시차 적응']
      },
      ...['12/15', '12/16', '12/17', '12/18'].flatMap((d) => {
        const list = [
          {
            id: `${d}-dad`, date: d, start: '08:30', end: '17:30', time: '08:30–17:30',
            title: '아빠: IEEE CDC', type: 'dad', whoLabel: '아빠 (오세규)',
            place: 'Hilton Hawaiian Village', booking: 'IEEE CDC 2026 확정',
            img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
            mapUrl: M + '2005+Kalia+Road+Honolulu+HI+96815',
            points: ['공식 기술 세션 08:30–17:30 (점심 12:00–13:30)', '저녁 학회 행사 불참, 18:10 전후 숙소 귀가'],
            tips: ['엄마+아이들이 힐튼 라군으로 오면 점심·종료 후 합류하기 최고 동선']
          },
          {
            id: `${d}-mom`, date: d, start: '10:00', end: '16:30', time: '10:00–16:30',
            title: '엄마+아이 휴양·쇼핑', type: 'open', whoLabel: '엄마 + 연석(5세)·연아(2세)',
            place: '해변 · 숙소 수영장 · 쇼핑몰', booking: '자유 일정',
            img: W + 'Kuhio_Beach_Park.jpg?width=640',
            mapUrl: M + 'Kuhio+Beach+Park+Waikiki',
            jumpTab: { tab: 'shopping', label: '쇼핑몰·득템 가이드 보기' },
            points: [
              '해변·수영장: 숙소 6층 수영장, 쿠히오 비치 방파제(파도 잔잔), 힐튼 듀크 카하나모쿠 라군',
              '쇼핑몰: 알라모아나 센터, 인터내셔널 마켓플레이스, 로열 하와이안 센터, 타깃·월마트',
              '주요 가족 관광 코스는 학회 끝난 12/19–12/26 4인 완전체 일정에 집중 배치'
            ]
          }
        ];
        if (d === '12/18') {
          list.push({
            id: 'd18-fw', date: '12/18', start: '19:00', end: '20:30', time: '19:45',
            title: '힐튼 불꽃놀이', type: 'event', whoLabel: '온 가족 4인',
            place: 'Hilton Hawaiian Village 비치', booking: '무료 관람 (금요일)',
            img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
            mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
            points: ['학회 마지막 날 밤 19:45 와이키키 해변 무료 불꽃놀이', '17:30 학회 종료 후 힐튼에서 합류해 저녁 후 관람 최적'],
            tips: ['Steak Shack(2161 Kalia Rd) 포장 후 19:20경 해변 자리 잡기 추천']
          });
        } else {
          list.push({
            id: `${d}-eve`, date: d, start: '18:30', end: '20:30', time: '18:30–20:30',
            title: '가족 저녁·야경 산책', type: 'open', whoLabel: '온 가족 4인',
            place: '숙소 6층 BBQ / 시청 야경', booking: '자유 일정',
            mapUrl: M + 'Honolulu+Hale+Honolulu+HI',
            jumpTab: { tab: 'dining', area: '와이키키·카파훌루', label: '저녁 추천 식당 보기' },
            points: [
              '숙소 6층 무료 가스 바베큐 그릴에서 코스트코 스테이크 조리',
              '12/15–17 중 하루 저녁 산책으로 Honolulu City Lights(호놀룰루 시청, 18:00 점등, 차 12분) 방문 추천'
            ]
          });
        }
        return list;
      }),
      {
        id: 'd19-1', date: '12/19', start: '09:00', end: '11:15', time: '09:00–11:15',
        title: '돌 플랜테이션 (기차)', type: 'recommended', whoLabel: '온 가족 4인',
        place: '64-1550 Kamehameha Hwy (차 35–40분)', booking: '추천 일정 · 현장 발권',
        img: W + 'Dole_Pineapple_Plantation%2C_Oahu%2C_Hawaii%2C_USA1.jpg?width=640',
        mapUrl: M + 'Dole+Plantation+Wahiawa+HI',
        jumpTab: { tab: 'explore', sub: 'familyCourses', label: '가족 코스 상세 보기' },
        points: [
          '09:00 숙소 출발 → 09:30 개장 맞춰 입장 (사전 예약 없음, 현장 선착순 발권)',
          '파인애플 익스프레스 기차 20분(성인 $15 / 만 4–12세 $12.85 / 만 3세 이하 무료) + 돌휩 아이스크림'
        ],
        tips: ['방문자 센터 입장 무료 · 4인 완전체 첫날 체력 최상일 때 노스쇼어 길목으로 묶기 최적']
      },
      {
        id: 'd19-2', date: '12/19', start: '11:30', end: '13:30', time: '11:30–13:30',
        title: '와이메아 밸리 폭포', type: 'recommended', whoLabel: '온 가족 4인',
        place: '59-864 Kamehameha Hwy (차 20분)', booking: '추천 일정 · 현장 발권',
        img: W + 'Waimea_Falls,_Oahu.jpg?width=640',
        mapUrl: M + 'Waimea+Valley+Haleiwa+HI',
        points: [
          '12/1–30 매일 09:00–16:00 운영 (성인 $26 / 만 5세 $18 / 만 2세 무료)',
          '완전 포장길이라 유모차로 폭포까지 편안하게 산책 가능 (셔틀 별도 유료)'
        ],
        tips: ['체력이 부족하면 와이메아 밸리는 생략하고 바로 할레이바 타운 점심·여유 산책으로 전환 가능']
      },
      {
        id: 'd19-3', date: '12/19', start: '13:45', end: '16:15', time: '13:45–16:15',
        title: '할레이바 점심·복귀', type: 'recommended', whoLabel: '온 가족 4인',
        place: '할레이바 타운 → 숙소', booking: '추천 일정',
        img: W + 'Matsumoto_Shave_Ice_(4571070822).jpg?width=640',
        mapUrl: M + 'Haleiwa+Town+Oahu+HI',
        jumpTab: { tab: 'dining', area: '노스쇼어·PCC 방면', label: '노스쇼어 맛집 보기' },
        points: [
          '지오바니 새우트럭·마츠모토 쉐이브아이스·쿠아아이나 버거 중 선택',
          '15:00 전후 출발해 16:00–16:30 숙소 복귀 (내일 07:25 거북이 스노클링 대비 일찍 취침!)'
        ],
        warn: ['12월 노스쇼어 해변은 겨울 큰 파도 시즌 → 아이들 입수 금지, 먼 거리에서 구경만!']
      },
      {
        id: 'd20-1', date: '12/20', start: '07:25', end: '12:00', time: '07:25–12:00',
        title: '거북이 스노클링', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '숙소 앞 도로변 픽업 (07:30)', booking: '블루오션 1부 · 확정',
        img: W + 'Chelonia_mydas_swimming,_Hawaii.jpg?width=640',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        points: [
          '07:30 숙소 앞 도로변 대기 (바우처 불필요, 예약자 성함 오세규 전달)',
          '터틀 캐니언 거북이 스노클링 + 해양 5종 + 컵라면·머핀 간식 포함, 약 12:00 복귀'
        ],
        bring: ['수영복 미리 착용 + 여벌 옷', 'Reef-Safe 선크림, 비치타월, 방수팩, 판초 타월(보트 바람 대비)']
      },
      {
        id: 'd20-2', date: '12/20', start: '12:30', end: '14:30', time: '12:30–14:30',
        title: '점심·낮잠 회복', type: 'open', whoLabel: '온 가족 4인',
        place: '숙소 2510호 / 카파훌루', booking: '자유 휴식',
        img: W + 'Leonard%27s_malasadas.jpg?width=640',
        mapUrl: M + '933+Kapahulu+Ave+Honolulu+HI+96816',
        jumpTab: { tab: 'dining', area: '와이키키·카파훌루', label: '카파훌루 맛집 보기' },
        points: ['오전 물놀이·이른 기상 피로 회복 (숙소 낮잠 + 카파훌루 레오나즈 말라사다·레인보우 드라이브인)']
      },
      {
        id: 'd20-3', date: '12/20', start: '14:45', end: '16:45', time: '14:45–16:45',
        title: '동물원 또는 아쿠아리움', type: 'recommended', whoLabel: '온 가족 4인',
        place: '숙소 도보 7분 / 16분', booking: '추천 (체력 여유 시)',
        img: W + 'Honolulu_Zoo.jpg?width=640',
        mapUrl: M + 'Honolulu+Zoo+Waikiki',
        jumpTab: { tab: 'explore', sub: 'familyCourses', label: '동물원·아쿠아리움 상세 보기' },
        points: [
          '컨디션 좋을 때만 도보권 1곳 선택 (피곤하면 숙소 수영장으로 완전 휴식)',
          '호놀룰루 동물원: 도보 7분, 최종 입장 15:00(16:00 마감), 성인 $21 / 만 3–12세 $13 / 만 2세 무료',
          '와이키키 아쿠아리움: 도보 16분(차 5분), 최종 입장 16:30(17:00 마감), 성인 $12 / 만 4–12세 $5 / 만 3세 이하 무료'
        ]
      },
      {
        id: 'd21-1', date: '12/21', start: '07:35', end: '10:15', time: '07:35–10:15',
        title: '다이아몬드 헤드', type: 'confirmed', whoLabel: '온 가족 4인',
        place: 'Diamond Head State Monument', booking: '08:00–10:00 예약 확정',
        img: W + 'Diamond_Head_Volcanic_Cone,_Honolulu_(503263)_(17246211086).jpg?width=640',
        mapUrl: M + 'Diamond+Head+State+Monument+Honolulu',
        points: ['07:35 숙소 출발 → 07:45 도착 (입장+주차 완료, 연아 무료)', '왕복 약 1.6마일 오르막 트레일, 10:15 하산 예정'],
        bring: ['운동화, 모자, 선크림, 시원한 물 넉넉히, 아기띠'],
        warn: ['예약 시작 30분 경과 시 입장 거절 — 08:00 전 도착 필수', '주차장 차 안에 가방·귀중품 절대 방치 금지']
      },
      {
        id: 'd21-2', date: '12/21', start: '10:30', end: '12:30', time: '10:30–12:30',
        title: '몬사라트 브런치·이동', type: 'recommended', whoLabel: '온 가족 4인',
        place: '몬사라트 거리 → 카네오헤', booking: '추천 일정',
        mapUrl: M + 'Monsarrat+Ave+Honolulu+HI',
        jumpTab: { tab: 'dining', area: '다이아몬드헤드·동부', label: '몬사라트·동부 맛집 보기' },
        points: ['하산 직후 몬사라트 거리(파이오니어 살룬, 다이아몬드 헤드 마켓 스콘) 브런치 후 동부로 이동']
      },
      {
        id: 'd21-3', date: '12/21', start: '13:00', end: '14:20', time: '13:00–14:20',
        title: '호오말루히아 식물원', type: 'recommended', whoLabel: '온 가족 4인',
        place: '45-680 Luluku Rd, Kaneohe (차 30분)', booking: '추천 일정 · 무료',
        img: W + 'Ho%27omaluhia_Botanical_Garden.jpg?width=640',
        mapUrl: M + 'Hoomaluhia+Botanical+Garden+Kaneohe+HI',
        points: [
          '09:00–16:00 운영 (차량 최종 진입 15:30 · 매주 목요일·12/25 휴무라 월요일 방문 최적!)',
          '무료 드라이브스루 코스라 등산 직후 아이들 다리 부담 없이 코올라우 산맥 절경 감상'
        ]
      },
      {
        id: 'd21-4', date: '12/21', start: '14:30', end: '16:15', time: '14:30–16:15',
        title: '뵤도인 사원 (잉어)', type: 'recommended', whoLabel: '온 가족 4인',
        place: '47-200 Kahekili Hwy (식물원서 10분)', booking: '추천 일정 · 카드 전용',
        img: W + 'Byodo-In_Temple_Oahu_Hawaii.jpg?width=640',
        mapUrl: M + 'Byodo-In+Temple+Kaneohe+HI',
        points: [
          '매일 08:30–16:30 운영 (최종 입장 16:15 · 12/24은 12:00 조기 마감)',
          '평지 연못 산책 + 잉어 먹이주기 + 타종 체험으로 만 5세·2세 모두 만족'
        ],
        warn: ['성인 $10 / 만 2–12세 $6 / 주차 $6 — 현장 카드 결제만 가능(현금 불가)']
      },
      {
        id: 'd22-0', date: '12/22', start: '07:00', end: '07:50', time: '07:00 땡!',
        title: '★ 하나우마 베이 예약', type: 'recommended', whoLabel: '아빠·엄마 (휴대폰 2대)',
        place: '숙소 2510호 (온라인 예약)', booking: '12/24 방문분 2일 전 오픈',
        mapUrl: M + 'Hanauma+Bay+Nature+Preserve+HI',
        points: [
          '12/24(목) 오전 08:00–08:30 슬롯 목표! 07:00 HST 정각 공식 사이트(web5.hnl.info) 접속',
          '성인 $25(+수수료 2.35%) · 만 12세 이하 무료지만 자녀 2명도 반드시 예약 인원에 포함!'
        ],
        warn: ['실패 시 12/24(목) 07:00에 12/26(토) 오전으로 2차 재도전 (일정 맞교환 가능)']
      },
      {
        id: 'd22-1', date: '12/22', start: '08:15', end: '10:35', time: '10:45 출발',
        title: '아침·PCC 출발 준비', type: 'open', whoLabel: '온 가족 4인',
        place: '숙소 2510호', booking: '10:45 자차 출발',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        points: ['아침 식사 후 10:45 자차 출발 (Laie까지 60–90분)', '가는 길 카후쿠 지오바니 새우트럭 경유 가능'],
        bring: ['연아 실물 여권(만 2세 무료 증빙 필수!)', '사진 ID + 결제 카드 + 확인번호 1061995', '저녁 쇼 대비 얇은 겉옷·모기기피제']
      },
      {
        id: 'd22-2', date: '12/22', start: '10:45', end: '16:30', time: '10:45–16:30',
        title: '폴리네시안 문화센터', type: 'confirmed', whoLabel: '온 가족 4인 (연아 무료)',
        place: '55-370 Kamehameha Hwy, Laie', booking: '확인번호 1061995 · 확정',
        mapUrl: M + 'Polynesian+Cultural+Center+Laie+HI',
        points: ['12:00 개장 → 12:30 한국인 그룹 가이드 → 13:00 Huki 카누 쇼', '16:30까지 폴리네시아 각 섬 마을 체험'],
        tips: ['체크인 카운터에서 한국인 가이드 집합 장소를 바로 확인하세요']
      },
      {
        id: 'd22-3', date: '12/22', start: '16:30', end: '21:00', time: '16:30–22:00',
        title: '뷔페 + HĀ 저녁 쇼', type: 'confirmed', whoLabel: '온 가족 4인',
        place: 'PCC 뷔페·극장 → 숙소', booking: '게이트웨이 뷔페 + HĀ 쇼',
        mapUrl: M + 'Polynesian+Cultural+Center+Laie+HI',
        points: ['16:30–18:30 뷔페 → 18:45 극장 입장 → 19:15–20:35 공연 → 약 22:00 숙소 복귀'],
        warn: ['연아는 만 2세 무료 무릎 좌석 · 야간 공연 대비 얇은 담요/겉옷 지참']
      },
      {
        id: 'd23-1', date: '12/23', start: '09:15', end: '14:15', time: '09:15–14:15',
        title: '씨라이프 파크', type: 'confirmed', whoLabel: '온 가족 4인',
        place: 'Sea Life Park (Waimanalo)', booking: '돌핀 알로하 10:30 · 확정',
        mapUrl: M + '41-202+Kalanianaole+Hwy+Waimanalo+HI',
        points: ['09:15 출발 → 10:00 개장 → 10:30 돌핀 알로하(육상 20분) → 11:00 펭귄 → 11:30 몽크물범 → 12:15 라군쇼', '점심은 파크 내 구매 (외부 음식은 영유아/식이 필요 시만 허용)'],
        warn: ['주차비 $18+세금(카드 결제만 가능)', '예약 확인 메일의 체크인 마감 시각 사전 재확인']
      },
      {
        id: 'd23-2', date: '12/23', start: '14:30', end: '18:30', time: '14:30–18:30',
        title: '성탄 장보기 (필수)', type: 'recommended', whoLabel: '온 가족 4인',
        place: '코스트코 / 월마트 / 타겟', booking: '12/24–25 대비 필수',
        mapUrl: M + 'Walmart+Honolulu+Keeauamoku',
        points: [
          '12/25(금) 코스트코·월마트·타겟·푸드랜드 전면 휴무, 12/24 조기 마감(코스트코 17시·월마트 18시)',
          '24–25일 이틀 치 BBQ 스테이크·카일루아 피크닉 도시락·아침 식재료·생수 오늘 반드시 확보'
        ]
      },
      {
        id: 'd24-1', date: '12/24', start: '08:00', end: '12:15', time: '08:00–12:15',
        title: '★ 하나우마 베이', type: 'recommended', whoLabel: '온 가족 4인 (와이프 위시)',
        place: '100 Hanauma Bay Rd (차 25분)', booking: '추천 핵심 · 12/22 07:00 예약',
        img: W + 'Hanauma_Bay_Oahu_Hawaii.jpg?width=640',
        mapUrl: M + 'Hanauma+Bay+Nature+Preserve+HI',
        jumpTab: { tab: 'explore', sub: 'familyCourses', label: '하나우마 베이 상세 보기' },
        points: [
          '12/24(목) 정상 운영! 12/20 거북이 스노클링과 4일 간격이라 물놀이 피로 분산 최적',
          '상부–해변 왕복 무료 트램 포함(유모차 접어 탑승), 얕은 해변 열대어 관찰 + 부부 교대 스노클링',
          '만약 12/24 예약 실패 시: 이날은 도보권 동물원+아쿠아리움으로 쉬고, 07:00에 12/26(토) 재도전!'
        ],
        bring: ['주차비 $3 현금(카드 불가!)', '수영복·래쉬가드·Reef-Safe 선크림·비치타월·소형 쿨러 간식'],
        warn: ['주차장 약 300대 한정(09:00 전후 만차) → 08:00–08:30 입장 슬롯 권장', '9분 해양보호 교육 영상 시청 필수']
      },
      {
        id: 'd24-2', date: '12/24', start: '12:30', end: '16:30', time: '12:30–16:30',
        title: '낮잠 회복 · 아쿠아리움', type: 'open', whoLabel: '온 가족 4인',
        place: '숙소 2510호 / 도보권', booking: '자유 휴식 (선택)',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        points: [
          '오전 물놀이 후 숙소 샤워·점심·충분한 낮잠 (PCC·씨라이프 누적 피로 해소)',
          '컨디션 남으면 도보 16분 와이키키 아쿠아리움(12/24 정상 운영, 최종 입장 16:30) 가볍게 방문'
        ],
        warn: ['12/24 휴관: 비숍 박물관 · 칠드런스 디스커버리 · 호오말루히아 식물원(목 휴무)']
      },
      {
        id: 'd24-3', date: '12/24', start: '17:30', end: '20:30', time: '17:30–20:30',
        title: '이브 BBQ · City Lights', type: 'recommended', whoLabel: '온 가족 4인',
        place: 'Aston 6층 BBQ / 호놀룰루 시청', booking: '추천 · 성탄 이브',
        mapUrl: M + 'Honolulu+Hale+Honolulu+HI',
        points: [
          '전날 코스트코에서 장본 스테이크로 Aston 6층 무료 BBQ 그릴 성탄 이브 만찬',
          '식사 후 차 12분 거리 Honolulu City Lights 야외 조명·트리 구경 (22:00까지)'
        ]
      },
      {
        id: 'd25-1', date: '12/25', start: '08:30', end: '10:45', time: '08:30–10:45',
        title: '마카푸우 등대 트레일', type: 'recommended', whoLabel: '온 가족 4인',
        place: 'Makapu\'u Point (차 25–30분)', booking: '추천 · 365일 무료',
        img: W + 'Makapu%27u_Lighthouse_from_hiking_trail.JPG?width=640',
        mapUrl: M + 'Makapuu+Point+Lighthouse+Trail+HI',
        points: [
          '크리스마스 정상 개방 무료 코스! 완전 포장길이라 유모차로 왕복 가능',
          '12월은 혹등고래 관찰 시즌 — 전망대 망원경으로 고래와 동남부 해안 절경 감상'
        ],
        tips: ['그늘이 거의 없고 햇볕·바람이 강하므로 반드시 오전에 방문 · 모자·물 필수']
      },
      {
        id: 'd25-2', date: '12/25', start: '11:00', end: '15:30', time: '11:00–15:30',
        title: '카일루아 비치 피크닉', type: 'recommended', whoLabel: '온 가족 4인',
        place: 'Kailua Beach Park (마카푸우서 25분)', booking: '추천 · 365일 무료',
        img: W + 'Kailua_Beach_lifeguard_tower_at_sunset.jpg?width=640',
        mapUrl: M + 'Kailua+Beach+Park+HI',
        points: [
          '마카푸우에서 동부 해안 도로로 25분 직결, 파도 잔잔한 에메랄드 백사장 + 무료 샤워',
          '전날 장본 음식·과일로 크리스마스 해변 피크닉 후 16시 전 숙소 복귀·샤워'
        ],
        warn: ['성탄 연휴(10:00–15:00) 인근 주택가·라니카이 노상 주차 단속 주의 → 공원 공식 주차장 11시 전 진입!']
      },
      {
        id: 'd25-fw', date: '12/25', start: '19:00', end: '20:30', time: '19:45',
        title: '성탄 힐튼 불꽃놀이', type: 'event', whoLabel: '온 가족 4인',
        place: 'Hilton Hawaiian Village 비치', booking: '무료 관람 (크리스마스)',
        img: W + 'Duke_Kahanamoku_Lagoon_in_Waikiki_%2821987935366%29.jpg?width=640',
        mapUrl: M + 'Duke+Kahanamoku+Lagoon+Honolulu',
        points: ['크리스마스 당일 밤 19:45 와이키키 해변 무료 불꽃놀이'],
        tips: ['성탄절 밤이라 인파가 많으므로 19:15경 미리 해변 자리 잡기 추천']
      },
      {
        id: 'd26-1', date: '12/26', start: '09:00', end: '11:45', time: '09:00–11:45',
        title: '쿠알로아 랜치 (버스)', type: 'recommended', whoLabel: '온 가족 4인',
        place: '49-560 Kamehameha Hwy (차 45–50분)', booking: '추천 · 사전 예약 필수!',
        img: W + '2021-10-06_10_27_00_The_Kualoa_Ranch_main_entrance_on_Oahu%2C_Hawaii.jpg?width=640',
        mapUrl: M + 'Kualoa+Ranch+Kaneohe+HI',
        jumpTab: { tab: 'explore', sub: 'familyCourses', label: '쿠알로아 랜치 상세 보기' },
        points: [
          'Movie Sites & Ranch Tour (90분 전 연령 버스 투어, 공식 영유아 동반 가능)',
          '성인 $59.95 / 만 3–12세 $39.95 / 만 2세 무료 — 쥬라기 공원 촬영지로 5세 아들 반응 최상'
        ],
        warn: ['12월 성수기 매진이 빠르므로 출발 전 사전 예약 필수! (48시간 전 취소 전액 환불)']
      },
      {
        id: 'd26-2', date: '12/26', start: '12:30', end: '15:30', time: '12:30–15:30',
        title: '비숍 박물관 (룸키 무료)', type: 'recommended', whoLabel: '온 가족 4인',
        place: '1525 Bernice St (H-3 경유 30분)', booking: '추천 · 숙소 룸키 지참',
        img: W + 'Bishop_Museum_Hawaiian_Hall.jpg?width=640',
        mapUrl: M + 'Bishop+Museum+Honolulu+HI',
        points: [
          '쿠알로아에서 H-3 고속도로로 와이키키 돌아오는 길목(칼리히)에 바로 위치 (최적 동선!)',
          'Aston 룸키 제시 시 성인 1명 + 만 17세 미만 자녀 전원 무료 → 아빠 입장권 1장($33.95–38.95)만 카드 결제',
          '화산·공룡·천문관 등 실내 비중 높아 귀국 전날 체력 부담 최소'
        ],
        bring: ['Aston Waikiki Sunset 룸키 필수 지참', '신용카드 (현금 불가)']
      },
      {
        id: 'd26-3', date: '12/26', start: '16:00', end: '19:30', time: '16:00–19:30',
        title: '박싱데이 쇼핑·짐 정리', type: 'open', whoLabel: '온 가족 4인',
        place: '알라모아나 센터 / 숙소 2510호', booking: '자유 일정',
        mapUrl: M + 'Ala+Moana+Center+Honolulu',
        jumpTab: { tab: 'shopping', label: '쇼핑·선물 체크리스트 보기' },
        points: ['12/26 애프터 크리스마스 세일 마무리 쇼핑 (알라모아나 10:00–20:00)', '내일 09:30 체크아웃·반납 대비 캐리어 패킹 완료']
      },
      {
        id: 'd27-1', date: '12/27', start: '09:30', end: '11:15', time: '09:30–11:00',
        title: '체크아웃·주유·반납', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '숙소 → Texaco → HNL CONRAC', booking: 'Hertz 11:00 반납 · 확정',
        img: W + 'Gas-pump-Indiana-USA.jpg?width=640',
        mapUrl: M + '986+Valkenburgh+St+Honolulu+HI+96818',
        points: ['11:00 렌터카 반납(29분 유예)을 위해 09:30 숙소 출발 권장', '공항 직전 Texaco(986 Valkenburgh St)에서 Regular 87 Full 주유 후 반납'],
        bring: ['주차 게이트 카드 프런트 반납(보증금 환불)', '차량 실내·트렁크·카시트 누락 확인']
      },
      {
        id: 'd27-2', date: '12/27', start: '14:25', end: '16:00', time: '14:25',
        title: 'KE052 귀국 출발', type: 'confirmed', whoLabel: '온 가족 4인',
        place: '호놀룰루 국제공항 (HNL)', booking: '대한항공 확정',
        mapUrl: M + 'Daniel+K.+Inouye+International+Airport+Honolulu',
        points: ['CONRAC 1층 중앙 엘리베이터 부근에서 터미널행 무료 전기 셔틀 탑승', '인천 12/28(월) 20:20(KST) 도착']
      }
    ]
  };
})();