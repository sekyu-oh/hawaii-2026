(function () {
  window.GUIDEBOOK_DATA = {
    meta: {
      note: '2026년 12월 기준 실제 공식 상품 일정표·서점 목차·해외 가이드북 웹 원문을 2단계 교차검증해 수록했습니다. 웹에 비공개된 책 본문 세부 일차는 추정하지 않고 미공개로 명시했습니다.'
    },

    /* ① 국내 패키지·일일투어 (10개 개별 세로 타임라인 + 2026 선택관광 검증 요금표) */
    domesticPkg: {
      summaryBox: {"title": "국내 패키지 · 일일투어 종합 요약", "badges": ["4박 6일: 2일관광+2일자유", "5박 7일: 2일관광+3일자유", "반시계 순환 표준"], "table": {"headers": ["지역", "핵심 (주요 하차)", "사소한 경유 · 차창"], "rows": [["시내", ["카카아코 벽화거리", "카메하메하 동상"], ["차이나타운 하와이극장", "주정부청사·주지사 관저", "이올라니 궁전(차창)", "알로하 타워", "알라모아나 비치파크", "탄탈루스 전망대(일부)"]], ["동남\n72번", ["다이아몬드헤드 전망대\n(등반 X)", "할로나 블로우홀"], ["카할라 고급주택가", "한국지도마을", "하나우마베이(차창)", "라나이 룩아웃", "할로나 비치코브", "샌디비치 · 마카푸우", "코코마리나(말라사다)"]], ["동북부", ["중국인 모자섬", "카후쿠 새우트럭", "쿠알로아 랜치(일부)", "PCC(일부·옵션)"], ["와이마날로 비치", "카네오헤 베이", "마카다미아 넛 농장\n(15–20분 시식)", "PCC 마켓플레이스"]], ["북부", ["할레이바 올드타운"], ["선셋 비치", "푸푸케아 비치", "와이메아 비치(드라이브)", "라니아케아 거북이 비치", "할레이바 비치"]], ["중·서부", ["돌 플랜테이션", "와이켈레 아울렛\n(1–2시간)"], ["와이키키 핑크 트롤리", "허니문 스트릿 스냅"]]]}, "flowTitle": "일반적인 국내 패키지 · 섬일주 순서 (반시계)", "flow": ["1. 호놀룰루 시내", "2. 동남 72번 해안", "3. 동북부·카후쿠", "4. 북부 노스쇼어", "5. 중부 돌 농장", "6. 와이켈레 아울렛", "7. 와이키키 복귀"], "metrics": [{"k": "터틀 스노클링", "v": "$130–$160"}, {"k": "쿠알로아 성인", "v": "$135–$235"}, {"k": "디너크루즈", "v": "$145–$260"}, {"k": "이웃섬 1일", "v": "$450 (+팁 $10)"}]},
      intro: '국내 대형사·세미패키지는 1–2일차 핵심 관광(시내 + 동부·북부 섬일주) 후 잔여일 자유·선택관광 구조가 주류입니다. 각 카드를 눌러 세로 타임라인과 하차/차창 구분을 확인하세요.',
      items: [
        {
          id: 'dp-hana',
          title: '하나투어 2일관광 (4박 6일–5박 7일)',
          tag: '대형사 세미팩',
          meta: '2일 관광 + 2–3일 자유 · 노팁/노쇼핑(하나팩 2.0)',
          summary: 'Day 1 시내·카카아코 → Day 2 동부해안·쿠알로아·할레이바·돌·와이켈레 → Day 3–5 자유',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '호놀룰루 시내관광 + 웰컴 중식', badge: 'stop', desc: '이올라니 궁전 · 카메하메하 동상 · 카카아코 벽화거리 + 울프강 스테이크 또는 로코모코' },
            { time: 'Day 2 오전', zone: '동남 72번', place: '오아후 동부 해안 드라이브', badge: 'stop', desc: '마카푸우 포인트 · 할로나 블로우홀 등 남동부 해안 핵심 경유' },
            { time: 'Day 2 중반', zone: '동부·북부', place: '쿠알로아 랜치 무비사이트 · 갈릭새우 · 할레이바', badge: 'stop', desc: '쿠알로아 무비사이트 포함, 북부 갈릭새우 중식 후 할레이바 타운' },
            { time: 'Day 2 오후', zone: '중·서부', place: '돌 플랜테이션 · 와이켈레 프리미엄 아울렛', badge: 'stop', desc: '파인애플 농장 경유 후 와이켈레 자유쇼핑 후 숙소 복귀' },
            { time: 'Day 3–5', zone: '자유·옵션', place: '전일 자유일정 (4박 2일 / 5박 3일)', badge: 'opt', desc: '이웃섬 1일($450+팁$10) · 디너크루즈($145–$250+) · 터틀 스노클링($155) 등 선택' }
          ],
          sources: [
            { label: '하나투어 2일관광 일정표', url: 'https://m.hanatour.com/trp/pkg/CHPC0PKG0200M100?_layout=empty&partnerYn=Y&ptnCd=&pkgCd=HHP107260812YPY' },
            { label: '하나투어 선택관광(2026–27)', url: 'https://m.hanatour.com/trp/pkg/CHPC0PKG0200M100?pkgCd=HHW123270103KEB' }
          ]
        },
        {
          id: 'dp-mode',
          title: '모두투어 계열 6일 (동부 선행 + PCC)',
          tag: '대형사 세미팩',
          meta: '1일차 동부해안 선행 · 2일차 시내+북부+PCC',
          summary: 'Day 1 동부 72번·카카아코 → Day 2 다운타운·섬일주·PCC·카후쿠·돌 → Day 3–4 자유',
          steps: [
            { time: 'Day 1', zone: '동남 72번', place: '동부 해안 드라이브 + 카카아코', badge: 'drive', desc: '다이아몬드헤드·카할라·하나우마베이(차창), 할로나 블로우홀(정차), 샌디비치·마카푸우·카카아코' },
            { time: 'Day 2 오전', zone: '남부·시내', place: '알라모아나 비치파크 · 호놀룰루 다운타운', badge: 'stop', desc: '이올라니 궁전 · 카메하메하 동상 경유 후 북상' },
            { time: 'Day 2 오후', zone: '북부 노스쇼어', place: '오아후 섬일주 + 폴리네시안 문화센터(PCC)', badge: 'stop', desc: '카후쿠 갈릭새우 중식 · 노스쇼어 · 돌 파인애플 농장 + PCC 연계' },
            { time: 'Day 3–4', zone: '자유·옵션', place: '전일 자유일정 (시그니처 풀팩은 쿠알로아·크루즈 포함)', badge: 'opt', desc: '특식 3회 포함 세미팩 또는 반일자유 풀패키지 선택 가능' }
          ],
          sources: [
            { label: '모두투어 계열 6일 상세', url: 'https://www.k-thumbsuptour.com/tour/TourView2?code=1793844104&rcode=1794028725&iday=2027-02-10&jday=2027-02-15' },
            { label: '모두투어 5박 7일 요약', url: 'https://travel-moabogi.oopy.io/travel/eegfccadbeeeecgeafbj' }
          ]
        },
        {
          id: 'dp-yb',
          title: '노랑풍선 NHP1038 (라이트팩 2일관광)',
          tag: '대형사 세미팩',
          meta: '4박 6일 기준 2일 관광 + 2일 전일 자유',
          summary: 'Day 1 주청사·이올라니·카메하메하·카카아코 → Day 2 72번 동부·중국인모자섬·카후쿠·돌·아울렛',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '호놀룰루 시내관광 + 카카아코 자유시간', badge: 'stop', desc: '주정부청사·이올라니 궁전(차창), 카메하메하 동상(정차), 카카아코 벽화거리 자유시간' },
            { time: 'Day 2 오전', zone: '동남 72번', place: '72번 국도 동부 해안', badge: 'drive', desc: '다이아몬드헤드·카할라·한국지도마을(차창) → 할로나 블로우홀(정차)' },
            { time: 'Day 2 오후', zone: '동부·북부', place: '중국인 모자섬 · 카후쿠 새우 · 돌 플랜테이션', badge: 'stop', desc: '동북부 해안 경유, 카후쿠 갈릭새우 중식 후 중부 돌 농장 방문' },
            { time: 'Day 2 늦오후', zone: '중·서부', place: '와이켈레 프리미엄 아울렛 (약 2시간)', badge: 'stop', desc: '아울렛 자유쇼핑 후 와이키키 호텔 복귀' },
            { time: 'Day 3–4', zone: '자유·옵션', place: '전일 자유일정', badge: 'opt', desc: '터틀 스노클링($130) · 이웃섬($450) 등 선택관광 가능' }
          ],
          sources: [
            { label: '노랑풍선 NHP1038 일정표', url: 'https://mall.ybtour.co.kr/m/schedule.do?evCd=NHP1038-270528KE03' },
            { label: '노랑풍선 옵션 참고', url: 'https://bongtour.com/products/pkg-yb-0055' }
          ]
        },
        {
          id: 'dp-vg',
          title: '참좋은여행 UPP170 (노쇼핑 단독 · 쿠알로아)',
          tag: '대형사 단독팩',
          meta: '1일차 탄탈루스 전망대 · 2일차 쿠알로아 포함',
          summary: 'Day 1 블로우홀·코코마리나·카카아코·탄탈루스 → Day 2 섬일주·쿠알로아·와이켈레 → Day 3–4 자유',
          steps: [
            { time: 'Day 1', zone: '동남 72번', place: '동부 해안 + 카카아코 + 탄탈루스 전망대', badge: 'stop', desc: '할로나 블로우홀 · 코코마리나센터 · 카카아코 벽화거리 · 탄탈루스 전망대' },
            { time: 'Day 2', zone: '동부·중서부', place: '오아후 섬일주 + 쿠알로아 랜치 + 와이켈레 아울렛', badge: 'stop', desc: '기본 일정에 쿠알로아 랜치 목장과 아울렛을 포함한 노쇼핑 단독 구성' },
            { time: 'Day 3–4', zone: '자유·옵션', place: '전일 자유 (풀패키지 UPP156은 4일 전일관광)', badge: 'opt', desc: '4박 6일 2일 자유 / 5박 7일 3일 자유 구조 선택' }
          ],
          sources: [
            { label: '참좋은여행 UPP170', url: 'https://m.verygoodtour.com/Product/PackageDetail?masterCode=UPP170' },
            { label: '참좋은여행 코스 상세', url: 'https://shinhan.verygoodtour.com/shinhan/Product/ShowPlaceInfoList?ProCode=UPP170-221130OZ&PriceSeq=1' }
          ]
        },
        {
          id: 'dp-kyowon',
          title: '교원투어 여행이지 MHW073 (스케치 아일랜드+초이스)',
          tag: '허니문 세미팩',
          meta: '5박 7일 · 실제 하차 ☆ 6곳 명확 표기',
          summary: 'Day 1 시내(하차 3) → Day 2 스케치 아일랜드(하차 6) → Day 3 초이스 5종 택1 → Day 4–5 트롤리·스냅',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '허니문 시내관광 + 현지식 중식', badge: 'stop', desc: '다운타운·하와이극장·주청사·이올라니·카메하메하 경유 → 알로하 타워(하차) · 카카아코(하차) · 알라모아나 비치파크(하차)' },
            { time: 'Day 2', zone: '동남·북부·서부', place: '오아후 스케치 아일랜드 투어 (월·화·목·일 운영)', badge: 'stop', desc: '하차 6곳(☆다이아몬드헤드 전망대[등반X]·☆블로우홀·☆중국인 모자섬·☆할레이바 올드타운·☆돌 플랜테이션·☆와이켈레 아울렛 1시간) / 카할라·샌디·마카푸·선셋·와이메아는 차창 드라이브' },
            { time: 'Day 3', zone: '초이스 택1', place: '하와이 초이스 일정 5종 중 택 1', badge: 'opt', desc: '① 터틀 스노클링(씨스쿠터·패들·투명카약) ② 허츠 풀사이즈 렌터카 24시간 ③ 쿠알로아 무비사이트(셔틀 +$35, 3개월 전 예약 필수) ④ 한인 서핑 90분 ⑤ 트롤리 4일권' },
            { time: 'Day 4–5', zone: '남부·시내', place: '전일 자유 + 핑크 트롤리 1일권 · 와이키키 스냅', badge: 'opt', desc: '30분 간격 핑크 트롤리 무제한 + 와이키키 스트릿 스냅(촬영 팁 1인 $30 별도)' }
          ],
          sources: [
            { label: '교원투어 MHW073', url: 'https://m.kyowontour.com/goods/goodsEventDetail?tourCode=MHW073261204KE06&menuCode=' },
            { label: '교원투어 4박 6일 MHP910', url: 'https://www.kyowontour.com/goods/goodsEventDetail?tourCode=MHP910261210XX02' }
          ]
        },
        {
          id: 'dp-palm',
          title: '팜투어 NEW 프리미엄 5박 7일 (교차검증 PASS)',
          tag: '허니문·가족 세미팩',
          meta: '2일차 완섬 + 수·목 무료셔틀 + 4일차 초이스 3종',
          summary: 'Day 1 자유·런치 → Day 2 완섬 일주 → Day 3 무료 셔틀 → Day 4 초이스 택1 → Day 5 자유',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '호놀룰루 도착 · 호텔 세트 런치 바우처 · 자유', badge: 'opt', desc: 'KE051 11:10 도착 → 가이드 미팅·호텔 이동(얼리체크인 또는 짐 보관)' },
            { time: 'Day 2', zone: '전 권역 순환', place: '카카아코 벽화 + 동부·북부 완섬 일주 (중식 포함)', badge: 'stop', desc: '카카아코 → 다이아몬드헤드 전망대 → 카할라 → 블로우홀 → 중국인 모자섬 → 북부 새우트럭 중식 → 거북이 터틀비치 → 돌 농장 → 와이키키' },
            { time: 'Day 3', zone: '자유·쇼핑', place: '전일 자유 + 수·목 전용 무료 셔틀', badge: 'opt', desc: '와이키키 ↔ 월마트 · 알라모아나 · TJ MAXX · 와이켈레 아울렛 왕복(수·목 한정)' },
            { time: 'Day 4', zone: '초이스 택1', place: '오아후 투어 프로그램 3종 중 택 1', badge: 'opt', desc: '① 하나우마베이 스노클링(입장료 $25 별도, 월·화 휴무) ② 쿠알로아 무비투어(90분, 셔틀 $35 별도) ③ 중형(풀사이즈) 렌터카 24시간(풀커버 보험 포함)' },
            { time: 'Day 5', zone: '자유', place: '전일 자유일정 (Day 6 출국 → Day 7 인천)', badge: 'opt', desc: '와이키키 해변·쇼핑·휴양 자유 구성' }
          ],
          sources: [
            { label: '팜투어 5박 7일 공식 일정표', url: 'https://www.palmtour.co.kr/product/detail/schedule.asp?Go_Code=G5667&Re_Code=R3178&Ev_Code=E29853&SEQ=2' }
          ]
        },
        {
          id: 'dp-planet',
          title: '플래닛투어 레드팩 · 퍼플팩 (5박 7일)',
          tag: '허니문 세미팩',
          meta: '동부(1일차)·북부(2일차) 분할형 또는 초이스 6종형',
          summary: '레드팩: Day 1 동부+시내 / Day 2 북부 역순 · 퍼플팩: Day 1 시내 / Day 2 초이스 6종 / Day 3 섬일주',
          steps: [
            { time: '레드 Day 1', zone: '동남·시내', place: '도착 직후 동부 해안 + 호놀룰루 시내관광', badge: 'stop', desc: '마카푸·블로우홀·하나우마베이·한국지도마을·카할라·다이아몬드헤드 → 중식 → 주청사·이올라니·카메하메하 → 체크인' },
            { time: '레드 Day 2', zone: '북부·동북부', place: '북부 맛집 섬일주 (시계 방향 역순)', badge: 'stop', desc: '돌 농장(하차) → 할레이바(하차·쉐이브아이스) → 거북이·와이메아(차창) → 선셋비치(하차) → 카후쿠 새우 → 쿠알로아·중국인모자섬·마카다미아' },
            { time: '퍼플 Day 2', zone: '초이스 택1', place: '초이스 6종 중 택 1 (가이드 미동행)', badge: 'opt', desc: '컨버터블 렌터카 24h / 터틀 스노클링 / 서핑 90분 / 쿠알로아 90분 / 제트스키 / 패러세일링' },
            { time: '퍼플 Day 3–5', zone: '전 권역', place: 'Day 3 섬일주+아울렛 · Day 4 스냅 · Day 5 핑크 트롤리', badge: 'stop', desc: '하차 명시: 블로우홀 · 중국인 모자섬 · 카후쿠 새우 · 돌 농장 · 와이켈레' }
          ],
          sources: [
            { label: '플래닛투어 레드팩·퍼플팩', url: 'https://www.planittour.kr/hawaii_honeymoonpack' }
          ]
        },
        {
          id: 'dp-klook',
          title: '클룩 한국어 소그룹 완섬 일주 (와이켈레 포함)',
          tag: '현지 일일투어',
          meta: '약 8시간 (16:00–17:00 드롭) · 정차/차창 명확 구분',
          summary: '정차 7곳(다이아몬드헤드·블로우홀·모자섬·카후쿠점심·할레이바·돌·와이켈레) vs 차창 7곳',
          steps: [
            { time: '1구간', zone: '남부·동남', place: '다이아몬드 헤드 로드 전망대 (등반 X)', badge: 'stop', desc: '정차 포토스탑 후 카할라 고급 주택가 차창 통과' },
            { time: '2구간', zone: '동남 72번', place: '할로나 블로우홀 정차 · 샌디/마카푸 차창', badge: 'stop', desc: '할로나 블로우홀 하차 관람 후 샌디비치·마카푸우·카네오헤 차창 드라이브' },
            { time: '3구간', zone: '동북부', place: '중국인 모자섬 정차 · 카후쿠 지역 중식', badge: 'stop', desc: '모자섬 포토스탑 후 카후쿠 지역에서 점심 식사 정차' },
            { time: '4구간', zone: '북부 노스쇼어', place: '선셋·와이메아·할레이바 비치 차창 → 할레이바 타운', badge: 'drive', desc: '해변 3곳 드라이브 통과 후 할레이바 올드타운 하차 산책' },
            { time: '5구간', zone: '중·서부', place: '돌 플랜테이션 → 와이켈레 아울렛 (1시간)', badge: 'stop', desc: '돌 파인애플 농장 정차 후 와이켈레 아울렛 1시간 자유쇼핑 → 16–17시 복귀' }
          ],
          sources: [
            { label: '클룩 한국어 소그룹 섬일주', url: 'https://www.klook.com/ko/activity/233399-hawaii-oahu-full-day-small-group-tour-with-waikele-outlets/' },
            { label: 'KKday 동일 계열 코스', url: 'https://www.kkday.com/ko/product/130858' }
          ]
        },
        {
          id: 'dp-zoom',
          title: '줌줌투어 단독 맞춤 섬일주 (09:30–16:30 시각표)',
          tag: '가족 단독투어',
          meta: '총 7시간 · 점심 포함 · 분 단위 샘플 시간표 공개',
          summary: '09:30 픽업 → 10:30 블로우홀 → 11:45 마카다미아 → 12:30 카후쿠 → 14:30 할레이바 → 15:45 돌',
          steps: [
            { time: '09:30–10:30', zone: '남부·동남', place: '와이키키 픽업 → 다이아몬드헤드 전망대 · 카할라', badge: 'stop', desc: '10:00 다이아몬드헤드 비치 전망대 및 카할라 주택가 드라이브' },
            { time: '10:30–11:45', zone: '동남 72번', place: '라나이 룩아웃 · 블로우홀 · 샌디비치 · 마카푸', badge: 'stop', desc: '11:15 마카푸 전망대 및 카네오헤 베이 해안 드라이브' },
            { time: '11:45–13:45', zone: '동북부', place: '마카다미아 농장 → 중국인 모자섬 · 카후쿠 새우(점심)', badge: 'stop', desc: '11:45 마카다미아 시식 → 12:30 모자섬 공원 및 카후쿠 새우트럭 점심' },
            { time: '13:45–15:45', zone: '북부 노스쇼어', place: '선셋·와이메아 → 거북이비치 · 할레이바 올드타운', badge: 'stop', desc: '13:45 선셋·푸푸케아·와이메아 → 14:30 라니아케아 거북이비치·할레이바 산책' },
            { time: '15:45–16:30', zone: '중부', place: '돌 플랜테이션 → 와이키키 호텔 복귀', badge: 'stop', desc: '파인애플 농장 방문 후 16:30 숙소 리턴' }
          ],
          sources: [
            { label: '줌줌투어 단독 섬일주', url: 'https://www.zoomzoomtour.com/tour/17438' }
          ]
        },
        {
          id: 'dp-half',
          title: '반일·집중형 투어 2종 (동부 3시간 / 북부 셔틀)',
          tag: '반일·집중 투어',
          meta: '동부 13:00–16:00(또는 선셋) / 북부 07:50 출발 셔틀',
          summary: '동부 3h: 72번 해안+코코마리나 / 북부 셔틀: 돌(2h)→새우(45m)→할레이바(1h)→마카다미아(15m)',
          steps: [
            { time: '동부 3시간', zone: '동남 72번', place: '다이아몬드헤드 → 카할라 → 한국지도마을 → 블로우홀 → 마카푸 → 코코마리나', badge: 'stop', desc: '13:00–16:00 또는 16:00–19:00(선셋) 압축 동선, 말라사다 간식 휴식' },
            { time: '북부 ① 2시간', zone: '중부', place: '돌 플랜테이션 (07:50–08:30 와이키키 픽업)', badge: 'stop', desc: '파인애플 기차·미로·돌휩 자유시간 2시간 체류' },
            { time: '북부 ② 45분', zone: '북부 노스쇼어', place: '할레이바 Jenny\'s Shrimp Truck 점심 정차', badge: 'stop', desc: '노스쇼어 갈릭 새우트럭 식사 정차 45분' },
            { time: '북부 ③ 1h+15m', zone: '북부·동북부', place: '할레이바 타운 센터(1시간) → 마카다미아 넛 컴퍼니(15분)', badge: 'stop', desc: '타운 자유산책 후 마카다미아 농장 정차 → 와이키키 복귀' }
          ],
          sources: [
            { label: '마이리얼트립 동부 3시간', url: 'https://experiences.myrealtrip.com/products/3753929' },
            { label: '마이리얼트립 북부 셔틀', url: 'https://experiences.myrealtrip.com/products/4895156' }
          ]
        }
      ],
      optionsTable: {
        title: '국내 패키지 2026 검증 선택관광(옵션) 요금대',
        headers: ['선택관광 항목', '2026 검증 성인 요금 (USD)', '비고 · 확인 출처'],
        rows: [
          ['이웃섬 1일 투어 (빅아일랜드·마우이·카우아이)', '$450 선 (가이드 팁 $10 별도)', '주내선 왕복·중식 포함 (노랑풍선·롯데관광 기준)'],
          ['스타 오브 호놀룰루 선셋 디너크루즈', '$145–$260 (금요일 불꽃 +$20)', '퍼시픽스타 $145 / 3스타 $195 / 5스타 $250–$260'],
          ['쿠알로아 랜치 (성인 패키지 옵션)', '$135–$235', 'E바이크 $135 · 승마 $155 · UTV $170 · 익스피리언스 $205–$235'],
          ['와이키키 터틀 스노클링 (해양 4–5종)', '$130–$160', '노랑풍선 $130 · 하나투어 $155 · 롯데관광 $160'],
          ['폴리네시안 문화센터 (PCC) 패키지', '약 $180 전후 (공식 $95–$294)', '기본 일·수 휴무 (2026 공휴일 주간 수요일 11/25·12/23·12/30 예외 개장)'],
          ['24시간 렌터카 (보험 포함)', '소형 $150 / SUV·컨버터블 $210', '하나투어·모두투어 옵션표 기준']
        ]
      }
    },

    /* ② 해외 가이드북 6종 (4개 개별 Day-by-Day 타임라인 + 웹 미공개 2종) */
    globalBooks: {
      summaryBox: {"title": "해외 가이드북 6종 종합 요약", "badges": ["하루 1권역 집중", "Day 1–2 시차 활용", "가족·역사 비중 높음"], "table": {"headers": ["지역", "공통 핵심 스팟", "책별 사소한·로컬 코스"], "rows": [["와이키키\n·남부", ["와이키키 비치·서핑", "다이아몬드 헤드", "몬사라트 거리", "호놀룰루 동물원(Moon)"], ["모일릴리·카이무키(Fodor's)", "Historic Waikiki Trail(Moon)", "House Without a Key(LP·Fr)", "샹그릴라 미술관(Frommer's)", "카파훌루 레인보우·오노(LP)"]], ["시내\n·중부", ["이올라니·카메하메하", "차이나타운", "비숍 박물관", "진주만(3종 공통)"], ["알로하 스왑밋(Fodor's·Fr)", "퀸 엠마 여름궁전(Fodor's)", "포스터 식물원(Fodor's)", "탄탈루스 일몰(Frommer's)", "마노아 폭포(Oahu Revealed)"]], ["동남\n·동부", ["하나우마 베이", "마카푸우 등대", "카일루아·라니카이", "씨라이프(Fodor's 선택)"], ["할로나 블로우홀·샌디비치", "라니카이 필박스 일출(LP)", "누우아누 팔리 전망대(Fr)", "아일랜드 스노우·북엔즈(LP)", "리케케 폭포(Oahu Revealed)"]], ["북부", ["할레이바·마츠모토", "와이메아·선셋·파이프라인", "카후쿠 새우·팜스"], ["아나훌루 강 카약(Moon)", "테즈 베이커리·카야스(LP)", "도로변 열대과일 가판대", "터틀베이 저녁(LP·Moon)"]], ["서부", ["코올리나 석호\n(가족 물놀이)"], ["요코하마 베이(Moon)", "카에나 포인트 하이킹(Moon)", "마카하 비치(Moon)", "오히킬롤로 포인트(Revealed)"]]]}, "flowTitle": "해외 가이드북 5–7일 표준 흐름", "flow": ["Day 1 와이키키·시차적응", "Day 2 다이아몬드헤드·시내", "Day 3 동남·하나우마·카일루아", "Day 4 노스쇼어", "Day 5 진주만·서부", "Day 6–7 비숍·동물원·해변"]},
      intro: '공식 웹사이트에 일차별(Day-by-Day) 원문이 공개된 4종은 그대로 타임라인으로 정리했고, 유료 책 본문에만 있는 2종(DK·Oahu Revealed)은 웹 미공개로 정직히 표기했습니다.',
      items: [
        {
          id: 'gb-lp',
          title: 'Lonely Planet — 3일 주말 코스 (금–일)',
          tag: '3일 · 4개 권역',
          meta: 'Honolulu & Waikiki · Leeward · Windward · North Shore',
          summary: 'Day 1 와이키키 서핑·차이나타운 → Day 2 노스쇼어(거북이·새우) → Day 3 라니카이·카일루아',
          steps: [
            { time: 'Day 1 (금)', zone: '남부·시내', place: '와이키키 비치 서핑 → 카파훌루 → 차이나타운/하우트리', badge: 'stop', desc: 'Sunrise Shack/Heavenly 아침 → 75분 서핑 레슨 → 레인보우 드라이브인/오노 시푸드 → Hau Tree 또는 차이나타운 Fête 저녁 → 블루노트/House Without a Key' },
            { time: 'Day 2 (토)', zone: '북부 노스쇼어', place: '카메하메하 하이웨이 → 테즈 베이커리 → 라니아케아 → 카후쿠 → 터틀베이', badge: 'stop', desc: '30마일 해안 드라이브 → Kaya\'s Store/Ted\'s Bakery → 거북이 비치(또는 여름 샥스코브) → 지오바니 새우/카후쿠 팜스 → Roy\'s Beach House' },
            { time: 'Day 3 (일)', zone: '동부·윈드워드', place: '라니카이 필박스 일출 → 카일루아 비치 → 아일랜드 스노우', badge: 'stop', desc: 'Kaʻiwa Ridge 일출 하이킹 → Over Easy 아침 → 카일루아 2.5마일 해변 → Kalapawai Market · Island Snow 쉐이브아이스 · Bookends 서점' }
          ],
          note: '4·5·7일 전용 Day-by-Day 일정 및 별도 가족 일차 코스는 웹 미공개입니다.',
          sources: [
            { label: 'Lonely Planet 3일 원문', url: 'https://www.lonelyplanet.com/articles/ultimate-weekend-on-oahu-hawaii' },
            { label: 'Lonely Planet 공식 스토어', url: 'https://shop.lonelyplanet.com/products/honolulu-waikiki-oahu' }
          ]
        },
        {
          id: 'gb-fodor',
          title: 'Fodor\'s Oahu — 5일 일차별 코스',
          tag: '5일 · 6개 권역',
          meta: '시차 적응 + 동남/동부(씨라이프) + 북부 + 진주만 + 다운타운(비숍)',
          summary: 'Day 1 다이아몬드헤드 → Day 2 하나우마·마카푸·씨라이프·카일루아 → Day 3 북부 → Day 4 진주만·스왑밋 → Day 5 다운타운·비숍',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '와이키키 새벽 수영 → 몬사라트 → 다이아몬드 헤드', badge: 'stop', desc: '시차로 새벽 기상 활용 → 정상 등반(1.5h) → 몬사라트 점심 → 모일릴리·카이무키 소상점·식당 저녁' },
            { time: 'Day 2', zone: '동남·동부', place: '하나우마 베이 → 블로우홀 → 마카푸우 → (선택) 씨라이프 → 카일루아·라니카이', badge: 'stop', desc: 'H1 동행 → 하나우마 스노클링 → 샌디비치·마카푸우 등대 → 씨라이프 파크(선택) → 와이마날로·카일루아 → 라니카이 일몰' },
            { time: 'Day 3', zone: '북부 노스쇼어', place: 'H-2 파인애플 밭 → 할레이바 타운 → 노스쇼어 해변', badge: 'stop', desc: '와이알루아·할레이바 쇼핑·쉐이브아이스 → 카메하메하 하이웨이 빅웨이브 비치·거북이 코브·과일 가판대' },
            { time: 'Day 4', zone: '중·서부', place: '진주만 (07:30 도착) → (수·토·일) 알로하 스타디움 스왑밋', badge: 'stop', desc: 'USS 애리조나 기념관 · USS 보우핀 잠수함 · 무료 트롤리로 USS 미주리 전함 → 5분 거리 스왑밋 쇼핑' },
            { time: 'Day 5', zone: '남부·시내', place: '다운타운 역사지구 → 차이나타운 → 비숍 박물관 → 퀸 엠마·포스터 식물원', badge: 'stop', desc: '이올라니·카메하메하·카와이아하오 교회 → 차이나타운 → 비숍 박물관 → 퀸 엠마 여름궁전 → 포스터 식물원(선택)' }
          ],
          note: '원문 Day 5에 기재된 Hawaii Maritime Center는 과거 폐관된 장소이므로 참고용으로만 보세요.',
          sources: [
            { label: 'Fodor\'s 5일 일정 원문', url: 'https://www.fodors.com/world/north-america/usa/hawaii/oahu/experiences/news/5-itineraries-to-explore-oahu-day-by-day' }
          ]
        },
        {
          id: 'gb-frommer',
          title: 'Frommer\'s — 7일 코스 + 어린이 추천 15선',
          tag: '7일 · 6개 권역',
          meta: '하루 1권역 + 1액티비티 원칙 · 공식 어린이 15선 공개',
          summary: 'Day 1 와이키키 → Day 2 서핑·진주만 → Day 3 북부 → Day 4 하나우마·마카푸 → Day 5 다운타운·비숍 → Day 6 카일루아 → Day 7 샹그릴라',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '와이키키 비치 수영 · House Without a Key 일몰', badge: 'stop', desc: '도착 당일 무리 없이 해변 휴식 후 하와이안 음악·훌라와 일몰 감상' },
            { time: 'Day 2', zone: '남부·중서부', place: '와이키키 새벽 서핑 → 오노 시푸드 → 진주만 USS 애리조나', badge: 'stop', desc: '시차 활용 새벽 서핑 → 포케 점심 → 오후 진주만 → Highway Inn 하와이안 로컬 저녁' },
            { time: 'Day 3', zone: '북부 노스쇼어', place: '레오나즈 말라사다 → 할레이바(마츠모토) → 와이메아·파이프라인·카후쿠', badge: 'stop', desc: '말라사다 픽업 후 북상, 할레이바 쉐이브아이스·피크닉 → 겨울 빅웨이브 관람 → 카후쿠 새우트럭' },
            { time: 'Day 4', zone: '동남 72번', place: '하나우마 베이 스노클링 → 샌디비치 → 마카푸우 등대 → 팔리 전망대', badge: 'stop', desc: '다이아몬드헤드 마켓 아침 → 하나우마 → 마카푸우 하이킹 → 팔리 하이웨이 전망대 경유 복귀' },
            { time: 'Day 5', zone: '남부·시내', place: '다운타운(이올라니) → 차이나타운 → 비숍 박물관 → 탄탈루스 일몰', badge: 'stop', desc: 'Koko Head Café 브런치 → 다운타운·차이나타운 → 오후 비숍 박물관 → Puʻu ʻUalakaʻa 일몰' },
            { time: 'Day 6', zone: '동부·윈드워드', place: '팔리 하이웨이 → Moke\'s 팬케이크 → 카일루아 비치 (카약/SUP)', badge: 'stop', desc: '릴리코이 팬케이크 후 하루 종일 카일루아 해변 휴식 (원문 저녁 Alan Wong\'s는 폐업 참고)' },
            { time: 'Day 7', zone: '남부·시내', place: '샹그릴라 이슬람 미술관 투어 → Holokai 카타마란 선셋', badge: 'stop', desc: '호놀룰루 미술관 출발 샹그릴라 투어 후 바다에서 다이아몬드헤드 조망' }
          ],
          kidsList: [
            '칠드런스 디스커버리 센터', '호놀룰루 미술관(Family Sunday)', '비숍 박물관 본관', '비숍 사이언스 어드벤처 센터',
            '호놀룰루 동물원', '알로하 스타디움 스왑밋', '카피올라니 공원 연날리기', '쉐이브 아이스 먹기',
            '폴리네시안 문화센터(PCC)', '웻앤와일드 워터파크', 'USS 보우핀 잠수함', '와이키키 아쿠아리움',
            '하나우마 베이 스노클링', '다이아몬드 헤드 하이킹', '씨라이프 파크'
          ],
          sources: [
            { label: 'Frommer\'s 7일 원문', url: 'https://www.frommers.com/destinations/oahu/suggested-itineraries/in-one-week/' },
            { label: 'Frommer\'s 어린이 15선', url: 'https://www.frommers.com/destinations/oahu/things-to-do/especially-for-kids/' }
          ]
        },
        {
          id: 'gb-moon',
          title: 'Moon Honolulu & Oahu — 7일 코스',
          tag: '7일 · 4개 권역',
          meta: 'Honolulu · Waikiki · Central/Leeward/Windward · North Shore',
          summary: 'Day 1 와이키키 → Day 2 다운타운·알라모아나 → Day 3 동남·카일루아·PCC → Day 4 진주만·서부 → Day 5 다이아몬드·동물원 → Day 6 북부 → Day 7 와이키키 해양',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: 'Historic Waikiki Trail 도보 · 해변 수영 · 칼라카우아 산책', badge: 'stop', desc: '셀프 가이드 역사 산책 후 해변 해피아워·저녁' },
            { time: 'Day 2', zone: '남부·시내', place: '다운타운 역사지구 → 알라모아나 센터 → 차이나타운', badge: 'stop', desc: '주청사·이올라니·카메하메하·카와이아하오 교회·미션하우스 → 알라모아나 점심/쇼핑 → 차이나타운 갤러리' },
            { time: 'Day 3', zone: '동남·동부', place: '하나우마 베이(9시 전 주차) → 마카푸우·카일루아 → (여유 시) PCC', badge: 'stop', desc: '오전 하나우마 → 샌디비치·카일루아 해변/카약 → 카메하메하 하이웨이 북상 라이에·PCC' },
            { time: 'Day 4', zone: '중·서부', place: '진주만 역사지구 → 서부 카에나 포인트 / 코올리나 일몰', badge: 'stop', desc: '오전 진주만 → 오후 골프(에바/코올리나) 또는 서부 요코하마 베이·카에나 포인트 하이킹' },
            { time: 'Day 5', zone: '남부·시내', place: '다이아몬드 헤드 → 몬사라트 → 호놀룰루 동물원 / 와이키키 아쿠아리움', badge: 'stop', desc: '이른 아침 등반 → 보가츠 점심 → 카피올라니 공원 건너 동물원 또는 아쿠아리움 → 듀크스 저녁' },
            { time: 'Day 6', zone: '북부 노스쇼어', place: '할레이바(마츠모토) → 아나훌루 강 카약 → 와이메아·파이프라인·선셋', badge: 'stop', desc: '할레이바 쇼핑·쉐이브아이스 → 노스쇼어 해변 드라이브 → 터틀베이 또는 카후쿠 포케' },
            { time: 'Day 7', zone: '남부·시내', place: '와이키키 서핑/SUP · 아웃리거 카누 · 스노클링 · 카타마란', badge: 'stop', desc: '와이키키 해변 해양 액티비티로 여행 마무리' }
          ],
          sources: [
            { label: 'Moon 7일 일정 원문', url: 'https://www.moontravelguides.com/travel/planning/best-of-oahu-7-days/' },
            { label: 'Moon 오아후 권역 지도', url: 'https://www.moontravelguides.com/maps/us/hawaii/oahu/' }
          ]
        },
        {
          id: 'gb-closed',
          title: 'DK Eyewitness & Oahu Revealed (일차별 웹 미공개)',
          tag: '웹 미공개 · 참고',
          meta: '유료 단행본·앱 본문 전용 (공식 공개 범위만 기록)',
          summary: 'DK: 당일/주말/1주 일정 책 수록 안내만 공개 · Oahu Revealed: 4권역 및 가족 하이킹 4곳 공개',
          steps: [
            { time: 'DK Eyewitness', zone: '웹 미공개', place: 'DK Top 10 Honolulu & Oʻahu (2025.10) / DK Hawaii (2025.02)', badge: 'opt', desc: '공식 페이지상 당일치기·주말·1주일 일정과 6개 지역 지도가 책 내부에 수록된다는 안내만 공개(원문 웹 미공개)' },
            { time: 'Oahu Revealed', zone: '4개 권역', place: 'Waikiki & Honolulu · East Oʻahu · North Shore · Waianae & Central', badge: 'opt', desc: '9판 도서·유료 GPS 앱에 일차별 일정 수록(웹 미공개). 가족 거점으로 코올리나 인공 석호 4곳·아울라니 리조트 추천' },
            { time: '가족 하이킹 4선', zone: '블로그 공개', place: '다이아몬드 헤드 · 리케케 폭포 · 오히킬롤로 포인트 · 마노아 폭포', badge: 'stop', desc: 'Oahu Revealed 공식 블로그 공개 아이 동반 단거리 하이킹 4곳(편도 0.5–1마일)' }
          ],
          sources: [
            { label: 'DK Top 10 공식', url: 'https://dk.com/products/9780241756225-dk-top-10-honolulu-and-oahu' },
            { label: 'Oahu Revealed 가족 하이킹', url: 'https://www.revealedtravelguides.com/blog/oahu-with-family-short-hikes-for-minimum-complaining/' }
          ]
        }
      ]
    },

    /* ③ 국내 가이드북 10종 (최신판 5종 + 스테디셀러 5종) */
    domesticBooks: {
      summaryBox: {"title": "국내 공개 코스 6종 + 출판 가이드북 10종 종합 요약", "badges": ["공개 일차별 코스 6종", "출판 도서 10종 목차", "4–5박 오아후 집중"], "table": {"headers": ["지역", "공개 코스 공통 핵심 스팟", "사소한·특화 스팟 및 책 코너"], "rows": [["와이키키\n·남부", ["와이키키 비치", "다이아몬드 헤드", "인터내셔널 마켓 플레이스", "알라모아나 센터"], ["카하나모쿠 라군·동물원(유모차)", "몬사라트 브런치·마노아 밸리", "카카아코 벽화·로스터리 카페", "와이키키 트롤리 6개 라인(도서)"]], ["시내\n·중부", ["진주만 기념관", "이올라니 궁전·다운타운", "돌 플랜테이션 (기차)"], ["알로하 타워(카모아)", "다운타운 아트 갤러리(웰니스)", "알라모아나 비치 모닝 요가"]], ["동남\n·동부", ["하나우마 베이", "마카푸우 등대·포인트", "라니카이·카일루아 비치", "쿠알로아 랜치 · PCC"], ["할로나 블로우홀(트립닷컴)", "카일루아 카약·오가닉 마켓", "주차좌표·구글맵 QR(렌터카북)"]], ["북부\n노스쇼어", ["할레이바 타운", "와이메아 베이 · 선셋 비치", "라니아케아 비치"], ["노스쇼어 서핑 해변 투어", "포케·쉐이브 아이스 마무리", "오아후 비치 Top 10(100배)"]]]}, "flowTitle": "한국어 공개 코스 4–6일 표준 흐름", "flow": ["Day 1 와이키키·시차적응", "Day 2 다이아몬드헤드·동남부", "Day 3 동북부(쿠알로아·PCC) 또는 진주만", "Day 4 노스쇼어(돌·할레이바)", "Day 5–6 알라모아나 쇼핑·귀국"]},
      intro: "웹에 실제 일차별(Day-by-Day) 코스가 공개된 한국어 오아후 가이드 6종을 타임라인으로 정리했고, 서점 출판 가이드북 10종은 저작권상 본문 세부 일차가 웹에 미공개이므로 공식 권역·목차 참고 자료로 아래에 함께 수록했습니다.",
      items: [{"id": "db-carmore4", "title": "카모아(Carmore) — 2026 오아후 4박 5일 렌터카 코스", "tag": "4박 5일 · 렌터카", "meta": "2026.10 기준 · 와이키키 · 동부 · 동북부 · 북부 · 시내", "summary": "Day 1 와이키키 → Day 2 다이아몬드헤드·마카푸우·라니카이 → Day 3 쿠알로아·PCC → Day 4 돌·와이메아·선셋 → Day 5 알라모아나", "steps": [{"time": "Day 1", "zone": "남부 와이키키", "place": "와이키키 비치 → 인터내셔널 마켓 플레이스", "badge": "stop", "desc": "도착 첫날 와이키키 해변 산책 및 인터내셔널 마켓 플레이스 둘러보기"}, {"time": "Day 2 (렌터카)", "zone": "남부·동부", "place": "다이아몬드 헤드 → 마카푸우 등대 → 라니카이 비치", "badge": "stop", "desc": "다이아몬드 헤드 조망 후 동부 해안 마카푸우 등대와 라니카이 비치 드라이브"}, {"time": "Day 3 (렌터카)", "zone": "동북부", "place": "쿠알로아 랜치 → 폴리네시안 문화센터(PCC)", "badge": "stop", "desc": "오아후 동북부 대표 대형 체험지인 쿠알로아 랜치와 폴리네시안 문화센터 연계"}, {"time": "Day 4 (렌터카)", "zone": "중부·북부", "place": "돌 플랜테이션 → 와이메아 베이 → 선셋 비치", "badge": "stop", "desc": "돌 플랜테이션 경유 후 노스쇼어 와이메아 베이와 선셋 비치 해안 드라이브"}, {"time": "Day 5", "zone": "호놀룰루", "place": "알라모아나 센터 → 알로하 타워", "badge": "stop", "desc": "마지막 날 알라모아나 센터 쇼핑 후 다운타운 알로하 타워 방문"}], "sources": [{"label": "카모아 공식 블로그 (2026.10)", "url": "https://carmore.kr/home/blog/post/17"}]}, {"id": "db-carmore3", "title": "카모아(Carmore) — 2026 오아후 3박 4일 렌터카 코스", "tag": "3박 4일 · 렌터카", "meta": "2026.10 기준 · 핵심 압축 드라이브", "summary": "Day 1 와이키키 → Day 2 다이아몬드헤드·쿠알로아·라니카이 → Day 3 진주만·돌·라니아케아 → Day 4 알라모아나·알로하타워", "steps": [{"time": "Day 1", "zone": "남부 와이키키", "place": "와이키키 비치 → 인터내셔널 마켓 플레이스", "badge": "stop", "desc": "도착 후 와이키키 해변과 인터내셔널 마켓 플레이스 도보 탐방"}, {"time": "Day 2 (렌터카)", "zone": "남부·동부", "place": "다이아몬드 헤드 → 쿠알로아 랜치 → 라니카이 비치", "badge": "stop", "desc": "다이아몬드 헤드 이후 동부 쿠알로아 랜치와 라니카이 비치 핵심 코스"}, {"time": "Day 3 (렌터카)", "zone": "중부·북부", "place": "진주만 기념관 → 돌 플랜테이션 → 라니아케아 비치", "badge": "stop", "desc": "진주만 역사 탐방 후 중부 돌 플랜테이션과 노스쇼어 라니아케아 비치 이동"}, {"time": "Day 4", "zone": "호놀룰루", "place": "알라모아나 센터 → 알로하 타워", "badge": "stop", "desc": "출국 전 알라모아나 센터 쇼핑 및 알로하 타워 방문"}], "sources": [{"label": "카모아 공식 블로그 (2026.10)", "url": "https://carmore.kr/home/blog/post/17"}]}, {"id": "db-tripstore-fam", "title": "트립스토어(Tripstore) — 와이키키 해변 유모차 4박 5일 가족 코스", "tag": "4박 5일 · 유모차 가족", "meta": "2026.04 기준 · 영유아·저연령 가족 특화", "summary": "Day 1 카하나모쿠 라군·트로픽스 → Day 2 와이키키 유모차 산책·동물원 피크닉 → Day 3 돌 기차 투어 → Day 4 전망대·쇼핑몰", "steps": [{"time": "Day 1", "zone": "와이키키", "place": "호놀룰루 공항 → 와이키키 → 카하나모쿠 라군 → 트로픽스 바 앤 그릴", "badge": "stop", "desc": "파도 없는 해수 풀인 카하나모쿠 라군(도보 3시간 여유 일정) 후 트로픽스 바 앤 그릴 저녁"}, {"time": "Day 2", "zone": "와이키키 동부", "place": "와이키키 해변 유모차 산책 → 호놀룰루 동물원 피크닉", "badge": "stop", "desc": "와이키키 해변 유모차 산책(1시간) 후 호놀룰루 동물원 관람 및 피크닉"}, {"time": "Day 3", "zone": "중부", "place": "돌 플랜테이션 기차 투어", "badge": "stop", "desc": "아이들과 함께 즐기는 돌 플랜테이션 파인애플 익스프레스 기차 투어"}, {"time": "Day 4", "zone": "호놀룰루", "place": "전망대 및 쇼핑몰", "badge": "stop", "desc": "무리 없는 일정으로 전망대 감상 및 쇼핑몰 방문"}], "sources": [{"label": "트립스토어 가족 코스 (2026.04)", "url": "https://www.tripstore.kr/blog/%EC%99%80%EC%9D%B4%ED%82%A4%ED%82%A4-%ED%95%B4%EB%B3%80-%EA%B0%80%EC%A1%B1-%EC%97%AC%ED%96%89-%EC%BD%94%EC%8A%A4"}]}, {"id": "db-tripop", "title": "트립팝(Tripop) — 오아후 4박 5일 클래식 코스", "tag": "4박 5일 · 클래식", "meta": "와이키키 · 동남부 · 진주만 · 노스쇼어 · 알라모아나", "summary": "Day 1 와이키키 → Day 2 다이아몬드헤드 일출·하나우마베이 → Day 3 진주만·다운타운 → Day 4 노스쇼어 → Day 5 알라모아나", "steps": [{"time": "Day 1", "zone": "와이키키", "place": "호놀룰루 도착 + 와이키키 해변의 여유", "badge": "stop", "desc": "도착 후 와이키키 해변에서 시차 적응 및 여유로운 휴식"}, {"time": "Day 2", "zone": "남부·동남부", "place": "다이아몬드 헤드 일출 + 하나우마 베이 스노클링", "badge": "stop", "desc": "이른 아침 다이아몬드 헤드 일출 트레킹 후 하나우마 베이 스노클링 연계"}, {"time": "Day 3", "zone": "중부·시내", "place": "진주만 + 다운타운 호놀룰루 역사 탐방", "badge": "stop", "desc": "진주만과 다운타운 호놀룰루를 묶은 역사 탐방 코스"}, {"time": "Day 4", "zone": "북부", "place": "노스쇼어 드라이브", "badge": "stop", "desc": "오아후 북부 노스쇼어 해안 드라이브 하루 일정"}, {"time": "Day 5", "zone": "호놀룰루", "place": "알라모아나 쇼핑 + 출국", "badge": "stop", "desc": "알라모아나 쇼핑 마무리 후 공항 이동 및 출국"}], "sources": [{"label": "트립팝 오아후 5일 코스", "url": "https://tripop.app/blog/hawaii-oahu-5days-itinerary"}]}, {"id": "db-tripstore-well", "title": "트립스토어(Tripstore) — 2026 오아후 4박 6일 웰니스·로컬 코스", "tag": "4박 6일 · 웰니스·로컬", "meta": "2026.10 기준 · 카카아코 · 마노아 · 몬사라트 · 카일루아", "summary": "Day 1 카카아코·일몰러닝 → Day 2 다이아몬드헤드·마노아·몬사라트 → Day 3 카일루아·라니카이 → Day 4 알라모아나 요가·카타마란", "steps": [{"time": "Day 1", "zone": "와이키키·카카아코", "place": "호놀룰루 도착 → 와이키키 체크인 → 카카아코 벽화거리·로스터리 카페 → 와이키키 해변 일몰 러닝", "badge": "stop", "desc": "체크인 후 카카아코 벽화거리·로스터리 카페 탐방 및 와이키키 일몰 러닝"}, {"time": "Day 2", "zone": "남부·마노아", "place": "다이아몬드 헤드 이른 아침 트레킹 → 마노아 밸리 녹음 산책 → 몬사라트 애비뉴 브런치", "badge": "stop", "desc": "아침 다이아몬드 헤드 등반 후 마노아 밸리 녹음 산책과 몬사라트 브런치"}, {"time": "Day 3", "zone": "동부", "place": "카일루아 비치 패들보드·카약 → 라니카이 해변 휴식 → 로컬 오가닉 마켓 타운 투어", "badge": "stop", "desc": "카일루아 수상 액티비티 후 라니카이 해변 휴식 및 로컬 오가닉 마켓 둘러보기"}, {"time": "Day 4", "zone": "알라모아나·시내", "place": "알라모아나 비치 파크 모닝 요가 → 다운타운 아트 갤러리 → 와이키키 일몰 카타마란 항해", "badge": "stop", "desc": "아침 해변 요가 후 다운타운 아트 갤러리 관람 및 와이키키 선셋 카타마란"}], "sources": [{"label": "트립스토어 웰니스 코스 (2026.10)", "url": "https://www.tripstore.kr/blog/%ED%95%98%EC%99%80%EC%9D%B4-%EC%98%A4%EC%95%84%ED%9B%84-%EC%97%AC%ED%96%89-%EC%BD%94%EC%8A%A4-%EC%9B%B0%EB%8B%88%EC%8A%A4"}]}, {"id": "db-tripcom", "title": "트립닷컴(Trip.com) — 2026 호놀룰루·오아후 6일 표준 코스", "tag": "6일 · 표준 일주", "meta": "2026.10 기준 · 동남부 절경 · 역사 · 할레이바", "summary": "Day 1 와이키키 → Day 2 다이아몬드헤드 → Day 3 하나우마·할로나·마카푸우 → Day 4 이올라니·진주만 → Day 5 할레이바·노스쇼어 → Day 6 미식 마무리", "steps": [{"time": "Day 1", "zone": "와이키키", "place": "와이키키 해변 휴식 · 칼라카우아 애비뉴 산책 · 석양", "badge": "stop", "desc": "첫날 와이키키 해변과 칼라카우아 애비뉴 산책 및 일몰 감상"}, {"time": "Day 2", "zone": "남부", "place": "다이아몬드 헤드 정상 전망", "badge": "stop", "desc": "다이아몬드 헤드 분화구 트레킹과 정상 파노라마 전망"}, {"time": "Day 3", "zone": "동남부", "place": "하나우마 베이 · 할로나 블로우홀 · 마카푸우 포인트", "badge": "stop", "desc": "동남부 해안 절경(하나우마 베이, 할로나 블로우홀, 마카푸우 포인트) 드라이브"}, {"time": "Day 4", "zone": "시내·중부", "place": "이올라니 궁전 · 진주만", "badge": "stop", "desc": "이올라니 궁전과 진주만을 연계한 하와이 역사·유산 탐방"}, {"time": "Day 5", "zone": "북부", "place": "할레이바 산책 · 노스쇼어 서핑 해변", "badge": "stop", "desc": "노스쇼어 관문 할레이바 타운 산책과 북부 서핑 해변 투어"}, {"time": "Day 6", "zone": "호놀룰루", "place": "포케·플레이트 런치·열대 과일·쉐이브 아이스 마무리 & 귀국", "badge": "stop", "desc": "현지 대표 미식으로 일정을 마무리하고 귀국"}], "sources": [{"label": "트립닷컴 오아후 가이드 (2026.10)", "url": "https://kr.trip.com/moments/theme/destination-haleiwa-19154-comprehensive-guides-993136/"}]}],
      patterns: [
        { name: '① 방위형 (3–5개 대권역)', desc: '남부·동부·북부·중서부로 크게 묶음 — 무작정 따라하기(3), 셀프트래블·홀리데이·렌터카(4), 오! 마이 하와이(5)' },
        { name: '② 타운 세분형 (6–10개 권역)', desc: '호놀룰루 내부를 와이키키·알라모아나·카카아코·다운타운·다이아몬드헤드로 세분 — 리얼·인조이(6), 프렌즈(10)' },
        { name: '③ 비권역·테마형', desc: '방위 대신 명소 BEST·비치 Top 10·여행법 14가지 등 목적별 분류 — 하와이 100배 즐기기, 디스 이즈 하와이' }
      ],
      latest: [
        {
          title: '리얼 하와이 2026–2027',
          pub: '김화정 · 한빛라이프 · 2025.11.27',
          zones: ['와이키키', '다이아몬드 헤드', '알라모아나·카카아코', '다운타운·차이나타운', '오아후 동부', '오아후 서북부'],
          courses: '코스 가이드 · 드라이브 코스(휴대용 지도) · 아이들과 함께 가족여행 등 16개 테마 (일차별 세부 방문지 웹 미공개)',
          url: 'https://www.hanbit.co.kr/books/%EB%A6%AC%EC%96%BC-%ED%95%98%EC%99%80%EC%9D%B4-2026~2027?code=B4302060770'
        },
        {
          title: '프렌즈 하와이 2025–2026',
          pub: '이미정 · 중앙북스 · 2025.08.11',
          zones: ['와이키키', '알라모아나', '다운타운', '카할라–카이무키', '마노아–마키키', '하와이 카이', '카일루아–카네오헤', '노스 쇼어', '리워드', '진주만'],
          courses: '4박 6일·5박 7일 오아후 집중 권장 · 일주일 테마 플랜(일주/쇼핑/가족/역사) · 베스트 드라이브 (일차별 세부 방문지 웹 미공개)',
          url: 'https://www.yes24.com/product/goods/150110766'
        },
        {
          title: '무작정 따라하기 하와이 2025–2026',
          pub: '박재서 · 길벗 · 2025.08.18 (전2권)',
          zones: ['남부 와이키키', '북동부 오아후', '서부 오아후'],
          courses: '1권 테마북(드라이브 MANUAL 05) + 2권 코스북(4단계 오아후 추천 코스) 분권 구성 (일차별 세부 방문지 웹 미공개)',
          url: 'https://www.gilbut.co.kr/book/view?bookcode=BN004645'
        },
        {
          title: '하와이 렌터카 여행',
          pub: '양인선 · 꿈의지도 · 2025.03.25',
          zones: ['호놀룰루(와이키키·알라모아나·카카아코·다운타운)', '북부 노스쇼어', '동부 호놀룰루', '서부 일일 나들이'],
          courses: '오아후 세 가지 드라이브 코스 · 오아후 추천 일정 · 주차좌표/구글맵 연동 (일차별 세부 방문지 웹 미공개)',
          url: 'https://www.yes24.com/product/goods/143655254'
        },
        {
          title: '오! 마이 하와이 1 개정판',
          pub: '박성혜·전동준 · 두사람 · 2024.10.30',
          zones: ['오아후 남부', '오아후 동부', '오아후 북부', '오아후 서부', '오아후 중심부'],
          courses: 'OAHU BEST COURSE 추천 코스 · DRIVE 드라이브 · 가족/커플 여행 안내 (일차별 세부 방문지 웹 미공개)',
          url: 'https://www.yes24.com/product/goods/135903815'
        }
      ],
      steady: [
        { title: '하와이 셀프트래블 (2022–2023)', pub: '상상출판 · 2022.01', zones: '4권역 (호놀룰루·동·북·중부)', courses: '5박 7일 기본 / 8박 10일 장기 / 10박 12일(이웃섬) · 아이와 즐기는 명소', url: 'https://www.yes24.com/product/goods/106475265' },
        { title: '하와이 100배 즐기기 (\'19–\'20)', pub: 'RHK · 2019.05', zones: '비권역 테마형 (BEST 9 등)', courses: '오아후 베스트 여행 코스(서평상 3박 4일 테마별 확인) · 가족 아이콘 표기', url: 'https://www.yes24.com/product/goods/73442294' },
        { title: '인조이 하와이 (2019 개정)', pub: '넥서스BOOKS · 2019.04', zones: '6권역 (와이키키·다운타운·진주만·윈드워드·북부·리워드)', courses: '4박 5일(활동파/허니문) · 3박+이웃섬(3종) · 아이와 함께하는 하와이', url: 'https://www.yes24.com/product/goods/71763466' },
        { title: '하와이 홀리데이 (\'19–\'20)', pub: '꿈의지도 · 2018.11', zones: '4권역 (사우스·이스트·노스·센트럴)', courses: '권역별 ONE FINE DAY 1일 코스 · 어린이를 위한 여행지 · 드라이브 코스', url: 'https://www.yes24.com/product/goods/67009047' },
        { title: '디스 이즈 하와이 (\'18–\'19, 절판)', pub: '테라 · 2018.05 (절판)', zones: '비권역 테마형 (여행법 14가지)', courses: '5박 7일 추천 루트 · 오아후 여행 스케줄 · 아이와 함께 여행지 BEST 3', url: 'https://www.yes24.com/product/goods/60507860' }
      ]
    },

    /* ④ 해외 글로벌 패키지·투어 (6개 타임라인 + Costco + 국내 vs 글로벌 표본 비교표) */
    globalTours: {
      summaryBox: {"title": "해외 글로벌 패키지 · 투어 종합 요약", "badges": ["10–12일 중 오아후 2–3박", "진주만·펀치볼 핵심", "체험 결합형 일일투어"], "table": {"headers": ["구분", "핵심 방문 스팟", "사소한 경유 · 특화 스팟"], "rows": [["멀티데이\n3사", ["진주만(애리조나·미주리)", "펀치볼 태평양 국립묘지", "이올라니 궁전\n(Tauck만 내부 입장)", "호놀룰루 주청사·시내"], ["퀸 엠마 여름궁전 단독만찬(Tauck)", "워싱턴 플레이스(Tauck)", "차이나타운·카메하메하 동상", "전통 아웃리거 카누(Tauck 선택)"]], ["Roberts\n버스투어", ["하나우마베이 전망대", "할로나 블로우홀", "누우아누 팔리 전망대", "돌 플랜테이션(20분)"], ["와이마날로 타운", "후킬라우 마켓플레이스 중식", "그린월드 커피 농장", "카와이아하오 교회·알리이올라니 할레"]], ["글로벌\nOTA", ["다이아몬드헤드 하이킹\n(105분, GYG)", "노스쇼어 거북이 스노클링\n(1시간, Viator)", "할로나 블로우홀·돌"], ["트로피컬 팜스 마카다미아 농장", "쿠알로아 리저널 파크(15분)", "푸아에나 포인트 비치 파크", "카후쿠 슈가밀 푸드트럭"]]]}, "flowTitle": "글로벌 패키지 오아후 초반 2–3박 표준 흐름", "flow": ["Day 1 와이키키 도착", "Day 2 진주만·펀치볼·다운타운", "Day 3 (선택) 오아후 섬일주·크루즈", "Day 4 이웃섬(빅아일랜드/마우이) 이동"]},
      intro: '북미·유럽 대상 글로벌 패키지는 10–12일간 3–4개 섬을 순회하며 오아후에는 초반 2–3박(진주만·펀치볼·다운타운 역사 중심)만 배정하는 구조가 특징입니다.',
      items: [
        {
          id: 'gt-trafalgar',
          title: 'Trafalgar — Hawaiian Discovery (11일 중 오아후 2박)',
          tag: '글로벌 멀티데이',
          meta: 'US$4,654–5,766 (4개섬) · 이올라니 외관 통과 · PCC 미포함',
          summary: 'Day 1 와이키키 도착 → Day 2 진주만(애리조나)·펀치볼·이올라니(외관)·다운타운 → Day 3 빅아일랜드 이동',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '호놀룰루·와이키키 도착 및 웰컴', badge: 'stop', desc: '오아후 2박 일정 시작' },
            { time: 'Day 2', zone: '중서부·시내', place: '진주만(USS 애리조나) · 펀치볼 국립묘지(통과) · 다운타운 도보', badge: 'stop', desc: '이올라니 궁전은 외관 통과(pass by) · 호놀룰루 시내 도보 해설 (PCC 기본 미포함)' },
            { time: 'Day 3', zone: '이웃섬 이동', place: '호놀룰루 출발 → 빅아일랜드(힐로) 항공 이동', badge: 'drive', desc: '10일 3개섬 상품은 Day 3에 오아후 섬일주를 추가 후 Day 4 마우이 이동' }
          ],
          sources: [
            { label: 'Trafalgar 11일 공식', url: 'https://www.trafalgar.com/en-sg/tours/hawaiian-discovery' },
            { label: 'Trafalgar 상세 일정표', url: 'https://travel.racq.com.au/trafalgar/hawaiian-discovery-first-class-11-jan-2026-to-11-dec-2026/overview' }
          ]
        },
        {
          id: 'gt-globus',
          title: 'Globus — Best of the Hawaiian Islands (10일 중 오아후 3박)',
          tag: '글로벌 멀티데이',
          meta: 'CAD $7,235부터 (3개섬) · 이올라니 외관 통과 · 섬일주는 선택옵션',
          summary: 'Day 1 도착 → Day 2 진주만·펀치볼·차이나타운·이올라니(외관) → Day 3 전일 자유(섬일주 유료) → Day 4 코나',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: '와이키키 도착 · 투어 디렉터 미팅 (Outrigger Reef 숙박)', badge: 'stop', desc: '15:00–18:00 로비 미팅' },
            { time: 'Day 2', zone: '중서부·시내', place: '진주만(USS 애리조나) · 펀치볼 · 차이나타운 · 주청사 · 이올라니(외관)', badge: 'stop', desc: '카메하메하 동상 포함 다운타운 역사 투어 + 호텔 석식 (이올라니는 외관 통과)' },
            { time: 'Day 3', zone: '자유·옵션', place: '호놀룰루 전일 자유일정 (PCC 기본 미포함)', badge: 'opt', desc: '유료 선택관광: Oahu Island Sightseeing / Sunset Dinner Cruise (각 CAD $150 초과)' },
            { time: 'Day 4', zone: '이웃섬 이동', place: '오전 빅아일랜드(코나) 항공 이동', badge: 'drive', desc: '이웃섬 일정 이어서 진행' }
          ],
          sources: [
            { label: 'Globus 공식 일정표', url: 'https://legacy.globusjourneys.ca/tour/best-of-the-hawaiian-islands/ew/' },
            { label: 'Avoya Globus 상세', url: 'https://www.avoyatravel.com/tours/globus/best-of-the-hawaiian-islands-157409/' }
          ]
        },
        {
          id: 'gt-tauck',
          title: 'Tauck — The Best of Hawaii (12일 중 오아후 3박)',
          tag: '럭셔리 멀티데이',
          meta: 'US$13,590부터 (4개섬) · 이올라니 개장 전 단독 내부 관람',
          summary: 'Day 1 퀸 엠마 여름궁전 단독 만찬 → Day 2 이올라니 내부+동남해안 → Day 3 진주만(미주리)·펀치볼 → Day 4 빅아일랜드',
          steps: [
            { time: 'Day 1', zone: '남부·시내', place: 'The Royal Hawaiian 숙박 · 퀸 엠마 여름궁전 폐장 후 프라이빗 만찬', badge: 'stop', desc: '16:30 투어 시작, 일반 폐장 후 단독 투어·리셉션·디너' },
            { time: 'Day 2', zone: '시내·동남', place: '이올라니 궁전 개장 전 단독 내부 관람 → 오아후 동남부 해안 드라이브', badge: 'stop', desc: '글로벌 3사 중 유일하게 이올라니 내부 입장 포함 · 오후 와이키키 자유' },
            { time: 'Day 3', zone: '중서부·시내', place: '진주만 USS 미주리 전함 · 펀치볼 국립묘지 · 주청사 드라이브', badge: 'stop', desc: '오후 선택: 전통 아웃리거 카누 체험 또는 Royal Hawaiian 역사 워킹투어 (PCC 미포함)' },
            { time: 'Day 4', zone: '이웃섬 이동', place: '빅아일랜드 항공 이동', badge: 'drive', desc: '이후 3개 이웃섬 순회' }
          ],
          sources: [
            { label: 'Tauck 공식 일정', url: 'https://www.tauck.com/tours/best-of-hawaii-escorted-tour' },
            { label: 'Global Journeys Tauck', url: 'https://www.globaljourneys.com/trip/tauck-hw' }
          ]
        },
        {
          id: 'gt-roberts',
          title: 'Roberts Hawaii — Grand Circle Island (9시간, $139)',
          tag: '현지 최대 버스투어',
          meta: '매일 06:45–16:30 · 성인 $139 / 아동 $110.50',
          summary: '하나우마베이 전망대(월·화 휴무) → 블로우홀 → 와이마날로 → 팔리 전망대 → 후킬라우 중식 → 돌(20분)',
          steps: [
            { time: '06:45–08:30', zone: '동남 72번', place: '와이키키 픽업 → 다이아몬드헤드·카할라(경유) → 하나우마베이 전망대(정차)', badge: 'stop', desc: '하나우마베이는 매주 월·화 휴무(전망대 정차만, 해변 입장은 별도 날짜 업그레이드)' },
            { time: '09:00–11:30', zone: '동부·윈드워드', place: '할로나 블로우홀(정차) → 와이마날로(정차) → 누우아누 팔리 전망대(정차)', badge: 'stop', desc: '중국인 모자섬 · 쿠알로아 랜치 경유' },
            { time: '12:00–14:30', zone: '북부 노스쇼어', place: '후킬라우 마켓플레이스 중식(별도) → 라이에·노스쇼어 해변(경유)', badge: 'stop', desc: '일요일은 쿠알로아 랜치 중식 · 참고: PCC는 기본 일·수 휴무(2026 공휴일 주간 수요일 11/25·12/23·12/30 예외 개장)' },
            { time: '15:00–16:30', zone: '중부', place: '돌 플랜테이션 (약 20분 정차) → 와이키키 복귀', badge: 'stop', desc: '기차·미로 불포함, 방문자센터·돌휩 중심' }
          ],
          sources: [
            { label: 'Roberts Hawaii 공식', url: 'https://www.robertshawaii.com/oahu-tours/grand-circle-island-tour' },
            { label: 'PCC 공식 휴무 FAQ', url: 'https://www.polynesia.com/faq/hours-of-operation' }
          ]
        },
        {
          id: 'gt-viator',
          title: 'Viator — 소그룹 서클 아일랜드 + 거북이 스노클링 ($149)',
          tag: '글로벌 OTA 투어',
          meta: '07:20 출발 · 24–28인 미니버스 · 스노클링 1시간 포함',
          summary: '다이아몬드헤드(10m) → 블로우홀(15m) → 마카다미아(25m) → 모콜리이(15m) → 카후쿠(45m) → 거북이 스노클링(1h) → 돌(30m)',
          steps: [
            { time: '오전 초반', zone: '남부·동남', place: '다이아몬드헤드(10분) → 할로나 블로우홀(15분)', badge: 'stop', desc: '07:20 와이키키 픽업 후 동남부 해안 핵심 2곳 정차' },
            { time: '오전 후반', zone: '동북부', place: '마카다미아 농장(25분) → 모콜리이 섬/쿠알로아 포인트(15분)', badge: 'stop', desc: '시식·포토스탑 후 북상' },
            { time: '점심·오후', zone: '북부 노스쇼어', place: '카후쿠(45분) → 선셋비치(10분) → 노스쇼어 거북이 스노클링(1시간)', badge: 'stop', desc: '해양 스노클링 체험을 섬일주 일정에 직접 결합' },
            { time: '마무리', zone: '중부', place: '돌 플랜테이션(30분) → 와이키키 복귀', badge: 'stop', desc: '파인애플 농장 경유 후 복귀' }
          ],
          sources: [
            { label: 'Viator 소그룹 거북이 섬일주', url: 'https://www.viator.com/tours/Honolulu/Small-Group-Circle-Island-Tour-with-Snorkeling/d59070-12446SNORKEL' }
          ]
        },
        {
          id: 'gt-gyg',
          title: 'GetYourGuide — 다이아몬드헤드 하이킹 + 섬일주 (10시간)',
          tag: '글로벌 OTA 투어',
          meta: '총 10시간 · 분화구 하이킹 105분 포함',
          summary: '다이아몬드헤드 하이킹(105m) → 블로우홀(15m) → 마카다미아(20m) → 쿠알로아공원(15m) → 카후쿠(1h) → 할레이바(15m) → 돌(45m)',
          steps: [
            { time: '1구간', zone: '남부', place: '다이아몬드 헤드 분화구 하이킹 (105분)', badge: 'stop', desc: '전망대 포토스탑이 아닌 실제 정상 등반 포함' },
            { time: '2구간', zone: '동남·동북', place: '할로나 블로우홀(15분) → 마카다미아 농장(20분) → 쿠알로아 공원(15분)', badge: 'stop', desc: '동부 해안 핵심 지점 압축 정차' },
            { time: '3구간', zone: '북부·중부', place: '카후쿠 푸드트럭 중식(1시간) → 할레이바 비치(15분) → 돌 플랜테이션(45분)', badge: 'stop', desc: '노스쇼어 식사 후 돌 농장 거쳐 복귀' }
          ],
          note: 'Costco Travel은 고정 가이드 일정 대신 항공+리조트(40여 곳)+렌터카·크레딧 번들로 판매하며, 가이드 투어는 Trafalgar·Viator와 연동됩니다.',
          sources: [
            { label: 'GetYourGuide 10시간 투어', url: 'https://www.getyourguide.com/oahu-l4966/diamond-head-hiking-and-oahu-island-north-shore-experience-t401721/' },
            { label: 'Costco Travel 오아후', url: 'https://www.costcotravel.com/vacation-packages/hawaii/oahu' }
          ]
        }
      ],
      compareTable: {
        title: '조사 표본 기준: 글로벌 vs 국내 패키지 핵심 차이',
        headers: ['구분', '조사된 글로벌 패키지·투어 표본', '조사된 국내 패키지·투어 표본'],
        rows: [
          ['전체 일정 구조', '10–12일 3–4개섬 순회 중 오아후 초반 2–3박', '4박 6일–5박 7일 오아후 단독 체류 + 자유일정'],
          ['진주만 · 펀치볼', 'Trafalgar·Globus·Tauck 3사 모두 핵심 배정', '기본 세미팩에서는 선택·테마형으로 분리되는 경향'],
          ['PCC (문화센터)', '글로벌 멀티데이 3사 기본 미포함 (개별 티켓·셔틀 판매)', '모두투어·하나투어 테마팩·옵션 등 비중 높음'],
          ['일일투어 스타일', '거북이 스노클링(1h)·다이아몬드헤드 하이킹·팔리 전망대 결합', '카카아코 벽화·한국지도마을·새우트럭·와이켈레 아울렛 결합']
        ]
      }
    },

    /* ⑤ 교차 비교 (패키지·가이드북엔 많지만 우리 일정엔 없는 곳 vs 우리 일정엔 있지만 드문 곳) */
    crossCompare: {
      coverageMatrix: {"title": "오아후 가이드북·패키지 공통 Top 15 vs 우리 14일 일정 커버리지", "stats": "핵심 15곳 중 11곳 반영 (73%) · 영유아 맞춤 4곳 의도적 패스", "headers": ["공통 핵심 스팟", "우리 일정", "반영 날짜 · 사유"], "rows": [["와이키키 비치 · 칼라카우아", "✅ 포함", "12/14–27 숙소 도보권 상시 이용"], ["다이아몬드 헤드", "✅ 확정", "12/21(월) 07:35 사전예약 확정"], ["하나우마 베이 스노클링", "✅ 예정", "12/24(목) 오전 (12/22 07:00 예약)"], ["돌 플랜테이션", "✅ 예정", "12/19(토) 09:30 개장 직후"], ["할레이바 타운 · 노스쇼어", "✅ 예정", "12/19(토) 오후 경유·마츠모토"], ["쿠알로아 랜치", "✅ 예정", "12/26(토) 오전 무비사이트 투어"], ["폴리네시안 문화센터(PCC)", "✅ 확정", "12/22(화) 빌리지 + 뷔페 + HĀ 쇼"], ["알라모아나 센터", "✅ 예정", "12/21(월) 오후 · 학회 기간 수시"], ["호놀룰루 동물원", "✅ 예정", "12/24(목) 오후 (숙소 도보 7분)"], ["카일루아 · 마카푸우 해안", "✅ 선택", "12/25(금) 성탄 휴식일 드라이브 선택"], ["비숍 박물관", "✅ 예정", "12/26(토) 오후 (객실 키 무료 혜택)"], ["진주만 기념관", "⏭️ 패스", "가방 반입 금지·역사 중심이라 만 5·2세 패스"], ["이올라니 궁전 · 다운타운", "⏭️ 패스", "실내 정숙 관람 필요 → 야간 City Lights만 방문"], ["누우아누 팔리 전망대", "⏭️ 패스", "강풍·주차비($7) 대비 호오말루히아로 대체"], ["코올리나 라군 (서부)", "⏭️ 패스", "편도 50분 거리 → 와이키키 힐튼 라군으로 대체"]]},
      summaryBox: {"title": "교차 비교 종합 요약", "badges": ["공통 1군 대부분 포함", "제외 7곳 (역사·중복)", "우리 특화 5곳 (영유아·자차)"], "table": {"headers": ["구분", "주요 명소", "우리 일정 기준 핵심 포인트"], "rows": [["남들 다감\n우리 제외\n(7곳)", ["진주만 · 펀치볼 묘지", "다운타운 역사지구", "72번 해안 전망대들", "카카아코 벽화거리", "와이켈레 아울렛", "팔리·탄탈루스 전망대"], ["진주만: 3×6×14cm 초과 가방 금지", "다운타운: 12/24 시청 야경 시 경유", "72번 도로: 12/23–25 이동 중 통과", "아울렛: 12/21 알라모아나로 대체"]], ["우리 포함\n남들 드뭄\n(5곳)", ["비숍 박물관 (12/26)", "호놀룰루 동물원 (12/24)", "씨라이프 파크 (12/23)", "호오말루히아 (12/26)", "와이메아 밸리 (12/19)"], ["비숍: Aston 룸키 무료+H-3 직결", "동물원: 도보 7분 + 25일 휴식 연계", "씨라이프: 만 5세·2세 돌고래 체험", "호오말루히아: 5분 우회 드라이브스루", "와이메아: 유모차 포장길 폭포"]]]}, "flowTitle": "우리 가족 4인 완전체 8일 권역 흐름", "flow": ["12/19 북부(돌·와이메아·할레이바)", "12/20 와이키키(스노클링·휴식)", "12/21 다이아몬드·알라모아나", "12/22 동북(PCC)", "12/23 동남(씨라이프·장보기)", "12/24 하나우마·동물원", "12/25 휴식·BBQ·불꽃", "12/26 쿠알로아·호오말루히아·비숍"]},
      intro: '교차검증된 국내외 패키지·가이드북 표본과 우리 14일 일정을 대조해, "남들은 자주 가지만 우리가 뺀 곳"과 "우리는 가지만 남들은 덜 가는 곳"을 객관적 팩트 중심으로 정리했습니다.',
      othersHaveWeSkip: [
        {
          place: '진주만 (USS 애리조나 · 미주리 · 보우핀)',
          where: '해외 가이드북 3종(Fodor\'s·Frommer\'s·Moon) + 글로벌 멀티데이 3사(Trafalgar·Globus·Tauck) 모두 포함',
          note: 'NPS 공식 규정상 약 3×6×14cm를 초과하는 모든 가방(백팩·핸드백 등) 반입 금지 및 유료 보관소 이용 필요. 역사·추모 테마라 만 5세·2세 동반 우선순위에서 제외.'
        },
        {
          place: '호놀룰루 다운타운 역사 지구 (이올라니 · 카메하메하 · 차이나타운)',
          where: '국내 대형사 1일차 시내관광 + 해외 가이드북 3종 + 글로벌 3사 공통 포함',
          note: '단독 낮 일정은 뺐지만, 12/24 저녁 Honolulu City Lights(호놀룰루 시청) 바로 옆이 카메하메하 동상·이올라니 궁전이라 야경으로 자연스럽게 경유 가능.'
        },
        {
          place: '72번 동부 해안 전망대 (할로나 블로우홀 · 샌디비치 · 한국지도마을)',
          where: '국내 섬일주·동부투어 + Fodor\'s·Frommer\'s·Roberts Hawaii 공통 필수 구간',
          note: '단독 블록은 안 잡았으나 12/23 씨라이프 · 12/24 하나우마베이 · 12/25 마카푸우 오갈 때 바로 지나는 도로라 기분 내키면 5–10분 차 세우고 감상 가능.'
        },
        {
          place: '카카아코 벽화거리 (Kakaʻako)',
          where: '하나투어·모두투어·노랑풍선·참좋은·팜투어·교원투어 등 국내 1일차 단골 하차지',
          note: '도심 야외 벽화 포토스팟 위주라 4인 핵심 일정에서는 생략 (단, H마트 카카아코 방문 시 인근).'
        },
        {
          place: '와이켈레 프리미엄 아울렛',
          where: '국내 2일차 섬일주 다수에 1–2시간 자유쇼핑으로 포함',
          note: '서부 내륙 왕복 1시간 소요 및 야외 소규모 아울렛 특성상, 숙소 차 10분 거리 평일(12/21) 알라모아나 센터 집중 쇼핑으로 대체.'
        },
        {
          place: '누우아누 팔리 전망대 · 탄탈루스 전망대',
          where: 'Roberts Hawaii · Frommer\'s · 북부 단독투어(팔리) · 참좋은여행(탄탈루스) 수록',
          note: '바람이 매우 강한(팔리) 단기 전망대라 H-3 고속도로 직결 동선(쿠알로아→비숍) 선택으로 생략.'
        },
        {
          place: '펀치볼 태평양 국립묘지',
          where: 'Trafalgar · Globus · Tauck 글로벌 3사 오아후 일정 공통 포함',
          note: '미국·연합국 참전 추모지 성격이 강해 영유아 가족 일정에서는 제외.'
        }
      ],
      weHaveOthersRare: [
        {
          place: '비숍 박물관 (12/26 오후)',
          where: '조사된 국내 기본 2일 패키지·글로벌 멀티데이 3사 미수록 / Fodor\'s Day 5 · Frommer\'s Day 5에는 정식 수록',
          note: 'Aston Waikiki Sunset 룸키 제시 시 성인 1명 + 만 17세 미만 자녀 전원 무료 혜택 + 쿠알로아에서 H-3 타고 돌아오는 직결 길목.'
        },
        {
          place: '호놀룰루 동물원 (12/24 오후)',
          where: '조사된 국내 기본 패키지 미수록 / Moon Day 5 · Frommer\'s 어린이 15선 수록',
          note: '만 5세·2세 취향에 맞고 숙소에서 도보 7분 초근접. 12/24 정상 운영(15:00 입장 마감) + 다음 날 12/25 휴식일이라 오후 배치 최적.'
        },
        {
          place: '씨라이프 파크 (12/23 확정)',
          where: '조사된 국내 기본 2일 패키지 미수록 / Fodor\'s Day 2 선택지 · Frommer\'s 어린이 15선 수록',
          note: '영유아·어린이 특화 돌고래(돌핀 알로하)·펭귄·몽크물범 체험을 위해 단독 확정.'
        },
        {
          place: '호오말루히아 식물원 (12/26 경유)',
          where: '조사된 국내 기본 패키지·해외 3종 표준 일정 미수록 (공식 규정: 목요일 휴무 · 도로변 정차 금지 · 시속 15마일)',
          note: '자차 렌터카로 쿠알로아→비숍 이동 길목에서 5분만 우회하면 20–30분 무료 드라이브스루로 코올라우 산맥 절경 감상 가능.'
        },
        {
          place: '와이메아 밸리 유료 폭포 (12/19 경유)',
          where: '국내 기본 패키지는 인근 와이메아 비치 차창 위주 / 일부 단독·종일투어(줌줌·NOL)만 선택 포함',
          note: '완전 포장길이라 유모차로 폭포까지 편안하게 산책할 수 있어 영유아 가족 노스쇼어 코스에 적합.'
        }
      ]
    }
  };
})();


/* === V70_ICN_T2_PATCH === */
(function () {
  if (!window.GUIDEBOOK_DATA) return;
  window.GUIDEBOOK_DATA.incheonAirport = {
  "summaryBox": {
    "title": "인천공항 T2 200% 즐기기 · 12/14(월) 22:20 대한항공 KE051",
    "badges": [
      "14:00 간석 출발 · 장인어른 T2 3F 3번 하차",
      "겨울 외투 차량 보관 (코트룸 45,000원 절약)",
      "KB 400달러 수령 · C카운터 · 1D 패스트트랙",
      "16:35 마티나 선입장 → 23:30 첫 기내식 완식"
    ],
    "flowTitle": "추천 1순위 확정 동선 (장인어른 하차 · T2 최대 구경 · 마티나+첫 기내식)",
    "flow": [
      "14:00 간석 → 14:45 T2 3F 3번 하차",
      "14:50 KB 400달러 + C카운터 수속",
      "15:35 3F 키네틱·트리 → 5F 홍보전망대",
      "16:20 1D 패스트트랙 (4인 전원)",
      "16:35 마티나 선입장 (17:45 식사종료)",
      "19:00 뽀로로→전통문화→아트윙→타요",
      "21:10 221/231번 환복 → 21:45 보딩"
    ],
    "metrics": [
      {
        "k": "대한항공 T2 조기수속",
        "v": "05:30–막편 1h전 (3F C카운터)"
      },
      {
        "k": "마티나 라운지 4인 비용",
        "v": "연석만 USD 19 (연아 무료)"
      },
      {
        "k": "겨울 외투 보관",
        "v": "장인어른 차량 보관 (0원!)"
      },
      {
        "k": "KE051 첫 기내식",
        "v": "23:20–00:15 (5.5시간+ 소화 확보)"
      }
    ]
  },
  "items": [
    {
      "id": "icn_plan_final",
      "tag": "추천 1순위 · 12/14 확정 동선",
      "title": "최적 풀코스: 14:00 간석 출발 → T2 최대 구경 → 16:35 마티나 → 23:30 첫 기내식",
      "meta": "장인어른 드롭오프(주차·셔틀 0분) · 마티나 피크 회피 · 기내 첫 식사 소화 완벽",
      "summary": "장인어른 차로 T2 3층 3번 출입구에 바로 내려 외투를 차에 두고, KB 400달러 수령·C카운터 수속 → 일반구역(3F 키네틱·트리·5F 전망대) → 16:35 마티나 선입장(17:45 식사 조기 종료) → 19:00–21:15 면세구역(뽀로로·전통문화·아트윙·타요) 풀투어 후 23:30 첫 기내식까지 맛있게 먹는 최강 동선입니다.",
      "steps": [
        {
          "time": "14:00–14:49",
          "zone": "간석 → T2 3F",
          "badge": "드롭오프",
          "place": "간석래미안자이 출발 → 인천대교(2,000원) → T2 3층 3번 출입구 하차",
          "desc": "주차·셔틀 없이 45분 만에 도착! 14:40경 차 안에서 4인 겨울 외투를 미리 벗어 장인어른 차에 보관하면 코트룸(45,000원)과 대기 시간을 모두 아낍니다(기내용 얇은 바람막이만 지참). 하차존은 5분 초과 정차 시 자동 과태료이므로 짐 하차 후 즉시 출차."
        },
        {
          "time": "14:50–15:35",
          "zone": "3F 일반구역",
          "badge": "환전·수속",
          "place": "KB국민은행 400달러 수령 + 대한항공 C카운터 유인 수속·카시트 위탁",
          "desc": "성인 1명이 3F 국민은행(4–5번 출입구 24H 또는 1번 출국장 부근, 도보 1–2분)에서 여권+QR로 400달러 수령하는 동안, 1명은 C카운터 앞 대기. 캐리어 4개·카시트(대형수하물) 위탁 + 유모차 게이트 위탁 태그 발급까지 15:35경 완료."
        },
        {
          "time": "15:35–16:20",
          "zone": "3F·4F·5F 일반",
          "badge": "일반구역 투어",
          "place": "3F 키네틱 아트·트리·서점 → 4F 갈매기 조형물 → 5F 홍보전망대(강동석관)",
          "desc": "15:40 동편 L카운터 키네틱 아트〈디 이터널 스카이〉(또는 16:10 서편 B) · 중앙 트리 포토존 · F카운터 트래블메이트 서점(놀이북) 구경 후, 4F 갈매기 조형물을 지나 5F 홍보전망대(07:00–20:00 무료)에서 16:00 공항 모형 3D 맵핑쇼·비행기 이착륙·BHS VR(연석)·포토존 관람!"
        },
        {
          "time": "16:20–16:35",
          "zone": "3F 1번 출국장",
          "badge": "패스트트랙",
          "place": "1번 출국장 좌측(1D) 교통약자 우대출구 (4인 전원 신속 통과)",
          "desc": "만 7세 미만(연석·연아) 실물 여권 제시만으로 4인 전원 1D 패스트트랙 입장(10–15분 소요). 만 7세 미만은 자동출입국심사 불가하므로 보안검색 후 4인 함께 유인 출국심사대 통과."
        },
        {
          "time": "16:35–19:00",
          "zone": "4F 252번",
          "badge": "마티나 선입장",
          "place": "마티나 라운지 선입장 (17:45 식사 조기 종료 → 피크 시간대 여유 휴식)",
          "desc": "17:15–18:45 최대 피크(17시 출국 2,704명 유입) 직전 선입장으로 웨이팅 최소화·4인 소파석 선점! 어른은 23:30 첫 기내식을 위해 17:45까지 65% 포만감(단백질·샐러드 위주, 과식 금지)으로 식사를 마치고, 아이들은 든든히 저녁 완료. 17:45–19:00 피크 구간은 추가 식사 없이 커피·과일·휴식·충전."
        },
        {
          "time": "19:00–19:30",
          "zone": "3F 중앙 면세",
          "badge": "키즈존 1차",
          "place": "254번 전자체험존(연석) + 256–257번 뽀로로와 크롱 존 + 246번 뽀로로 존",
          "desc": "마티나에서 에스컬레이터로 내려와 도보 3–5분 동선으로 중앙 키즈존 집중 공략! 257번 유아휴게실 바로 옆이라 기저귀·화장실 정비도 편하고, 이동 중 중앙 25m〈Hello〉조형물도 함께 관람."
        },
        {
          "time": "19:30–20:10",
          "zone": "3F 서편 확장",
          "badge": "무료 체험·전시",
          "place": "225번 한국전통문화센터 서관(20:30 마감) + 222–223번 아트윙《박새의 여행》",
          "desc": "225번 전통문화센터 무료 공예·한복 체험은 20:30 마감(재료 소진 대비 20:00 이전 접수 필수!). 바로 옆 222–223번 아트윙 한옥·동물 오브제 설치전시(2027.03.31까지 연장)와 서편 존원〈Korea Jazz〉복도 관람."
        },
        {
          "time": "20:10–21:45",
          "zone": "3F 서편 221–232",
          "badge": "타요·환복·보딩",
          "place": "231–232번 타요 키즈카페 → 221/231번 유아휴게실 환복·양치 → 21:45 탑승",
          "desc": "타요 키즈카페(24H 무료)에서 체력 방전 후(졸리면 바로 위 4F 231번 무료 냅존), 21:05경 221번 또는 231번 유아휴게실에서 잠옷 환복·양치·밤기저귀 착용. 21:35 게이트 도착(서편 221–232번대 배정 잦음) → 유모차 게이트 위탁 → 21:45 탑승 시작 → 23:20–00:15 첫 기내식 완식!"
        }
      ],
      "note": "첫 기내식 소화 핵심: 라운지 식사를 17:45에 마치고 면세구역을 2시간 이상 활발히 걸어 다니면 23:20(아동식)–23:40(일반식) 첫 기내식까지 5시간 35분 이상 간격이 확보되어 온 가족이 맛있게 먹을 수 있습니다.",
      "sources": [
        {
          "label": "인천공항 교통약자 우대 출구",
          "url": "https://www.airport.kr/ap_ko/908/subview.do"
        },
        {
          "label": "인천공항 T2 홍보전망대(강동석관)",
          "url": "https://www.airport.kr/co_ko/713/subview.do"
        },
        {
          "label": "워커힐 T2 마티나 라운지",
          "url": "https://www.walkerhill.com/transithotel/kr/lounge/Matina.jsp"
        }
      ]
    },
    {
      "id": "icn_matina",
      "tag": "필독 · 4인 가족 혜택 & 소화 전략",
      "title": "T2 마티나 라운지 완벽 공략 (엄마 체크 + 아빠 현대 + 연석 USD 19 + 연아 무료)",
      "meta": "서편 252번 게이트 맞은편 4F · 06:00–22:00 (입장·주방 마감 21:30 · 최대 3시간)",
      "summary": "4단계 확장 동편에는 마티나가 없으며, 체크카드 무료 혜택은 마티나 골드 불가이므로 4인 가족은 반드시 252번 게이트 일반 마티나로 함께 입장해야 합니다.",
      "steps": [
        {
          "time": "출발 당일 오전",
          "zone": "사전 준비",
          "badge": "필수 앱",
          "place": "엄마(체크카드)·아빠(현대카드) 각자 더라운지(THE LOUNGE) 앱 QR 발급",
          "desc": "실물 카드 대신 더라운지 앱 카드 등록 후 QR 바우처 제시 방식이 대부분입니다. 발급 후 24시간 미사용 시 자동 취소되므로 출국일 오전에 미리 발급하세요."
        },
        {
          "time": "입장 결제",
          "zone": "4F 252번",
          "badge": "요금 정리",
          "place": "오연석(만 5세) USD 19(약 26,000원) 현장 결제 · 오연아(만 2세) 무료",
          "desc": "36개월–만 10세 어린이 정가 USD 19는 성인 사전권보다 저렴하며 제휴 카드 현장 할인 여부도 문의해 보세요. 연아는 36개월 미만 무료(생년월일 확인용 여권 필수)."
        },
        {
          "time": "16:35–19:00",
          "zone": "피크 회피·소화",
          "badge": "17:45 식사종료",
          "place": "17:15–18:45 최대 피크 전 선입장 + 23:30 첫 기내식 대비 65% 식사",
          "desc": "17시 출국 피크(2,704명) 승객이 몰리기 전 16:35 선입장해 4인 소파석 선점! 23:30 첫 기내식을 맛있게 먹으려면 어른은 17:45에 젓가락을 내려놓고(튀김·면·탄산 자제), 17:45–19:00은 따뜻한 차·과일·휴식으로 피크만 피한 뒤 퇴장하세요."
        },
        {
          "time": "아이 식사·주의",
          "zone": "내부 시설",
          "badge": "화장실 외부",
          "place": "아이 추천 메뉴 + 유아의자 (단, 내부 화장실·샤워실 없음!)",
          "desc": "비빔밥·바싹 수육·감자전·볶음밥·우동/국·계절과일 등 안 매운 메뉴 풍부. 라운지 안에 화장실이 없으므로 식사 중 아이가 찾으면 바로 바깥 공항 화장실을 이용(재입장 가능)하세요."
        }
      ],
      "note": "마티나 골드(249–250번 4F)는 일반 체크카드 무료 바우처가 제한되므로 4인 가족은 252번 일반 마티나가 최적입니다.",
      "sources": [
        {
          "label": "워커힐 T2 마티나 공식",
          "url": "https://www.walkerhill.com/transithotel/kr/lounge/Matina.jsp"
        },
        {
          "label": "현대카드 마티나 이용 가이드",
          "url": "https://card.hyundaicard.com/magazine/%EC%9D%B8%EC%B2%9C%EA%B3%B5%ED%95%AD-%EB%A7%88%ED%8B%B0%EB%82%98-%EB%9D%BC%EC%9A%B4%EC%A7%80-vs-%EA%B3%A8%EB%93%9C-%EC%A0%84%EA%B2%A9-%EB%B9%84%EA%B5%90-%EB%AC%B4%EB%A3%8C%EC%9E%85%EC%9E%A5-%EC%B9%B4%EB%93%9C.hdc"
        }
      ]
    },
    {
      "id": "icn_airside",
      "tag": "면세구역 지도 · 4단계 확장 포함",
      "title": "T2 면세구역(3F–4F) 키즈존 6곳 · 4단계 확장 · 무료 체험 전수 가이드",
      "meta": "모든 키즈존 24시간 무료 · 전통문화체험 20:00 전 접수 권장",
      "summary": "마티나(252번) 퇴장 후 중앙(254→256–257→246번)에서 서편(225→222–223→231–232→221번)으로 직선 이동하면 KE051 서편 게이트(221–232번대)까지 낭비 없이 연결됩니다.",
      "steps": [
        {
          "time": "키즈존 1순위",
          "zone": "3F 231–232번",
          "badge": "24시간 무료",
          "place": "타요 키즈카페 (서편 허브 · 바로 위 4F 냅존 직결)",
          "desc": "만 5세·2세 모두 좋아하는 탈것 테마 + 보호자 착석 공간 최상 + 바로 옆 231번 유아휴게실, 바로 위 4F 231번 무료 퍼블릭라운지·냅존(24시간) 직결!"
        },
        {
          "time": "키즈존 2순위",
          "zone": "3F 246 · 256번",
          "badge": "24시간 무료",
          "place": "뽀로로 존(246번) & 뽀로로와 크롱 존(256–257번) · 전자체험존(254번)",
          "desc": "마티나(252번)에서 도보 3–5분! 만 2세 연아 취향 뽀로로 존과 257번 유아휴게실, 만 5세 연석 취향 254번 전자체험존이 중앙에 모여 있어 19:00 퇴장 직후 들르기 딱 좋습니다."
        },
        {
          "time": "무료 문화체험",
          "zone": "3F 225 · 274번",
          "badge": "20:30 마감",
          "place": "한국전통문화센터 서관(225번) · 동관(274번)",
          "desc": "한지·매듭·금박 공예품 만들기(약 15–30분) + 한복 체험 전면 무료! 20:30 종료(재료 소진 시 조기 마감)이므로 19:30–20:00 이전 도착·접수를 권장합니다."
        },
        {
          "time": "4단계 신규",
          "zone": "3F 222 · 221번",
          "badge": "신규 확장",
          "place": "서편 아트윙《박새의 여행》(222–223번) · 존원〈Korea Jazz〉· 221번 유아휴게실",
          "desc": "222–223번 아트윙 한옥·동물 오브제 설치전시(공식 2027.03.31까지 연장) 무료 관람! 서편 끝 열린정원·동편 승재정은 12월 야간 추위·통제 가능성 있어 실내 위주 관람 권장."
        },
        {
          "time": "유모차·휴식",
          "zone": "3F 250번 · 4F",
          "badge": "24시간 무료",
          "place": "유아휴게실 6곳(221·231·243·257·268·278번) · 4F 무료 냅존(231·268번)",
          "desc": "개인 유모차는 게이트 앞까지 쭉 쓰고, 221번·231번 유아휴게실(정수기·세면대·기저귀갈이대)에서 21:05경 잠옷 환복·양치를 마치면 탑승 준비 끝."
        }
      ],
      "note": "동편 확장 끝(274–291번)은 서편과 정반대라 왕복 25분 이상 걸립니다. KE051 서편 게이트 기준 중앙(254–246번) → 서편(225–221번) 루프가 체력 효율 최상입니다.",
      "sources": [
        {
          "label": "인천공항 임신부·유아·어린이 안내",
          "url": "https://www.airport.kr/ap_ko/949/subview.do"
        },
        {
          "label": "국가유산진흥원 전통문화센터",
          "url": "https://www.kh.or.kr/cms/content/view/240"
        }
      ]
    },
    {
      "id": "icn_landside",
      "tag": "출국장 밖 · B1F–5F",
      "title": "T2 일반구역(출국장 밖) 드롭오프·KB환전·수속·전망대·약국 완전정복",
      "meta": "3번 출입구 하차(외투 차 보관) · KB 400달러 수령 · 전망대 07–20시",
      "summary": "장인어른 차량 하차부터 KB 400달러 환전 수령, 대한항공 C카운터 수속, 5층 전망대·3층 키네틱 아트 관람, 비상 약국·서점까지 일반구역 핵심 정보입니다.",
      "steps": [
        {
          "time": "14:45–14:49",
          "zone": "3F 3번 출입구",
          "badge": "드롭오프·외투",
          "place": "T2 3층 3번 출입구 하차 + 겨울 외투 장인어른 차량 보관 (0원!)",
          "desc": "대한항공 C카운터(도보 1분)와 국민은행 환전소 최단거리! 하차 5분 전 차 안에서 4인 겨울 패딩을 벗어두고 내리면 코트룸(45,000원)이 전혀 필요 없습니다. 5분 초과 정차 시 과태료 주의."
        },
        {
          "time": "14:50–15:35",
          "zone": "3F 일반구역",
          "badge": "KB환전·수속",
          "place": "KB국민은행 400달러 사전신청 수령 + 대한항공 C카운터 유인 수속",
          "desc": "KB환전소(3F 4–5번 출입구 24H 또는 1번 출국장 부근 06–22시)에서 여권+알림톡 QR 제시(출국심사 후 면세구역 수령 불가!). 대한항공은 05:30부터 상시 수속 가능하며 캐리어 4+카시트 위탁·유모차 게이트 태그 발급."
        },
        {
          "time": "15:35–16:20",
          "zone": "3F·4F·5F 중앙",
          "badge": "무료 볼거리",
          "place": "3F 키네틱 아트〈디 이터널 스카이〉·트리 + 5F 홍보전망대(강동석관)",
          "desc": "3F 천장 키네틱 아트는 서편 B카운터 매시 10분, 동편 L카운터 매시 40분(08:10–21:40) 3–5분 연출! 4F 갈매기 조형물을 지나 5F 전망대(07–20시)에서 16:00 3D 맵핑쇼·비행기 이착륙·BHS VR 체험 관람."
        },
        {
          "time": "비상·편의",
          "zone": "B1F · 3F · 4F",
          "badge": "약국·서점·홀",
          "place": "약국·서점(기내 놀이북)·B1F 그레이트 홀(그레이트 모빌)·편의점",
          "desc": "약국: 3F 중앙 스카이팜(05:30–21:30), B1F 서편 밸런스약국(07–21시) · 서점: 3F F카운터 맞은편 트래블메이트(06–22시, 기내 놀이북) · B1F 중앙 그레이트 홀·그레이트 모빌 · 편의점 CU/GS25 24시간."
        }
      ],
      "note": "출국심사를 통과하면 일반구역으로 다시 나올 수 없으므로, KB국민은행 400달러 수령과 약국·서점 구매는 반드시 1D 출국장 진입 전에 끝내세요.",
      "sources": [
        {
          "label": "인천공항 T2 홍보전망대",
          "url": "https://www.airport.kr/co_ko/713/subview.do"
        },
        {
          "label": "인천공항 T2 금융·환전소 안내",
          "url": "https://www.airport.kr/ap_ko/1376/subview.do"
        }
      ]
    }
  ],
  "compareTable": {
    "title": "인천공항 T2 구역별 핵심 미션 & 시설 한눈에 보기 (8선)",
    "headers": [
      "시설 / 미션",
      "T2 정확한 위치",
      "운영시간 · 비용",
      "12/14 우리 가족 핵심 팁"
    ],
    "rows": [
      [
        "장인어른 하차 · 외투 보관",
        "3F 3번 출입구 하차존",
        "14:45 도착 · 0원 (코트룸 생략)",
        "하차 전 차에서 겨울 외투 탈의 · 5분 초과 정차 과태료 주의"
      ],
      [
        "KB국민은행 400달러 수령",
        "3F 4–5번 사이(24H) · 1번 출국장",
        "06:00–22:00 / 24H · 사전신청",
        "여권+알림톡 QR 지참 · 반드시 출국심사 전 일반구역 수령!"
      ],
      [
        "대한항공 조기 수속",
        "3F C 카운터 (유인)",
        "05:30–막편 1시간 전 · 무료",
        "캐리어 4 + 카시트(대형수하물) 위탁 · 유모차 게이트 태그 발급"
      ],
      [
        "3F 키네틱 · 5F 홍보전망대",
        "3F B/L 상단 · 5F 중앙(강동석관)",
        "키네틱 매시 10/40분 · 전망대 07–20시",
        "15:40 L카운터 연출 + 16:00 전망대 3D 맵핑쇼·비행기 관람"
      ],
      [
        "패스트트랙 (교통약자)",
        "3F 1번 출국장 좌측(1D)",
        "출국장 상시 · 무료",
        "만 7세 미만 아이 여권 제시 → 4인 전원 통과 (유인 출국심사대)"
      ],
      [
        "마티나 라운지 (일반)",
        "4F 252번 게이트 맞은편",
        "06:00–22:00(마감 21:30) · 연석 $19",
        "16:35 선입장 · 17:45 식사 조기 종료(23:30 기내식 소화 확보)"
      ],
      [
        "중앙·서편 키즈존 (4곳)",
        "3F 254 · 256–257 · 246 · 231–232번",
        "00:00–24:00 · 무료",
        "19:00 마티나 퇴장 후 뽀로로→전통문화→타요 순회로 완벽 소화"
      ],
      [
        "전통문화센터 · 아트윙",
        "3F 225번 · 222–223번",
        "공예 07:30–20:30 / 아트윙 24H · 무료",
        "공예 체험 20:00 이전 접수 필수 · 아트윙 2027.03.31까지 연장"
      ]
    ]
  }
};
})();
