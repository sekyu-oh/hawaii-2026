(function () {
  const M = 'https:' + '//maps.google.com/?q=';
  window.SCHEDULE_DATA = {
    days: [
      { date: '12/14', label: '12/14(월)', sub: '도착·체크인', isOpenDay: false },
      { date: '12/15', label: '12/15(화)', sub: '학회 1일차', isOpenDay: false },
      { date: '12/16', label: '12/16(수)', sub: '학회 2일차', isOpenDay: false },
      { date: '12/17', label: '12/17(목)', sub: '학회 3일차', isOpenDay: false },
      { date: '12/18', label: '12/18(금)', sub: '학회 4일차', isOpenDay: false },
      { date: '12/19', label: '12/19(토)', sub: '종일 빈 날', isOpenDay: true },
      { date: '12/20', label: '12/20(일)', sub: '스노클링', isOpenDay: false },
      { date: '12/21', label: '12/21(월)', sub: '다이아몬드헤드', isOpenDay: false },
      { date: '12/22', label: '12/22(화)', sub: 'PCC·하쇼', isOpenDay: false },
      { date: '12/23', label: '12/23(수)', sub: '씨라이프', isOpenDay: false },
      { date: '12/24', label: '12/24(목)', sub: '이브·빈 날', isOpenDay: true },
      { date: '12/25', label: '12/25(금)', sub: '성탄절·빈 날', isOpenDay: true },
      { date: '12/26', label: '12/26(토)', sub: '종일 빈 날', isOpenDay: true },
      { date: '12/27', label: '12/27(일)', sub: '귀국·반납', isOpenDay: false }
    ],
    events: [
      {
        id: 'd14-1', date: '12/14', start: '11:10', end: '12:20', time: '11:10',
        title: 'KE051 호놀룰루 도착', who: 'all', type: 'confirmed',
        place: '호놀룰루 국제공항 (HNL)',
        mapUrl: M + 'Daniel+K.+Inouye+International+Airport+Honolulu',
        detail: '인천 12/14 22:20(KST) 출발 → 호놀룰루 12/14 11:10(HST) 도착. 수하물 수취대 26·31번 맞은편 횡단보도 또는 셔틀로 CONRAC 이동.'
      },
      {
        id: 'd14-2', date: '12/14', start: '12:30', end: '15:30', time: '12:30',
        title: 'Hertz 렌터카 픽업·장보기', who: 'all', type: 'confirmed',
        place: '300 Rodgers Blvd (HNL CONRAC)',
        mapUrl: M + '300+Rodgers+Blvd+Honolulu+HI+96819',
        detail: 'Gold Plus 회원: Gold Board/Booth 확인 후 Midsize SUV 픽업(배우자 무료 추가 운전자). 픽업 후 월마트/코스트코 장보기 권장.'
      },
      {
        id: 'd14-3', date: '12/14', start: '16:00', end: '17:50', time: '16:00',
        title: 'Aston Sunset 체크인', who: 'all', type: 'confirmed',
        place: '229 Paoakalani Ave (2510호)',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        detail: '12/14–12/27 13박 동일 객실(리노베이션 오션뷰 1BR 풀키친). 무료 셀프 주차(차량 높이 6ft 이하).'
      },
      {
        id: 'd14-4', date: '12/14', start: '18:00', end: '20:30', time: '18:00–20:30',
        title: '빈 시간 · 휴식·간단 식사', who: 'all', type: 'open',
        place: '숙소 인근 / 와이키키',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        detail: '장거리 비행 후 첫날 저녁. 숙소 풀키친 조리 또는 도보권 마루가메 우동·레인보우 드라이브인 포장 추천.'
      },
      ...['12/15', '12/16', '12/17', '12/18'].flatMap((d) => [
        {
          id: `${d}-dad`, date: d, start: '08:30', end: '17:30', time: '08:30–17:30',
          title: '아빠: IEEE CDC 2026', who: 'dad', type: 'dad',
          place: 'Hilton Hawaiian Village',
          mapUrl: M + '2005+Kalia+Road+Honolulu+HI+96815',
          detail: '공식 기술 세션(08:30–17:30) 참석. 저녁 학회 행사는 불참하고 18:10 전후 숙소 귀가.'
        },
        {
          id: `${d}-mom`, date: d, start: '10:00', end: '16:30', time: '10:00–16:30',
          title: '엄마+아이들: 빈 시간', who: 'family', type: 'open',
          place: '와이키키 동쪽·힐튼 주변',
          mapUrl: M + 'Honolulu+Zoo+Waikiki',
          detail: '호놀룰루 동물원(도보), 와이키키 아쿠아리움, 카피올라니 공원, 힐튼 라군, 숙소 6층 수영장 등 추천.'
        },
        {
          id: `${d}-eve`, date: d, start: d === '12/18' ? '19:00' : '18:30', end: '20:45',
          time: d === '12/18' ? '19:45' : '18:30–20:30',
          title: d === '12/18' ? '빈 시간 · 힐튼 불꽃놀이' : '빈 시간 · 가족 저녁',
          who: 'all', type: 'open',
          place: d === '12/18' ? '힐튼 하와이안 빌리지 비치' : '와이키키 · 숙소 6층 바베큐',
          mapUrl: d === '12/18' ? M + 'Duke+Kahanamoku+Lagoon+Honolulu' : M + '229+Paoakalani+Ave+Honolulu+HI+96815',
          detail: d === '12/18'
            ? '매주 금요일 19:45 힐튼 비치 불꽃놀이(무료). 학회 종료 후 합류해 Steak Shack 포장·야외 식사와 함께 관람하기 좋습니다.'
            : '숙소 6층 가스 바베큐 그릴이나 와이키키·카파훌루 가족 식당에서 저녁 식사.'
        }
      ]),
      {
        id: 'd19-all', date: '12/19', isAllDay: true, start: '09:00', end: '19:00', time: '종일 비어 있음',
        title: '빈 날 · 4인 가족 자유 일정', who: 'all', type: 'open',
        place: '오아후 섬 (KCC 마켓·쿠알로아 등)',
        mapUrl: M + 'KCC+Farmers+Market+Honolulu',
        detail: '토요일 오전 KCC 파머스 마켓 또는 쿠알로아 랜치(Movie Sites 투어, 만 2세 무료), 오후 알라모아나 센터 추천. (하나우마 베이는 12/17 07:00 예약 시도 가능)'
      },
      {
        id: 'd20-1', date: '12/20', start: '07:25', end: '12:00', time: '07:25–12:00',
        title: '거북이 스노클링 (1부)', who: 'all', type: 'confirmed',
        place: '숙소 앞 도로변 픽업 (07:30 대기)',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        detail: '4명 예약 완료(마이리얼트립). 기사에게 예약자 성함(오세규) 전달. 컵라면·머핀 제공. Reef-Safe 선크림·수건 지참.'
      },
      {
        id: 'd20-2', date: '12/20', start: '12:30', end: '19:30', time: '12:30 이후',
        title: '빈 시간 · 휴식·카파훌루', who: 'all', type: 'open',
        place: '숙소 휴식 / 카파훌루 거리',
        mapUrl: M + 'Rainbow+Drive-In+Kapahulu+Honolulu',
        detail: '오전 물놀이 후 숙소 휴식, 오후 카파훌루(레인보우 드라이브인) 또는 저녁 Honolulu City Lights 구경 추천.'
      },
      {
        id: 'd21-1', date: '12/21', start: '07:35', end: '10:15', time: '07:35–10:15',
        title: '다이아몬드 헤드 하이킹', who: 'all', type: 'confirmed',
        place: 'Diamond Head State Monument',
        mapUrl: M + 'Diamond+Head+State+Monument+Honolulu',
        detail: '08:00–10:00 입장+주차 예약 완료(연아 무료). 예약 시작 30분 경과 시 입장 불가이므로 07:35 숙소 출발 권장. 물·모자·운동화 필수.'
      },
      {
        id: 'd21-2', date: '12/21', start: '10:30', end: '19:30', time: '10:30 이후',
        title: '빈 시간 · 카할라·동부', who: 'all', type: 'open',
        place: '카할라 몰 / 카일루아',
        mapUrl: M + 'Kahala+Mall+Honolulu',
        detail: '하이킹 후 카할라 몰(Whole Foods) 또는 카일루아 비치 파크·타운 나들이 추천. (월요일이라 하나우마 베이는 휴무)'
      },
      {
        id: 'd22-1', date: '12/22', start: '07:30', end: '10:35', time: '10:45 이전',
        title: '빈 시간 · 출발 준비', who: 'all', type: 'open',
        place: '숙소 (10:45 자차 출발)',
        mapUrl: M + '229+Paoakalani+Ave+Honolulu+HI+96815',
        detail: '10:45 출발 전까지 아침 식사 및 만 2세 연아 여권·사진 ID·구매 카드·확인번호(1061995) 챙기기.'
      },
      {
        id: 'd22-2', date: '12/22', start: '10:45', end: '16:30', time: '10:45–16:30',
        title: '폴리네시안 문화센터 (PCC)', who: 'all', type: 'confirmed',
        place: '55-370 Kamehameha Hwy, Laie',
        mapUrl: M + 'Polynesian+Cultural+Center+Laie+HI',
        detail: '확인번호 1061995(한국인 그룹 가이드 포함). 12:00 개장, 13:00 Huki 카누 쇼. 연아(만 2세) 무료입장 확정 — 여권 필수 지참.'
      },
      {
        id: 'd22-3', date: '12/22', start: '16:30', end: '21:00', time: '16:30–22:00',
        title: '게이트웨이 뷔페 + HĀ 쇼', who: 'all', type: 'confirmed',
        place: 'PCC 내 뷔페 · 극장 → 숙소 복귀',
        mapUrl: M + 'Polynesian+Cultural+Center+Laie+HI',
        detail: '16:30–18:30 뷔페 → 18:45 극장 입장(공연 19:15–20:35) → 약 22:00 숙소 복귀. 연아 무릎 좌석 확정.'
      },
      {
        id: 'd23-1', date: '12/23', start: '09:15', end: '14:15', time: '09:15–14:15',
        title: '씨라이프 파크 (10:30)', who: 'all', type: 'confirmed',
        place: 'Sea Life Park (Waimanalo)',
        mapUrl: M + '41-202+Kalanianaole+Hwy+Waimanalo+HI',
        detail: '4인 예약 완료(주차 $18+세금 카드만 가능). 10:30 육상 돌고래 체험(20분), 11:00 펭귄, 11:30 몽크바다표범, 12:15 라군쇼.'
      },
      {
        id: 'd23-2', date: '12/23', start: '14:30', end: '19:30', time: '14:30 이후',
        title: '빈 시간 · 성탄 장보기 필수', who: 'all', type: 'open',
        place: '카일루아 타겟/푸드랜드 또는 월마트',
        mapUrl: M + 'Walmart+Honolulu+Keeauamoku',
        detail: '중요! 12/25(금) 코스트코·월마트·타겟·푸드랜드 전면 휴무, 12/24 조기 마감. 12/23 오후에 24–25일분 식재료·간식을 꼭 확보하세요.'
      },
      {
        id: 'd24-all', date: '12/24', isAllDay: true, start: '09:00', end: '19:00', time: '종일 (조기 마감)',
        title: '빈 날 · 크리스마스 이브', who: 'all', type: 'open',
        place: '알라모아나 산타(마지막 날) · 바베큐',
        mapUrl: M + 'Ala+Moana+Center+Honolulu',
        detail: '코스트코(17:00)·월마트(18:00) 등 대부분 조기 마감. 오전 외출 후 저녁은 숙소 6층 바베큐나 사전 예약 식당 추천.'
      },
      {
        id: 'd25-all', date: '12/25', isAllDay: true, start: '09:00', end: '20:30', time: '종일 (대부분 휴무)',
        title: '빈 날 · 크리스마스 휴식', who: 'all', type: 'open',
        place: '와이키키 비치 · 공원 · 힐튼 불꽃',
        mapUrl: M + 'Kapiolani+Park+Honolulu',
        detail: '주요 마트·쇼핑몰·하나우마 베이 휴무. 와이키키 비치·공원 피크닉, 호텔 수영장·바베큐, 저녁 19:45 힐튼 금요일 불꽃놀이 추천.'
      },
      {
        id: 'd26-all', date: '12/26', isAllDay: true, start: '09:00', end: '19:00', time: '종일 비어 있음',
        title: '빈 날 · 노스쇼어·쇼핑', who: 'all', type: 'open',
        place: '할레이바 타운 · 알라모아나',
        mapUrl: M + 'Haleiwa+Town+Oahu+HI',
        detail: '오전 노스쇼어(지오바니 새우트럭, 쉐이브 아이스, 거북이 해변) 또는 박싱데이 쇼핑, 저녁 짐 정리.'
      },
      {
        id: 'd27-1', date: '12/27', start: '09:30', end: '11:15', time: '09:30–11:00',
        title: '체크아웃·주유·반납', who: 'all', type: 'confirmed',
        place: 'Aston Sunset → Texaco → HNL CONRAC',
        mapUrl: M + '986+Valkenburgh+St+Honolulu+HI+96818',
        detail: '공식 체크아웃 11:00이나 렌터카 11:00 반납(29분 유예) 위해 09:30 출발 권장. 공항 직전 Texaco(986 Valkenburgh St)에서 Full 주유 후 반납.'
      },
      {
        id: 'd27-2', date: '12/27', start: '14:25', end: '16:00', time: '14:25',
        title: 'KE052 호놀룰루 출발', who: 'all', type: 'confirmed',
        place: '호놀룰루 국제공항 (HNL)',
        mapUrl: M + 'Daniel+K.+Inouye+International+Airport+Honolulu',
        detail: '인천 도착 12/28(월) 20:20(KST). CONRAC 1층 엘리베이터 부근에서 터미널 셔틀 탑승.'
      }
    ]
  };
})();
