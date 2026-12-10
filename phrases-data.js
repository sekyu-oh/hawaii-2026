// Aloha 2026 — 실전 여행 영어 검색 DB (10개 카테고리 · 515문장)
(function () {
  window.PHRASES_CATEGORIES = ["식당·카페", "숙소·BBQ", "마트·쇼핑", "아이·병원", "스몰톡·패턴", "공항·입국", "투어·사진", "렌터카", "주유·주차", "해변·물놀이"];
  window.PHRASES_DB = [
  {
    "id": "ph-001",
    "cat": "식당·카페",
    "ko": "어른 둘, 아이 둘 총 4명 자리 있나요?",
    "en": "Table for four, please — two adults and two kids.",
    "tip": "직원이 'Any high chairs?'(아기의자 필요?)라고 물을 수 있어요.",
    "tags": "식당 입장 자리 4명 아이 웨이팅 table"
  },
  {
    "id": "ph-002",
    "cat": "식당·카페",
    "ko": "대기 시간이 얼마나 걸리나요?",
    "en": "How long is the wait?",
    "tip": "'About 20 minutes.'(약 20분) 식으로 답해줍니다.",
    "tags": "식당 웨이팅 대기 시간 wait"
  },
  {
    "id": "ph-003",
    "cat": "식당·카페",
    "ko": "대기 명단에 이름 올려주세요. Oh입니다.",
    "en": "Can we put our name on the waitlist? It's Oh.",
    "tip": "전화번호 물으면 'We don't have a US number. We'll wait nearby.'",
    "tags": "식당 웨이팅 대기자 이름 waitlist"
  },
  {
    "id": "ph-004",
    "cat": "식당·카페",
    "ko": "미국 전화번호가 없어서 근처에서 기다릴게요.",
    "en": "We don't have a local number, so we'll wait right outside.",
    "tip": "호출기(buzzer)를 주거나 이름으로 불러줍니다.",
    "tags": "식당 웨이팅 전화번호 esim 대기"
  },
  {
    "id": "ph-005",
    "cat": "식당·카페",
    "ko": "아기 의자 하나 부탁드려요.",
    "en": "Could we get a high chair, please?",
    "tip": "만 2세용 필수 문장. 'High chair'만 말해도 통합니다.",
    "tags": "식당 아기의자 하이체어 유아 만2세"
  },
  {
    "id": "ph-006",
    "cat": "식당·카페",
    "ko": "어린이용 부스터 시트 있나요?",
    "en": "Do you have a booster seat?",
    "tip": "만 5세 아이가 테이블이 높을 때 쓰기 좋습니다.",
    "tags": "식당 부스터 아기의자 만5세"
  },
  {
    "id": "ph-007",
    "cat": "식당·카페",
    "ko": "유모차를 옆에 둘 수 있는 자리로 부탁드려요.",
    "en": "Could we get a table with room for a stroller?",
    "tip": "안쪽 구석이나 통로 끝자리를 안내해 줍니다.",
    "tags": "식당 유모차 자리 stroller"
  },
  {
    "id": "ph-008",
    "cat": "식당·카페",
    "ko": "야외 테이블에 앉을 수 있나요?",
    "en": "Can we sit outside?",
    "tip": "반대로 실내는 'Can we sit inside?'",
    "tags": "식당 야외 실내 자리 테라스"
  },
  {
    "id": "ph-009",
    "cat": "식당·카페",
    "ko": "조금 더 조용한 구석 자리로 바꿀 수 있을까요?",
    "en": "Could we move to a quieter corner table?",
    "tip": "아이가 졸리거나 시끄러울 때 유용합니다.",
    "tags": "식당 자리변경 조용한 구석"
  },
  {
    "id": "ph-010",
    "cat": "식당·카페",
    "ko": "키즈 메뉴가 따로 있나요?",
    "en": "Do you have a kids' menu?",
    "tip": "색칠놀이와 크레용을 같이 주는 곳도 많습니다.",
    "tags": "식당 키즈메뉴 어린이 아이 메뉴"
  },
  {
    "id": "ph-011",
    "cat": "식당·카페",
    "ko": "조금만 더 보고 주문할게요.",
    "en": "We need a few more minutes, please.",
    "tip": "'Take your time.'(천천히 보세요)라고 답합니다.",
    "tags": "식당 주문 메뉴 시간 천천히"
  },
  {
    "id": "ph-012",
    "cat": "식당·카페",
    "ko": "이제 주문할 준비 됐어요.",
    "en": "We're ready to order.",
    "tip": "서버와 눈이 마주쳤을 때 가볍게 손들며 사용.",
    "tags": "식당 주문 준비 order"
  },
  {
    "id": "ph-013",
    "cat": "식당·카페",
    "ko": "여기 제일 잘 나가는 메뉴가 뭐예요?",
    "en": "What's your most popular dish?",
    "tip": "처음 가는 로컬 식당에서 실패 없는 질문.",
    "tags": "식당 추천 인기메뉴 베스트"
  },
  {
    "id": "ph-014",
    "cat": "식당·카페",
    "ko": "아이들이 먹을 안 매운 메뉴 추천해 주세요.",
    "en": "What's a good non-spicy dish for kids?",
    "tip": "만 5·2세 동반 시 가장 유용한 질문.",
    "tags": "식당 아이 추천 안맵게 순한"
  },
  {
    "id": "ph-015",
    "cat": "식당·카페",
    "ko": "이 메뉴 많이 매운가요?",
    "en": "Is this dish spicy?",
    "tip": "'A little bit'(조금) / 'Not at all'(전혀 안 매움).",
    "tags": "식당 매운지 맵기 확인 spicy"
  },
  {
    "id": "ph-016",
    "cat": "식당·카페",
    "ko": "아이들이 먹을 거라 안 맵게 해주세요.",
    "en": "Please make it not spicy. It's for the kids.",
    "tip": "'No spice, please.'로 짧게 덧붙여도 좋습니다.",
    "tags": "식당 안맵게 아이 맵지않게"
  },
  {
    "id": "ph-017",
    "cat": "식당·카페",
    "ko": "소스는 따로 담아주세요.",
    "en": "Can we get the sauce on the side?",
    "tip": "'on the side'는 드레싱·칠리·간장 어디든 만능!",
    "tags": "식당 소스 따로 드레싱 on the side"
  },
  {
    "id": "ph-018",
    "cat": "식당·카페",
    "ko": "덜 짜게 해줄 수 있나요?",
    "en": "Could you make it a little less salty?",
    "tip": "하와이 플레이트 런치가 간이 셀 때 유용.",
    "tags": "식당 덜짜게 싱겁게 소금 아이"
  },
  {
    "id": "ph-019",
    "cat": "식당·카페",
    "ko": "고수는 빼주세요.",
    "en": "No cilantro, please.",
    "tip": "다른 재료도 'No [재료], please.' 패턴 그대로 응용.",
    "tags": "식당 고수 빼주세요 재료 제외"
  },
  {
    "id": "ph-020",
    "cat": "식당·카페",
    "ko": "양파는 빼고 주세요.",
    "en": "No onions, please.",
    "tip": "버거나 볶음밥 주문 시 유용.",
    "tags": "식당 양파 빼주세요 재료"
  },
  {
    "id": "ph-021",
    "cat": "식당·카페",
    "ko": "얼음 빼고 물 주세요.",
    "en": "Water with no ice, please.",
    "tip": "미국은 기본이 얼음 가득이므로 아이 물 시킬 때 필수.",
    "tags": "식당 물 얼음빼고 아이 미지근한"
  },
  {
    "id": "ph-022",
    "cat": "식당·카페",
    "ko": "얼음 조금만 넣어주세요.",
    "en": "Light ice, please.",
    "tip": "카페 아이스 아메리카노·주스 주문 시 만능 표현.",
    "tags": "카페 식당 얼음조금 light ice"
  },
  {
    "id": "ph-023",
    "cat": "식당·카페",
    "ko": "물 좀 더 주실 수 있나요?",
    "en": "Could we get some more water, please?",
    "tip": "리필은 'Can I get a refill?'",
    "tags": "식당 물 리필 더주세요"
  },
  {
    "id": "ph-024",
    "cat": "식당·카페",
    "ko": "아이들 나눠 먹을 앞접시 좀 주세요.",
    "en": "Can we get a couple of small plates to share?",
    "tip": "'extra plates'라고 해도 똑같이 알아듣습니다.",
    "tags": "식당 앞접시 작은접시 공유 아이"
  },
  {
    "id": "ph-025",
    "cat": "식당·카페",
    "ko": "아이용 작은 숟가락과 포크 있나요?",
    "en": "Do you have small spoons and forks for kids?",
    "tip": "'plastic utensils'(일회용 수저)을 줄 때도 있습니다.",
    "tags": "식당 숟가락 포크 아이 식기"
  },
  {
    "id": "ph-026",
    "cat": "식당·카페",
    "ko": "빨대 두 개만 주실 수 있나요?",
    "en": "Could we get two straws, please?",
    "tip": "하와이는 종이 빨대나 요청 시에만 주는 곳이 많습니다.",
    "tags": "식당 카페 빨대 아이 straw"
  },
  {
    "id": "ph-027",
    "cat": "식당·카페",
    "ko": "냅킨 좀 더 주실 수 있나요?",
    "en": "Could we get some extra napkins?",
    "tip": "아이와 먹으면 늘 부족한 냅킨 필수 문장.",
    "tags": "식당 냅킨 휴지 더주세요"
  },
  {
    "id": "ph-028",
    "cat": "식당·카페",
    "ko": "물티슈 있나요?",
    "en": "Do you have any wet wipes?",
    "tip": "새우트럭·BBQ 식당에서 손 닦을 때 유용.",
    "tags": "식당 물티슈 손닦기 새우트럭"
  },
  {
    "id": "ph-029",
    "cat": "식당·카페",
    "ko": "이 메뉴에 땅콩이나 견과류 들어가나요?",
    "en": "Does this have any peanuts or nuts?",
    "tip": "마카다미아넛이 들어간 소스가 많으니 알레르기 확인용.",
    "tags": "식당 알레르기 견과류 땅콩 마카다미아"
  },
  {
    "id": "ph-030",
    "cat": "식당·카페",
    "ko": "이거 하나로 아이 둘이 나눠 먹기 충분할까요?",
    "en": "Is one order enough for two young kids to share?",
    "tip": "미국 1인분은 양이 많아 과주문을 막아줍니다.",
    "tags": "식당 양 크기 공유 아이"
  },
  {
    "id": "ph-031",
    "cat": "식당·카페",
    "ko": "이거랑 이거 하나씩 주세요.",
    "en": "I'll have this one and this one, please.",
    "tip": "메뉴판을 손가락으로 가리키며 가장 쉽게 주문.",
    "tags": "식당 주문 메뉴판 가리키기"
  },
  {
    "id": "ph-032",
    "cat": "식당·카페",
    "ko": "사이드 메뉴는 흰쌀밥으로 바꿀 수 있나요?",
    "en": "Can I swap the side for white rice?",
    "tip": "감자튀김·마카로니 대신 아이용 흰밥 요청 시 최고.",
    "tags": "식당 사이드 흰밥 쌀밥 변경 아이"
  },
  {
    "id": "ph-033",
    "cat": "식당·카페",
    "ko": "스테이크 굽기는 미디엄 웰로 해주세요.",
    "en": "Medium well, please.",
    "tip": "아이와 같이 먹을 땐 'Well done'이나 'Medium well' 추천.",
    "tags": "식당 스테이크 굽기 미디엄웰"
  },
  {
    "id": "ph-034",
    "cat": "식당·카페",
    "ko": "계란은 완숙으로 해주세요.",
    "en": "Fully cooked, please. No runny yolk.",
    "tip": "로코모코·브런치 주문 시 아이가 반숙을 못 먹을 때.",
    "tags": "식당 계란 완숙 로코모코 브런치"
  },
  {
    "id": "ph-035",
    "cat": "식당·카페",
    "ko": "아이 음식을 먼저 내주실 수 있나요?",
    "en": "Could you bring the kids' food out first?",
    "tip": "배고파서 보챌 때 미국 식당들이 흔쾌히 해줍니다.",
    "tags": "식당 아이음식 먼저 빨리"
  },
  {
    "id": "ph-036",
    "cat": "식당·카페",
    "ko": "아직 저희 음식이 안 나왔어요.",
    "en": "We're still waiting on our food.",
    "tip": "25분 이상 안 나올 때 정중하게 확인하는 표현.",
    "tags": "식당 음식 아직 대기 확인"
  },
  {
    "id": "ph-037",
    "cat": "식당·카페",
    "ko": "이건 저희가 주문한 게 아닌 것 같아요.",
    "en": "I think there's a mix-up. We didn't order this.",
    "tip": "부드럽고 예의 바르게 오주문을 짚는 표현.",
    "tags": "식당 오주문 잘못나옴 교환"
  },
  {
    "id": "ph-038",
    "cat": "식당·카페",
    "ko": "음식이 조금 차가운데 데워주실 수 있나요?",
    "en": "This is a bit cold. Could you warm it up?",
    "tip": "컴플레인 없이 자연스럽게 요청.",
    "tags": "식당 차가움 데워주세요 전자레인지"
  },
  {
    "id": "ph-039",
    "cat": "식당·카페",
    "ko": "정말 맛있어요!",
    "en": "Everything is delicious!",
    "tip": "서버가 'How is everything?' 물을 때 가장 좋은 답.",
    "tags": "식당 맛있어요 칭찬 서버"
  },
  {
    "id": "ph-040",
    "cat": "식당·카페",
    "ko": "포장 용기 하나 주실 수 있나요?",
    "en": "Could I get a to-go box, please?",
    "tip": "미국은 남은 음식 포장이 당연합니다. 눈치 보지 마세요!",
    "tags": "식당 포장 용기 투고박스 남은음식"
  },
  {
    "id": "ph-041",
    "cat": "식당·카페",
    "ko": "봉투도 하나 주실 수 있나요?",
    "en": "Could I get a bag for this?",
    "tip": "하와이는 종이봉투에 $0.15 정도 추가될 수 있습니다.",
    "tags": "식당 포장 봉투 가방"
  },
  {
    "id": "ph-042",
    "cat": "식당·카페",
    "ko": "계산서 부탁드려요.",
    "en": "Could we get the check, please?",
    "tip": "'Check, please.'로 짧게 말해도 완벽.",
    "tags": "식당 계산서 체크 빌 check"
  },
  {
    "id": "ph-043",
    "cat": "식당·카페",
    "ko": "여기에 팁이 이미 포함되어 있나요?",
    "en": "Is gratuity already included?",
    "tip": "하와이 와이키키 식당 일부는 자동 서비스차지가 붙으니 꼭 확인!",
    "tags": "식당 팁 포함 여부 서비스차지 gratuity"
  },
  {
    "id": "ph-044",
    "cat": "식당·카페",
    "ko": "카드로 계산할게요.",
    "en": "I'll pay by card.",
    "tip": "현금은 'I'll pay in cash.'",
    "tags": "식당 결제 카드 현금"
  },
  {
    "id": "ph-045",
    "cat": "식당·카페",
    "ko": "영수증 하나 주세요.",
    "en": "Could I get a receipt, please?",
    "tip": "주차 밸리데이션이나 경비 정리 시 필요.",
    "tags": "식당 영수증 주차 인증 receipt"
  },
  {
    "id": "ph-046",
    "cat": "식당·카페",
    "ko": "여기서 먹고 갈게요.",
    "en": "For here, please.",
    "tip": "직원이 'For here or to go?'라고 물을 때.",
    "tags": "카페 식당 매장 식사 for here"
  },
  {
    "id": "ph-047",
    "cat": "식당·카페",
    "ko": "포장해 갈게요.",
    "en": "To go, please.",
    "tip": "카운터 포장 시 팁 부담이 확 줄어듭니다.",
    "tags": "카페 식당 포장 테이크아웃 to go"
  },
  {
    "id": "ph-048",
    "cat": "식당·카페",
    "ko": "아이스 아메리카노 톨 사이즈 한 잔 주세요.",
    "en": "Can I get a tall iced Americano, please?",
    "tip": "스벅·로컬 카페 만능 패턴 'Can I get a ...?'",
    "tags": "카페 커피 아이스아메리카노 주문"
  },
  {
    "id": "ph-049",
    "cat": "식당·카페",
    "ko": "아이스 라떼 디카페인으로 가능한가요?",
    "en": "Can I get an iced latte, decaf?",
    "tip": "오후 늦게 커피 마실 때 유용.",
    "tags": "카페 라떼 디카페인 decaf"
  },
  {
    "id": "ph-050",
    "cat": "식당·카페",
    "ko": "우유는 오트밀크로 바꿔주세요.",
    "en": "Can I swap to oat milk?",
    "tip": "아몬드밀크(almond milk), 두유(soy milk) 동일.",
    "tags": "카페 우유 변경 오트밀크"
  },
  {
    "id": "ph-051",
    "cat": "식당·카페",
    "ko": "덜 달게 해주세요.",
    "en": "Less sweet, please.",
    "tip": "하와이 아사이볼·쉐이브아이스·라떼가 달 때 필수!",
    "tags": "카페 덜달게 시럽 반만 당도"
  },
  {
    "id": "ph-052",
    "cat": "식당·카페",
    "ko": "시럽은 반만 넣어주세요.",
    "en": "Half sweet, please.",
    "tip": "코나 라떼·바닐라 라떼 시킬 때 딱 좋습니다.",
    "tags": "카페 시럽 반만 덜달게"
  },
  {
    "id": "ph-053",
    "cat": "식당·카페",
    "ko": "아이 마실 따뜻한 우유 한 잔 되나요?",
    "en": "Can I get a small steamed milk for my kid?",
    "tip": "'Not too hot'(너무 뜨겁지 않게)을 덧붙이면 완벽.",
    "tags": "카페 아이 우유 스팀밀크"
  },
  {
    "id": "ph-054",
    "cat": "식당·카페",
    "ko": "너무 뜨겁지 않게 해주세요.",
    "en": "Not too hot, please.",
    "tip": "아이용 코코아·우유·수프 주문 시.",
    "tags": "카페 식당 미지근하게 아이 뜨겁지않게"
  },
  {
    "id": "ph-055",
    "cat": "식당·카페",
    "ko": "아사이볼에 꿀은 빼주세요.",
    "en": "No honey on the acai bowl, please.",
    "tip": "아일랜드 빈티지 커피 등에서 꿀/그래놀라 조절 시.",
    "tags": "카페 아사이볼 꿀 빼주세요"
  },
  {
    "id": "ph-056",
    "cat": "식당·카페",
    "ko": "말라사다 6개 섞어서 포장해 주세요.",
    "en": "Can I get half a dozen assorted malasadas to go?",
    "tip": "레오나즈 베이커리 필수 문장! 12개는 'a dozen'.",
    "tags": "베이커리 레오나즈 말라사다 6개 포장"
  },
  {
    "id": "ph-057",
    "cat": "식당·카페",
    "ko": "오리지널 3개, 커스터드 3개 주세요.",
    "en": "Three original and three custard, please.",
    "tip": "레오나즈 베이커리·릴리하 베이커리 코코퍼프 주문 응용.",
    "tags": "베이커리 레오나즈 릴리하 개수 주문"
  },
  {
    "id": "ph-058",
    "cat": "식당·카페",
    "ko": "쉐이브 아이스 작은 사이즈로 시럽 3가지 고를게요.",
    "en": "A small shave ice with three flavors, please.",
    "tip": "마츠모토 쉐이브 아이스(할레이바) 실전 문장!",
    "tags": "할레이바 마츠모토 쉐이브아이스 빙수"
  },
  {
    "id": "ph-059",
    "cat": "식당·카페",
    "ko": "밑에 바닐라 아이스크림 추가해 주세요.",
    "en": "Add vanilla ice cream on the bottom, please.",
    "tip": "마츠모토 쉐이브 아이스 꿀조합 옵션.",
    "tags": "할레이바 마츠모토 아이스크림 추가"
  },
  {
    "id": "ph-060",
    "cat": "식당·카페",
    "ko": "연유도 뿌려주세요.",
    "en": "With condensed milk on top, please.",
    "tip": "마츠모토에서는 'Snow cap'(연유 토핑)이라고 합니다!",
    "tags": "할레이바 마츠모토 연유 스노우캡"
  },
  {
    "id": "ph-061",
    "cat": "식당·카페",
    "ko": "갈릭 쉬림프 하나, 버터 갈릭 하나 주세요.",
    "en": "One garlic shrimp and one butter garlic, please.",
    "tip": "지오바니 새우트럭(카카아코/노스쇼어) 주문.",
    "tags": "새우트럭 지오바니 갈릭쉬림프 주문"
  },
  {
    "id": "ph-062",
    "cat": "식당·카페",
    "ko": "밥 한 공기만 추가할 수 있나요?",
    "en": "Can I add an extra scoop of rice?",
    "tip": "하와이 플레이트 런치는 밥을 'scoop' 단위로 셉니다.",
    "tags": "식당 밥 추가 한공기 scoop 아이"
  },
  {
    "id": "ph-063",
    "cat": "식당·카페",
    "ko": "감자튀김에 소금은 빼주세요.",
    "en": "Fries with no salt, please.",
    "tip": "갓 튀긴 따뜻한 감자튀김이 나오고 아이 먹이기도 좋아요.",
    "tags": "식당 감자튀김 소금빼고 아이"
  },
  {
    "id": "ph-064",
    "cat": "식당·카페",
    "ko": "포케 볼 하나, 연어랑 참치 반반으로 주세요.",
    "en": "A poke bowl, half salmon and half ahi, please.",
    "tip": "푸드랜드·니코스 피어 38 포케 주문 핵심 문장!",
    "tags": "포케 푸드랜드 참치 연어 반반"
  },
  {
    "id": "ph-065",
    "cat": "식당·카페",
    "ko": "포케 소스 덜 맵게 해주세요. 마일드로요.",
    "en": "Mild sauce on the poke, please. Not spicy.",
    "tip": "스파이시 아히 대신 쇼유(Shoyu)나 리무(Limu) 추천.",
    "tags": "포케 안맵게 마일드 쇼유"
  },
  {
    "id": "ph-066",
    "cat": "식당·카페",
    "ko": "우동 면을 좀 더 부드럽게 삶아주실 수 있나요?",
    "en": "Could you cook the udon a bit softer?",
    "tip": "마루가메·츠루톤탄에서 만 2세 아이 먹일 때.",
    "tags": "식당 마루가메 우동 부드럽게 아이"
  },
  {
    "id": "ph-067",
    "cat": "식당·카페",
    "ko": "국물은 따로 담아주실 수 있나요?",
    "en": "Can you put the broth on the side?",
    "tip": "우동·라멘 포장 시 면이 불지 않게 하는 꿀팁.",
    "tags": "식당 우동 라멘 국물 따로 포장"
  },
  {
    "id": "ph-068",
    "cat": "식당·카페",
    "ko": "여기 화장실 어디 있나요?",
    "en": "Where is the restroom?",
    "tip": "미국에서는 'toilet'보다 'restroom'이 자연스럽습니다.",
    "tags": "식당 카페 화장실 restroom"
  },
  {
    "id": "ph-069",
    "cat": "식당·카페",
    "ko": "화장실 비밀번호가 뭔가요?",
    "en": "What's the restroom code?",
    "tip": "와이키키·카카아코 카페는 영수증이나 카운터에 비번이 있어요.",
    "tags": "카페 화장실 비밀번호 코드"
  },
  {
    "id": "ph-070",
    "cat": "식당·카페",
    "ko": "여기서 주차 인증(밸리데이션) 되나요?",
    "en": "Do you validate parking here?",
    "tip": "로열 하와이안·인터내셔널 마켓·H마트 등에서 필수!",
    "tags": "식당 주차 밸리데이션 인증 무료"
  },
  {
    "id": "ph-071",
    "cat": "식당·카페",
    "ko": "예약 없이 지금 바로 들어갈 수 있나요?",
    "en": "Do you take walk-ins right now?",
    "tip": "듀크스 와이키키 등 인기 식당 방문 시.",
    "tags": "식당 워크인 예약없이 바로"
  },
  {
    "id": "ph-072",
    "cat": "식당·카페",
    "ko": "어린이 음료는 뚜껑이랑 빨대 씌워주세요.",
    "en": "Can we get the kids' drink with a lid and straw?",
    "tip": "쏟는 참사를 막아주는 부모 필수 문장.",
    "tags": "식당 아이음료 뚜껑 빨대"
  },
  {
    "id": "ph-073",
    "cat": "식당·카페",
    "ko": "메뉴에 사진이 있는 버전 있나요?",
    "en": "Do you have a menu with pictures?",
    "tip": "메뉴 이름만 보고 감이 안 올 때 편하게 물어보세요.",
    "tags": "식당 메뉴 사진 picture"
  },
  {
    "id": "ph-074",
    "cat": "식당·카페",
    "ko": "이건 어떤 음식이에요?",
    "en": "What kind of dish is this?",
    "tip": "로컬 하와이 음식(라우라우·칼루아포크 등) 물어볼 때.",
    "tags": "식당 음식 설명 로컬메뉴"
  },
  {
    "id": "ph-075",
    "cat": "식당·카페",
    "ko": "여기 셀프 서비스인가요, 자리로 가져다주시나요?",
    "en": "Do we pick it up here or do you bring it out?",
    "tip": "푸드코트·카페에서 헷갈릴 때 1초 확인.",
    "tags": "식당 카페 셀프 픽업 서빙"
  },
  {
    "id": "ph-076",
    "cat": "식당·카페",
    "ko": "음식 나오면 이름을 불러주시나요?",
    "en": "Will you call my name when it's ready?",
    "tip": "마카이 마켓·새우트럭·카페에서 대기 시.",
    "tags": "식당 카페 호출 이름 대기"
  },
  {
    "id": "ph-077",
    "cat": "식당·카페",
    "ko": "아이가 바닥에 조금 흘렸어요, 죄송합니다.",
    "en": "Sorry, my kid spilled a little. Could I get some napkins?",
    "tip": "웃으며 먼저 말하면 직원들이 아주 친절히 도와줍니다.",
    "tags": "식당 아이 흘림 죄송 냅킨"
  },
  {
    "id": "ph-078",
    "cat": "식당·카페",
    "ko": "계산은 카운터에서 하나요, 자리에서 하나요?",
    "en": "Do we pay at the counter or at the table?",
    "tip": "하와이 로컬 다이너에서 자주 헷갈리는 포인트.",
    "tags": "식당 계산 카운터 테이블"
  },
  {
    "id": "ph-079",
    "cat": "식당·카페",
    "ko": "카드 두 장으로 나눠서 결제할 수 있나요?",
    "en": "Can we split the bill on two cards?",
    "tip": "지인과 식사하거나 한도 나눌 때.",
    "tags": "식당 더치페이 분할결제 카드"
  },
  {
    "id": "ph-080",
    "cat": "식당·카페",
    "ko": "잔돈은 안 주셔도 됩니다.",
    "en": "Keep the change.",
    "tip": "현금 결제 후 팁으로 남길 때 자연스러운 한마디.",
    "tags": "식당 현금 잔돈 팁"
  },
  {
    "id": "ph-081",
    "cat": "식당·카페",
    "ko": "이거 전자레인지에 살짝 데워주실 수 있나요?",
    "en": "Could you heat this up for a second?",
    "tip": "아이 이유식·간식·빵 데울 때.",
    "tags": "식당 카페 데우기 전자레인지 아이"
  },
  {
    "id": "ph-082",
    "cat": "식당·카페",
    "ko": "오늘의 스페셜 메뉴가 뭔가요?",
    "en": "What are today's specials?",
    "tip": "니코스 피어 38 같은 해산물 식당에서 신선한 생선 확인.",
    "tags": "식당 오늘의메뉴 스페셜 생선"
  },
  {
    "id": "ph-083",
    "cat": "식당·카페",
    "ko": "생선 요리에 가시가 있나요?",
    "en": "Does this fish have bones?",
    "tip": "만 5·2세 아이에게 생선 줄 때 꼭 확인!",
    "tags": "식당 생선 가시 뼈 아이"
  },
  {
    "id": "ph-084",
    "cat": "식당·카페",
    "ko": "디저트 메뉴 좀 볼 수 있을까요?",
    "en": "Could we see the dessert menu?",
    "tip": "듀크스 훌라파이 시킬 때!",
    "tags": "식당 디저트 훌라파이 메뉴"
  },
  {
    "id": "ph-085",
    "cat": "식당·카페",
    "ko": "잘 먹었습니다, 감사합니다!",
    "en": "Thank you so much, everything was great!",
    "tip": "식당 나올 때 웃으며 한마디.",
    "tags": "식당 인사 감사 잘먹었습니다"
  },
  {
    "id": "ph-086",
    "cat": "숙소·BBQ",
    "ko": "체크인 하려고 합니다. 예약자 이름은 Oh입니다.",
    "en": "Hi, I'd like to check in. The reservation is under Oh.",
    "tip": "여권과 보증금용 신용카드를 함께 내밀면 빠릅니다.",
    "tags": "숙소 체크인 예약 애스턴 선셋"
  },
  {
    "id": "ph-087",
    "cat": "숙소·BBQ",
    "ko": "조금 일찍 왔는데 얼리 체크인 가능할까요?",
    "en": "We arrived a bit early. Is early check-in available?",
    "tip": "오후 4시 전 도착 시. 안 되면 짐 보관으로 바로 연결.",
    "tags": "숙소 얼리체크인 일찍 도착"
  },
  {
    "id": "ph-088",
    "cat": "숙소·BBQ",
    "ko": "체크인 전까지 짐 좀 맡길 수 있나요?",
    "en": "Can we store our luggage until check-in?",
    "tip": "벨 데스크(Bell Desk)에서 보관표(claim ticket)를 줍니다.",
    "tags": "숙소 짐보관 캐리어 체크인전"
  },
  {
    "id": "ph-089",
    "cat": "숙소·BBQ",
    "ko": "체크아웃 후에도 몇 시간 짐 맡길 수 있나요?",
    "en": "Can we leave our bags here after check-out?",
    "tip": "귀국일 공항 가기 전 와이키키 잠깐 둘러볼 때.",
    "tags": "숙소 체크아웃 짐보관 귀국"
  },
  {
    "id": "ph-090",
    "cat": "숙소·BBQ",
    "ko": "2510호 예약했는데 객실 키 2장 받을 수 있나요?",
    "en": "We're in room 2510. Could we get two room keys?",
    "tip": "아빠 학회 기간에 엄마·아빠 각자 1장씩 필수!",
    "tags": "숙소 2510호 객실키 2장 카드키"
  },
  {
    "id": "ph-091",
    "cat": "숙소·BBQ",
    "ko": "셀프 주차장 진입은 어떻게 하나요?",
    "en": "How do we get into the self-parking garage?",
    "tip": "주차 게이트 카드 보증금 및 출입 방법 안내를 받습니다.",
    "tags": "숙소 주차 셀프주차 게이트카드"
  },
  {
    "id": "ph-092",
    "cat": "숙소·BBQ",
    "ko": "주차 게이트 카드가 작동하지 않아요.",
    "en": "Our parking gate card isn't working.",
    "tip": "카드 자성이 풀렸을 때 프런트에서 10초 만에 재발급.",
    "tags": "숙소 주차카드 오류 재발급"
  },
  {
    "id": "ph-093",
    "cat": "숙소·BBQ",
    "ko": "객실 키가 인식이 안 돼요. 다시 설정해 주세요.",
    "en": "Our room key stopped working. Could you reprogram it?",
    "tip": "스마트폰 옆에 두면 카드키가 종종 풀립니다.",
    "tags": "숙소 카드키 오류 재설정"
  },
  {
    "id": "ph-094",
    "cat": "숙소·BBQ",
    "ko": "와이파이 비밀번호가 뭔가요?",
    "en": "What's the Wi-Fi password?",
    "tip": "객실 카드 종이 케이스 안쪽에 적혀 있는 경우도 많습니다.",
    "tags": "숙소 와이파이 비번 인터넷"
  },
  {
    "id": "ph-095",
    "cat": "숙소·BBQ",
    "ko": "어메니티 피 혜택으로 비숍 박물관 무료 입장은 어떻게 쓰나요?",
    "en": "How do we use our room key for free Bishop Museum entry?",
    "tip": "객실 키 실물 제시로 성인 1인 + 만 17세 미만 자녀 무료!",
    "tags": "숙소 어메니티피 비숍박물관 무료입장 객실키"
  },
  {
    "id": "ph-096",
    "cat": "숙소·BBQ",
    "ko": "호놀룰루 미술관 무료 입장도 객실 키만 보여주면 되나요?",
    "en": "Do we just show our room key at the Honolulu Museum of Art too?",
    "tip": "비숍 박물관과 동일한 Aston 투숙객 혜택.",
    "tags": "숙소 호놀룰루미술관 무료입장 객실키"
  },
  {
    "id": "ph-097",
    "cat": "숙소·BBQ",
    "ko": "4층에서 비치타월 4장 빌리고 싶어요. 2510호입니다.",
    "en": "We'd like to borrow four beach towels. Room 2510.",
    "tip": "반납 안 하면 장당 요금이 청구되니 꼭 반납 체크!",
    "tags": "숙소 비치타월 4층 대여 2510호"
  },
  {
    "id": "ph-098",
    "cat": "숙소·BBQ",
    "ko": "비치타월 4장 반납할게요. 2510호입니다.",
    "en": "We're returning four beach towels for room 2510.",
    "tip": "반납 시 방 번호를 꼭 확인받으세요.",
    "tags": "숙소 비치타월 반납 4층"
  },
  {
    "id": "ph-099",
    "cat": "숙소·BBQ",
    "ko": "접이식 유아침대(Pack 'n Play) 요청할 수 있나요?",
    "en": "Could we request a Pack 'n Play for our room?",
    "tip": "만 2세 아이 낙상 방지용으로 필요 시 요청.",
    "tags": "숙소 유아침대 아기침대 팩앤플레이"
  },
  {
    "id": "ph-100",
    "cat": "숙소·BBQ",
    "ko": "전기포트(커피포트) 객실에 요청할 수 있나요?",
    "en": "Could we get an electric kettle for room 2510?",
    "tip": "컵라면·아이 따뜻한 물 끓일 때 유용.",
    "tags": "숙소 전기포트 커피포트 주전자"
  },
  {
    "id": "ph-101",
    "cat": "숙소·BBQ",
    "ko": "6층 BBQ 그릴은 예약 없이 선착순인가요?",
    "en": "Are the 6th-floor BBQ grills first-come, first-served?",
    "tip": "12/25 성탄 BBQ 전날 미리 확인해 두면 안전!",
    "tags": "숙소 6층 BBQ 그릴 예약 선착순"
  },
  {
    "id": "ph-102",
    "cat": "숙소·BBQ",
    "ko": "BBQ 그릴은 몇 시까지 이용할 수 있나요?",
    "en": "What time do the BBQ grills close?",
    "tip": "저녁 19:45 불꽃놀이와 시간 맞출 때 확인.",
    "tags": "숙소 6층 BBQ 마감시간 운영시간"
  },
  {
    "id": "ph-103",
    "cat": "숙소·BBQ",
    "ko": "BBQ용 집게나 도구는 어디서 빌리나요?",
    "en": "Where can we borrow BBQ tongs and utensils?",
    "tip": "4층/프런트 대여 여부 또는 2510호 주방 구비 확인.",
    "tags": "숙소 BBQ 집게 도구 대여"
  },
  {
    "id": "ph-104",
    "cat": "숙소·BBQ",
    "ko": "BBQ 그릴 가스 불이 안 켜져요.",
    "en": "The gas BBQ grill won't ignite. Could someone help?",
    "tip": "가스 밸브 잠김이나 점화기 문제 시 6층 직원/프런트 호출.",
    "tags": "숙소 BBQ 가스 불 안켜짐"
  },
  {
    "id": "ph-105",
    "cat": "숙소·BBQ",
    "ko": "6층 수영장은 몇 시부터 몇 시까지 여나요?",
    "en": "What are the pool hours on the 6th floor?",
    "tip": "아침/저녁 수영 가능 시간 확인.",
    "tags": "숙소 6층 수영장 시간"
  },
  {
    "id": "ph-106",
    "cat": "숙소·BBQ",
    "ko": "수영장에 아이 튜브 가져가도 되나요?",
    "en": "Are kids' floaties allowed in the pool?",
    "tip": "암링·소형 튜브 가능 여부 확인.",
    "tags": "숙소 수영장 튜브 암링 아이"
  },
  {
    "id": "ph-107",
    "cat": "숙소·BBQ",
    "ko": "세탁실은 몇 층에 있고 결제는 어떻게 하나요?",
    "en": "Where is the laundry room, and does it take cards or quarters?",
    "tip": "각 층 세탁실 동전/카드/앱 결제 방식 확인.",
    "tags": "숙소 세탁실 빨래 동전 카드"
  },
  {
    "id": "ph-108",
    "cat": "숙소·BBQ",
    "ko": "세탁기용 25센트 동전(쿼터)으로 바꿀 수 있나요?",
    "en": "Could I get quarters for the laundry machine?",
    "tip": "동전 투입식일 경우 프런트에서 지폐 교환.",
    "tags": "숙소 세탁실 동전 교환 쿼터"
  },
  {
    "id": "ph-109",
    "cat": "숙소·BBQ",
    "ko": "세탁기가 도중에 멈췄어요.",
    "en": "The washing machine stopped mid-cycle.",
    "tip": "세탁실 고장 시 프런트에 위치와 번호 알림.",
    "tags": "숙소 세탁기 고장 멈춤"
  },
  {
    "id": "ph-110",
    "cat": "숙소·BBQ",
    "ko": "수건 좀 더 가져다주실 수 있나요? 2510호입니다.",
    "en": "Could we get some extra towels for room 2510?",
    "tip": "아이 물놀이 후 수건이 금방 떨어집니다.",
    "tags": "숙소 수건 추가 2510호"
  },
  {
    "id": "ph-111",
    "cat": "숙소·BBQ",
    "ko": "화장지랑 키친타월 좀 더 주실 수 있나요?",
    "en": "Could we get extra toilet paper and paper towels?",
    "tip": "풀키친 콘도 장기 숙박 시 필수 요청.",
    "tags": "숙소 휴지 화장지 키친타월 추가"
  },
  {
    "id": "ph-112",
    "cat": "숙소·BBQ",
    "ko": "주방 세제랑 수세미가 다 떨어졌어요.",
    "en": "We're out of dish soap and sponges.",
    "tip": "2510호 설거지 비품 리필 요청.",
    "tags": "숙소 주방세제 수세미 설거지"
  },
  {
    "id": "ph-113",
    "cat": "숙소·BBQ",
    "ko": "쓰레기봉투 좀 더 주실 수 있나요?",
    "en": "Could we get a few more trash bags?",
    "tip": "음식물·포장 쓰레기가 많이 나오는 4인 가족 필수.",
    "tags": "숙소 쓰레기봉투 추가"
  },
  {
    "id": "ph-114",
    "cat": "숙소·BBQ",
    "ko": "쓰레기는 어디에 버리면 되나요?",
    "en": "Where is the trash chute on our floor?",
    "tip": "미국 콘도는 복도에 쓰레기 투입구(trash chute)가 있습니다.",
    "tags": "숙소 쓰레기 버리는곳 슈트"
  },
  {
    "id": "ph-115",
    "cat": "숙소·BBQ",
    "ko": "오늘은 객실 청소 안 해주셔도 됩니다.",
    "en": "We don't need housekeeping today, thank you.",
    "tip": "아이 낮잠 시간 겹칠 때 문고리 DND 걸거나 프런트 안내.",
    "tags": "숙소 청소 생략 낮잠 하우스키핑"
  },
  {
    "id": "ph-116",
    "cat": "숙소·BBQ",
    "ko": "수건만 새 걸로 바꿔주실 수 있나요?",
    "en": "Could we just get fresh towels? No full cleaning needed.",
    "tip": "정리 부담 없이 수건만 교체받고 싶을 때.",
    "tags": "숙소 수건교체 청소없이"
  },
  {
    "id": "ph-117",
    "cat": "숙소·BBQ",
    "ko": "에어컨이 너무 시끄러워요 / 시원하지 않아요.",
    "en": "The AC isn't cooling well. Could someone check it?",
    "tip": "체크인 직후 바로 확인하는 게 좋습니다.",
    "tags": "숙소 에어컨 고장 안시원"
  },
  {
    "id": "ph-118",
    "cat": "숙소·BBQ",
    "ko": "욕조 배수가 잘 안 내려가요.",
    "en": "The bathtub drain is clogged.",
    "tip": "모래 씻어내다 막혔을 때 바로 요청.",
    "tags": "숙소 욕조 배수 막힘"
  },
  {
    "id": "ph-119",
    "cat": "숙소·BBQ",
    "ko": "냉장고가 충분히 차갑지 않아요.",
    "en": "The fridge doesn't seem cold enough.",
    "tip": "코스트코 장보기 직전 냉장고 온도 체크 필수!",
    "tags": "숙소 냉장고 온도 고장"
  },
  {
    "id": "ph-120",
    "cat": "숙소·BBQ",
    "ko": "인덕션(스토브) 켜는 법을 잘 모르겠어요.",
    "en": "I'm not sure how to turn on the stove.",
    "tip": "잠금장치(child lock)가 걸려 있는 경우가 종종 있습니다.",
    "tags": "숙소 가스레인지 인덕션 스토브 풀키친"
  },
  {
    "id": "ph-121",
    "cat": "숙소·BBQ",
    "ko": "베개랑 여분 담요 하나 더 주실 수 있나요?",
    "en": "Could we get an extra pillow and blanket?",
    "tip": "소파베드나 아이용 추가 침구 필요 시.",
    "tags": "숙소 베개 담요 추가 침구"
  },
  {
    "id": "ph-122",
    "cat": "숙소·BBQ",
    "ko": "객실 안에 밥솥이 있나요?",
    "en": "Is there a rice cooker in the room?",
    "tip": "없다면 프런트 대여 가능 여부('Can we borrow one?') 문의.",
    "tags": "숙소 밥솥 풀키친 2510호"
  },
  {
    "id": "ph-123",
    "cat": "숙소·BBQ",
    "ko": "5층 미니마트는 몇 시까지 여나요?",
    "en": "What time does the mini-mart on the 5th floor close?",
    "tip": "밤에 우유·생수·간식 급하게 살 때.",
    "tags": "숙소 5층 미니마트 편의점 시간"
  },
  {
    "id": "ph-124",
    "cat": "숙소·BBQ",
    "ko": "얼음 기계는 몇 층에 있나요?",
    "en": "Which floor has the ice machine?",
    "tip": "보냉백에 얼음 채우거나 시원한 음료 마실 때.",
    "tags": "숙소 얼음 제빙기 아이스머신"
  },
  {
    "id": "ph-125",
    "cat": "숙소·BBQ",
    "ko": "정수기나 물 채울 곳이 있나요?",
    "en": "Is there a water refill station?",
    "tip": "로비나 6층 데크에 필터 정수기가 있는 경우가 많습니다.",
    "tags": "숙소 정수기 물 리필"
  },
  {
    "id": "ph-126",
    "cat": "숙소·BBQ",
    "ko": "택배(아마존 등)가 제 이름으로 도착했나요?",
    "en": "Has a package arrived under the name Oh?",
    "tip": "현지에서 아마존 등으로 물건 시켰을 때.",
    "tags": "숙소 택배 아마존 패키지 수령"
  },
  {
    "id": "ph-127",
    "cat": "숙소·BBQ",
    "ko": "6층 공사가 평일 몇 시부터 몇 시까지인가요?",
    "en": "What hours is the 6th-floor renovation on weekdays?",
    "tip": "12월 평일 낮잠 시간 소음 확인용.",
    "tags": "숙소 6층 공사 시간 소음"
  },
  {
    "id": "ph-128",
    "cat": "숙소·BBQ",
    "ko": "모래 씻어내는 야외 샤워기가 어디 있나요?",
    "en": "Where is the outdoor shower to rinse off sand?",
    "tip": "해변 다녀와서 객실 들어가기 전 모래 씻기!",
    "tags": "숙소 샤워기 모래 해변 씻기"
  },
  {
    "id": "ph-129",
    "cat": "숙소·BBQ",
    "ko": "유모차를 로비에 잠깐 세워둬도 되나요?",
    "en": "Is it okay to leave our stroller here for a minute?",
    "tip": "체크인·엘리베이터 대기 시.",
    "tags": "숙소 유모차 로비 보관"
  },
  {
    "id": "ph-130",
    "cat": "숙소·BBQ",
    "ko": "방에 키를 두고 문을 잠갔어요.",
    "en": "I locked myself out of room 2510.",
    "tip": "신분증 확인 후 바로 열어줍니다.",
    "tags": "숙소 문잠김 키두고나옴 2510호"
  },
  {
    "id": "ph-131",
    "cat": "숙소·BBQ",
    "ko": "화장실 전구가 나갔어요.",
    "en": "The bathroom light bulb is out.",
    "tip": "간단한 시설 수리 요청.",
    "tags": "숙소 전구 불 나감 수리"
  },
  {
    "id": "ph-132",
    "cat": "숙소·BBQ",
    "ko": "소파베드 펼치는 걸 도와주실 수 있나요?",
    "en": "Could someone help us set up the sofa bed?",
    "tip": "시트와 베개 세팅까지 같이 요청 가능.",
    "tags": "숙소 소파베드 침대 세팅"
  },
  {
    "id": "ph-133",
    "cat": "숙소·BBQ",
    "ko": "체크아웃 시간이 몇 시인가요?",
    "en": "What time is check-out?",
    "tip": "보통 오전 11시. 귀국일 09:30 출발 예정이라 여유롭습니다.",
    "tags": "숙소 체크아웃 시간"
  },
  {
    "id": "ph-134",
    "cat": "숙소·BBQ",
    "ko": "레이트 체크아웃이 가능할까요?",
    "en": "Is late check-out available?",
    "tip": "필요 시 추가 요금('Is there a fee?')도 함께 확인.",
    "tags": "숙소 레이트체크아웃 연장"
  },
  {
    "id": "ph-135",
    "cat": "숙소·BBQ",
    "ko": "체크아웃 하려고 합니다. 2510호입니다.",
    "en": "We'd like to check out. Room 2510.",
    "tip": "주차 게이트 카드 보증금 환불도 같이 챙기세요!",
    "tags": "숙소 체크아웃 2510호"
  },
  {
    "id": "ph-136",
    "cat": "숙소·BBQ",
    "ko": "주차 게이트 카드 반납합니다. 보증금 환불되나요?",
    "en": "Here's our parking gate card. Will the deposit be refunded?",
    "tip": "Aston Sunset 주차 카드 보증금 환불 확인!",
    "tags": "숙소 주차카드 반납 보증금 환불"
  },
  {
    "id": "ph-137",
    "cat": "숙소·BBQ",
    "ko": "최종 결제 내역서(영수증)를 이메일로 보내주세요.",
    "en": "Could you email me the final itemized receipt?",
    "tip": "어메니티 피·주차 등 오청구 없는지 확인 필수.",
    "tags": "숙소 영수증 내역서 체크아웃"
  },
  {
    "id": "ph-138",
    "cat": "숙소·BBQ",
    "ko": "이 항목은 무슨 요금인가요?",
    "en": "Could you explain this charge on my bill?",
    "tip": "모르는 항목이 찍혀 있을 때 정중하게 확인.",
    "tags": "숙소 요금 확인 청구 오류"
  },
  {
    "id": "ph-139",
    "cat": "숙소·BBQ",
    "ko": "예약할 때 이미 결제된 항목인 것 같아요.",
    "en": "I believe this was already prepaid.",
    "tip": "선결제 숙소에서 중복 청구 막는 핵심 문장.",
    "tags": "숙소 선결제 중복청구 확인"
  },
  {
    "id": "ph-140",
    "cat": "숙소·BBQ",
    "ko": "근처에 걸어갈 만한 편의점이나 마트가 어디 있나요?",
    "en": "Is there a convenience store within walking distance?",
    "tip": "ABC 스토어나 Waikiki Market 방향 확인.",
    "tags": "숙소 근처 편의점 마트 도보"
  },
  {
    "id": "ph-141",
    "cat": "숙소·BBQ",
    "ko": "근처에 우버 타기 좋은 픽업 위치가 어디인가요?",
    "en": "Where's the best spot for Uber pickup here?",
    "tip": "일방통행이라 정문/측면 픽업 존이 따로 있을 수 있어요.",
    "tags": "숙소 우버 픽업 위치"
  },
  {
    "id": "ph-142",
    "cat": "숙소·BBQ",
    "ko": "투어 버스가 숙소 앞 어디로 픽업 오나요?",
    "en": "Where do tour buses pick up in front of the hotel?",
    "tip": "12/20 거북이 스노클링 07:25 픽업 전날 미리 확인!",
    "tags": "숙소 투어 픽업 위치 버스 거북이"
  },
  {
    "id": "ph-143",
    "cat": "숙소·BBQ",
    "ko": "객실 전화로 프런트는 몇 번 누르면 되나요?",
    "en": "What number do I dial for the front desk?",
    "tip": "보통 0번이지만 체크인 시 확인해 두면 편합니다.",
    "tags": "숙소 객실전화 프런트 번호"
  },
  {
    "id": "ph-144",
    "cat": "숙소·BBQ",
    "ko": "이 주변 밤에 걸어 다녀도 안전한가요?",
    "en": "Is it safe to walk around here at night?",
    "tip": "저녁 산책 동선 확인할 때.",
    "tags": "숙소 밤 안전 산책"
  },
  {
    "id": "ph-145",
    "cat": "숙소·BBQ",
    "ko": "우산 좀 빌릴 수 있나요?",
    "en": "Do you have umbrellas we can borrow?",
    "tip": "12월 하와이 갑작스러운 스콜 대비!",
    "tags": "숙소 우산 대여 비 스콜"
  },
  {
    "id": "ph-146",
    "cat": "숙소·BBQ",
    "ko": "방에 개미가 조금 보여요.",
    "en": "We noticed a few ants in the kitchen.",
    "tip": "열대 하와이 콘도에서 흔한 일—바로 스프레이/방역 요청.",
    "tags": "숙소 개미 벌레 주방"
  },
  {
    "id": "ph-147",
    "cat": "숙소·BBQ",
    "ko": "수하물 무게 재는 저울이 로비에 있나요?",
    "en": "Do you have a luggage scale in the lobby?",
    "tip": "12/26 귀국 짐 정리 때 23kg 초과 방지 필수!",
    "tags": "숙소 저울 캐리어 무게 귀국"
  },
  {
    "id": "ph-148",
    "cat": "숙소·BBQ",
    "ko": "프린트할 서류가 있는데 출력할 수 있나요?",
    "en": "Is there a place to print a document?",
    "tip": "바우처나 서류 급히 인쇄해야 할 때.",
    "tags": "숙소 프린트 출력 인쇄"
  },
  {
    "id": "ph-149",
    "cat": "숙소·BBQ",
    "ko": "잘 쉬다 갑니다, 감사했어요!",
    "en": "We had a wonderful stay. Thank you!",
    "tip": "체크아웃 시 따뜻한 마무리 인사.",
    "tags": "숙소 체크아웃 인사 감사"
  },
  {
    "id": "ph-150",
    "cat": "숙소·BBQ",
    "ko": "방에 놓고 온 물건이 있는지 확인해 주실 수 있나요?",
    "en": "Could you check if we left anything in room 2510?",
    "tip": "체크아웃 직후 충전기·아이 애착인형 떠올랐을 때.",
    "tags": "숙소 분실물 놓고옴 2510호"
  },
  {
    "id": "ph-151",
    "cat": "마트·쇼핑",
    "ko": "이거 어디 코너에 있나요?",
    "en": "Excuse me, which aisle is this in?",
    "tip": "'Aisle 5'(5번 통로) 식으로 알려줍니다.",
    "tags": "마트 위치 통로 찾기 aisle"
  },
  {
    "id": "ph-152",
    "cat": "마트·쇼핑",
    "ko": "계란이랑 우유는 어디에 있나요?",
    "en": "Where can I find eggs and milk?",
    "tip": "코스트코·타깃·푸드랜드에서 바로 찾기.",
    "tags": "마트 계란 우유 위치 장보기"
  },
  {
    "id": "ph-153",
    "cat": "마트·쇼핑",
    "ko": "포케 코너가 어디 있나요?",
    "en": "Where is the poke counter?",
    "tip": "푸드랜드·코스트코에서 생포케 살 때.",
    "tags": "마트 푸드랜드 코스트코 포케 위치"
  },
  {
    "id": "ph-154",
    "cat": "마트·쇼핑",
    "ko": "로티세리 치킨은 어디에 있나요?",
    "en": "Where are the rotisserie chickens?",
    "tip": "코스트코 첫날 밤 $4.99 치킨 찾을 때!",
    "tags": "마트 코스트코 로티세리 치킨"
  },
  {
    "id": "ph-155",
    "cat": "마트·쇼핑",
    "ko": "이 파파야 지금 바로 먹어도 될 만큼 익었나요?",
    "en": "Is this papaya ripe enough to eat today?",
    "tip": "하와이 과일 고를 때 현지 직원에게 물어보면 최고!",
    "tags": "마트 과일 파파야 익은거 고르기"
  },
  {
    "id": "ph-156",
    "cat": "마트·쇼핑",
    "ko": "이 파인애플 중에 제일 달콤한 걸로 골라주실 수 있나요?",
    "en": "Could you help me pick a sweet pineapple?",
    "tip": "과일 코너 직원이 냄새와 색으로 기막히게 골라줍니다.",
    "tags": "마트 파인애플 과일 달콤한 고르기"
  },
  {
    "id": "ph-157",
    "cat": "마트·쇼핑",
    "ko": "이거 시식해 볼 수 있나요?",
    "en": "Can I try a sample?",
    "tip": "푸드랜드 포케나 쿠키 매장(호놀룰루 쿠키)에서 만능!",
    "tags": "마트 쿠키 포케 시식 샘플"
  },
  {
    "id": "ph-158",
    "cat": "마트·쇼핑",
    "ko": "이 포케 반 파운드(약 220g)만 담아주세요.",
    "en": "Can I get half a pound of this poke, please?",
    "tip": "푸드랜드 포케는 파운드(lb) 단위. 1/2 lb가 딱 1끼!",
    "tags": "마트 푸드랜드 포케 반파운드 주문"
  },
  {
    "id": "ph-159",
    "cat": "마트·쇼핑",
    "ko": "코스트코 한국 회원카드도 쓸 수 있죠?",
    "en": "Can I use my Korean Costco membership card here?",
    "tip": "전 세계 코스트코 공통 사용 가능! 계산대 스캔만 하면 끝.",
    "tags": "마트 코스트코 회원카드 한국"
  },
  {
    "id": "ph-160",
    "cat": "마트·쇼핑",
    "ko": "셀프 계산대 사용해도 되나요?",
    "en": "Can I use self-checkout?",
    "tip": "줄이 길 때 소량 구매 시 훨씬 빠릅니다.",
    "tags": "마트 셀프계산대 결제"
  },
  {
    "id": "ph-161",
    "cat": "마트·쇼핑",
    "ko": "봉투는 괜찮아요, 장바구니 가져왔어요.",
    "en": "No bag needed, I brought my own.",
    "tip": "오아후 유료 봉투($0.15) 안 살 때 1초 대답.",
    "tags": "마트 봉투 장바구니 에코백"
  },
  {
    "id": "ph-162",
    "cat": "마트·쇼핑",
    "ko": "종이봉투 두 개 주세요.",
    "en": "Two paper bags, please.",
    "tip": "장바구니 깜빡했을 때.",
    "tags": "마트 봉투 종이봉투 구매"
  },
  {
    "id": "ph-163",
    "cat": "마트·쇼핑",
    "ko": "이거 가격표가 안 보이는데 얼마인가요?",
    "en": "How much is this? I don't see a price tag.",
    "tip": "마트·아울렛·스왑밋 어디서나 만능.",
    "tags": "쇼핑 마트 가격 얼마 price"
  },
  {
    "id": "ph-164",
    "cat": "마트·쇼핑",
    "ko": "회원가(할인가) 적용받으려면 어떻게 하나요?",
    "en": "How do I get the member price?",
    "tip": "푸드랜드 Maika'i나 세이프웨이에서 비회원가 폭탄 방지!",
    "tags": "마트 회원가 할인 푸드랜드 세이프웨이"
  },
  {
    "id": "ph-165",
    "cat": "마트·쇼핑",
    "ko": "전화번호 입력 없이 회원 할인 받을 수 있나요?",
    "en": "Can you scan a store card for the member discount?",
    "tip": "외국인 여행자라고 하면 계산원이 매장 공용 카드를 찍어주기도 합니다.",
    "tags": "마트 회원카드 할인 스캔"
  },
  {
    "id": "ph-166",
    "cat": "마트·쇼핑",
    "ko": "이거 세일 중인 상품 맞나요?",
    "en": "Is this item on sale?",
    "tip": "진열대 위치가 헷갈릴 때 계산 전 확인.",
    "tags": "쇼핑 마트 세일 할인 확인"
  },
  {
    "id": "ph-167",
    "cat": "마트·쇼핑",
    "ko": "추가 할인이나 쿠폰이 있나요?",
    "en": "Are there any extra discounts or coupons?",
    "tip": "와이켈레 아울렛·알라모아나 매장에서 필수 질문!",
    "tags": "쇼핑 아울렛 와이켈레 쿠폰 할인"
  },
  {
    "id": "ph-168",
    "cat": "마트·쇼핑",
    "ko": "그냥 구경만 할게요, 감사합니다.",
    "en": "I'm just looking, thank you.",
    "tip": "직원이 'Can I help you find anything?' 물을 때 가장 자연스러운 답.",
    "tags": "쇼핑 구경 그냥 둘러보기"
  },
  {
    "id": "ph-169",
    "cat": "마트·쇼핑",
    "ko": "이 디자인 더 큰 사이즈 있나요?",
    "en": "Do you have this in a larger size?",
    "tip": "더 작은 사이즈는 'in a smaller size'.",
    "tags": "쇼핑 옷 신발 사이즈 큰거 작은거"
  },
  {
    "id": "ph-170",
    "cat": "마트·쇼핑",
    "ko": "만 5세(또는 2세) 아이 사이즈가 어느 건가요?",
    "en": "What size would fit a five-year-old?",
    "tip": "만 2세는 'a two-year-old'. 미국 아동 사이즈(2T, 5T 등) 확인.",
    "tags": "쇼핑 아이옷 유아의류 사이즈 만5세 만2세"
  },
  {
    "id": "ph-171",
    "cat": "마트·쇼핑",
    "ko": "이 신발 신어봐도 될까요?",
    "en": "Can I try these shoes on?",
    "tip": "올루카이·크록스·러닝화 매장에서 필수.",
    "tags": "쇼핑 신발 신어보기 크록스 올루카이"
  },
  {
    "id": "ph-172",
    "cat": "마트·쇼핑",
    "ko": "이거 입어봐도 될까요? 탈의실이 어디예요?",
    "en": "Can I try this on? Where's the fitting room?",
    "tip": "미국은 'dressing room' 또는 'fitting room'.",
    "tags": "쇼핑 옷 입어보기 탈의실"
  },
  {
    "id": "ph-173",
    "cat": "마트·쇼핑",
    "ko": "다른 색상도 있나요?",
    "en": "Does this come in other colors?",
    "tip": "알로하 컬렉션 가방·텀블러·의류 고를 때.",
    "tags": "쇼핑 색상 다른색 컬러"
  },
  {
    "id": "ph-174",
    "cat": "마트·쇼핑",
    "ko": "새 상품(재고)으로 하나 꺼내주실 수 있나요?",
    "en": "Do you have a brand new one in the back?",
    "tip": "진열 상품에 흠집이 있거나 지저분할 때.",
    "tags": "쇼핑 새상품 재고 창고"
  },
  {
    "id": "ph-175",
    "cat": "마트·쇼핑",
    "ko": "하와이 한정판 제품이 어떤 거예요?",
    "en": "Which ones are Hawaii exclusives?",
    "tip": "스타벅스 텀블러·크록스 지비츠·ABC 산리오·딘앤델루카 필수 질문!",
    "tags": "쇼핑 하와이한정 한정판 스벅 크록스"
  },
  {
    "id": "ph-176",
    "cat": "마트·쇼핑",
    "ko": "여기에 '2026'이랑 가족 이름 각인해 주실 수 있나요?",
    "en": "Can you personalize this with '2026' and our family name?",
    "tip": "Santa's Pen 크리스마스 오너먼트 무료 수작업 각인 요청!",
    "tags": "쇼핑 오너먼트 각인 2026 크리스마스"
  },
  {
    "id": "ph-177",
    "cat": "마트·쇼핑",
    "ko": "각인하는 데 얼마나 걸리나요?",
    "en": "How long does the personalization take?",
    "tip": "보통 5–15분. 주변 구경하고 찾아올 때 확인.",
    "tags": "쇼핑 오너먼트 각인 시간"
  },
  {
    "id": "ph-178",
    "cat": "마트·쇼핑",
    "ko": "선물용으로 포장해 주실 수 있나요?",
    "en": "Could you gift wrap this, please?",
    "tip": "선물용 쇼핑백만 필요할 땐 'Could I get a gift bag?'",
    "tags": "쇼핑 선물포장 기프트백"
  },
  {
    "id": "ph-179",
    "cat": "마트·쇼핑",
    "ko": "선물용이라 작은 쇼핑백 몇 개만 더 주실 수 있나요?",
    "en": "These are gifts. Could I get a few extra small bags?",
    "tip": "호놀룰루 쿠키·빅아일랜드 캔디즈에서 나눠 줄 때 최고!",
    "tags": "쇼핑 선물 쇼핑백 쿠키 추가"
  },
  {
    "id": "ph-180",
    "cat": "마트·쇼핑",
    "ko": "비행기 타고 한국 가는데 깨지지 않게 싸주실 수 있나요?",
    "en": "We're flying to Korea. Could you wrap it well?",
    "tip": "꿀·릴리코이 버터·럼주·유리 오너먼트 구매 시.",
    "tags": "쇼핑 포장 깨지지않게 유리 비행기"
  },
  {
    "id": "ph-181",
    "cat": "마트·쇼핑",
    "ko": "이거 100% 코나 커피 맞나요, 블렌드인가요?",
    "en": "Is this 100% Kona coffee or a blend?",
    "tip": "10% 블렌드와 100% 코나 가격 차이가 크므로 꼭 확인!",
    "tags": "쇼핑 커피 코나 100% 블렌드"
  },
  {
    "id": "ph-182",
    "cat": "마트·쇼핑",
    "ko": "커피 원두로 주세요 / 드립용으로 갈아주세요.",
    "en": "Whole bean, please. / Could you grind it for drip?",
    "tip": "집에 그라인더 없으면 갈아달라고 요청!",
    "tags": "쇼핑 커피 원두 분쇄 드립"
  },
  {
    "id": "ph-183",
    "cat": "마트·쇼핑",
    "ko": "유통기한이 제일 넉넉한 걸로 주실 수 있나요?",
    "en": "Could I get one with the latest expiration date?",
    "tip": "쿠키·초콜릿 선물 살 때 필수 확인.",
    "tags": "쇼핑 유통기한 쿠키 선물"
  },
  {
    "id": "ph-184",
    "cat": "마트·쇼핑",
    "ko": "이거 기내 수하물로 들고 탈 수 있는 크기인가요?",
    "en": "Is this under 100ml for carry-on?",
    "tip": "꿀·잼·화장품·선크림 등 액체류 확인.",
    "tags": "쇼핑 기내반입 액체 100ml"
  },
  {
    "id": "ph-185",
    "cat": "마트·쇼핑",
    "ko": "이거 산호초 보호(리프 세이프) 선크림 맞나요?",
    "en": "Is this reef-safe sunscreen?",
    "tip": "하와이 법령상 옥시벤존/옥티녹세이트 프리 제품 확인.",
    "tags": "쇼핑 선크림 리프세이프 산호초"
  },
  {
    "id": "ph-186",
    "cat": "마트·쇼핑",
    "ko": "ABC 스토어 영수증 합산 사은품 받을 수 있나요?",
    "en": "Can I redeem my ABC Stores receipts for a free gift?",
    "tip": "$100 이상 합산 영수증으로 무료 에코백/머그 등 교환!",
    "tags": "쇼핑 ABC스토어 영수증 사은품 무료백"
  },
  {
    "id": "ph-187",
    "cat": "마트·쇼핑",
    "ko": "아울라니에서 $50 이상 샀는데 무료 주차 인증해 주세요.",
    "en": "We spent over $50. Could you validate our parking?",
    "tip": "아울라니 올루멜 굿즈 쇼핑 시 2.5시간 무료 주차!",
    "tags": "쇼핑 아울라니 올루멜 주차 인증"
  },
  {
    "id": "ph-188",
    "cat": "마트·쇼핑",
    "ko": "이거 다른 사이즈로 교환할 수 있나요?",
    "en": "Can I exchange this for a different size?",
    "tip": "영수증과 택(tag)을 그대로 가지고 가세요.",
    "tags": "쇼핑 교환 사이즈 영수증"
  },
  {
    "id": "ph-189",
    "cat": "마트·쇼핑",
    "ko": "이거 환불(반품)하고 싶어요.",
    "en": "I'd like to return this, please.",
    "tip": "'Was anything wrong with it?' 물으면 'It didn't fit.'(안 맞아요).",
    "tags": "쇼핑 환불 반품 return"
  },
  {
    "id": "ph-190",
    "cat": "마트·쇼핑",
    "ko": "영수증에 가격이 잘못 찍힌 것 같아요.",
    "en": "I think I was overcharged for this item.",
    "tip": "계산 직후 영수증 확인하고 바로 말하면 즉시 차액 환불.",
    "tags": "마트 쇼핑 영수증 가격오류 과다청구"
  },
  {
    "id": "ph-191",
    "cat": "마트·쇼핑",
    "ko": "이건 빼고 계산해 주세요.",
    "en": "Actually, I'll pass on this one.",
    "tip": "계산대에서 마음이 바뀌었을 때 깔끔한 표현.",
    "tags": "쇼핑 마트 취소 빼주세요"
  },
  {
    "id": "ph-192",
    "cat": "마트·쇼핑",
    "ko": "이거 잠깐 맡겨두고 나중에 찾아가도 되나요?",
    "en": "Can you hold this for me until later today?",
    "tip": "아울렛·쇼핑몰에서 짐이 무거울 때.",
    "tags": "쇼핑 보관 홀드 맡기기"
  },
  {
    "id": "ph-193",
    "cat": "마트·쇼핑",
    "ko": "스왑밋 입장료 성인 둘, 아이 둘 얼마예요?",
    "en": "How much is admission for two adults and two kids?",
    "tip": "알로하 스왑밋 성인 $2 현금 전용, 아이 무료!",
    "tags": "쇼핑 스왑밋 입장료 현금"
  },
  {
    "id": "ph-194",
    "cat": "마트·쇼핑",
    "ko": "여러 개 사면 조금 깎아주실 수 있나요?",
    "en": "If I buy several, can you give me a little discount?",
    "tip": "알로하 스왑밋에서 어린이집 단체 선물 살 때 유용!",
    "tags": "쇼핑 스왑밋 흥정 할인 여러개"
  },
  {
    "id": "ph-195",
    "cat": "마트·쇼핑",
    "ko": "이거 하와이 현지에서 만든 제품인가요?",
    "en": "Is this made locally in Hawaii?",
    "tip": "중국산 기념품 말고 진짜 로컬 제품 고를 때.",
    "tags": "쇼핑 로컬 하와이산 메이드인하와이"
  },
  {
    "id": "ph-196",
    "cat": "마트·쇼핑",
    "ko": "세포라 20% 할인 코드 적용해 주세요.",
    "en": "Could you apply the 20% holiday discount?",
    "tip": "12/14 도착 당일 Sephora/Ulta 막차 할인 챙길 때!",
    "tags": "쇼핑 세포라 울타 20% 할인"
  },
  {
    "id": "ph-197",
    "cat": "마트·쇼핑",
    "ko": "이 제품 샘플 조금 테스트해 봐도 될까요?",
    "en": "Could I try a sample of this?",
    "tip": "세포라·바디케어 매장에서 향·제형 확인.",
    "tags": "쇼핑 세포라 화장품 테스트 샘플"
  },
  {
    "id": "ph-198",
    "cat": "마트·쇼핑",
    "ko": "어린이집 친구들 줄 가성비 작은 선물 추천해 주세요.",
    "en": "What's a good small gift for a preschool class?",
    "tip": "타깃 크레용·개별 쿠키·작은 키링 등 찾을 때.",
    "tags": "쇼핑 어린이집 친구 단체 선물"
  },
  {
    "id": "ph-199",
    "cat": "마트·쇼핑",
    "ko": "이건 냉장 보관해야 하나요?",
    "en": "Does this need to be refrigerated?",
    "tip": "릴리코이 버터·포케·초콜릿·베이커리 구매 시.",
    "tags": "마트 쇼핑 냉장보관 상온"
  },
  {
    "id": "ph-200",
    "cat": "마트·쇼핑",
    "ko": "얼음팩(드라이아이스) 같이 살 수 있나요?",
    "en": "Do you sell ice packs here?",
    "tip": "정육·초콜릿 이동 시 녹는 것 방지.",
    "tags": "마트 아이스팩 얼음 보냉"
  },
  {
    "id": "ph-201",
    "cat": "마트·쇼핑",
    "ko": "여기도 애플페이(탭 결제) 되나요?",
    "en": "Do you take Apple Pay?",
    "tip": "탭 투 페이(Tap to pay) 지원 여부 확인.",
    "tags": "쇼핑 마트 애플페이 카드 탭결제"
  },
  {
    "id": "ph-202",
    "cat": "마트·쇼핑",
    "ko": "현금 결제 시 잔돈이 있나요?",
    "en": "Do you have change for a $50?",
    "tip": "스왑밋·푸드트럭에서 큰 지폐 낼 때.",
    "tags": "쇼핑 현금 잔돈 거스름돈"
  },
  {
    "id": "ph-203",
    "cat": "마트·쇼핑",
    "ko": "이 고기 구이용으로 괜찮나요?",
    "en": "Is this cut good for grilling?",
    "tip": "6층 BBQ용 스테이크(립아이·채끝) 고를 때.",
    "tags": "마트 정육 BBQ 스테이크 고기"
  },
  {
    "id": "ph-204",
    "cat": "마트·쇼핑",
    "ko": "이거 전자레인지로 몇 분 돌리면 되나요?",
    "en": "How long do I microwave this?",
    "tip": "코스트코·타깃 간편식 조리법 모를 때.",
    "tags": "마트 간편식 전자레인지 조리"
  },
  {
    "id": "ph-205",
    "cat": "마트·쇼핑",
    "ko": "한국 음식(김치·라면) 코너가 어디 있나요?",
    "en": "Where is the Asian or Korean food section?",
    "tip": "돈키호테·H마트·팔라마·세이프웨이에서 찾기.",
    "tags": "마트 한식 라면 김치 코너"
  },
  {
    "id": "ph-206",
    "cat": "마트·쇼핑",
    "ko": "이거 돼지고기나 소고기 성분이 들어있나요?",
    "en": "Does this contain any pork or beef?",
    "tip": "한국 검역(APQA) 반입 금지 성분 확인할 때 필수!",
    "tags": "쇼핑 검역 육류 돼지고기 소고기"
  },
  {
    "id": "ph-207",
    "cat": "마트·쇼핑",
    "ko": "양귀비 씨(Poppy seed)가 들어있나요?",
    "en": "Does this have poppy seeds in it?",
    "tip": "한국 반입 금지(Everything Bagel 등) 확인용!",
    "tags": "쇼핑 검역 양귀비씨 에브리띵베이글"
  },
  {
    "id": "ph-208",
    "cat": "마트·쇼핑",
    "ko": "오늘 몇 시에 문 닫나요?",
    "en": "What time do you close tonight?",
    "tip": "12/24 크리스마스 이브 조기 마감 확인 필수!",
    "tags": "마트 쇼핑 마감시간 영업시간"
  },
  {
    "id": "ph-209",
    "cat": "마트·쇼핑",
    "ko": "크리스마스 당일(12/25)에도 여나요?",
    "en": "Are you open on Christmas Day?",
    "tip": "12/25 영업 여부 현장 최종 확인.",
    "tags": "마트 쇼핑 크리스마스 12월25일 영업"
  },
  {
    "id": "ph-210",
    "cat": "마트·쇼핑",
    "ko": "쇼핑 카트 어디서 가져오나요?",
    "en": "Where can I grab a shopping cart?",
    "tip": "아이 태우는 시트 있는 카트 찾을 때.",
    "tags": "마트 카트 쇼핑카트"
  },
  {
    "id": "ph-211",
    "cat": "마트·쇼핑",
    "ko": "주차장 출구가 어느 쪽인가요?",
    "en": "Which way is the parking lot exit?",
    "tip": "알라모아나·코스트코·돈키호테 대형 매장 나올 때.",
    "tags": "마트 쇼핑몰 주차장 출구"
  },
  {
    "id": "ph-212",
    "cat": "마트·쇼핑",
    "ko": "이거 두 개 사면 할인되는 거 맞죠?",
    "en": "Is this buy-one-get-one or a multi-buy deal?",
    "tip": "미국 마트 '2 for $5'가 1개만 사도 할인인지 확인.",
    "tags": "마트 1+1 할인 프로모션"
  },
  {
    "id": "ph-213",
    "cat": "마트·쇼핑",
    "ko": "택스(세금) 포함해서 총 얼마인가요?",
    "en": "How much is the total with tax?",
    "tip": "오아후 주세 4.712% 포함 최종 금액 확인.",
    "tags": "쇼핑 세금 택스 총액"
  },
  {
    "id": "ph-214",
    "cat": "마트·쇼핑",
    "ko": "유아용 물놀이 신발 코너 어디 있나요?",
    "en": "Where are the kids' water shoes?",
    "tip": "타깃·아울렛에서 네이티브/킨/아쿠아슈즈 찾을 때.",
    "tags": "쇼핑 아이 아쿠아슈즈 물놀이신발"
  },
  {
    "id": "ph-215",
    "cat": "마트·쇼핑",
    "ko": "감사합니다, 좋은 하루 보내세요!",
    "en": "Thank you, have a great day!",
    "tip": "계산대 떠날 때 가장 미국다운 인사.",
    "tags": "쇼핑 마트 인사 감사"
  },
  {
    "id": "ph-216",
    "cat": "아이·병원",
    "ko": "아이가 급해요! 제일 가까운 화장실이 어디예요?",
    "en": "My child really needs the restroom! Where's the closest one?",
    "tip": "배변 훈련을 마친 만 2세와 외출 시 0순위 필수 문장!",
    "tags": "아이 화장실 급해요 만2세 restroom"
  },
  {
    "id": "ph-217",
    "cat": "아이·병원",
    "ko": "죄송한데 아이가 급해서 먼저 써도 될까요?",
    "en": "Excuse me, my toddler really has to go. May we go ahead?",
    "tip": "화장실 줄이 길 때 미국 사람들은 대부분 흔쾌히 양보해 줍니다.",
    "tags": "아이 화장실 급해요 양보 줄"
  },
  {
    "id": "ph-218",
    "cat": "아이·병원",
    "ko": "가족용 화장실(패밀리 레스트룸)이 있나요?",
    "en": "Is there a family restroom?",
    "tip": "아빠가 딸을, 엄마가 아들을 데려갈 때 최고!",
    "tags": "아이 가족화장실 패밀리 화장실"
  },
  {
    "id": "ph-219",
    "cat": "아이·병원",
    "ko": "이 근처에 아이들 놀이터가 있나요?",
    "en": "Is there a playground nearby?",
    "tip": "카피올라니 공원·알라모아나·해변 근처에서.",
    "tags": "아이 놀이터 공원 playground"
  },
  {
    "id": "ph-220",
    "cat": "아이·병원",
    "ko": "유모차로 갈 수 있는 엘리베이터가 어디 있나요?",
    "en": "Where is the elevator? We have a stroller.",
    "tip": "계단만 보일 때 바로 묻는 한마디.",
    "tags": "아이 유모차 엘리베이터"
  },
  {
    "id": "ph-221",
    "cat": "아이·병원",
    "ko": "유모차를 잠깐 여기 세워둬도 괜찮을까요?",
    "en": "Is it okay to park our stroller here?",
    "tip": "박물관·투어 버스·식당 입구에서.",
    "tags": "아이 유모차 주차 보관"
  },
  {
    "id": "ph-222",
    "cat": "아이·병원",
    "ko": "아이가 지금 낮잠 자고 있어요.",
    "en": "My child is napping right now.",
    "tip": "식당·호텔 청소·주변에 양해 구할 때.",
    "tags": "아이 낮잠 자고있어요 만2세"
  },
  {
    "id": "ph-223",
    "cat": "아이·병원",
    "ko": "아이 나이는 만 5세, 만 2세예요.",
    "en": "They're five and two years old.",
    "tip": "입장료(만 3세 이하 무료 등)나 투어 체크인 시 매일 쓰는 문장!",
    "tags": "아이 나이 만5세 만2세 입장료"
  },
  {
    "id": "ph-224",
    "cat": "아이·병원",
    "ko": "만 2세 아이는 무료 입장 맞나요?",
    "en": "Is a two-year-old free?",
    "tip": "동물원·박물관·다이아몬드헤드·하나우마 등 확인.",
    "tags": "아이 만2세 무료 입장료"
  },
  {
    "id": "ph-225",
    "cat": "아이·병원",
    "ko": "아이용 구명조끼 가장 작은 사이즈 있나요?",
    "en": "Do you have the smallest life vest for a toddler?",
    "tip": "거북이 스노클링·와이메아 폭포·수영장.",
    "tags": "아이 구명조끼 작은사이즈 물놀이"
  },
  {
    "id": "ph-226",
    "cat": "아이·병원",
    "ko": "아이가 시끄럽게 해서 죄송해요.",
    "en": "Sorry about the noise.",
    "tip": "비행기·식당에서 먼저 웃으며 말하면 분위기 부드러워집니다.",
    "tags": "아이 시끄러움 죄송 양해"
  },
  {
    "id": "ph-227",
    "cat": "아이·병원",
    "ko": "아이 예뻐해 주셔서 감사해요!",
    "en": "Thank you, that's so sweet of you!",
    "tip": "하와이 현지인들은 아이를 정말 좋아해서 자주 말을 겁니다.",
    "tags": "아이 칭찬 감사 스몰톡"
  },
  {
    "id": "ph-228",
    "cat": "아이·병원",
    "ko": "아이가 낯을 좀 가려요.",
    "en": "She's a little shy.",
    "tip": "아들이면 'He's a little shy.'",
    "tags": "아이 낯가림 부끄러움 스몰톡"
  },
  {
    "id": "ph-229",
    "cat": "아이·병원",
    "ko": "아이가 오늘 열이 나요.",
    "en": "My child has a fever today.",
    "tip": "약국·소아클리닉 접수 시 1번 문장.",
    "tags": "병원 약국 아이 열 발열"
  },
  {
    "id": "ph-230",
    "cat": "아이·병원",
    "ko": "체온이 38.5도(약 101.3°F)예요.",
    "en": "Her temperature is 101.3 Fahrenheit.",
    "tip": "미국은 화씨(°F) 사용! 상단 계산기에서 °C↔°F 확인 가능.",
    "tags": "병원 아이 체온 열 화씨"
  },
  {
    "id": "ph-231",
    "cat": "아이·병원",
    "ko": "만 2세(또는 5세) 아이가 먹을 수 있는 해열제 추천해 주세요.",
    "en": "Could you recommend a fever reducer for a two-year-old?",
    "tip": "약국(Longs Drugs/CVS)에서 Children's Tylenol(아세트아미노펜) 또는 Motrin(이부프로펜)!",
    "tags": "약국 아이 해열제 타이레놀 모트린"
  },
  {
    "id": "ph-232",
    "cat": "아이·병원",
    "ko": "이 약은 몇 ml(또는 몇 스푼) 먹여야 하나요?",
    "en": "What's the right dose for a 13kg child?",
    "tip": "미국은 파운드(lb) 기준이니 kg×2.2(예: 13kg≈29lb)로 말하면 정확!",
    "tags": "약국 아이 약 용량 복용법"
  },
  {
    "id": "ph-233",
    "cat": "아이·병원",
    "ko": "몇 시간 간격으로 먹이면 되나요?",
    "en": "How often should I give this?",
    "tip": "보통 타이레놀 4–6시간, 모트린 6–8시간.",
    "tags": "약국 아이 약 복용간격"
  },
  {
    "id": "ph-234",
    "cat": "아이·병원",
    "ko": "어린이 감기·콧물약 있나요?",
    "en": "Do you have children's cold or runny nose medicine?",
    "tip": "약사(pharmacist)에게 아이 나이를 꼭 같이 말하세요.",
    "tags": "약국 아이 감기 콧물약"
  },
  {
    "id": "ph-235",
    "cat": "아이·병원",
    "ko": "아이 기침이 심해요.",
    "en": "My child has a bad cough.",
    "tip": "진료나 약국 상담 시.",
    "tags": "병원 약국 아이 기침"
  },
  {
    "id": "ph-236",
    "cat": "아이·병원",
    "ko": "아이가 토했어요 / 설사를 해요.",
    "en": "My child threw up / has diarrhea.",
    "tip": "탈수 방지용 전해질 음료(Pedialyte)를 꼭 같이 찾으세요!",
    "tags": "병원 약국 아이 구토 설사"
  },
  {
    "id": "ph-237",
    "cat": "아이·병원",
    "ko": "어린이 탈수 방지 전해질 음료(페디아라이트) 어디 있나요?",
    "en": "Where is Pedialyte?",
    "tip": "미국 마트·약국 필수품! 장염·탈수 시 최고.",
    "tags": "약국 마트 페디아라이트 전해질 탈수"
  },
  {
    "id": "ph-238",
    "cat": "아이·병원",
    "ko": "아이가 배가 아프대요.",
    "en": "My child says his tummy hurts.",
    "tip": "소아클리닉 증상 설명.",
    "tags": "병원 아이 복통 배아픔"
  },
  {
    "id": "ph-239",
    "cat": "아이·병원",
    "ko": "아이가 귀가 아프다고 해요.",
    "en": "My child says her ear hurts.",
    "tip": "물놀이·비행기 착륙 후 중이염 증상 시.",
    "tags": "병원 아이 귀아픔 중이염"
  },
  {
    "id": "ph-240",
    "cat": "아이·병원",
    "ko": "피부에 두드러기(발진)가 올라왔어요.",
    "en": "My child has a rash on the skin.",
    "tip": "햇빛 알레르기·모기·음식 알레르기 시.",
    "tags": "병원 약국 아이 두드러기 발진 피부"
  },
  {
    "id": "ph-241",
    "cat": "아이·병원",
    "ko": "모기(벌레)에 물렸는데 아이용 연고 있나요?",
    "en": "Do you have a bug bite cream safe for toddlers?",
    "tip": "Hydrocortisone(저농도)이나 칼라민 로션 추천받기.",
    "tags": "약국 모기 벌레 연고 아이"
  },
  {
    "id": "ph-242",
    "cat": "아이·병원",
    "ko": "해파리에 쏘인 것 같아요!",
    "en": "I think we got stung by a jellyfish!",
    "tip": "해변 안전요원(Lifeguard)에게 바로 달려가서 외치세요. 식초로 대처!",
    "tags": "해변 병원 해파리 쏘임 응급"
  },
  {
    "id": "ph-243",
    "cat": "아이·병원",
    "ko": "햇볕에 화상 입었을 때 바르는 알로에 젤 있나요?",
    "en": "Do you have aloe vera gel for sunburn?",
    "tip": "ABC 스토어·Longs Drugs 어디나 있습니다.",
    "tags": "약국 화상 알로에 햇볕 선번"
  },
  {
    "id": "ph-244",
    "cat": "아이·병원",
    "ko": "방수 밴드랑 소독약 어디 있나요?",
    "en": "Where are waterproof bandages and antiseptic?",
    "tip": "아이가 넘어져 무릎 까졌을 때.",
    "tags": "약국 밴드 소독약 상처 방수"
  },
  {
    "id": "ph-245",
    "cat": "아이·병원",
    "ko": "어린이 멀미약 있나요?",
    "en": "Do you have motion sickness medicine for kids?",
    "tip": "보트 스노클링·노스쇼어 장거리 운전 전.",
    "tags": "약국 아이 멀미약 배멀미 차멀미"
  },
  {
    "id": "ph-246",
    "cat": "아이·병원",
    "ko": "오늘 예약 없이 소아 진료(워크인) 가능한가요?",
    "en": "Do you accept walk-ins for a sick child today?",
    "tip": "와이키키 Urgent Care 방문 시.",
    "tags": "병원 소아과 워크인 진료"
  },
  {
    "id": "ph-247",
    "cat": "아이·병원",
    "ko": "대기 시간이 얼마나 될까요?",
    "en": "How long is the wait to see a doctor?",
    "tip": "응급실/클리닉 접수 후 확인.",
    "tags": "병원 대기시간 의사"
  },
  {
    "id": "ph-248",
    "cat": "아이·병원",
    "ko": "한국어 통역 연결해 주실 수 있나요?",
    "en": "Could we get a Korean interpreter, please?",
    "tip": "미국 대형 병원(Kapiʻolani 등)은 전화 통역 서비스를 무료 제공합니다!",
    "tags": "병원 한국어 통역 interpreter"
  },
  {
    "id": "ph-249",
    "cat": "아이·병원",
    "ko": "여행자 보험 청구용 영문 진단서와 영수증 부탁드려요.",
    "en": "Could I get an itemized receipt and doctor's note for travel insurance?",
    "tip": "한국 귀국 후 실손·여행자보험 청구 필수 서류!",
    "tags": "병원 여행자보험 영수증 진단서"
  },
  {
    "id": "ph-250",
    "cat": "아이·병원",
    "ko": "약물 알레르기는 없어요.",
    "en": "No known drug allergies.",
    "tip": "병원 문진표 작성·접수 시 단골 질문.",
    "tags": "병원 알레르기 없음 약물"
  },
  {
    "id": "ph-251",
    "cat": "아이·병원",
    "ko": "어젯밤부터 증상이 시작됐어요.",
    "en": "The symptoms started last night.",
    "tip": "발병 시점 설명(오늘 아침: 'this morning').",
    "tags": "병원 증상 시작 시점"
  },
  {
    "id": "ph-252",
    "cat": "아이·병원",
    "ko": "한국에서 가져온 해열제를 2시간 전에 먹였어요.",
    "en": "I gave acetaminophen two hours ago.",
    "tip": "성분명(acetaminophen/ibuprofen)으로 말하면 의사·약사가 정확히 압니다.",
    "tags": "병원 해열제 복용 성분명"
  },
  {
    "id": "ph-253",
    "cat": "아이·병원",
    "ko": "처방전 약은 어느 약국에서 찾나요?",
    "en": "Which pharmacy should we pick up the prescription at?",
    "tip": "가까운 Longs Drugs(CVS)나 Walgreens로 전송해 줍니다.",
    "tags": "병원 약국 처방전 약수령"
  },
  {
    "id": "ph-254",
    "cat": "아이·병원",
    "ko": "아이 체온계 하나 살 수 있나요?",
    "en": "Where can I find a digital thermometer?",
    "tip": "체온계 놓고 왔을 때 Longs Drugs/Target에서 구매.",
    "tags": "약국 체온계 아이"
  },
  {
    "id": "ph-255",
    "cat": "아이·병원",
    "ko": "식염수 코 스프레이(어린이용) 있나요?",
    "en": "Do you have saline nasal spray for kids?",
    "tip": "비행기 건조함·코막힘에 최고.",
    "tags": "약국 코막힘 식염수 스프레이 아이"
  },
  {
    "id": "ph-256",
    "cat": "아이·병원",
    "ko": "아이를 잠깐 잃어버렸어요! 파란 셔츠를 입었어요.",
    "en": "I can't find my child! He's wearing a blue shirt.",
    "tip": "쇼핑몰·해변에서 만약을 대비한 한마디.",
    "tags": "아이 미아 분실 옷색깔"
  },
  {
    "id": "ph-257",
    "cat": "아이·병원",
    "ko": "분실물 센터(Lost and Found)가 어디 있나요?",
    "en": "Where is the Lost and Found?",
    "tip": "모자·장난감·선글라스·카드 잃어버렸을 때.",
    "tags": "분실물 센터 잃어버림 lost and found"
  },
  {
    "id": "ph-258",
    "cat": "아이·병원",
    "ko": "여기 근처에서 아이 모자(인형) 보신 분 있나요?",
    "en": "Has anyone turned in a kid's hat?",
    "tip": "직원에게 습득물 문의.",
    "tags": "분실물 아이 모자 인형"
  },
  {
    "id": "ph-259",
    "cat": "아이·병원",
    "ko": "제 지갑(휴대폰)을 테이블에 두고 왔어요.",
    "en": "I think I left my wallet on the table.",
    "tip": "식당·카페 되돌아갔을 때.",
    "tags": "분실물 지갑 휴대폰 놓고옴"
  },
  {
    "id": "ph-260",
    "cat": "아이·병원",
    "ko": "신용카드를 잃어버렸어요.",
    "en": "I lost my credit card.",
    "tip": "즉시 카드사 앱에서 정지 후 분실 신고.",
    "tags": "분실물 신용카드 분실"
  },
  {
    "id": "ph-261",
    "cat": "아이·병원",
    "ko": "여권을 잃어버렸는데 경찰 리포트가 필요해요.",
    "en": "I lost my passport and need a police report.",
    "tip": "주호놀룰루 총영사관 긴급여권 발급 시 필요.",
    "tags": "분실물 여권 경찰서 리포트"
  },
  {
    "id": "ph-262",
    "cat": "아이·병원",
    "ko": "차가 접촉사고가 났어요. 다친 사람은 없어요.",
    "en": "We had a minor fender bender. Nobody is hurt.",
    "tip": "당황하지 말고 다친 사람 유무 먼저 전달.",
    "tags": "운전 사고 접촉사고 다친사람없음"
  },
  {
    "id": "ph-263",
    "cat": "아이·병원",
    "ko": "렌터카 타이어가 펑크 났어요.",
    "en": "Our rental car has a flat tire.",
    "tip": "Hertz 긴급출동이나 호텔 프런트에 도움 요청 시.",
    "tags": "렌터카 타이어 펑크 고장"
  },
  {
    "id": "ph-264",
    "cat": "아이·병원",
    "ko": "제 폰이 데이터 전용이라 전화가 안 돼요. 대신 걸어주실 수 있나요?",
    "en": "My phone is data-only. Could you help me call this number?",
    "tip": "도시락 eSIM 여행자 실전 필수 문장!",
    "tags": "esim 데이터전용 대리전화 부탁"
  },
  {
    "id": "ph-265",
    "cat": "아이·병원",
    "ko": "구급차 좀 불러주세요!",
    "en": "Please call an ambulance!",
    "tip": "진짜 위급 상황 시 주변에 크게 요청.",
    "tags": "응급 구급차 911"
  },
  {
    "id": "ph-266",
    "cat": "아이·병원",
    "ko": "아이용 일회용 변기 시트 커버 있나요?",
    "en": "Do you have disposable toilet seat covers?",
    "tip": "배변 훈련을 마친 만 2세와 타깃·약국에서 찾을 때.",
    "tags": "아이 화장실 변기커버 일회용"
  },
  {
    "id": "ph-267",
    "cat": "아이·병원",
    "ko": "물티슈(향 없는 것) 어디 있나요?",
    "en": "Where are unscented baby wipes?",
    "tip": "타깃·코스트코·돈키호테에서 찾기.",
    "tags": "아이 물티슈 무향 마트"
  },
  {
    "id": "ph-268",
    "cat": "아이·병원",
    "ko": "아이가 물을 많이 마셔야 해요.",
    "en": "My child needs to drink plenty of water.",
    "tip": "더운 날·열 날 때.",
    "tags": "아이 물 수분"
  },
  {
    "id": "ph-269",
    "cat": "아이·병원",
    "ko": "아이 햇볕 가릴 그늘이 어디 있나요?",
    "en": "Is there a shaded area nearby?",
    "tip": "동물원·스왑밋·해변에서.",
    "tags": "아이 그늘 햇볕 휴식"
  },
  {
    "id": "ph-270",
    "cat": "아이·병원",
    "ko": "아이가 발을 다쳤어요. 얼음 좀 주실 수 있나요?",
    "en": "My child hurt his foot. Could we get some ice?",
    "tip": "식당·호텔·리조트에서 응급 냉찜질 요청.",
    "tags": "아이 다침 얼음 냉찜질"
  },
  {
    "id": "ph-271",
    "cat": "아이·병원",
    "ko": "아이 눈이 빨갛고 간지러워해요.",
    "en": "My child's eyes are red and itchy.",
    "tip": "수영장 염소·모래·알레르기 시 약국/병원 문의.",
    "tags": "병원 약국 아이 눈 충혈"
  },
  {
    "id": "ph-272",
    "cat": "아이·병원",
    "ko": "아이용 손 소독제 있나요?",
    "en": "Do you have hand sanitizer?",
    "tip": "식사 전·동물원 관람 후.",
    "tags": "아이 손소독제 위생"
  },
  {
    "id": "ph-273",
    "cat": "아이·병원",
    "ko": "아이가 멀미를 해서 잠깐 쉴 곳이 필요해요.",
    "en": "My child feels carsick and needs a quick break.",
    "tip": "투어 버스·이동 중.",
    "tags": "아이 멀미 휴식"
  },
  {
    "id": "ph-274",
    "cat": "아이·병원",
    "ko": "여기 가족 화장실(옷 갈아입힐 곳) 있나요?",
    "en": "Is there a family restroom where we can change clothes?",
    "tip": "아이 옷 갈아입히거나 잠시 정돈할 때 유용.",
    "tags": "아이 가족화장실 옷갈아입히기"
  },
  {
    "id": "ph-275",
    "cat": "아이·병원",
    "ko": "아이랑 같이 들어가도 되는 곳인가요?",
    "en": "Are young kids allowed inside?",
    "tip": "미술관·바·일부 매장 입장 전 확인.",
    "tags": "아이 입장가능 확인"
  },
  {
    "id": "ph-276",
    "cat": "아이·병원",
    "ko": "아이 안전벨트가 잘 안 채워져요.",
    "en": "The kid's seatbelt is stuck.",
    "tip": "투어 버스·놀이시설·렌터카에서.",
    "tags": "아이 안전벨트 투어"
  },
  {
    "id": "ph-277",
    "cat": "아이·병원",
    "ko": "아이가 이 음식에 알레르기가 있어요.",
    "en": "My child is allergic to this.",
    "tip": "병원·식당 공통 핵심 문장.",
    "tags": "아이 알레르기 음식"
  },
  {
    "id": "ph-278",
    "cat": "아이·병원",
    "ko": "처방 없이 살 수 있는(OTC) 약인가요?",
    "en": "Is this over-the-counter?",
    "tip": "약국에서 처방전 없이 바로 구매 가능한지 확인.",
    "tags": "약국 처방전없이 OTC"
  },
  {
    "id": "ph-279",
    "cat": "아이·병원",
    "ko": "아이 목이 부은 것 같아요.",
    "en": "I think my child has a sore throat.",
    "tip": "감기 증상 설명.",
    "tags": "병원 아이 목아픔 감기"
  },
  {
    "id": "ph-280",
    "cat": "아이·병원",
    "ko": "도와주셔서 정말 감사합니다!",
    "en": "Thank you so much for your help!",
    "tip": "도움 받았을 때 진심 담은 감사.",
    "tags": "감사 도움 인사"
  },
  {
    "id": "ph-281",
    "cat": "스몰톡·패턴",
    "ko": "알로하! 잘 지내시죠?",
    "en": "Aloha! How's it going?",
    "tip": "하와이 어디서나 쓰는 가장 친근한 인사. 답은 'Great, how about you?'",
    "tags": "스몰톡 인사 알로하 안부"
  },
  {
    "id": "ph-282",
    "cat": "스몰톡·패턴",
    "ko": "마할로! (정말 감사합니다)",
    "en": "Mahalo! Thank you so much.",
    "tip": "하와이에서 'Mahalo' 한마디만 섞어도 현지인들이 엄청 반가워해요.",
    "tags": "스몰톡 감사 마할로 하와이"
  },
  {
    "id": "ph-283",
    "cat": "스몰톡·패턴",
    "ko": "네, 아주 잘 지내요! 그쪽은요?",
    "en": "Doing great, thanks! How about you?",
    "tip": "'How are you doing?' 받았을 때 0.5초 자동 반사 답변.",
    "tags": "스몰톡 인사 답변"
  },
  {
    "id": "ph-284",
    "cat": "스몰톡·패턴",
    "ko": "한국에서 왔어요.",
    "en": "We're visiting from Korea.",
    "tip": "엘리베이터·해변·투어에서 'Where are you from?' 단골 질문 답변!",
    "tags": "스몰톡 한국 출신 여행"
  },
  {
    "id": "ph-285",
    "cat": "스몰톡·패턴",
    "ko": "하와이는 가족과 함께 왔어요. 2주 머물러요.",
    "en": "We're here on a family trip for two weeks.",
    "tip": "현지인 스몰톡 이어가기 최고 문장.",
    "tags": "스몰톡 가족여행 2주"
  },
  {
    "id": "ph-286",
    "cat": "스몰톡·패턴",
    "ko": "남편이 힐튼에서 학회가 있어서 같이 왔어요.",
    "en": "My husband has a conference at the Hilton, so we tagged along.",
    "tip": "자연스럽게 여행 목적 설명할 때.",
    "tags": "스몰톡 학회 힐튼 가족"
  },
  {
    "id": "ph-287",
    "cat": "스몰톡·패턴",
    "ko": "아이들이 하와이를 너무 좋아해요!",
    "en": "The kids are loving Hawaii!",
    "tip": "현지인들이 환하게 웃으며 좋아해 주는 멘트.",
    "tags": "스몰톡 아이 하와이 좋아"
  },
  {
    "id": "ph-288",
    "cat": "스몰톡·패턴",
    "ko": "오늘 날씨 진짜 좋네요!",
    "en": "Such a beautiful day today!",
    "tip": "엘리베이터·줄 서 있을 때 어색함 깨는 만능 스몰톡.",
    "tags": "스몰톡 날씨 인사"
  },
  {
    "id": "ph-289",
    "cat": "스몰톡·패턴",
    "ko": "잠깐 스콜이 지나가네요.",
    "en": "Looks like a quick passing shower.",
    "tip": "하와이에서는 소나기를 'blessing'(축복)이나 'passing shower'라고 해요.",
    "tags": "스몰톡 비 스콜 날씨"
  },
  {
    "id": "ph-290",
    "cat": "스몰톡·패턴",
    "ko": "무지개 좀 보세요! 정말 예뻐요.",
    "en": "Look at that rainbow! It's gorgeous.",
    "tip": "12월 하와이 스콜 뒤 자주 뜨는 무지개!",
    "tags": "스몰톡 무지개 하와이"
  },
  {
    "id": "ph-291",
    "cat": "스몰톡·패턴",
    "ko": "메리 크리스마스! 행복한 연말 보내세요!",
    "en": "Merry Christmas! Happy holidays!",
    "tip": "12월 하와이 최고의 인사. 'Mele Kalikimaka!'(하와이어 메리 크리스마스)도 추천!",
    "tags": "스몰톡 크리스마스 연말 인사"
  },
  {
    "id": "ph-292",
    "cat": "스몰톡·패턴",
    "ko": "멜레 칼리키마카! (하와이어 메리 크리스마스)",
    "en": "Mele Kalikimaka!",
    "tip": "12월 하와이에서 이 한마디 하면 현지인 반응 폭발합니다!",
    "tags": "스몰톡 크리스마스 하와이어 멜레칼리키마카"
  },
  {
    "id": "ph-293",
    "cat": "스몰톡·패턴",
    "ko": "죄송한데 한 번만 다시 말씀해 주시겠어요?",
    "en": "Sorry, could you say that again?",
    "tip": "못 알아들었을 때 당황하지 말고 가장 자연스럽게 되묻기.",
    "tags": "패턴 못알아들음 다시말씀"
  },
  {
    "id": "ph-294",
    "cat": "스몰톡·패턴",
    "ko": "조금만 천천히 말씀해 주실 수 있나요?",
    "en": "Could you speak a little slower, please?",
    "tip": "직원이 너무 빨리 말할 때 정중하게 요청.",
    "tags": "패턴 천천히 말해주세요"
  },
  {
    "id": "ph-295",
    "cat": "스몰톡·패턴",
    "ko": "그게 무슨 뜻이에요?",
    "en": "What does that mean?",
    "tip": "모르는 단어나 로컬 용어가 나왔을 때.",
    "tags": "패턴 무슨뜻 질문"
  },
  {
    "id": "ph-296",
    "cat": "스몰톡·패턴",
    "ko": "여기에 적어주실 수 있나요?",
    "en": "Could you write that down for me?",
    "tip": "장소 이름·번호·금액을 정확히 확인하고 싶을 때 최고!",
    "tags": "패턴 적어주세요 확인"
  },
  {
    "id": "ph-297",
    "cat": "스몰톡·패턴",
    "ko": "잠깐만요, 바로 확인할게요.",
    "en": "Just a second, let me check.",
    "tip": "예약번호나 지갑 꺼낼 때 시간 버는 만능 표현.",
    "tags": "패턴 잠깐만요 확인"
  },
  {
    "id": "ph-298",
    "cat": "스몰톡·패턴",
    "ko": "실례합니다, 지나갈게요.",
    "en": "Excuse me, coming through.",
    "tip": "유모차 밀며 사람 많은 와이키키·마트 지나갈 때 필수!",
    "tags": "패턴 실례합니다 지나갈게요 유모차"
  },
  {
    "id": "ph-299",
    "cat": "스몰톡·패턴",
    "ko": "먼저 가세요!",
    "en": "Go right ahead!",
    "tip": "엘리베이터·문·줄에서 양보할 때.",
    "tags": "패턴 먼저가세요 양보"
  },
  {
    "id": "ph-300",
    "cat": "스몰톡·패턴",
    "ko": "문 잡아주셔서 감사해요!",
    "en": "Thanks for holding the door!",
    "tip": "유모차 밀고 나갈 때 문 잡아주는 현지인에게.",
    "tags": "스몰톡 문잡아줌 감사 유모차"
  },
  {
    "id": "ph-301",
    "cat": "스몰톡·패턴",
    "ko": "신경 써 주셔서 정말 감사해요.",
    "en": "I really appreciate it.",
    "tip": "'Thank you'보다 한 단계 더 따뜻한 감사 표현.",
    "tags": "패턴 감사 고마워요"
  },
  {
    "id": "ph-302",
    "cat": "스몰톡·패턴",
    "ko": "괜찮아요, 신경 쓰지 마세요!",
    "en": "No worries at all!",
    "tip": "상대가 'Sorry' 할 때 가장 쿨하고 자연스러운 답.",
    "tags": "패턴 괜찮아요 노워리즈"
  },
  {
    "id": "ph-303",
    "cat": "스몰톡·패턴",
    "ko": "천만에요! 별말씀을요.",
    "en": "You're welcome! / Anytime!",
    "tip": "감사 인사를 받았을 때.",
    "tags": "패턴 천만에요"
  },
  {
    "id": "ph-304",
    "cat": "스몰톡·패턴",
    "ko": "아, 알겠습니다! 이해했어요.",
    "en": "Got it, makes sense!",
    "tip": "설명 듣고 짧고 자연스럽게 이해 표시.",
    "tags": "패턴 알겠습니다 이해"
  },
  {
    "id": "ph-305",
    "cat": "스몰톡·패턴",
    "ko": "좋아요, 그렇게 할게요!",
    "en": "Sounds good, let's do that!",
    "tip": "제안에 동의할 때 만능 구어체.",
    "tags": "패턴 좋아요 동의"
  },
  {
    "id": "ph-306",
    "cat": "스몰톡·패턴",
    "ko": "아니요, 괜찮습니다. 감사합니다.",
    "en": "No thanks, I'm good.",
    "tip": "호객·추가 옵션·봉투 거절할 때 가장 깔끔한 3단어!",
    "tags": "패턴 거절 괜찮아요 사양"
  },
  {
    "id": "ph-307",
    "cat": "스몰톡·패턴",
    "ko": "생각해 보고 다시 올게요.",
    "en": "I'll think about it and come back.",
    "tip": "상점에서 부담 없이 빠져나올 때.",
    "tags": "패턴 생각해볼게요 쇼핑 거절"
  },
  {
    "id": "ph-308",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 좀 주실 수 있나요?",
    "en": "Can I get [물건/음식], please?",
    "tip": "미국 여행 생존 1위 만능 패턴! 식당·카페·호텔 어디든 통함.",
    "tags": "패턴 만능 주세요 Can I get"
  },
  {
    "id": "ph-309",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 있나요?",
    "en": "Do you have [물건/메뉴]?",
    "tip": "마트·식당·호텔 비품 물어볼 때 만능 패턴.",
    "tags": "패턴 만능 있나요 Do you have"
  },
  {
    "id": "ph-310",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 어디에 있나요?",
    "en": "Where is [장소/물건]?",
    "tip": "화장실·출구·주차장·마트 코너 만능 패턴.",
    "tags": "패턴 만능 어디 Where is"
  },
  {
    "id": "ph-311",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 해도 괜찮을까요?",
    "en": "Is it okay if I [행동]?",
    "tip": "유모차 주차·사진 촬영·자리 이동 등 허락 구하기 만능!",
    "tags": "패턴 만능 괜찮을까요 Is it okay"
  },
  {
    "id": "ph-312",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 얼마나 걸리나요?",
    "en": "How long does it take to [행동/장소]?",
    "tip": "이동시간·대기시간·각인시간 물어볼 때 만능.",
    "tags": "패턴 만능 얼마나걸려 How long"
  },
  {
    "id": "ph-313",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 몇 시에 문 여나요 / 닫나요?",
    "en": "What time do you open / close?",
    "tip": "운영시간 확인 만능 패턴.",
    "tags": "패턴 만능 영업시간 What time"
  },
  {
    "id": "ph-314",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 얼마인가요?",
    "en": "How much is [물건/입장료]?",
    "tip": "가격·주차비·입장료 확인 만능 패턴.",
    "tags": "패턴 만능 얼마 How much"
  },
  {
    "id": "ph-315",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 예약했어요.",
    "en": "We have a reservation under [이름].",
    "tip": "식당·호텔·렌터카·투어 체크인 만능 패턴.",
    "tags": "패턴 만능 예약 reservation"
  },
  {
    "id": "ph-316",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 찾는 중이에요.",
    "en": "I'm looking for [물건/장소].",
    "tip": "마트·쇼핑몰·길 찾을 때 만능 패턴.",
    "tags": "패턴 만능 찾는중 looking for"
  },
  {
    "id": "ph-317",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 빼주세요.",
    "en": "No [재료], please.",
    "tip": "식당에서 못 먹는 재료 뺄 때 초간단 만능 패턴.",
    "tags": "패턴 만능 빼주세요 No please"
  },
  {
    "id": "ph-318",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 따로 담아주세요.",
    "en": "Can I get [소스/국물] on the side?",
    "tip": "식당 필수 만능 패턴.",
    "tags": "패턴 만능 따로 on the side"
  },
  {
    "id": "ph-319",
    "cat": "스몰톡·패턴",
    "ko": "[패턴] 〇〇 추천해 주실 수 있나요?",
    "en": "What do you recommend?",
    "tip": "식당 메뉴·과일·선물 추천받을 때 만능.",
    "tags": "패턴 만능 추천 recommend"
  },
  {
    "id": "ph-320",
    "cat": "스몰톡·패턴",
    "ko": "실례지만 질문 하나만 해도 될까요?",
    "en": "Excuse me, quick question.",
    "tip": "바쁜 직원이나 행인에게 부담 없이 말 걸기.",
    "tags": "패턴 질문 실례합니다"
  },
  {
    "id": "ph-321",
    "cat": "스몰톡·패턴",
    "ko": "여기서 걸어서 얼마나 걸려요?",
    "en": "How far is it on foot?",
    "tip": "와이키키 도보 이동 가능 여부 확인할 때.",
    "tags": "패턴 도보 거리 얼마나"
  },
  {
    "id": "ph-322",
    "cat": "스몰톡·패턴",
    "ko": "차로 얼마나 걸려요?",
    "en": "How far is it by car?",
    "tip": "드라이브 거리 확인할 때.",
    "tags": "패턴 차량 거리 얼마나"
  },
  {
    "id": "ph-323",
    "cat": "스몰톡·패턴",
    "ko": "이 방향이 맞나요?",
    "en": "Am I heading the right way?",
    "tip": "길 가다 헷갈릴 때 1초 확인.",
    "tags": "패턴 길찾기 방향 맞나요"
  },
  {
    "id": "ph-324",
    "cat": "스몰톡·패턴",
    "ko": "와, 여기 뷰 진짜 멋지네요!",
    "en": "Wow, what an amazing view!",
    "tip": "전망대·해변·다이아몬드헤드 정상에서.",
    "tags": "스몰톡 풍경 뷰 감탄"
  },
  {
    "id": "ph-325",
    "cat": "스몰톡·패턴",
    "ko": "저희 애가 딱 그 나이예요!",
    "en": "My kid is the exact same age!",
    "tip": "해변·놀이터에서 다른 가족과 자연스럽게 대화.",
    "tags": "스몰톡 아이 나이 가족"
  },
  {
    "id": "ph-326",
    "cat": "스몰톡·패턴",
    "ko": "강아지가 너무 귀엽네요! 만져봐도 될까요?",
    "en": "Your dog is adorable! Is it okay to pet him?",
    "tip": "아이들이 해변 산책 강아지 보고 싶어 할 때 꼭 먼저 허락 구하기!",
    "tags": "스몰톡 강아지 아이 만져도되나요"
  },
  {
    "id": "ph-327",
    "cat": "스몰톡·패턴",
    "ko": "오늘 일정 어땠어요? / 재밌게 놀다 가세요!",
    "en": "Have a great rest of your day!",
    "tip": "투어 가이드·호텔 직원과 헤어질 때 세련된 인사.",
    "tags": "스몰톡 인사 좋은하루"
  },
  {
    "id": "ph-328",
    "cat": "스몰톡·패턴",
    "ko": "안전하게 다녀오세요!",
    "en": "Safe travels!",
    "tip": "공항·호텔에서 다른 여행객과 나누는 인사.",
    "tags": "스몰톡 인사 안전한여행"
  },
  {
    "id": "ph-329",
    "cat": "스몰톡·패턴",
    "ko": "어머, 제가 깜빡했네요!",
    "en": "Oh, I totally forgot!",
    "tip": "물건이나 확인 사항 놓쳤을 때 자연스러운 리액션.",
    "tags": "패턴 깜빡했어 리액션"
  },
  {
    "id": "ph-330",
    "cat": "스몰톡·패턴",
    "ko": "다행이네요!",
    "en": "What a relief!",
    "tip": "자리가 있거나 물건 찾았을 때.",
    "tags": "패턴 다행이야 리액션"
  },
  {
    "id": "ph-331",
    "cat": "스몰톡·패턴",
    "ko": "그거 좋은 생각이네요!",
    "en": "That's a great idea!",
    "tip": "직원 추천을 흔쾌히 받아들일 때.",
    "tags": "패턴 좋은생각 리액션"
  },
  {
    "id": "ph-332",
    "cat": "스몰톡·패턴",
    "ko": "제가 확인해 볼게요.",
    "en": "Let me double-check.",
    "tip": "예약·시간·영수증 다시 볼 때.",
    "tags": "패턴 확인해볼게"
  },
  {
    "id": "ph-333",
    "cat": "스몰톡·패턴",
    "ko": "줄 서 계신 건가요?",
    "en": "Are you in line?",
    "tip": "맛집·푸드트럭·계산대 줄 끝인지 확인할 때 필수!",
    "tags": "패턴 줄서기 줄 맞나요 line"
  },
  {
    "id": "ph-334",
    "cat": "스몰톡·패턴",
    "ko": "잠시만요, 저희 일행이 바로 와요.",
    "en": "Just a moment, the rest of my family is right behind me.",
    "tip": "아빠 주차하고 오거나 엄마 아이 챙겨 올 때.",
    "tags": "패턴 일행 가족 바로와요"
  },
  {
    "id": "ph-335",
    "cat": "스몰톡·패턴",
    "ko": "이거 사진 찍어도 되나요?",
    "en": "Is it okay to take pictures here?",
    "tip": "박물관·미술관·매장 촬영 가능 여부 확인.",
    "tags": "패턴 사진 촬영 가능"
  },
  {
    "id": "ph-336",
    "cat": "공항·입국",
    "ko": "가족 4명 같이 체크인할게요. 여기 여권입니다.",
    "en": "We're checking in together as a family of four. Here are our passports.",
    "tip": "KE051/KE052 체크인 카운터 첫 마디.",
    "tags": "공항 체크인 여권 가족 4명"
  },
  {
    "id": "ph-337",
    "cat": "공항·입국",
    "ko": "유모차를 탑승구 앞에서 부치고 싶어요(게이트 체크).",
    "en": "Can we gate-check our stroller?",
    "tip": "탑승 직전까지 유모차를 쓰다가 게이트에서 맡기고 내릴 때 바로 받습니다.",
    "tags": "공항 유모차 게이트체크 위탁"
  },
  {
    "id": "ph-338",
    "cat": "공항·입국",
    "ko": "유모차는 도착해서 탑승구에서 바로 받을 수 있나요?",
    "en": "Will we pick up the stroller right at the gate upon arrival?",
    "tip": "인천/호놀룰루 공항 유모차 수령 위치 확인.",
    "tags": "공항 유모차 수령 도착 게이트"
  },
  {
    "id": "ph-339",
    "cat": "공항·입국",
    "ko": "카시트(부스터)도 무료 수하물로 부칠 수 있나요?",
    "en": "Can we check our car seat for free?",
    "tip": "대한항공 포함 대부분 항공사가 유아 카시트/유모차 무료 위탁 지원!",
    "tags": "공항 카시트 부스터 무료 수하물"
  },
  {
    "id": "ph-340",
    "cat": "공항·입국",
    "ko": "가족 4명 붙어서 앉을 수 있을까요?",
    "en": "Could we sit together as a family?",
    "tip": "좌석 배정 확인 및 변경 요청.",
    "tags": "공항 기내 좌석 가족 붙어서"
  },
  {
    "id": "ph-341",
    "cat": "공항·입국",
    "ko": "위탁 수하물 무게가 23kg 넘나요?",
    "en": "Is this bag over the weight limit?",
    "tip": "귀국 시(KE052) 쇼핑 짐 무게 확인!",
    "tags": "공항 수하물 무게 23kg 초과 귀국"
  },
  {
    "id": "ph-342",
    "cat": "공항·입국",
    "ko": "잠깐만요, 다른 가방으로 짐 좀 옮길게요.",
    "en": "One second, I'll move a few things to the other bag.",
    "tip": "캐리어 무게 초과 시 현장에서 짐 분산.",
    "tags": "공항 수하물 무게 짐옮기기"
  },
  {
    "id": "ph-343",
    "cat": "공항·입국",
    "ko": "깨지기 쉬운 물건(꿀·유리)이 들어있어요. Fragile 스티커 붙여주세요.",
    "en": "There are fragile items inside. Could you put a fragile sticker on it?",
    "tip": "귀국 시 꿀·럼주·오너먼트 위탁할 때 필수!",
    "tags": "공항 수하물 깨지기쉬운 스티커 fragile"
  },
  {
    "id": "ph-344",
    "cat": "공항·입국",
    "ko": "어린이 동반 가족 우선 탑승(패밀리 라인)이 어느 쪽인가요?",
    "en": "Where is the family boarding line?",
    "tip": "만 2세 유아 동반 시 보안검색·탑승에서 우선 줄 이용 가능!",
    "tags": "공항 우선탑승 패밀리라인 아이"
  },
  {
    "id": "ph-345",
    "cat": "공항·입국",
    "ko": "보안검색할 때 유모차는 접어야 하나요?",
    "en": "Do we need to fold the stroller for security?",
    "tip": "보통 접어서 X-ray 통과하거나 직원이 별도 검사해 줍니다.",
    "tags": "공항 보안검색 유모차 접기"
  },
  {
    "id": "ph-346",
    "cat": "공항·입국",
    "ko": "아이 마실 물(우유)인데 보안검색 통과 가능한가요?",
    "en": "This is milk for my toddler. Is it okay to bring through?",
    "tip": "유아용 우유·이유식·물은 100ml 초과해도 별도 검사 후 반입 가능!",
    "tags": "공항 보안검색 아이 우유 물 액체"
  },
  {
    "id": "ph-347",
    "cat": "공항·입국",
    "ko": "아이 신발은 안 벗어도 되나요?",
    "en": "Can the kids keep their shoes on?",
    "tip": "미국 TSA는 만 12세 이하 어린이 신발 착용 통과 가능!",
    "tags": "공항 보안검색 아이 신발 TSA"
  },
  {
    "id": "ph-348",
    "cat": "공항·입국",
    "ko": "탑승구가 어느 쪽인가요?",
    "en": "Which way is Gate C4?",
    "tip": "게이트 번호만 바꿔서 바로 질문.",
    "tags": "공항 탑승구 게이트 길찾기"
  },
  {
    "id": "ph-349",
    "cat": "공항·입국",
    "ko": "비행기가 정시에 출발하나요?",
    "en": "Is the flight boarding on time?",
    "tip": "지연 여부 1초 확인.",
    "tags": "공항 비행기 정시 지연 출발"
  },
  {
    "id": "ph-350",
    "cat": "공항·입국",
    "ko": "어린이 기내식 미리 신청했는데 확인해 주실 수 있나요?",
    "en": "We pre-ordered kids' meals. Could you confirm?",
    "tip": "기내 탑승 후 승무원에게 한 번 더 확인.",
    "tags": "기내 어린이 기내식 아이 식사"
  },
  {
    "id": "ph-351",
    "cat": "공항·입국",
    "ko": "아이용 담요랑 베개 하나 더 주실 수 있나요?",
    "en": "Could we get an extra blanket and pillow for the kids?",
    "tip": "야간/장거리 비행 필수 요청.",
    "tags": "기내 담요 베개 아이"
  },
  {
    "id": "ph-352",
    "cat": "공항·입국",
    "ko": "아이 마실 사과주스랑 물 한 잔 주세요.",
    "en": "Could we get an apple juice and water for the kids?",
    "tip": "기내 음료 서비스 시.",
    "tags": "기내 음료 사과주스 물 아이"
  },
  {
    "id": "ph-353",
    "cat": "공항·입국",
    "ko": "의자를 조금만 세워주실 수 있을까요? 식사 시간이라서요.",
    "en": "Excuse me, could you put your seat up for meal service?",
    "tip": "앞 좌석이 너무 젖혀져 있을 때 정중하게 요청.",
    "tags": "기내 좌석 의자 식사"
  },
  {
    "id": "ph-354",
    "cat": "공항·입국",
    "ko": "아이 화장실 좀 가야 해서 잠깐 지나갈게요.",
    "en": "Excuse me, my kid needs the restroom. May we squeeze past?",
    "tip": "복도 좌석 승객에게 양해 구할 때.",
    "tags": "기내 화장실 지나갈게요 아이"
  },
  {
    "id": "ph-355",
    "cat": "공항·입국",
    "ko": "이 쓰레기 좀 버려주실 수 있나요?",
    "en": "Could you take this trash, please?",
    "tip": "승무원 지나갈 때 간식 쓰레기 정리.",
    "tags": "기내 쓰레기 승무원"
  },
  {
    "id": "ph-356",
    "cat": "공항·입국",
    "ko": "입국심사 가족 4명 같이 가도 되나요?",
    "en": "Can we go up together as a family?",
    "tip": "가족은 반드시 함께 심사대 앞으로 갑니다.",
    "tags": "입국심사 가족 함께"
  },
  {
    "id": "ph-357",
    "cat": "공항·입국",
    "ko": "방문 목적이 뭐예요? → 가족 휴가와 학회 참석입니다.",
    "en": "Family vacation, and my husband is attending a conference.",
    "tip": "심사관 단골 질문 1번: 'What's the purpose of your visit?'",
    "tags": "입국심사 목적 휴가 학회"
  },
  {
    "id": "ph-358",
    "cat": "공항·입국",
    "ko": "얼마나 머무르세요? → 13박 14일, 12월 27일에 돌아가요.",
    "en": "For 13 nights. We fly back on December 27th.",
    "tip": "심사관 단골 질문 2번: 'How long are you staying?'",
    "tags": "입국심사 기간 14일 귀국일"
  },
  {
    "id": "ph-359",
    "cat": "공항·입국",
    "ko": "어디서 머무르세요? → 와이키키 애스턴 선셋 호텔입니다.",
    "en": "We're staying at Aston Waikiki Sunset.",
    "tip": "심사관 단골 질문 3번: 'Where are you staying?'",
    "tags": "입국심사 숙소 애스턴 선셋"
  },
  {
    "id": "ph-360",
    "cat": "공항·입국",
    "ko": "귀국 항공권 예약 확인서 여기 있습니다.",
    "en": "Here is our return flight confirmation.",
    "tip": "증빙 요구 시 바로 보여주기.",
    "tags": "입국심사 귀국 항공권 확인서"
  },
  {
    "id": "ph-361",
    "cat": "공항·입국",
    "ko": "음식물 신고할 게 있나요? → 과자 조금 있고 고기·과일은 없어요.",
    "en": "Just some packaged snacks. No meat or fresh fruit.",
    "tip": "미국 세관·하와이 농산물 신고 단골 질문!",
    "tags": "입국심사 세관 음식 신고 과자"
  },
  {
    "id": "ph-362",
    "cat": "공항·입국",
    "ko": "현금은 1만 달러 미만입니다.",
    "en": "We have less than $10,000 in cash.",
    "tip": "미국 입국 시 가족 합산 $10,000 이상만 신고 대상.",
    "tags": "입국심사 세관 현금"
  },
  {
    "id": "ph-363",
    "cat": "공항·입국",
    "ko": "네, 왕복 항공권 있고 한국에서 직장 다니고 있어요.",
    "en": "Yes, we have return tickets and jobs back in Korea.",
    "tip": "체류 목적 확실함을 자연스럽게 전달.",
    "tags": "입국심사 귀국 직장"
  },
  {
    "id": "ph-364",
    "cat": "공항·입국",
    "ko": "수하물 찾는 곳(Baggage Claim)이 어디인가요?",
    "en": "Where is Baggage Claim?",
    "tip": "KE051 국제선 도착 후 수하물 컨베이어 찾기.",
    "tags": "공항 수하물 찾는곳 baggage claim"
  },
  {
    "id": "ph-365",
    "cat": "공항·입국",
    "ko": "렌터카 셔틀 타는 곳이 어디예요?",
    "en": "Where is the rental car shuttle?",
    "tip": "국제선 Baggage Claim 16–18 앞 청색·백색 연석(Blue & White Curb)!",
    "tags": "공항 렌터카 셔틀 CONRAC"
  },
  {
    "id": "ph-366",
    "cat": "공항·입국",
    "ko": "이 셔틀 Hertz(CONRAC) 가는 거 맞나요?",
    "en": "Does this shuttle go to Hertz at CONRAC?",
    "tip": "버스 타기 전 기사님께 1초 확인.",
    "tags": "공항 셔틀 Hertz CONRAC"
  },
  {
    "id": "ph-367",
    "cat": "공항·입국",
    "ko": "카트(수하물 트롤리)는 어디서 빌리나요?",
    "en": "Where can I get a luggage cart?",
    "tip": "캐리어 3–4개 + 아이 둘일 때 필수.",
    "tags": "공항 카트 트롤리 캐리어"
  },
  {
    "id": "ph-368",
    "cat": "공항·입국",
    "ko": "제 캐리어가 아직 안 나왔어요.",
    "en": "My suitcase hasn't come out yet.",
    "tip": "수하물 분실·지연 카운터(Baggage Service) 문의.",
    "tags": "공항 캐리어 분실 안나옴"
  },
  {
    "id": "ph-369",
    "cat": "공항·입국",
    "ko": "캐리어 바퀴(손잡이)가 파손됐어요.",
    "en": "My suitcase wheel is damaged.",
    "tip": "공항 나가기 전 항공사 수하물 카운터에서 바로 접수해야 보상!",
    "tags": "공항 캐리어 파손 보상"
  },
  {
    "id": "ph-370",
    "cat": "공항·입국",
    "ko": "하와이 주 농산물 검사대(Agriculture Inspection)가 어디예요?",
    "en": "Where is the Hawaii agriculture inspection?",
    "tip": "호놀룰루 공항 출국 시(미국 본토 경유 등) 위탁 전 검사.",
    "tags": "공항 농산물 검사 출국"
  },
  {
    "id": "ph-371",
    "cat": "공항·입국",
    "ko": "대한항공(KE052) 체크인 카운터가 몇 번 구역인가요?",
    "en": "Where is the Korean Air check-in counter?",
    "tip": "귀국일 HNL 공항 터미널 2 진입 시.",
    "tags": "공항 귀국 대한항공 KE052 카운터"
  },
  {
    "id": "ph-372",
    "cat": "공항·입국",
    "ko": "면세점(DFS) 픽업 카운터가 어디에 있나요?",
    "en": "Where is the duty-free pickup counter?",
    "tip": "와이키키 면세점 구매품 공항 게이트 수령 시.",
    "tags": "공항 면세점 픽업 DFS"
  },
  {
    "id": "ph-373",
    "cat": "공항·입국",
    "ko": "출국장 보안검색 줄이 많이 기나요?",
    "en": "How long is the security line right now?",
    "tip": "귀국일 여유 시간 가늠할 때.",
    "tags": "공항 보안검색 줄 대기"
  },
  {
    "id": "ph-374",
    "cat": "공항·입국",
    "ko": "공항 안에 아이들 놀 만한 공간이나 수유실 있나요?",
    "en": "Is there a kids' play area or nursing room near the gate?",
    "tip": "탑승 대기 1–2시간 아이 에너지 빼기.",
    "tags": "공항 아이 놀이터 대기 게이트"
  },
  {
    "id": "ph-375",
    "cat": "공항·입국",
    "ko": "노트북이랑 태블릿은 가방에서 꺼내야 하나요?",
    "en": "Do we need to take laptops and tablets out?",
    "tip": "TSA 최신 스캐너는 안 꺼내도 되는 곳도 있어 1초 확인.",
    "tags": "공항 보안검색 노트북 태블릿"
  },
  {
    "id": "ph-376",
    "cat": "공항·입국",
    "ko": "물병은 비웠어요, 안에서 물 채울 수 있나요?",
    "en": "Our water bottles are empty. Is there a refill station inside?",
    "tip": "보안검색 통과 후 정수기에서 무료 리필!",
    "tags": "공항 물병 정수기 리필"
  },
  {
    "id": "ph-377",
    "cat": "공항·입국",
    "ko": "호놀룰루 공항 무료 와이파이 연결 어떻게 하나요?",
    "en": "How do I connect to the airport Wi-Fi?",
    "tip": "eSIM 켜기 직전 공항 와이파이 필요 시.",
    "tags": "공항 와이파이 연결"
  },
  {
    "id": "ph-378",
    "cat": "공항·입국",
    "ko": "택시나 우버 타는 곳이 어디예요?",
    "en": "Where is the Uber pickup area?",
    "tip": "HNL 공항 Rideshare 픽업 존(중앙 섬) 위치 확인.",
    "tags": "공항 우버 택시 픽업"
  },
  {
    "id": "ph-379",
    "cat": "공항·입국",
    "ko": "귀국 시 주류 4L(성인 2인) 면세 범위 맞나요?",
    "en": "Is 4 liters of alcohol within the duty-free allowance for two adults?",
    "tip": "한국 입국 세관 확인용 참고 문장.",
    "tags": "공항 면세 주류 4L 귀국"
  },
  {
    "id": "ph-380",
    "cat": "공항·입국",
    "ko": "기내 반입 가방이 머리 위 선반에 안 들어가는데 도와주실 수 있나요?",
    "en": "Could you help me with my carry-on bag?",
    "tip": "무거운 백팩·유모차 선반에 올릴 때.",
    "tags": "기내 수하물 선반 도움"
  },
  {
    "id": "ph-381",
    "cat": "공항·입국",
    "ko": "아이가 귀가 아파해요. 따뜻한 물이나 사탕 있을까요?",
    "en": "My child's ears are hurting. Do you have warm water?",
    "tip": "이착륙 기압 변화 시.",
    "tags": "기내 아이 귀아픔 이착륙"
  },
  {
    "id": "ph-382",
    "cat": "공항·입국",
    "ko": "기내식 소고기랑 치킨 중에 뭐가 덜 매워요?",
    "en": "Between the beef and chicken, which one is less spicy?",
    "tip": "아이와 같이 먹을 기내식 고를 때.",
    "tags": "기내 기내식 안맵게 치킨 소고기"
  },
  {
    "id": "ph-383",
    "cat": "공항·입국",
    "ko": "지금 하와이 현지 시각이 몇 시예요?",
    "en": "What's the local time in Honolulu right now?",
    "tip": "착륙 직후 시계 확인.",
    "tags": "공항 현지시각 시차"
  },
  {
    "id": "ph-384",
    "cat": "공항·입국",
    "ko": "환전소나 ATM이 어디에 있나요?",
    "en": "Where is the nearest ATM?",
    "tip": "소액 현금 급히 뽑아야 할 때.",
    "tags": "공항 ATM 현금 환전"
  },
  {
    "id": "ph-385",
    "cat": "공항·입국",
    "ko": "즐거운 하와이 여행 보내세요! → 감사합니다!",
    "en": "Enjoy Hawaii! — Thank you, we're so excited!",
    "tip": "입국심사관·항공사 직원 인사에 화답.",
    "tags": "공항 입국 인사 감사합니다"
  },
  {
    "id": "ph-386",
    "cat": "투어·사진",
    "ko": "안녕하세요, Oh 이름으로 4명 예약했습니다.",
    "en": "Hi, we have a reservation for four under Oh.",
    "tip": "하나우마·다이아몬드헤드·PCC·씨라이프·쿠알로아 공통 1번 문장!",
    "tags": "투어 예약 확인 체크인 하나우마 다이아몬드헤드 PCC 씨라이프 쿠알로아"
  },
  {
    "id": "ph-387",
    "cat": "투어·사진",
    "ko": "예약 확인 QR코드랑 여권 여기 있습니다.",
    "en": "Here's our QR code and passports.",
    "tip": "하나우마 베이는 무료 아동 포함 전원 실물 신분증(여권) 필수!",
    "tags": "투어 예약 QR코드 여권 신분증 하나우마"
  },
  {
    "id": "ph-388",
    "cat": "투어·사진",
    "ko": "체크인 카운터가 어디에 있나요?",
    "en": "Where is the check-in counter?",
    "tip": "쿠알로아 랜치·PCC·씨라이프 도착 직후.",
    "tags": "투어 체크인 위치 쿠알로아 PCC 씨라이프"
  },
  {
    "id": "ph-389",
    "cat": "투어·사진",
    "ko": "저희 투어 몇 시에 출발하나요?",
    "en": "What time does our tour start?",
    "tip": "미팅 타임·탑승 시간 최종 확인.",
    "tags": "투어 출발시간 시작"
  },
  {
    "id": "ph-390",
    "cat": "투어·사진",
    "ko": "투어 소요 시간이 얼마나 되나요?",
    "en": "How long does the tour take?",
    "tip": "아이 낮잠·다음 일정 계산할 때.",
    "tags": "투어 소요시간 얼마나"
  },
  {
    "id": "ph-391",
    "cat": "투어·사진",
    "ko": "유모차를 투어 버스에 싣거나 맡겨둘 수 있나요?",
    "en": "Can we bring our stroller on the bus, or leave it here?",
    "tip": "쿠알로아 무비사이트 버스·돌 기차 탈 때 필수 질문!",
    "tags": "투어 유모차 버스 보관 쿠알로아 돌"
  },
  {
    "id": "ph-392",
    "cat": "투어·사진",
    "ko": "투어 중에 화장실 갈 시간이 있나요?",
    "en": "Will there be a restroom stop during the tour?",
    "tip": "만 5·2세 아이 데리고 90분 이상 투어 탈 때 꼭 확인!",
    "tags": "투어 화장실 중간정차 아이"
  },
  {
    "id": "ph-393",
    "cat": "투어·사진",
    "ko": "오늘 돌고래 쇼·바다사자 쇼 몇 시에 해요?",
    "en": "What times are the dolphin and sea lion shows today?",
    "tip": "12/23 씨라이프 파크 입장 직후 1순위 질문!",
    "tags": "씨라이프 돌고래쇼 바다사자 시간표"
  },
  {
    "id": "ph-394",
    "cat": "투어·사진",
    "ko": "사모아 쇼랑 카누 퍼레이드 몇 시에 시작하나요?",
    "en": "What time are the Samoa show and canoe pageant?",
    "tip": "12/22 PCC 입장 후 동선 잡기 핵심 질문!",
    "tags": "PCC 사모아쇼 카누퍼레이드 시간"
  },
  {
    "id": "ph-395",
    "cat": "투어·사진",
    "ko": "저녁 뷔페랑 HĀ 쇼 좌석 구역이 어디인가요?",
    "en": "Where are the buffet and our seats for the HĀ show?",
    "tip": "12/22 PCC 저녁 뷔페·극장 이동 시.",
    "tags": "PCC 뷔페 하쇼 좌석 극장"
  },
  {
    "id": "ph-396",
    "cat": "투어·사진",
    "ko": "다이아몬드 헤드 정상까지 아이랑 걸으면 얼마나 걸려요?",
    "en": "How long does it take to hike to the top with young kids?",
    "tip": "12/21 다이아몬드 헤드 입구에서 페이스 체크.",
    "tags": "다이아몬드헤드 하이킹 소요시간 아이"
  },
  {
    "id": "ph-397",
    "cat": "투어·사진",
    "ko": "중간에 쉬었다가 돌아 내려와도 되나요?",
    "en": "Can we turn back halfway if the kids get tired?",
    "tip": "무리하지 않고 아이 컨디션 맞춰 조절할 때.",
    "tags": "다이아몬드헤드 등산 중간하산 아이"
  },
  {
    "id": "ph-398",
    "cat": "투어·사진",
    "ko": "돌 플랜테이션 파인애플 익스프레스 기차표 4장 주세요.",
    "en": "Four tickets for the Pineapple Express train, please.",
    "tip": "12/19 돌 플랜테이션. 만 3세 이하는 무료인지 같이 확인!",
    "tags": "돌플랜테이션 기차 티켓 4장"
  },
  {
    "id": "ph-399",
    "cat": "투어·사진",
    "ko": "기차 다음 출발이 몇 시인가요?",
    "en": "When does the next train leave?",
    "tip": "돌 플랜테이션에서 돌윕 먼저 먹을지 기차 먼저 탈지 결정.",
    "tags": "돌플랜테이션 기차 시간 다음"
  },
  {
    "id": "ph-400",
    "cat": "투어·사진",
    "ko": "와이메아 폭포까지 유모차로 갈 수 있죠?",
    "en": "Is the path to Waimea Falls stroller-friendly?",
    "tip": "포장 도로라 유모차 OK! 셔틀 이용 여부도 확인.",
    "tags": "와이메아 폭포 유모차 셔틀"
  },
  {
    "id": "ph-401",
    "cat": "투어·사진",
    "ko": "오늘 폭포에서 수영 가능한가요?",
    "en": "Is swimming allowed at the waterfall today?",
    "tip": "와이메아 밸리는 강수량에 따라 당일 수영 가능 여부가 바뀝니다.",
    "tags": "와이메아 폭포 수영 가능여부"
  },
  {
    "id": "ph-402",
    "cat": "투어·사진",
    "ko": "비숍 박물관 투숙객 무료 혜택(Aston 키)으로 입장할게요.",
    "en": "We're using our Aston room key for free admission.",
    "tip": "12/26 비숍 박물관! 성인 1명 + 자녀 무료, 나머지 성인 1명만 결제.",
    "tags": "비숍박물관 무료입장 객실키 애스턴"
  },
  {
    "id": "ph-403",
    "cat": "투어·사진",
    "ko": "오늘 플라네타리움 쇼 몇 시에 있나요?",
    "en": "What times are the planetarium shows today?",
    "tip": "비숍 박물관 입장 즉시 시간표 확인($3 추가, 만 3세 이하 무릎 무료).",
    "tags": "비숍박물관 플라네타리움 쇼 시간"
  },
  {
    "id": "ph-404",
    "cat": "투어·사진",
    "ko": "한국어 오디오 가이드나 안내 지도가 있나요?",
    "en": "Do you have a Korean map or audio guide?",
    "tip": "박물관·동물원·PCC 입장 시.",
    "tags": "투어 박물관 한국어 지도 가이드"
  },
  {
    "id": "ph-405",
    "cat": "투어·사진",
    "ko": "호놀룰루 동물원 마지막 입장 시간이 몇 시인가요?",
    "en": "What's the last entry time for the zoo?",
    "tip": "12/24 호놀룰루 동물원(15:00 최종입장, 16:00 폐장).",
    "tags": "호놀룰루동물원 마감 입장시간"
  },
  {
    "id": "ph-406",
    "cat": "투어·사진",
    "ko": "동물원 안에 유모차 대여나 물 마실 곳 있나요?",
    "en": "Where are the water fountains inside the zoo?",
    "tip": "호놀룰루 동물원 관람 중.",
    "tags": "동물원 식수대 물"
  },
  {
    "id": "ph-407",
    "cat": "투어·사진",
    "ko": "호오말루히아 식물원 사진 명소가 어느 쪽인가요?",
    "en": "Where is the main scenic lookout inside the garden?",
    "tip": "12/26 호오말루히아 진입 시 (입구 도로 위 정차 사진 금지 주의!).",
    "tags": "호오말루히아 식물원 전망대 사진"
  },
  {
    "id": "ph-408",
    "cat": "투어·사진",
    "ko": "쿠알로아 무비사이트 투어 만 2세도 탑승 가능하죠?",
    "en": "Is the Movie Sites tour okay for a two-year-old?",
    "tip": "전 연령 가능! 무릎 착석 여부 확인.",
    "tags": "쿠알로아 무비사이트 만2세 유아"
  },
  {
    "id": "ph-409",
    "cat": "투어·사진",
    "ko": "알라모아나 센터 무료 훌라 쇼 어디서 해요?",
    "en": "Where is the free hula show at Centerstage?",
    "tip": "매일 15:00 알라모아나 센터스테이지!",
    "tags": "알라모아나 훌라쇼 위치 시간"
  },
  {
    "id": "ph-410",
    "cat": "투어·사진",
    "ko": "산타랑 사진 찍으려면 예약해야 하나요?",
    "en": "Do we need a reservation for Santa photos?",
    "tip": "알라모아나 센터 12/24까지 산타 포토.",
    "tags": "알라모아나 산타 사진 예약"
  },
  {
    "id": "ph-411",
    "cat": "투어·사진",
    "ko": "오늘 밤 힐튼 불꽃놀이 정상적으로 하나요?",
    "en": "Are the Friday fireworks happening tonight at 7:45?",
    "tip": "12/18 · 12/25(성탄절 공휴일) 당일 확인 필수!",
    "tags": "힐튼 불꽃놀이 12월25일 정상진행"
  },
  {
    "id": "ph-412",
    "cat": "투어·사진",
    "ko": "불꽃놀이 보기 제일 좋은 명당이 어디예요?",
    "en": "Where's the best spot to watch the fireworks?",
    "tip": "힐튼 라군 앞 해변 또는 포트 드루시 방향.",
    "tags": "힐튼 불꽃놀이 명당 위치"
  },
  {
    "id": "ph-413",
    "cat": "투어·사진",
    "ko": "호놀룰루 시청 크리스마스 트리 전시 몇 시까지 여나요?",
    "en": "What time does the Honolulu Hale tree exhibit close?",
    "tip": "Honolulu City Lights 야외 18:00 점등 / 시청 내부 22:00 마감.",
    "tags": "호놀룰루시청 시티라이츠 트리 마감"
  },
  {
    "id": "ph-414",
    "cat": "투어·사진",
    "ko": "실례하지만 저희 가족사진 한 장만 찍어주실 수 있나요?",
    "en": "Excuse me, could you take a photo of our family?",
    "tip": "하와이 여행 최다 사용 문장 중 하나! 다들 웃으며 잘 찍어줍니다.",
    "tags": "사진 부탁 가족사진 찍어주세요"
  },
  {
    "id": "ph-415",
    "cat": "투어·사진",
    "ko": "이 버튼만 누르시면 돼요.",
    "en": "Just press this button right here.",
    "tip": "스마트폰 건네주며 셔터 위치 알려주기.",
    "tags": "사진 버튼 셔터"
  },
  {
    "id": "ph-416",
    "cat": "투어·사진",
    "ko": "세로로(또는 가로로) 한 장 더 찍어주실 수 있나요?",
    "en": "Could you take one more vertically / horizontally?",
    "tip": "배경(산·바다·트리)이 예쁠 때 정중히 요청.",
    "tags": "사진 세로 가로 한장더"
  },
  {
    "id": "ph-417",
    "cat": "투어·사진",
    "ko": "뒤에 산(바다/트리)이 나오게 찍어주세요.",
    "en": "Could you get the mountains / ocean in the background?",
    "tip": "호오말루히아·다이아몬드헤드·와이키키 필수 멘트!",
    "tags": "사진 배경 산 바다 트리"
  },
  {
    "id": "ph-418",
    "cat": "투어·사진",
    "ko": "저희도 사진 찍어드릴까요?",
    "en": "Would you like me to take a photo for you too?",
    "tip": "사진 부탁한 뒤 상대방에게도 제안하면 최고 매너!",
    "tags": "사진 찍어드릴까요 매너"
  },
  {
    "id": "ph-419",
    "cat": "투어·사진",
    "ko": "우와, 정말 잘 나왔어요! 감사합니다!",
    "en": "Oh, that turned out great! Thank you so much!",
    "tip": "사진 확인 후 기분 좋게 감사 인사.",
    "tags": "사진 감사 잘나왔어요"
  },
  {
    "id": "ph-420",
    "cat": "투어·사진",
    "ko": "여기서 플래시 터뜨려도 되나요?",
    "en": "Is flash photography allowed here?",
    "tip": "아쿠아리움·박물관·어두운 전시실 확인.",
    "tags": "사진 플래시 박물관 아쿠아리움"
  },
  {
    "id": "ph-421",
    "cat": "투어·사진",
    "ko": "재입장이 가능한가요? 손등에 도장 찍어주시나요?",
    "en": "Is re-entry allowed today?",
    "tip": "점심 먹고 다시 들어가거나 차에 짐 가지러 갈 때.",
    "tags": "투어 재입장 도장"
  },
  {
    "id": "ph-422",
    "cat": "투어·사진",
    "ko": "어린이 체험 코너(만 2세용)가 몇 층에 있나요?",
    "en": "Which floor is the toddler area on?",
    "tip": "칠드런스 디스커버리 센터(Little Explorers / Tot Spot).",
    "tags": "디스커버리센터 유아 만2세 몇층"
  },
  {
    "id": "ph-423",
    "cat": "투어·사진",
    "ko": "거북이 스노클링 픽업 버스 맞나요? Oh 가족 4명입니다.",
    "en": "Is this the turtle snorkeling pickup? Family of four, Oh.",
    "tip": "12/20 07:25 숙소 앞 도로변 픽업 확인!",
    "tags": "거북이 스노클링 픽업 버스 확인"
  },
  {
    "id": "ph-424",
    "cat": "투어·사진",
    "ko": "보트 안에 젖지 않게 가방 둘 곳이 있나요?",
    "en": "Is there a dry area on the boat for our bags?",
    "tip": "거북이 스노클링 보트 탑승 시.",
    "tags": "거북이 스노클링 보트 가방 보관"
  },
  {
    "id": "ph-425",
    "cat": "투어·사진",
    "ko": "기념품 숍이 어느 쪽에 있나요?",
    "en": "Where is the gift shop?",
    "tip": "비숍 박물관·쿠알로아·아쿠아리움 굿즈 구경.",
    "tags": "투어 기념품숍 기프트숍"
  },
  {
    "id": "ph-426",
    "cat": "투어·사진",
    "ko": "물고기(잉어) 먹이 어디서 사나요?",
    "en": "Where can we buy fish food?",
    "tip": "뵤도인 사원 잉어 먹이주기 / 씨라이프 거북이 먹이.",
    "tags": "뵤도인 씨라이프 먹이주기 아이"
  },
  {
    "id": "ph-427",
    "cat": "투어·사진",
    "ko": "가이드님, 투어 정말 재밌었어요! 감사합니다.",
    "en": "Thank you so much, we had an awesome time!",
    "tip": "투어 종료 후 팁 건네며 인사.",
    "tags": "투어 가이드 인사 감사 팁"
  },
  {
    "id": "ph-428",
    "cat": "투어·사진",
    "ko": "비 오는데 오늘 투어 정상 진행되나요?",
    "en": "Is the tour still running with the rain?",
    "tip": "12월 우기 스콜 올 때 출발 전 확인.",
    "tags": "투어 비 우천 정상진행"
  },
  {
    "id": "ph-429",
    "cat": "투어·사진",
    "ko": "다음 셔틀버스는 몇 분 뒤에 오나요?",
    "en": "How often does the shuttle run?",
    "tip": "와이메아·하나우마 셔틀 대기 시.",
    "tags": "투어 셔틀 배차 간격"
  },
  {
    "id": "ph-430",
    "cat": "투어·사진",
    "ko": "출구가 어느 쪽인가요?",
    "en": "Which way is the exit?",
    "tip": "넓은 관광지·박물관 나올 때.",
    "tags": "투어 출구 exit"
  },
  {
    "id": "ph-431",
    "cat": "렌터카",
    "ko": "안녕하세요, Hertz 렌터카 픽업하러 왔어요. 이름은 Oh입니다.",
    "en": "Hi, I'm here to pick up a rental car under Oh.",
    "tip": "여권 + 한국 면허증 + 국제운전면허증 + 신용카드 같이 제시.",
    "tags": "렌터카 Hertz 픽업 예약 확인"
  },
  {
    "id": "ph-432",
    "cat": "렌터카",
    "ko": "한국 운전면허증이랑 국제운전면허증 여기 있습니다.",
    "en": "Here's my Korean driver's license and international driving permit.",
    "tip": "하와이는 둘 다 원본 소지 필수!",
    "tags": "렌터카 국제운전면허증 면허증"
  },
  {
    "id": "ph-433",
    "cat": "렌터카",
    "ko": "예약한 중형 SUV(Midsize SUV)로 배정 부탁드려요.",
    "en": "We booked a midsize SUV — could we stick with that size?",
    "tip": "Aston Sunset 주차장 높이 제한에 딱 맞는 사이즈 유지!",
    "tags": "렌터카 중형 SUV 배정"
  },
  {
    "id": "ph-434",
    "cat": "렌터카",
    "ko": "추가 보험이나 업그레이드는 괜찮아요, 예약한 대로만 할게요.",
    "en": "No extra insurance or upgrades, thanks. Just what we booked.",
    "tip": "미국 렌터카 카운터 필수 방어 문장!",
    "tags": "렌터카 보험 업그레이드 거절"
  },
  {
    "id": "ph-435",
    "cat": "렌터카",
    "ko": "선결제 주유(Prepaid Fuel)는 빼주세요. 제가 채워서 반납할게요.",
    "en": "No prepaid fuel, thanks. I'll return it with a full tank.",
    "tip": "직접 주유(Full-to-Full)가 훨씬 저렴합니다.",
    "tags": "렌터카 선결제주유 거절 만땅반납"
  },
  {
    "id": "ph-436",
    "cat": "렌터카",
    "ko": "운전자 1명(배우자) 추가할 수 있나요?",
    "en": "Can I add my spouse as an additional driver?",
    "tip": "Hertz Gold 회원은 배우자 무료 추가 혜택 확인!",
    "tags": "렌터카 추가운전자 배우자"
  },
  {
    "id": "ph-437",
    "cat": "렌터카",
    "ko": "만 2세용 카시트랑 만 5세용 부스터 예약했는데 어디서 받나요?",
    "en": "We reserved a toddler car seat and a booster. Where do we pick them up?",
    "tip": "CONRAC 차고 내 카시트 픽업 존 위치 확인.",
    "tags": "렌터카 카시트 부스터 픽업"
  },
  {
    "id": "ph-438",
    "cat": "렌터카",
    "ko": "카시트 끈 조절이나 설치가 잘 맞는지 봐주실 수 있나요?",
    "en": "Could you show me where the LATCH anchors are?",
    "tip": "안전 문제상 직원이 직접 설치는 안 해줘도 LATCH 고리 위치는 알려줍니다.",
    "tags": "렌터카 카시트 설치 LATCH"
  },
  {
    "id": "ph-439",
    "cat": "렌터카",
    "ko": "제 차가 몇 번 구역(주차 칸)에 있나요?",
    "en": "Which stall number is our car in?",
    "tip": "Hertz Gold 게시판에 이름과 칸 번호(예: Row B, Stall 12)가 뜹니다.",
    "tags": "렌터카 주차칸 위치 stall"
  },
  {
    "id": "ph-440",
    "cat": "렌터카",
    "ko": "출발 전 차량 흠집이 있는데 기록해 주세요.",
    "en": "There's a scratch here before we leave. Could you note it?",
    "tip": "반드시 사진·동영상 360도 촬영 후 출차!",
    "tags": "렌터카 흠집 스크래치 기록 점검"
  },
  {
    "id": "ph-441",
    "cat": "렌터카",
    "ko": "연료는 일반 휘발유(Regular) 넣으면 되나요?",
    "en": "Does this car take regular unleaded gas?",
    "tip": "대부분 Regular(87)입니다.",
    "tags": "렌터카 연료 휘발유 레귤러"
  },
  {
    "id": "ph-442",
    "cat": "렌터카",
    "ko": "주유구 여는 버튼이 어디에 있나요?",
    "en": "Where is the gas cap release button?",
    "tip": "차종마다 달라 출발 전 1초 확인하면 주유소에서 안 헤맵니다.",
    "tags": "렌터카 주유구 버튼"
  },
  {
    "id": "ph-443",
    "cat": "렌터카",
    "ko": "애플 카플레이(안드로이드 오토) 연결되나요?",
    "en": "Does this car have Apple CarPlay / Android Auto?",
    "tip": "USB 케이블 연결해 구글맵 내비 띄우기!",
    "tags": "렌터카 카플레이 안드로이드오토 내비"
  },
  {
    "id": "ph-444",
    "cat": "렌터카",
    "ko": "트렁크에 캐리어 3–4개랑 유모차 다 들어갈까요?",
    "en": "Let me check if our suitcases and stroller fit in the trunk.",
    "tip": "출차 전 짐 실어보고 안 들어가면 바로 교체 요청.",
    "tags": "렌터카 트렁크 캐리어 유모차"
  },
  {
    "id": "ph-445",
    "cat": "렌터카",
    "ko": "차 안에 타이어 공기압 경고등이 떴어요.",
    "en": "The tire pressure warning light came on.",
    "tip": "경고등 뜨면 바로 확인·교체 문의.",
    "tags": "렌터카 경고등 타이어 공기압"
  },
  {
    "id": "ph-446",
    "cat": "렌터카",
    "ko": "와이퍼가 잘 안 닦여요.",
    "en": "The windshield wipers aren't working well.",
    "tip": "12월 하와이 스콜 운전 시 시야 확보 필수.",
    "tags": "렌터카 와이퍼 비"
  },
  {
    "id": "ph-447",
    "cat": "렌터카",
    "ko": "출구 게이트에서 무엇을 보여줘야 하나요?",
    "en": "What do I need to show at the exit gate?",
    "tip": "보통 운전면허증과 계약서(Rental Agreement).",
    "tags": "렌터카 출구 게이트 계약서"
  },
  {
    "id": "ph-448",
    "cat": "렌터카",
    "ko": "차량 반납할 때 CONRAC 몇 층으로 가면 되나요?",
    "en": "Which floor do we return the car to at CONRAC?",
    "tip": "귀국일(12/27) 헤매지 않게 미리 확인!",
    "tags": "렌터카 반납 층수 CONRAC"
  },
  {
    "id": "ph-449",
    "cat": "렌터카",
    "ko": "반납하고 공항 터미널 가는 셔틀이 바로 있나요?",
    "en": "Is there a shuttle straight to the terminal after drop-off?",
    "tip": "국제선(Korean Air, Terminal 2) 셔틀 확인.",
    "tags": "렌터카 반납 공항 셔틀 터미널"
  },
  {
    "id": "ph-450",
    "cat": "렌터카",
    "ko": "연료 가득 채워서 반납하러 왔습니다.",
    "en": "I'm here to return the car. The tank is full.",
    "tip": "반납 직전 주유 영수증을 챙겨두면 분쟁 0%!",
    "tags": "렌터카 반납 만땅 영수증"
  },
  {
    "id": "ph-451",
    "cat": "렌터카",
    "ko": "주유 영수증 여기 있습니다.",
    "en": "Here's my gas receipt.",
    "tip": "공항 근처 주유 증빙 요구 시.",
    "tags": "렌터카 주유 영수증 반납"
  },
  {
    "id": "ph-452",
    "cat": "렌터카",
    "ko": "반납 영수증을 종이(또는 이메일)로 받을 수 있나요?",
    "en": "Could I get a return receipt?",
    "tip": "최종 금액 $0 추가 청구 확인 필수!",
    "tags": "렌터카 반납 영수증 확인"
  },
  {
    "id": "ph-453",
    "cat": "렌터카",
    "ko": "차 안에 빠뜨린 물건이 없는지 한 번만 더 볼게요.",
    "en": "Let me do one quick check inside so we don't leave anything.",
    "tip": "여권·선글라스·충전기·아이 장난감 최종 확인!",
    "tags": "렌터카 반납 물건확인"
  },
  {
    "id": "ph-454",
    "cat": "렌터카",
    "ko": "차에 모래가 좀 묻었는데 괜찮나요?",
    "en": "There's a bit of sand on the floor mats. Is that okay?",
    "tip": "심한 오염만 아니면 일반 사용 범위로 괜찮습니다.",
    "tags": "렌터카 모래 청소 반납"
  },
  {
    "id": "ph-455",
    "cat": "렌터카",
    "ko": "렌트 기간을 하루 연장할 수 있나요?",
    "en": "Is it possible to extend the rental by one day?",
    "tip": "비행기 지연 등 비상 시.",
    "tags": "렌터카 연장 기간"
  },
  {
    "id": "ph-456",
    "cat": "렌터카",
    "ko": "이 차 하이브리드인가요, 일반 가솔린인가요?",
    "en": "Is this a hybrid or regular gas car?",
    "tip": "시동 걸 때 조용해서 당황할 때 확인.",
    "tags": "렌터카 하이브리드 가솔린"
  },
  {
    "id": "ph-457",
    "cat": "렌터카",
    "ko": "사이드미러 접는 버튼이 어디 있나요?",
    "en": "Where's the button to fold the side mirrors?",
    "tip": "좁은 와이키키 주차장 진입 시 유용.",
    "tags": "렌터카 사이드미러 주차"
  },
  {
    "id": "ph-458",
    "cat": "렌터카",
    "ko": "에어컨 뒷좌석 바람이 잘 안 나와요.",
    "en": "How do I turn on the rear AC for the kids?",
    "tip": "더운 날 뒷좌석 아이들 시원하게 해줄 때.",
    "tags": "렌터카 에어컨 뒷좌석 아이"
  },
  {
    "id": "ph-459",
    "cat": "렌터카",
    "ko": "유아용 문 잠금(차일드 락) 걸려 있나요?",
    "en": "Is the child safety lock on for the back doors?",
    "tip": "만 5·2세가 달리는 차에서 문 열지 않게 확인!",
    "tags": "렌터카 차일드락 문잠금 아이"
  },
  {
    "id": "ph-460",
    "cat": "렌터카",
    "ko": "헤드라이트 자동(AUTO) 모드로 두면 되나요?",
    "en": "Can I leave the headlights on Auto?",
    "tip": "PCC 야간 귀가 운전 시 필수 확인.",
    "tags": "렌터카 헤드라이트 야간운전"
  },
  {
    "id": "ph-461",
    "cat": "렌터카",
    "ko": "차 키(스마트키) 배터리가 약하다고 떠요.",
    "en": "The dash says the key fob battery is low.",
    "tip": "출발 전 교체 요청.",
    "tags": "렌터카 스마트키 배터리"
  },
  {
    "id": "ph-462",
    "cat": "렌터카",
    "ko": "이 계약서에 총 결제 금액이 정확히 얼마인가요?",
    "en": "What's the exact final total on this agreement?",
    "tip": "서명 전 숨은 추가 요금 없는지 1초 확인!",
    "tags": "렌터카 계약서 총액 확인"
  },
  {
    "id": "ph-463",
    "cat": "렌터카",
    "ko": "하와이에는 유료 도로(톨게이트) 없죠?",
    "en": "There are no toll roads on Oahu, right?",
    "tip": "오아후는 톨게이트 0개! 불필요한 Toll Pass 옵션 거절 근거!",
    "tags": "렌터카 톨게이트 유료도로 없음"
  },
  {
    "id": "ph-464",
    "cat": "렌터카",
    "ko": "시동 거는 버튼이 어디에 있어요?",
    "en": "Is this push-button start?",
    "tip": "스마트키 차종 확인.",
    "tags": "렌터카 시동 버튼"
  },
  {
    "id": "ph-465",
    "cat": "렌터카",
    "ko": "잘 탔습니다, 감사합니다!",
    "en": "Great car, thank you!",
    "tip": "반납 마무리 인사.",
    "tags": "렌터카 반납 감사"
  },
  {
    "id": "ph-466",
    "cat": "주유·주차",
    "ko": "3번 주유기에 50달러 선결제 부탁드려요.",
    "en": "Can I put $50 on pump 3, please?",
    "tip": "미국 주유기에서 한국 카드 ZIP 코드 오류 날 때 매장 안 계산대에서 한 방에 해결!",
    "tags": "주유소 주유 선결제 펌프 카드"
  },
  {
    "id": "ph-467",
    "cat": "주유·주차",
    "ko": "3번 주유기 가득(만땅) 채우고 싶어요.",
    "en": "I'd like to fill up on pump 3.",
    "tip": "남는 돈은 카드로 자동 부분 취소(또는 현금 잔돈 환불)됩니다.",
    "tags": "주유소 주유 만땅 가득 펌프"
  },
  {
    "id": "ph-468",
    "cat": "주유·주차",
    "ko": "일반 휘발유(레귤러) 맞죠?",
    "en": "Regular unleaded, right?",
    "tip": "주유기 노즐에서 가장 왼쪽 '87 Regular' 선택!",
    "tags": "주유소 레귤러 87 휘발유"
  },
  {
    "id": "ph-469",
    "cat": "주유·주차",
    "ko": "주유기에서 한국 카드 우편번호(ZIP) 오류가 나요.",
    "en": "My foreign card isn't working at the pump. Can I prepay inside?",
    "tip": "해외 카드 90%가 주유기에서 막히니 당황 말고 안으로 들어가세요!",
    "tags": "주유소 카드 오류 우편번호 ZIP 선결제"
  },
  {
    "id": "ph-470",
    "cat": "주유·주차",
    "ko": "남은 금액 잔돈 받을 수 있나요? 3번 주유기예요.",
    "en": "I prepaid on pump 3. Can I get my change?",
    "tip": "현금 선결제 후 덜 들어갔을 때 다시 카운터에서 잔돈 수령.",
    "tags": "주유소 잔돈 환불 선결제"
  },
  {
    "id": "ph-471",
    "cat": "주유·주차",
    "ko": "주유 영수증 하나 출력해 주실 수 있나요?",
    "en": "Could I get a receipt for pump 3?",
    "tip": "렌터카 반납 직전 주유 영수증 필수!",
    "tags": "주유소 영수증 반납"
  },
  {
    "id": "ph-472",
    "cat": "주유·주차",
    "ko": "코스트코 주유소는 어느 쪽으로 줄 서나요?",
    "en": "Which lane is for Costco gas?",
    "tip": "코스트코 이와일레이 주유소는 일방통행! 주유구 반대쪽도 호스가 길어 닿습니다.",
    "tags": "주유소 코스트코 줄"
  },
  {
    "id": "ph-473",
    "cat": "주유·주차",
    "ko": "코스트코 주유기에서 한국 회원카드 스캔이 안 돼요.",
    "en": "My Korean Costco card won't scan at the pump. Could you help?",
    "tip": "주유소 상주 직원이 마스터 카드로 바로 열어줍니다!",
    "tags": "주유소 코스트코 회원카드 오류 도움"
  },
  {
    "id": "ph-474",
    "cat": "주유·주차",
    "ko": "여기 주차 무료인가요, 유료인가요?",
    "en": "Is parking free here, or do we need to pay?",
    "tip": "해변·식당·상가 도착 시 1초 확인.",
    "tags": "주차 무료 유료 확인"
  },
  {
    "id": "ph-475",
    "cat": "주유·주차",
    "ko": "주차 요금이 시간당 얼마인가요?",
    "en": "How much is parking per hour?",
    "tip": "일일 최대 요금은 'What's the daily max?'",
    "tags": "주차 요금 시간당 얼마"
  },
  {
    "id": "ph-476",
    "cat": "주유·주차",
    "ko": "주차 인증(밸리데이션) 부탁드려요.",
    "en": "Could you validate our parking ticket, please?",
    "tip": "로열 하와이안·H마트·아울라니·힐튼 학회 필수 문장!",
    "tags": "주차 밸리데이션 인증 무료"
  },
  {
    "id": "ph-477",
    "cat": "주유·주차",
    "ko": "얼마 이상 구매해야 주차 인증이 되나요?",
    "en": "What's the minimum purchase for parking validation?",
    "tip": "아울라니 $50 / 로열 하와이안 $10 등 조건 확인.",
    "tags": "주차 밸리데이션 최소금액 조건"
  },
  {
    "id": "ph-478",
    "cat": "주유·주차",
    "ko": "주차 요금은 출구에서 내나요, 미리 키오스크에서 내나요?",
    "en": "Do we pay at the exit or at a pay station first?",
    "tip": "알라모아나·쇼핑몰·공항 주차장 출차 전 확인.",
    "tags": "주차 정산 키오스크 출구"
  },
  {
    "id": "ph-479",
    "cat": "주유·주차",
    "ko": "주차장 만차인가요? 근처에 다른 주차장 있나요?",
    "en": "Is the lot full? Is there another parking lot nearby?",
    "tip": "하나우마·동물원·할레이바 혼잡 시.",
    "tags": "주차 만차 근처 다른주차장"
  },
  {
    "id": "ph-480",
    "cat": "주유·주차",
    "ko": "여기 길가 주차해도 괜찮은 구역인가요?",
    "en": "Is it okay to park on the street here?",
    "tip": "빨간 연석(Red curb) 절대 주차 금지! 노란색도 로딩 존.",
    "tags": "주차 노상 길가 가능여부"
  },
  {
    "id": "ph-481",
    "cat": "주유·주차",
    "ko": "주차 미터기 카드 결제 되나요?",
    "en": "Does the parking meter take credit cards?",
    "tip": "호놀룰루 동물원·와이키키 노상 미터기($1.50/h) 카드/동전 가능.",
    "tags": "주차 미터기 카드 동전"
  },
  {
    "id": "ph-482",
    "cat": "주유·주차",
    "ko": "주차 티켓을 차 안에 두고 왔어요.",
    "en": "I left my parking ticket in the car.",
    "tip": "밸리데이션 받으러 갈 때 꼭 티켓 챙기세요!",
    "tags": "주차 티켓 차안에"
  },
  {
    "id": "ph-483",
    "cat": "주유·주차",
    "ko": "출구 차단기가 안 올라가요.",
    "en": "The exit gate isn't opening.",
    "tip": "출구 인터폰(Help 버튼) 누르고 바로 말하기.",
    "tags": "주차 출구 차단기 오류"
  },
  {
    "id": "ph-484",
    "cat": "주유·주차",
    "ko": "학회(IEEE CDC) 참석자인데 힐튼 주차 할인 되나요?",
    "en": "I'm attending the IEEE conference. Is there a discounted parking rate?",
    "tip": "힐튼 $72.25 → 행사 밸리데이션 $15 적용 여부 확인!",
    "tags": "주차 힐튼 학회 할인 밸리데이션"
  },
  {
    "id": "ph-485",
    "cat": "주유·주차",
    "ko": "하나우마 베이 주차비 $3 현금 여기 있습니다.",
    "en": "Here's $3 cash for parking.",
    "tip": "하나우마 베이 주차장 진입 시.",
    "tags": "주차 하나우마 현금 3달러"
  },
  {
    "id": "ph-486",
    "cat": "주유·주차",
    "ko": "잠깐 사람만 내리고 바로 이동할게요.",
    "en": "I'm just dropping off my family real quick.",
    "tip": "입구에서 엄마·아이 먼저 내려줄 때.",
    "tags": "주차 정차 하차 잠깐"
  },
  {
    "id": "ph-487",
    "cat": "주유·주차",
    "ko": "여기서 유턴(U-turn) 해도 되나요?",
    "en": "Is it okay to make a U-turn here?",
    "tip": "하와이는 'No U-Turn' 표지판이 꽤 많으니 주의!",
    "tags": "운전 유턴 가능여부"
  },
  {
    "id": "ph-488",
    "cat": "주유·주차",
    "ko": "이 길 일방통행(One-way) 맞나요?",
    "en": "Is this a one-way street?",
    "tip": "와이키키 칼라카우아/쿠히오 애비뉴 일방통행 주의!",
    "tags": "운전 일방통행 와이키키"
  },
  {
    "id": "ph-489",
    "cat": "주유·주차",
    "ko": "고속도로(H-1) 들어가는 진입로가 어느 쪽이에요?",
    "en": "Which way is the H-1 freeway entrance?",
    "tip": "구글맵 놓쳤을 때 1초 질문.",
    "tags": "운전 고속도로 H1 진입"
  },
  {
    "id": "ph-490",
    "cat": "주유·주차",
    "ko": "차에 귀중품은 다 뺐어요!",
    "en": "Make sure we don't leave any bags visible in the car.",
    "tip": "해변·관광지 주차 시 차량털이 예방 가족 체크!",
    "tags": "주차 차량털이 귀중품 안전"
  },
  {
    "id": "ph-491",
    "cat": "해변·물놀이",
    "ko": "오늘 이 해변 파도가 아이들 놀기에 괜찮나요?",
    "en": "Are the waves gentle enough for young kids today?",
    "tip": "해변 안전요원(Lifeguard)에게 물놀이 전 1초 확인!",
    "tags": "해변 파도 아이 안전 물놀이"
  },
  {
    "id": "ph-492",
    "cat": "해변·물놀이",
    "ko": "오늘 해파리 주의보나 이안류(강한 조류) 있나요?",
    "en": "Any jellyfish warnings or strong currents today?",
    "tip": "12월 오아후 해변 필수 안전 질문.",
    "tags": "해변 해파리 이안류 조류 안전"
  },
  {
    "id": "ph-493",
    "cat": "해변·물놀이",
    "ko": "스노클링 장비(마스크·오리발) 대여할 수 있나요?",
    "en": "Can we rent snorkel gear here?",
    "tip": "하나우마 베이·와이키키 해변 대여소.",
    "tags": "해변 스노클링 장비 대여 하나우마"
  },
  {
    "id": "ph-494",
    "cat": "해변·물놀이",
    "ko": "만 5세 어린이용 스노클 마스크랑 구명조끼 있나요?",
    "en": "Do you have a kids' snorkel mask and life vest for a five-year-old?",
    "tip": "아이 사이즈 피팅 확인.",
    "tags": "해변 스노클링 아이 마스크 구명조끼"
  },
  {
    "id": "ph-495",
    "cat": "해변·물놀이",
    "ko": "오리발(핀) 사이즈 좀 바꿔주실 수 있나요?",
    "en": "Could I swap these fins for a bigger size?",
    "tip": "작은 사이즈는 'a smaller size'.",
    "tags": "해변 스노클링 오리발 사이즈 교환"
  },
  {
    "id": "ph-496",
    "cat": "해변·물놀이",
    "ko": "비치 파라솔이랑 선베드 빌리는 데 얼마예요?",
    "en": "How much to rent a beach umbrella and two chairs?",
    "tip": "와이키키·힐튼 라군 해변 대여.",
    "tags": "해변 파라솔 선베드 대여 가격"
  },
  {
    "id": "ph-497",
    "cat": "해변·물놀이",
    "ko": "장비 반납 마감 시간이 몇 시인가요?",
    "en": "What time do we need to return the gear?",
    "tip": "하나우마 베이 대여소 반납 시간 꼭 체크!",
    "tags": "해변 장비 반납 시간 하나우마"
  },
  {
    "id": "ph-498",
    "cat": "해변·물놀이",
    "ko": "모래 씻어내는 샤워기랑 탈의실이 어디 있나요?",
    "en": "Where are the outdoor showers and changing rooms?",
    "tip": "하나우마·카일루아·쿠히오 비치 필수 질문.",
    "tags": "해변 샤워기 탈의실 모래 씻기"
  },
  {
    "id": "ph-499",
    "cat": "해변·물놀이",
    "ko": "귀중품 보관할 라커(사물함)가 있나요?",
    "en": "Are there lockers to store our valuables?",
    "tip": "하나우마 베이 라커 이용 시.",
    "tags": "해변 라커 사물함 귀중품"
  },
  {
    "id": "ph-500",
    "cat": "해변·물놀이",
    "ko": "하나우마 베이 교육 영상은 어디서 보나요?",
    "en": "Where do we watch the Hanauma Bay safety video?",
    "tip": "입장 전 필수 9분 영상 시청 위치.",
    "tags": "하나우마 영상 교육 입장"
  },
  {
    "id": "ph-501",
    "cat": "해변·물놀이",
    "ko": "바다거북(호누)이 여기 자주 나타나나요?",
    "en": "Do sea turtles come around here often?",
    "tip": "거북이 관찰 팁 (최소 3m 거리 유지!).",
    "tags": "해변 바다거북 호누 스노클링"
  },
  {
    "id": "ph-502",
    "cat": "해변·물놀이",
    "ko": "물고기 잘 보이는 스노클링 포인트가 어느 쪽이에요?",
    "en": "Which side has the best coral and fish for snorkeling?",
    "tip": "하나우마 베이 좌/우측 포인트 물어보기.",
    "tags": "하나우마 스노클링 물고기 산호 포인트"
  },
  {
    "id": "ph-503",
    "cat": "해변·물놀이",
    "ko": "여기는 산호가 많아서 아쿠아슈즈 신는 게 좋나요?",
    "en": "Is it rocky here? Should we wear water shoes?",
    "tip": "쿠히오 비치·하나우마 바닥 상태 확인.",
    "tags": "해변 아쿠아슈즈 산호 바닥"
  },
  {
    "id": "ph-504",
    "cat": "해변·물놀이",
    "ko": "힐튼 라군에 투숙객 아니어도 들어가서 놀아도 되죠?",
    "en": "Is the Hilton Lagoon open to the public?",
    "tip": "하와이 모든 해변과 힐튼 라군은 무료 공공 개방!",
    "tags": "해변 힐튼라군 무료 입장"
  },
  {
    "id": "ph-505",
    "cat": "해변·물놀이",
    "ko": "라군에서 페달보트나 패들보드 빌릴 수 있나요?",
    "en": "Can we rent a pedal boat or paddleboard here?",
    "tip": "힐튼 듀크 카하나모쿠 라군 액티비티.",
    "tags": "해변 힐튼라군 보트 패들보드 대여"
  },
  {
    "id": "ph-506",
    "cat": "해변·물놀이",
    "ko": "마스크에 김이 너무 서려요. 김서림 방지제 있나요?",
    "en": "My mask keeps fogging up. Do you have defogger?",
    "tip": "스노클링 시야 확보 꿀팁.",
    "tags": "스노클링 마스크 김서림"
  },
  {
    "id": "ph-507",
    "cat": "해변·물놀이",
    "ko": "저쪽 깃발(경고 표지판)이 무슨 뜻이에요?",
    "en": "What does that warning flag mean?",
    "tip": "해변 빨간/노란 깃발 의미 확인.",
    "tags": "해변 깃발 경고 안전"
  },
  {
    "id": "ph-508",
    "cat": "해변·물놀이",
    "ko": "해변에 몽크실(바다표범)이 자고 있어요 — 멀리서만 볼게요!",
    "en": "There's a monk seal sleeping! Let's stay far back.",
    "tip": "산스 수시 비치 등에서 출몰 시 법정 15m 이상 거리 유지!",
    "tags": "해변 몽크실 바다표범 보호 거리"
  },
  {
    "id": "ph-509",
    "cat": "해변·물놀이",
    "ko": "여기서 그늘막 텐트 쳐도 되나요?",
    "en": "Is it okay to set up a small beach shade here?",
    "tip": "해변 규정 확인.",
    "tags": "해변 그늘막 텐트"
  },
  {
    "id": "ph-510",
    "cat": "해변·물놀이",
    "ko": "오늘 일몰(선셋)이 몇 시예요?",
    "en": "What time is sunset tonight?",
    "tip": "12월 호놀룰루 일몰은 보통 17:50–18:00경!",
    "tags": "해변 일몰 선셋 시간"
  },
  {
    "id": "ph-511",
    "cat": "해변·물놀이",
    "ko": "물 온도가 오늘 좀 차가운가요?",
    "en": "Is the water chilly today?",
    "tip": "12월 하와이 아침 물놀이 전 체감 온도 확인.",
    "tags": "해변 수온 물온도"
  },
  {
    "id": "ph-512",
    "cat": "해변·물놀이",
    "ko": "구명요원(라이프가드) 근무가 몇 시에 끝나나요?",
    "en": "What time do the lifeguards go off duty?",
    "tip": "보통 오후 5시 전후 마감—안전요원 있을 때만 입수!",
    "tags": "해변 안전요원 라이프가드 시간"
  },
  {
    "id": "ph-513",
    "cat": "해변·물놀이",
    "ko": "아이 모래놀이 장난감 여기서 빌리거나 살 수 있나요?",
    "en": "Can we buy sand toys nearby?",
    "tip": "ABC 스토어나 해변 앞 상점에서 $5–$10 구매.",
    "tags": "해변 모래놀이 장난감 아이"
  },
  {
    "id": "ph-514",
    "cat": "해변·물놀이",
    "ko": "여기 발 씻는 수돗가가 어디 있나요?",
    "en": "Where is the foot-washing station?",
    "tip": "차 타기 전 모래 털어내기 필수!",
    "tags": "해변 발씻기 수돗가 모래"
  },
  {
    "id": "ph-515",
    "cat": "해변·물놀이",
    "ko": "장비 반납합니다, 재밌게 잘 놀았어요!",
    "en": "Returning our gear — thanks, we had a great time!",
    "tip": "스노클링·파라솔 반납 마무리 인사.",
    "tags": "해변 장비 반납 감사"
  }
];
})();

/* ALOHA_V102_CHECKIN_PHRASES_START */
(function (g) {
  if (!Array.isArray(g.PHRASES_DB)) return;
  if (g.PHRASES_DB.some(function (x) { return x && x.id === 'ph-516'; })) return;
  var extra = [
    {
      id: 'ph-516',
      cat: '숙소·BBQ',
      ko: '이 카드 하나로 2번 나눠 결제할 수 있나요? 하나는 어메니티 피, 하나는 업그레이드요.',
      en: 'I will use this same card, but can you charge it twice separately? One for the amenity fee, and one for the room upgrade.',
      tip: '개인 신용카드 1장으로 회사 정산용($207.75)과 개인 부담($741.95)을 분리 결제할 때 가장 쉬운 표현.',
      tags: '숙소 체크인 카드 분리결제 어메니티피 업그레이드 영수증 회사정산'
    },
    {
      id: 'ph-517',
      cat: '숙소·BBQ',
      ko: '회사 제출용이라 영수증이 2장 따로 필요해요. 같은 카드로 $207.75 먼저, $741.95 나중에 결제해 주세요.',
      en: 'I need two separate receipts for my company. Please charge $207.75 for the amenity fee first, and $741.95 for the upgrade second, on this same card.',
      tip: '금액까지 정확히 짚어주어 프런트 직원이 헷갈리지 않게 하는 표현.',
      tags: '숙소 체크인 영수증 분리결제 207.75 741.95 회사정산'
    },
    {
      id: 'ph-518',
      cat: '숙소·BBQ',
      ko: '인보이스도 2장으로 따로 만들어 주실 수 있나요? 어메니티 피($207.75)만 나온 인보이스가 필요해요.',
      en: 'Can you make two separate invoices? I need one invoice with only the amenity fee ($207.75).',
      tip: '업그레이드 금액이 섞이지 않은 단독 어메니티 피 인보이스(Separate Folio) 요청.',
      tags: '숙소 인보이스 분리 어메니티피 회사정산 체크아웃'
    },
    {
      id: 'ph-519',
      cat: '숙소·BBQ',
      ko: '회사 때문에 어메니티 피 인보이스에 숙박인원이 나와야 해요. 인원수를 넣어주실 수 있나요?',
      en: 'For my company, the amenity fee invoice needs to show the number of guests. Can you put the number of guests on it?',
      tip: '기본 인보이스(OH_1.pdf)에 숙박인원 칸이 없으므로 체크인/체크아웃 시 꼭 요청하세요.',
      tags: '숙소 인보이스 숙박인원 회사정산 출장'
    },
    {
      id: 'ph-520',
      cat: '숙소·BBQ',
      ko: '시스템에 숙박인원이 안 찍히면, 인보이스 종이에 직접 적어주시고 사인이나 도장 찍어주실 수 있나요?',
      en: "If the system can't print the number of guests, could you write it on the invoice and sign or stamp it?",
      tip: '프런트 시스템 양식상 인원 출력이 안 된다고 할 때 쓰는 확실한 대안.',
      tags: '숙소 인보이스 숙박인원 서명 스탬프 회사정산'
    },
    {
      id: 'ph-521',
      cat: '숙소·BBQ',
      ko: '12월 14일부터 27일까지 2510호로 연결된 예약이 2개 있어요. 같은 방에 계속 머무는 거 맞죠?',
      en: 'I have two bookings linked to Room 2510, December 14 to 27. We stay in the same room, right?',
      tip: '1구간(#5710817)과 2구간(#5749912) 연박 연결 최종 확인.',
      tags: '숙소 체크인 2510호 연박 확인'
    },
    {
      id: 'ph-522',
      cat: '숙소·BBQ',
      ko: '정문 앞에 잠깐 차를 세워뒀어요. 주차 게이트 카드 받을 수 있나요? 보증금 100달러 있는 거 알아요.',
      en: 'I parked in front of the entrance. Can I get the parking gate card? I know there is a $100 deposit.',
      tip: '종이 티켓 뽑고 들어가면 유료! 반드시 로비에서 게이트 카드를 먼저 받으세요.',
      tags: '숙소 체크인 주차 게이트카드 보증금 100달러'
    },
    {
      id: 'ph-523',
      cat: '숙소·BBQ',
      ko: '[화면 보여주기] 개인 카드 1장으로 어메니티피($207.75)·업그레이드($741.95) 분리 결제·인보이스 + 숙박인원 표기 요청',
      en: 'Hi! I will pay with this one credit card, but for my company expense report, could you please help with two things? (1) Two separate payments & invoices: $207.75 for the 5-night Amenity Fee, and $741.95 for the Room Upgrade. (2) Please show the number of guests on the Amenity Fee invoice (or write & sign on it). Thank you!',
      tip: '말하기 부담스러울 때 큰 글씨로 띄워 프런트 직원에게 그대로 보여주면 됩니다.',
      tags: '숙소 체크인 화면보여주기 메모 분리결제 어메니티피 숙박인원 회사정산'
    }
  ];
  extra.push({
    id: 'ph-524',
    cat: '숙소·BBQ',
    ko: '오늘 2510호 두 번째 예약이 시작돼요. 객실 키 다시 활성화해 주시고 12/14–19 최종 인보이스 출력해 주세요.',
    en: 'Our second booking starts today in Room 2510. Could you reactivate our keys and print the final invoice for Dec 14 to 19?',
    tip: '12/19 1구간 종료 시점에 키가 풀릴 수 있으므로 로비에서 키 재인식 + 회사 정산용 최종 인보이스를 함께 받으세요.',
    tags: '숙소 연박 키카드 재인식 12/19 최종인보이스 회사정산'
  });
  for (var i = 0; i < extra.length; i++) g.PHRASES_DB.push(extra[i]);
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V102_CHECKIN_PHRASES_END */

/* ALOHA_V108_SSOT_PHRASE_PACKS_START */
(function (g) {
  var PACKS = {
    airport_arrive: {
      cat: '공항·입국',
      items: [
        { label: '입국심사 · 방문 목적·기간', en: "I'm here for an academic conference and a family vacation for 13 nights.", ko: '학회 참석과 가족 여행으로 13박 머물 예정입니다.' },
        { label: '숙소 이름 말하기', en: 'We are staying at Aston Waikiki Sunset in Waikiki.', ko: '와이키키의 애스톤 와이키키 선셋에 묵습니다.' },
        { label: '세관 · 아이 간식·라면 신고', en: 'We have some baby snacks and instant noodles. No meat and no fresh fruit.', ko: '아이 간식과 라면이 조금 있어요. 고기나 생과일은 없습니다.' },
        { label: '유모차 찾는 곳 문의', en: 'Excuse me, where can I pick up our stroller? Is it at oversized baggage?', ko: '실례합니다, 유모차는 어디서 찾나요? 대형 수하물 쪽인가요?' },
        { label: '수하물 지연·분실 문의', en: 'Our suitcase has not come out yet. Where is the Korean Air baggage office?', ko: '저희 캐리어가 아직 안 나왔어요. 대한항공 수하물 데스크가 어디인가요?' }
      ]
    },
    airport_depart: {
      cat: '공항·입국',
      items: [
        { label: 'KE052 체크인 · 유모차 게이트 체크', en: 'Hi, we are flying to Incheon on KE052. Can we gate-check our stroller?', ko: '인천행 KE052 탑승합니다. 유모차는 탑승구 앞에서 부칠 수 있나요?' },
        { label: '보안검색 · 아이 물·약 통과', en: 'This is water and medicine for my 2-year-old daughter.', ko: '이건 만 2세 딸아이가 먹을 물과 약입니다.' },
        { label: '유아 동반 우선 탑승 문의', en: 'We have a 2-year-old child. Can we board early with families?', ko: '만 2세 아이가 있어요. 가족 우선 탑승으로 먼저 들어갈 수 있나요?' },
        { label: '수하물 무게 초과 확인', en: 'Is this bag under the weight limit? I can move some items if needed.', ko: '이 가방 무게 제한 안쪽인가요? 필요하면 짐 좀 옮길게요.' }
      ]
    },
    hertz_pickup: {
      cat: '렌터카',
      items: [
        { label: 'Hertz 픽업 (예약번호 제시)', en: 'Hi, I have a Hertz reservation under Sekyu Oh. The number is L753EEB8316.', ko: '안녕하세요, 오세규 이름으로 허츠 예약했어요. 예약번호는 L753EEB8316입니다.' },
        { label: '추가 보험 · 선결제 주유 거절 (필수!)', en: 'No extra insurance and no prepaid fuel, please. I will return the car with a full tank.', ko: '추가 보험과 선결제 주유는 안 할게요. 기름 가득 채워서 반납할게요.' },
        { label: '전고 6ft 이하 SUV 확인·교체 요청', en: 'Our hotel garage height limit is 6 feet. Is this SUV under 6 feet? If not, can we get a lower car?', ko: '숙소 주차장 높이 제한이 6피트예요. 이 차 6피트 이하 맞나요? 아니면 더 낮은 차로 바꿀 수 있나요?' },
        { label: '배우자 무료 추가 운전자 등록 (Gold)', en: "I'm a Hertz Gold member. Can I add my wife as an additional driver for free? Here is her license.", ko: '허츠 골드 회원입니다. 아내를 무료 추가 운전자로 등록할 수 있나요? 여기 면허증이에요.' },
        { label: '카시트 2개 수령 · LATCH 위치 확인', en: 'We need one booster seat for a 5-year-old and one toddler seat for a 2-year-old. Where are the LATCH anchors?', ko: '5세 부스터 1개, 2세 카시트 1개 필요해요. ISOFIX(LATCH) 고리가 어디 있나요?' },
        { label: '출발 전 외관 긁힘 기록 요청 (분쟁 예방)', en: 'Excuse me, there is already a scratch here. Could you note it on my rental agreement before we leave?', ko: '실례합니다, 여기 원래 긁힌 자국이 있어요. 출발 전에 계약서에 기록해 주실 수 있나요?' },
        { label: '반납 완료 & 종이 영수증 요청', en: "I'm returning this car with a full tank. Could you check it and give me a printed receipt?", ko: '기름 가득 채워 반납합니다. 확인해 주시고 종이 영수증 받을 수 있나요?' }
      ]
    },
    gas_station: {
      cat: '주유·주차',
      items: [
        { label: '주유소 선불 결제 (가장 쉬운 표현)', en: 'Hi, can I put $50 on pump number 4? Regular gas, please.', ko: '안녕하세요, 4번 주유기에 레귤러 50달러 넣어주세요.' },
        { label: '한국 카드 ZIP 에러 시 매장 결제', en: "My Korean card didn't work at the pump. Can I pay inside for pump number 4?", ko: '주유기에서 한국 카드가 안 되네요. 안에서 4번 주유기 결제할 수 있나요?' },
        { label: '거스름돈 + 반납용 영수증 요청', en: 'Can I get my change and a receipt for pump number 4, please?', ko: '4번 주유기 거스름돈이랑 반납용 영수증 받을 수 있나요?' },
        { label: '코스트코 주유소 · 한국 회원카드 스캔 도움', en: 'Excuse me, I have a Korean Costco card. Can you help me scan it at the pump?', ko: '실례합니다, 한국 코스트코 카드인데 주유기에서 스캔 좀 도와주실 수 있나요?' },
        { label: '주유기 작동 안 될 때 도움 요청', en: "Excuse me, the pump won't start. Could you show me how to lift the lever?", ko: '실례합니다, 주유기가 안 켜지네요. 레버 올리는 법 좀 도와주실 수 있나요?' },
        { label: '주유기 영수증 종이 떨어졌을 때', en: "The pump didn't print a receipt. Can I get a receipt for pump number 4 inside?", ko: '주유기에서 영수증이 안 나왔어요. 안에서 4번 주유기 영수증 뽑아주실 수 있나요?' }
      ]
    },
    parking_rules: {
      cat: '주유·주차',
      items: [
        { label: '주차 가능 여부 · 요금 확인', en: 'Excuse me, is it okay to park here? How much is parking?', ko: '실례합니다, 여기 주차해도 되나요? 주차 요금이 얼마인가요?' },
        { label: '주차 할인(발리데이션) 요청', en: 'Do you validate parking here? Here is my parking ticket.', ko: '여기서 주차 할인(발리데이션) 해주시나요? 여기 주차권입니다.' },
        { label: '주차 정산기 위치 문의', en: 'Where is the pay station for parking? Can I pay at the exit gate?', ko: '주차 요금 정산기가 어디 있나요? 출구 게이트에서 바로 결제되나요?' },
        { label: '주차장 출구 카드 인식 오류', en: 'Excuse me, my parking ticket is not working at the gate. Can you help?', ko: '실례합니다, 출구에서 주차권이 인식이 안 돼요. 도와주실 수 있나요?' }
      ]
    },
    car_emergency: {
      cat: '렌터카',
      items: [
        { label: '차량 유리 파손·도난 신고 도움', en: 'Excuse me, someone broke into our rental car. Could you help us call the police?', ko: '실례합니다, 누가 저희 렌터카 유리를 깼어요. 경찰 신고 좀 도와주실 수 있나요?' },
        { label: '타이어 공기압 경고등·펑크 시 Hertz 연락', en: 'Hi, this is Sekyu Oh, rental L753EEB8316. The tire pressure light is on. What should I do?', ko: '안녕하세요, 예약번호 L753EEB8316 오세규입니다. 타이어 공기압 경고등이 떴는데 어떻게 해야 하나요?' },
        { label: '접촉사고 시 안전 확인·경찰 요청', en: 'Are you okay? This is a rental car, so I need to call the police for a report.', ko: '괜찮으신가요? 렌터카라서 보험 처리용 경찰 리포트가 필요합니다.' }
      ]
    },
    checkin_2510: {
      cat: '숙소·BBQ',
      items: [
        { label: '연박 2건 확인 (#5710817 + #5749912)', en: 'Hi, I want to check in. Two linked bookings for Room 2510: #5710817 and #5749912. Same room all 13 nights, right?', ko: '체크인할게요. 2510호로 연결된 예약 2건(#5710817, #5749912)입니다. 13박 내내 같은 방 맞죠?' },
        { label: '개인카드 1장 2건 분리 결제', en: 'I will use this same card, but can you charge $207.75 for the amenity fee and $741.95 for the upgrade separately with two receipts?', ko: '이 카드 하나로 어메니티 피 $207.75와 업그레이드 $741.95를 따로 결제하고 영수증 2장 주실 수 있나요?' },
        { label: '인보이스 숙박인원 표기 요청 (회사 정산)', en: 'For my company, the amenity fee invoice needs to show the number of guests. Can you put it on the invoice?', ko: '회사 때문에 어메니티 피 인보이스에 숙박인원이 나와야 해요. 인원수를 넣어주실 수 있나요?' },
        { label: '정문 정차 · 무료 주차 게이트 카드 요청', en: 'I parked in front of the entrance. Can I get the parking gate card? I know about the $100 deposit.', ko: '정문 앞에 세워뒀어요. 주차 게이트 카드 받을 수 있나요? 보증금 $100 알고 있어요.' }
      ]
    },
    hotel_stay_2510: {
      cat: '숙소·BBQ',
      items: [
        { label: '거실 퀸 소파베드 침구 요청 (4인 가족 필수!)', en: 'Hi, we are in Room 2510. Could we get extra sheets, blankets, and pillows for the sofa bed?', ko: '안녕하세요, 2510호입니다. 거실 소파베드용 시트, 이불, 베개 좀 가져다주실 수 있나요?' },
        { label: '7박 이상 무료 중간 청소 예약', en: 'We are staying for 13 nights. Can we schedule our free mid-stay housekeeping for this Friday morning?', ko: '13박 투숙 중입니다. 무료 중간 청소를 이번 주 금요일 오전으로 예약할 수 있나요?' },
        { label: '수건·휴지·주방세제·쓰레기봉투 보충', en: 'Could we get fresh towels, toilet paper, dish soap, and trash bags for Room 2510?', ko: '2510호에 새 수건, 휴지, 주방세제, 쓰레기봉투 좀 주실 수 있나요?' },
        { label: '가전·에어컨·라나이 문 점검 요청', en: 'Excuse me, the AC / rice cooker in Room 2510 is not working well. Could someone check it?', ko: '실례합니다, 2510호 에어컨(또는 밥솥)이 잘 안 돼요. 직원분이 한 번 봐주실 수 있나요?' },
        { label: '체크아웃 후 짐 보관 & 주차 출차 마감 확인', en: 'We are checking out at 11 AM. Can we leave our bags here and keep our car parked until 1 PM?', ko: '11시에 체크아웃합니다. 오후 1시까지 짐 맡기고 차도 주차장에 계속 세워둬도 될까요?' },
        { label: '주차 게이트 카드 반납 & $100 환불 확인', en: 'Here is our parking gate card for Room 2510. Will the $100 deposit go back to my card?', ko: '2510호 주차 게이트 카드 반납합니다. $100 보증금은 제 카드로 환불되나요?' }
      ]
    },
    cdc_conference: {
      cat: '스몰톡·패턴',
      items: [
        { label: '학회 등록 · 명찰 수령', en: "Hi, I'm here to pick up my badge for IEEE CDC 2026. My name is Sekyu Oh.", ko: '안녕하세요, IEEE CDC 2026 명찰 받으러 왔습니다. 이름은 오세규입니다.' },
        { label: '학회 와이파이·발표장 위치 문의', en: 'Excuse me, what is the conference Wi-Fi password, and where is the room for this session?', ko: '실례합니다, 학회 와이파이 비밀번호가 뭐고 이 세션 발표장은 어디인가요?' },
        { label: '발표 슬라이드 사전 테스트 요청', en: 'Hi, I am a presenter in this session. Can I test my slides on the laptop before we start?', ko: '안녕하세요, 이 세션 발표자입니다. 시작 전에 노트북에서 슬라이드 테스트해 봐도 될까요?' },
        { label: '참가비 영수증·출석 확인서 요청', en: 'Could I get an official receipt or attendance certificate for my company?', ko: '회사 제출용 참가비 영수증이나 참석 확인서를 받을 수 있나요?' }
      ]
    },
    mom_kids_waikiki: {
      cat: '식당·카페',
      items: [
        { label: '식당 입장 · 아기 의자 요청', en: 'Table for one adult and two kids, please. Could we get a high chair?', ko: '어른 1명, 아이 2명 자리 부탁해요. 아기 의자 하나 주실 수 있나요?' },
        { label: '긴급 화장실 찾기 (30개월 딸)', en: 'Excuse me, where is the nearest restroom? My little girl needs to go.', ko: '실례합니다, 제일 가까운 화장실이 어디인가요? 아이가 급해요.' },
        { label: '아이용 물(얼음 빼고)·빨대·안 맵게', en: 'Can I get water with no ice, a straw, and not spicy for my kids, please?', ko: '아이들 먹을 거라 얼음 뺀 물, 빨대 주시고 안 맵게 해주세요.' },
        { label: '남은 음식 포장 & 계산서 요청', en: 'Could we get a to-go box and the check, please?', ko: '남은 음식 포장 용기랑 계산서 부탁드려요.' },
        { label: '팁 자동 포함 여부 확인 (이중 팁 방지)', en: 'Excuse me, is gratuity already included in this bill?', ko: '실례합니다, 이 계산서에 팁이 이미 포함되어 있나요?' }
      ]
    },
    dole: {
      cat: '투어·사진',
      items: [
        { label: '기차 표 구매 (만 2세 무료 확인)', en: 'Two adults and one 5-year-old for the train, please. My 2-year-old daughter is free, right?', ko: '기차표 어른 2명, 5세 1명 주세요. 만 2세 딸은 무료 맞죠?' },
        { label: '유모차 보관 위치 문의', en: 'Where should we park our stroller before getting on the train?', ko: '기차 타기 전에 유모차는 어디에 세워두면 되나요?' },
        { label: '돌휩 아이스크림 주문 + 숟가락 추가', en: 'One Dole Whip cup, please. Can I get two extra spoons for the kids?', ko: '돌휩 컵 하나 주세요. 아이들용 숟가락 2개 더 주실 수 있나요?' },
        { label: '가족 사진 부탁하기', en: 'Excuse me, could you take a quick photo of our family?', ko: '실례합니다, 저희 가족 사진 한 장만 찍어주실 수 있나요?' }
      ]
    },
    waimea: {
      cat: '투어·사진',
      items: [
        { label: '입장권 구매 & 셔틀 운행 확인', en: 'Two adults and one child, please. Is the shuttle running to the waterfall today?', ko: '어른 2명, 아이 1명 입장할게요. 오늘 폭포까지 가는 셔틀 운행하나요?' },
        { label: '폭포 수영 가능 여부 확인', en: 'Is swimming open at the waterfall today? Do you provide life jackets?', ko: '오늘 폭포에서 수영할 수 있나요? 구명조끼도 빌려주나요?' },
        { label: '유모차 셔틀 탑승 문의', en: 'Can we bring a folded stroller on the shuttle?', ko: '유모차를 접어서 셔틀에 같이 탈 수 있나요?' }
      ]
    },
    haleiwa: {
      cat: '식당·카페',
      items: [
        { label: '새우트럭 주문 (아이용 안 맵게)', en: 'One garlic shrimp plate and one butter shrimp plate, please. Not spicy for the kids.', ko: '갈릭 쉬림프 하나, 버터 쉬림프 하나 주세요. 아이들이 먹어서 안 맵게요.' },
        { label: '마츠모토 쉐이브아이스 주문', en: 'One large shave ice with strawberry, pineapple, and condensed milk, please.', ko: '쉐이브아이스 라지 하나에 딸기, 파인애플 맛이랑 연유 추가해 주세요.' },
        { label: '손 씻는 곳 · 화장실 문의', en: 'Excuse me, where can we wash our hands? Is there a restroom nearby?', ko: '실례합니다, 손 씻는 곳이 어디인가요? 근처에 화장실도 있나요?' }
      ]
    },
    turtle_snorkel: {
      cat: '투어·사진',
      items: [
        { label: '픽업 차량 확인 (숙소 앞)', en: 'Hi, are you the turtle snorkeling tour? My name is Sekyu Oh, family of four.', ko: '안녕하세요, 거북이 스노클링 투어 맞나요? 오세규, 가족 4명입니다.' },
        { label: '만 5세·2세 구명조끼·부기보드 요청', en: 'Do you have small life jackets for a 5-year-old and a 2-year-old? Any viewing boards?', ko: '5세랑 2세용 작은 구명조끼 있나요? 물속 보는 보드도 있나요?' },
        { label: '아이가 무서워할 때 (배 위 대기)', en: 'My little one is scared of the water. Is it okay if one parent stays on the boat with her?', ko: '아이가 물을 좀 무서워하네요. 부모 중 한 명이 배 위에서 아이랑 같이 있어도 될까요?' },
        { label: '배멀미 봉투·물 요청', en: 'Excuse me, do you have a seasickness bag and some water?', ko: '실례합니다, 멀미 봉투랑 물 좀 주실 수 있나요?' },
        { label: '투어 사진 구매·다운로드 방법', en: 'How can we buy or download the photos you took today?', ko: '오늘 찍어주신 사진은 어떻게 구매하거나 다운받나요?' }
      ]
    },
    diamond_head: {
      cat: '투어·사진',
      items: [
        { label: '예약 QR 입장·주차 확인', en: 'Hi, we have an 8 AM reservation for parking and entry. Here is our QR code.', ko: '안녕하세요, 오전 8시 주차·입장 예약했어요. 여기 QR코드입니다.' },
        { label: '유모차 보관·정상 소요시간 문의', en: 'Is there a place to leave our stroller? How long does it take with young kids?', ko: '유모차 맡겨둘 곳이 있나요? 어린 아이랑 올라가면 얼마나 걸리나요?' },
        { label: '물 보충·화장실 위치 (등반 전 필수!)', en: 'Where is the restroom and water refill station before the trail starts?', ko: '등산로 시작하기 전에 화장실이랑 물 채우는 곳이 어디인가요?' }
      ]
    },
    pcc: {
      cat: '투어·사진',
      items: [
        { label: '예약 확인 · 한국어 지도 요청', en: 'Hi, we have a reservation under Sekyu Oh. Do you have a Korean map?', ko: '안녕하세요, 오세규 이름으로 예약했어요. 한국어 지도 있나요?' },
        { label: '유모차 대여 · 비 올 때 우비 문의', en: 'Can we rent a stroller here? Also, where can we buy ponchos if it rains?', ko: '여기서 유모차 빌릴 수 있나요? 그리고 비 오면 우비는 어디서 사나요?' },
        { label: '뷔페 아기 의자 · HĀ 쇼 좌석 안내', en: 'Could we get a high chair? And which way is our seating section for the HA show?', ko: '아기 의자 하나 주실 수 있나요? 그리고 HĀ 쇼 저희 좌석 구역이 어느 쪽인가요?' },
        { label: '공연 중 아이 화장실 재입장', en: 'My child needs the restroom. Can we come back to our seats?', ko: '아이가 화장실에 가야 해요. 다시 자리로 돌아와도 되나요?' }
      ]
    },
    sea_life_park: {
      cat: '투어·사진',
      items: [
        { label: '돌핀 알로하 체크인 (1시간 전)', en: 'Hi, we are here for the 10:30 Dolphin Aloha program under Sekyu Oh.', ko: '안녕하세요, 10시 30분 돌핀 알로하 프로그램 예약자 오세규입니다.' },
        { label: '락커 · 탈의실 · 카드 결제 확인', en: 'Where are the lockers and changing rooms? Do you take credit cards everywhere?', ko: '락커랑 탈의실이 어디인가요? 파크 안에서는 다 카드 결제만 되나요?' },
        { label: '만 2세 동반·대기 위치 문의', en: 'Where can my wife wait and watch with our 2-year-old during the dolphin encounter?', ko: '돌고래 체험할 때 아내랑 만 2세 아이는 어디서 기다리며 볼 수 있나요?' },
        { label: '돌고래 체험 사진 구매 문의', en: 'Where can we see and buy the dolphin photos after the program?', ko: '체험 끝나고 돌고래 사진은 어디서 보고 살 수 있나요?' }
      ]
    },
    hanauma_bay: {
      cat: '해변·물놀이',
      items: [
        { label: '온라인 예약 확인 & 입장', en: 'Hi, we have an online reservation under Sekyu Oh. Here are our IDs.', ko: '안녕하세요, 오세규 이름으로 온라인 예약했어요. 여기 신분증입니다.' },
        { label: '교육 영상 시간 · 트램(셔틀) 탑승', en: 'When does the next safety video start? Can we take the tram down with a stroller?', ko: '다음 안전 교육 영상이 몇 시에 시작하나요? 유모차 가지고 트램 탈 수 있나요?' },
        { label: '스노클 장비·구명조끼 대여', en: 'Where can we rent snorkel gear and a kids life jacket down at the beach?', ko: '해변 아래쪽에서 스노클 장비랑 아이 구명조끼는 어디서 빌리나요?' },
        { label: '샤워장 · 발 씻는 곳 위치', en: 'Where are the showers and restrooms near the beach?', ko: '해변 근처에 샤워장이랑 화장실이 어디인가요?' }
      ]
    },
    bbq_deck6: {
      cat: '숙소·BBQ',
      items: [
        { label: '6층 BBQ 그릴 점화·가스 문의', en: "Excuse me, the BBQ grill on the 6th floor won't turn on. Could someone check the gas?", ko: '실례합니다, 6층 BBQ 그릴이 안 켜져요. 가스 좀 확인해 주실 수 있나요?' },
        { label: '그릴 집게·청소 솔 문의', en: 'Do you have grilling tongs or a brush we can borrow for the 6th floor BBQ?', ko: '6층 BBQ에서 쓸 집게나 청소 솔 빌릴 수 있나요?' },
        { label: '다른 투숙객과 그릴 쉐어 인사', en: 'Hi! Are you using this side of the grill? Mind if we share?', ko: '안녕하세요! 이쪽 그릴 쓰고 계신가요? 같이 써도 괜찮을까요?' }
      ]
    },
    kualoa: {
      cat: '투어·사진',
      items: [
        { label: '무비 사이트 투어 체크인', en: 'Hi, we are here for the Movie Sites tour under Sekyu Oh. Where do we board the bus?', ko: '안녕하세요, 무비 사이트 투어 예약자 오세규입니다. 버스는 어디서 타나요?' },
        { label: '유모차 보관 · 아이 착석 규정', en: 'Where can we leave our stroller during the tour? Can my 2-year-old sit on my lap?', ko: '투어 동안 유모차는 어디에 둘까요? 만 2세 아이는 무릎에 앉혀도 되나요?' },
        { label: '투어 전 화장실 위치', en: 'Where is the restroom before the bus leaves?', ko: '버스 출발하기 전에 화장실이 어디인가요?' }
      ]
    },
    bishop_museum: {
      cat: '투어·사진',
      items: [
        { label: '애스톤 객실 키 무료 입장 (어메니티 혜택!)', en: 'Hi, we are staying at Aston Waikiki Sunset. Can we use our room key for free admission?', ko: '안녕하세요, 애스톤 와이키키 선셋 투숙객이에요. 객실 키로 무료 입장할 수 있나요?' },
        { label: '사이언스 센터·화산 쇼 시간 문의', en: 'What time is the next volcano show in the Science Adventure Center?', ko: '사이언스 센터 화산 시연 쇼 다음 시간이 언제인가요?' },
        { label: '유모차 엘리베이터·화장실 위치', en: 'Where is the elevator for strollers and the family restroom?', ko: '유모차용 엘리베이터랑 가족 화장실이 어디인가요?' }
      ]
    },
    zoo_aquarium: {
      cat: '투어·사진',
      items: [
        { label: '입장권 구매 (만 2세 무료 확인)', en: 'Two adults and one 5-year-old, please. Is our 2-year-old free?', ko: '어른 2명, 만 5세 1명 주세요. 만 2세 아이는 무료인가요?' },
        { label: '당일 재입장 도장 요청', en: 'If we go out for lunch, can we get a hand stamp to come back in?', ko: '점심 먹고 다시 들어오려면 재입장 도장 받을 수 있나요?' },
        { label: '아이 화장실·그늘 쉼터 문의', en: 'Where is the nearest restroom and a shaded area for kids?', ko: '제일 가까운 화장실이랑 아이들 쉴 그늘이 어디인가요?' }
      ]
    },
    homa_free: {
      cat: '투어·사진',
      items: [
        { label: '애스톤 객실 키 무료 입장 확인', en: 'Hi, we are guests at Aston Waikiki Sunset. Can we enter for free with our room key?', ko: '안녕하세요, 애스톤 와이키키 선셋 투숙객입니다. 객실 키로 무료 입장 가능한가요?' },
        { label: '유모차 반입·짐 보관 문의', en: 'Can we bring our stroller inside the galleries, or do we need to check our bag?', ko: '전시실 안에 유모차 끌고 들어가도 되나요, 아니면 가방 맡겨야 하나요?' }
      ]
    },
    mart_poke: {
      cat: '마트·쇼핑',
      items: [
        { label: '푸드랜드 포케 카운터 주문 (핵심!)', en: 'Hi, can I get half a pound of Shoyu Ahi Poke and half a pound of Spicy Ahi, with two scoops of white rice on the side?', ko: '쇼유 아히 포케 반 파운드, 스파이시 아히 반 파운드 주시고 흰밥 2스쿱 따로 주세요.' },
        { label: '아이용 안 매운 포케 추천 부탁', en: 'Which poke is not spicy and good for kids? Can I try a small sample?', ko: '아이들이 먹기 좋게 안 매운 포케가 뭐예요? 조금 맛봐도 될까요?' },
        { label: '한국 코스트코 카드 스캔 요청', en: 'Excuse me, I have a Korean Costco card. Can you scan it for me?', ko: '실례합니다, 한국 코스트코 카드인데 스캔 좀 도와주실 수 있나요?' },
        { label: '셀프 계산대 오류 도움', en: 'Excuse me, the self-checkout screen stopped. Could you help us?', ko: '실례합니다, 셀프 계산대 화면이 멈췄어요. 도와주실 수 있나요?' },
        { label: '봉투 요청 & 성탄절 영업 문의', en: 'Can I get two bags, please? Also, are you open on Christmas Day?', ko: '봉투 2장 주세요. 그리고 크리스마스 당일에도 영업하나요?' }
      ]
    },
    outlet_shopping: {
      cat: '마트·쇼핑',
      items: [
        { label: '다른 사이즈 · 새 상품 요청', en: 'Excuse me, do you have this in a different size? Can I get a new one from the back?', ko: '실례합니다, 이거 다른 사이즈 있나요? 창고에 있는 새 상품으로 주실 수 있나요?' },
        { label: '추가 할인·쿠폰 적용 문의', en: 'Is there any extra discount today? Can I use this coupon?', ko: '오늘 추가 할인되나요? 이 쿠폰 쓸 수 있나요?' },
        { label: '선물 영수증 · 교환 규정 확인', en: 'Can I get a gift receipt, please? Is this item final sale?', ko: '선물용 영수증 받을 수 있나요? 이거 교환·환불 불가 상품인가요?' }
      ]
    },
    kids_cafe: {
      cat: '투어·사진',
      items: [
        { label: '키즈카페 입장 & 미끄럼방지 양말 구매', en: 'Hi, two kids (age 5 and 2) and one adult, please. Do we need to buy grip socks?', ko: '안녕하세요, 아이 2명(5세, 2세)이랑 어른 1명 입장할게요. 미끄럼방지 양말 사야 하나요?' },
        { label: '화장실 · 외부 음식 반입 문의', en: 'Where is the restroom? Can we give our kids snacks here?', ko: '화장실이 어디인가요? 여기서 아이들 간식 먹여도 되나요?' }
      ]
    },
    beach_rental: {
      cat: '해변·물놀이',
      items: [
        { label: '파라솔·비치체어 대여 & 반납 시간', en: 'How much for one umbrella and two chairs? What time do we need to return them?', ko: '파라솔 1개랑 의자 2개 얼마인가요? 몇 시까지 반납하면 되나요?' },
        { label: '파도·해파리 안전 문의', en: 'Is the water calm and safe for a 2-year-old today? Any jellyfish?', ko: '오늘 파도가 잔잔해서 만 2세 아이 놀기 안전한가요? 해파리는 없나요?' },
        { label: '발 씻는 곳 · 샤워장 위치', en: 'Where is the foot-washing station and shower?', ko: '발 씻는 수돗가랑 샤워장이 어디인가요?' }
      ]
    },
    pharmacy_kids: {
      cat: '아이·병원',
      items: [
        { label: '어린이 해열제·감기약 추천 (체중 기준!)', en: "Excuse me, my 2-year-old has a fever. Which children's Tylenol or Motrin do you recommend for her weight?", ko: '실례합니다, 만 2세 아이가 열이 나요. 아이 체중에 맞는 어린이 타이레놀이나 모트린 추천해 주실 수 있나요?' },
        { label: '아이 배탈·모기·햇볕 화상 약 문의', en: 'Do you have gentle medicine for a child with a stomachache / sunburn / bug bites?', ko: '아이 배탈(또는 햇볕 화상 / 벌레 물림)에 바르거나 먹는 순한 약 있나요?' },
        { label: '여행자보험 제출용 영문 영수증·진단서', en: 'For travel insurance in Korea, could I get an itemized receipt and a short doctor note in English?', ko: '한국 여행자보험 청구용으로 세부 내역 영수증과 간단한 영문 진료 확인서를 받을 수 있나요?' }
      ]
    }
  };

  g.PHRASE_PACKS = PACKS;

  // Also sync any new sentences into PHRASES_DB so Helper search finds 100% of them
  if (Array.isArray(g.PHRASES_DB)) {
    var existingEn = {};
    for (var i = 0; i < g.PHRASES_DB.length; i++) {
      var e0 = g.PHRASES_DB[i] && g.PHRASES_DB[i].en;
      if (e0) existingEn[String(e0).trim().toLowerCase()] = true;
    }
    var seq = g.PHRASES_DB.length + 1;
    Object.keys(PACKS).forEach(function (k) {
      var pack = PACKS[k];
      (pack.items || []).forEach(function (it) {
        var key = String(it.en || '').trim().toLowerCase();
        if (!key || existingEn[key]) return;
        existingEn[key] = true;
        g.PHRASES_DB.push({
          id: 'ph-' + String(seq++),
          cat: pack.cat || '스몰톡·패턴',
          ko: it.ko,
          en: it.en,
          tip: it.label,
          tags: (pack.cat || '') + ' ' + k + ' ' + (it.label || '')
        });
      });
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V108_SSOT_PHRASE_PACKS_END */
/* ALOHA_V114_PHRASE_PACKS_START */
(function (g) {
  if (!g.PHRASE_PACKS) g.PHRASE_PACKS = {};
  var P = g.PHRASE_PACKS;

  P.waikiki_trolley = {
    cat: "트롤리·교통",
    items: [
      { label: "JCB 가족 4명 무료 탑승 (필수 멘트!)", en: "Hi! JCB card, family please. Two adults and two kids.", ko: "안녕하세요! JCB 카드 가족 무료요. 성인 2명, 아이 2명입니다." },
      { label: "현금 $18 현장 결제 (3세 미만 무료)", en: "Three Pink Line day passes in cash, please. Here is exact $18. Our daughter is two.", ko: "핑크라인 1일권 3장 현금으로 할게요. 여기 딱 18달러요. 둘째는 만 2세입니다." },
      { label: "접이식 유모차 탑승 가능 여부 문의", en: "Can we bring this folded stroller on board? We can hold it on our lap.", ko: "접은 유모차를 가지고 타도 될까요? 무릎 위에 올릴 수 있어요." },
      { label: "2층 오픈톱 좌석 이동 확인", en: "Is the upper open-air deck open right now?", ko: "지금 2층 오픈톱 좌석에 올라가도 되나요?" },
      { label: "숙소 인근 정류장 하차 확인", en: "Does this stop at Twin Fin Hotel or Hilton Waikiki Beach?", ko: "이 트롤리가 트윈 핀 호텔이나 힐튼 와이키키 비치에 서나요?" }
    ]
  };

  P.whale_watch = {
    cat: "고래 크루즈",
    items: [
      { label: "고래 크루즈 체크인", en: "Hello, we have a reservation for the morning whale watch cruise under Oh.", ko: "안녕하세요, 오(Oh) 이름으로 오전 고래 관찰 크루즈 예약했습니다." },
      { label: "유모차 탑승·보관 문의", en: "Where can we park our stroller on the deck?", ko: "유모차는 데크 어디에 세워두면 될까요?" },
      { label: "고래 미관측 시 무료 재승선(Whale Check)", en: "Since we didn't see any whales today, could we get the Whale Check voucher?", ko: "오늘 고래를 못 봤는데, 무료 재승선(Whale Check) 바우처를 받을 수 있나요?" },
      { label: "아이 멀미·실내 좌석 문의", en: "Could we move to the indoor air-conditioned cabin for our kids?", ko: "아이들과 실내 냉방 객실로 자리를 옮겨도 될까요?" },
      { label: "구명조끼·화장실 위치 확인", en: "Where is the restroom and the best shaded spot for young kids?", ko: "화장실과 어린아이들이 그늘에서 보기 좋은 자리가 어디인가요?" }
    ]
  };

  P.aulani_disney = {
    cat: "아울라니·코올리나",
    items: [
      { label: "마카히키 캐릭터 조식 체크인", en: "Hi, we have a breakfast reservation at Makahiki for four, including two young kids.", ko: "안녕하세요, 마카히키 조식 4명 예약했습니다. 어린아이 2명 포함입니다." },
      { label: "하이체어·아이용 식기 요청", en: "Could we have a high chair and a kids' cup with a lid, please?", ko: "유아용 하이체어와 뚜껑 있는 아이 컵 하나 주실 수 있나요?" },
      { label: "미키 쉐이브 아이스 주문 (파파루아)", en: "One Mickey-shaped shave ice with mango and strawberry syrup, please.", ko: "미키 모양 쉐이브 아이스 하나, 망고랑 딸기 시럽으로 주세요." },
      { label: "비투숙객 식사 주차 밸리데이션", en: "Could you validate our parking ticket? We are dining here today.", ko: "오늘 여기서 식사했는데 주차권 할인(밸리데이션) 해주시겠어요?" }
    ]
  };

  P.restaurant_family = {
    cat: "가족 맛집",
    items: [
      { label: "4인 테이블 + 하이체어 요청", en: "Table for four, please. Two adults and two kids. Could we get one high chair?", ko: "성인 2명, 아이 2명 총 4명 자리 부탁해요. 하이체어 1개 주시겠어요?" },
      { label: "아이용 덜 짜게 / 소스 따로", en: "Could you make this less salty, or put the sauce on the side for our kids?", ko: "아이들이 먹을 거라 덜 짜게 해주시거나 소스를 따로 담아주실 수 있나요?" },
      { label: "키즈 메뉴 & 나눠먹을 접시 요청", en: "Do you have a kids' menu? And could we get two extra small plates?", ko: "키즈 메뉴가 있나요? 그리고 아이들 나눠먹을 앞접시 2개 부탁합니다." },
      { label: "포장(To-Go) & 발렛/주차 밸리데이션", en: "We'd like to order this to go. Do you offer parking validation?", ko: "이 메뉴 포장 주문할게요. 주차 할인(밸리데이션) 되나요?" },
      { label: "남은 음식 포장 박스 요청", en: "Could we get a to-go box for the leftovers, please?", ko: "남은 음식 싸갈 포장 용기 좀 주실 수 있나요?" }
    ]
  };

  P.hilton_commute = {
    cat: "학회·주차",
    items: [
      { label: "학회 Function 주차 밸리데이션($15) 요청", en: "I'm attending the IEEE CDC conference. Where can I get the $15 self-parking validation?", ko: "IEEE CDC 학회 참석자인데, $15 셀프주차 밸리데이션은 어디서 받나요?" },
      { label: "알라와이 보트하버 주차장 확인", en: "Is this the public metered parking for Ala Wai Boat Harbor?", ko: "여기가 알라와이 보트하버 공영 유료 주차장이 맞나요?" },
      { label: "힐튼 라군·점심 합류 길 묻기", en: "Which way is Duke Kahanamoku Lagoon from the Tapa Conference Center?", ko: "타파 컨퍼런스 센터에서 듀크 카하나모쿠 라군 쪽으로 어떻게 가나요?" },
      { label: "체크아웃/주차 정산기 위치 문의", en: "Where is the pay-on-foot machine for self-parking?", ko: "셀프주차 사전 정산기가 어디에 있나요?" }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
/* ALOHA_V114_PHRASE_PACKS_END */
