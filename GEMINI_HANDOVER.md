# 🌺 Aloha 2026 — 코드·기능 상세 설명서 및 AI/유지보수 인수인계 자료

> **처음 이 저장소를 여는 Gemini 또는 개발자라면 반드시 이 파일(`GEMINI_HANDOVER.md`)을 가장 먼저 읽으세요.**
> 본 문서는 **Aloha 2026 (`v145`, 2026-12-23 기준)** 저장소의 전체 코드 구조, 메뉴별 기능, 지도·오프라인 풀팩 아키텍처, 절대 변경 금지 가족·예약 데이터, 로컬 검증 및 배포 절차, 그리고 `v90–v114` 동안 실제로 발생했던 모든 장애 이력과 근본 해결책을 망라한 공식 인수인계 매뉴얼입니다.

- **GitHub 저장소:** `https://github.com/sekyu-oh/hawaii-2026` (Public, `main` 브랜치)
- **실서비스 URL (GitHub Pages):** `https://sekyu-oh.github.io/hawaii-2026/`
- **기술 스택:** Zero-Build Vanilla HTML5 / CSS3 / ES6+ JavaScript · Leaflet 1.9.4 · Offline-First PWA (Service Worker + Cache API + IndexedDB)
- **현재 최신 안정 버전:** `v145` (총 16개 파일, `GEMINI_HANDOVER.md` 포함)

---

## 0. 처음 보는 Gemini를 위한 작업 프로토콜 (3분 요약)

1. **Zero-Build 원칙 엄수:** `npm`, `Vite`, `Webpack`, TypeScript 번들러를 절대 도입하지 마세요. 모든 파일은 브라우저가 GitHub Pages에서 직접 로드하는 순수 정적 파일입니다.
2. **원본 대용량 데이터 파일 안전 수정 원칙:** `explore-data.js`, `dining-tips-data.js`, `shopping-data.js`, `guidebook-data.js`, `map-data.js` 같은 대용량 데이터 파일의 상단 원본 라인을 대량 치환하지 마세요. 신규 데이터 추가·보강은 파일 하단에 자가실행 IIFE 런타임 블록(`/* ALOHA_VXX_..._START */ ... /* ALOHA_VXX_..._END */`)을 추가·교체하는 방식을 권장합니다.
3. **최소 파일 수정 & `sw.js` 마지막 커밋 원칙:** 수정이 필요한 파일만 최소한으로 제공하고, 사용자가 GitHub에 반영할 때는 **데이터 JS → `index.html` → `sw.js` (반드시 맨 마지막)** 순서를 지켜야 합니다.
4. **응답·문서 포맷 주의사항 (사용자 선호):** 한국어 범위 표기 시 **절대 반각 물결표(tilde)를 사용하지 마세요** (Markdown 취소선 오동작 유발). 항상 en-dash(`–`) 또는 하이픈(`-`)을 사용하세요 (예: `12/14–12/27`, `$15–$35`, `1–2분`).
5. **오프라인 풀팩 UI 위치 고정:** 오프라인 풀팩 다운로드/관리 카드는 **오직 상단 `도우미` 모달(`#helper-offline-slot`) 내부에만** 배치합니다. `가이드`나 `숙소` 탭에는 절대 넣지 마세요.
6. **매 업데이트 시 `GEMINI_HANDOVER.md` 진행현황 필수 동기화:** 버전 업·기능 추가·버그 수정이 있을 때마다 반드시 이 문서(`GEMINI_HANDOVER.md`)의 최신 버전, 파일 인벤토리(크기·라인 수), 아키텍처 변경점, 섹션 9 Post-Mortem 진행현황을 함께 업데이트하고 배포 도우미 HTML(`sw.js` 직전 STEP)에 포함해 제공하세요.

---

## 1. 프로젝트 개요 및 절대 변경 금지 고정 정보

이 앱은 **오세규 가족 4인의 2026년 12월 하와이 오아후 13박 14일 여행**을 위해 제작된 실전 현장용 PWA입니다. 아래 정보는 실제 확정된 예약 및 가족 스펙이므로 **사용자의 명시적 지시 없이 임의로 변경·삭제해서는 안 됩니다.**

### 1.1 가족 구성원 및 핵심 제약
- **아빠 (오세규):** 2026-12-15(화) – 12-18(금) **IEEE CDC 2026 학회** 참석 (장소: 힐튼 하와이안 빌리지, Hilton Hawaiian Village).
- **엄마 (서윤경):** 학회 기간(12/15–12/18) 동안 아이 둘과 유모차 중심 와이키키 도보·휴양·쇼핑 일정 운영.
- **아들 (오연석):** 만 5세 (2021-04-14생). 체험·동물·기차·피규어·스노클링 관심 높음.
- **딸 (오연아):** 만 2세 / 30개월 (2024-05-31생). **기저귀를 뗀 상태(배변 훈련 완료)**이므로 지도 우측 하단 **긴급 화장실 A등급 SOS 버튼**과 **40분 이상 주행 시 중간 화장실 휴식 알림**이 핵심 안전 기능입니다.

### 1.2 확정 항공·숙소·렌터카
- **여행 기간:** 2026-12-14(월) – 2026-12-27(일) (13박 14일)
- **항공편 (대한항공):**
  - 출국: **`KE051`** (12/14 22:20 인천 T2 출발 → 12/14 11:10 호놀룰루 HNL T2 도착) — **주의: `KE053`은 과거 오기이므로 절대 사용 금지!**
  - 귀국: **`KE052`** (12/27 14:25 HNL T2 출발 → 12/28 20:20 인천 T2 도착)
- **숙소:** **Aston Waikiki Sunset #2510** (229 Paoakalani Ave, Honolulu, HI 96815 · 좌표 `21.2738, -157.8229`, 풀키친 완비)
  - **필수 경고:** 주차장 높이 제한 **6ft (183cm)**. 최초 도착 시 바로 주차장으로 진입하지 말고 로비 앞에 정차해 프런트에서 게이트 카드(보증금 `$100`)를 먼저 수령해야 합니다.
- **렌터카:** **Hertz Midsize SUV** (HNL CONRAC 픽업 · 예약번호 **`L753EEB8316`**)

### 1.3 확정 주요 일정
- **12/20(일):** 거북이 스노클링 (선셋)
- **12/21(월):** 다이아몬드 헤드 등정 (`08:00–10:00` 예약 입장)
- **12/22(화):** 폴리네시안 문화센터 (PCC, `12:30`)
- **12/23(수):** 씨 라이프 파크 돌핀 알로하 (`10:30` 체험 · 1시간 전 도착 필수 · Apple Maps 경로 오류 주의, Google Maps 사용 · 파크 내 카드 전용 Cashless)
- **12/24(목):** 하나우마 베이 (예약 오픈: 12/22 `07:00 HST`)
- **12/25(금):** 크리스마스 당일 (코스트코·타깃·푸드랜드·홀푸드·니지야·대부분 명소 휴무 → 돈키호테 `08:00–22:00`·세이프웨이 이용)

---

## 2. 아키텍처 및 16개 파일 전체 명세 (`v112` 기준)

### 2.1 파일 인벤토리

| 파일명 | 크기 | 라인 수 | 역할 및 핵심 내용 |
| :--- | ---: | ---: | :--- |
| `index.html` | 342.3 KB | 8,322 | 앱 셸, 전체 CSS, 7개 탭 렌더러, 통합 히스토리 엔진(`AlohaHistory` · `seq` 기반 무타이머 `popstate`·`inPopstate` 가드·지도/시트/라이트박스 계층 분리), SSOT 영어 팩 리졸버(`resolveEntityPhrases`), 사진 앨범(`120장` 단위·무깜빡임 복원), 오프라인 풀팩 슬롯(`aloha-offline-slot-v112`) |
| `sw.js` | 10.5 KB | 268 | Service Worker (`CACHE_VERSION = 'v112'`). 코어/지도/이미지/풀팩 캐시 분리, Wikimedia 풀팩 해상도 폴백(`ignoreSearch`), 구버전 풀팩 JS 자동 정리 |
| `manifest.json` | 0.8 KB | 38 | PWA 매니페스트 (앱 이름, 아이콘, standalone 표시 설정) |
| `schedule-data.js` | 48.6 KB | 1,308 | **초기 즉시 로드 유일 데이터.** 14일(`days: 14`) 및 41개 일정(`events: 41`, 28개 핵심 일정을 `phrases-data.js` SSOT `phrasePacks`에 연결) → `window.SCHEDULE_DATA` |
| `explore-data.js` | 308.6 KB | 2,621 | 엄마+아이(`16`), 가족 코스(`52`), 해변(`14`), 행사(`20`) → `window.TIPS_DATA` (동물원·HoMA·키즈카페·주요 투어·해변 SSOT 영어 팩 연결) |
| `dining-tips-data.js` | 256.9 KB | 1,305 | 맛집(`restaurants: 48`), 운전(`drivingCards: 4`, `safetyTips: 5`), 숙소(`hotelInfo: 9` — 최상단 STEP 1–6 순차 체크인·대칭 비교표·초보 영어 말풍선 카드 포함, `parkingTable: 19`, `packing: 34`) → `window.TIPS_DATA` |
| `shopping-data.js` | 268.9 KB | 3,871 | 쇼핑 5개 서브탭(`간편식 14`·`식재료 9`·`선물 9`·`득템 10`·`기념품 10`) → `window.TIPS_DATA.shopping` (마트/포케·아울렛·약국 SSOT 영어 팩 연결) |
| `guidebook-data.js` | 92.8 KB | 937 | 탐험 내 가이드북 데이터(`meta`, `domesticPkg`, `globalBooks`, `domesticBooks`, `globalTours`, `crossCompare`, `incheonAirport`) → `window.GUIDEBOOK_DATA` |
| `phrases-data.js` | 184.3 KB | 4,492 | 현장 실전 여행 영어 **632문장** DB + **26개 상황별 SSOT 영어 팩(`window.PHRASE_PACKS`)** 중앙 원본 (일정·운전·숙소·탐험·쇼핑·도우미 100% 자동 동기화) → `window.PHRASES_DB` |
| `map-data.js` | 91.1 KB | 3,106 | 오아후 장소 **147곳**(`places`, `kuhio_beach_wall` 포함), 앵커 2곳(`home`, `conference`), 드라이브 루트 4종(`driveRoutes`), 별칭(`aliases`), 외곽선(`oahuOutline`) → `window.HAWAII_MAP_DATA` |
| `map-core.js` | 133.5 KB | 2,705 | Leaflet 1.9.4 기반 지도 UI·상태·바텀시트 물리엔진·오버레이 스택 선언적 동기화(`computeOverlayStack`/`syncHostHistory`)·`FilterList`/`RouteBuilder` 1단계 복귀·SOS GPS 레이스 가드 → `window.HawaiiMapModule` (`CONTRACT_VERSION: 1`) |
| `map-routing\.js` | 64.2 KB | 1,450 | OSRM 실도로 경로·오프라인 경로 추정·화장실 A SOS·오프라인 풀팩 다운로더(`240/360/640/800px` + 즉시 중단/이어받기 상태 전환 + IndexedDB 타일 2,654장) → `window.HawaiiRoadEngine`, `window.HawaiiOfflinePack` |
| `icon-192.png` / `icon-512.png` | 60.1 / 338.3 KB | - | PWA 홈 화면 아이콘 (영구 정적 캐시 `aloha-static-v1`) |
| `GEMINI_HANDOVER.md` | 48.5 KB | 332 | **공식 코드·아키텍처·장애 이력(Post-Mortem) 인수인계 매뉴얼.** 매 업데이트마다 버전·진행현황·인벤토리를 필수 동기화 |
| `README.md` | 0.0 KB | 1 | 기본 리드미 |

### 2.2 데이터 지연 로딩(Lazy Loading) 구조
초기 첫 화면 로딩 속도를 극대화하기 위해 `index.html`은 `schedule-data.js?v=v112`과 `map-routing.js?v=v112`만 즉시 로드하고, 나머지 데이터 파일은 탭 진입 시 `ensureData(TAB_DATA_DEPS[tab])`를 통해 동적으로 `<script src="${file}?v=${DATA_VER}">`로 주입합니다.

```text
schedule  → (추가 로드 없음, schedule-data.js 즉시 사용)
explore   → explore-data.js, guidebook-data.js
dining    → dining-tips-data.js
driving   → dining-tips-data.js
hotel     → dining-tips-data.js, phrases-data.js
shopping  → shopping-data.js
map       → map-data.js, map-core.js (+ 상세 정보 연동 시 explore/dining/shopping 자동 확보)
```

---

## 3. 메뉴별·기능별 상세 설명

### 3.1 상단 헤더 유틸리티 (3개 버튼)
1. **`도우미` (`renderHelperSheet`):**
   - **실시간 듀얼 시계:** 호놀룰루(HST) / 한국(KST) 15초 주기 자동 갱신.
   - **와이키키 실시간 날씨 (`Open-Meteo`):** 현재 기온·체감·일출/일몰·강수확률·UV 지수·5일 예보 (오프라인 시 `aloha2026_weather_v1` 캐시 표시).
   - **퀵 액션:** `숙소 길안내 ↗` (Google Maps), `사진 앨범` (앱 전체 사진 모아보기), `야외 고대비`(`body.sun-mode`), `야간 모드`(`body.dark-mode`), **`🔄 앱 최신화` (`manualAppRefresh`)**.
   - **오프라인 풀팩 다운로드/관리 카드 (`#helper-offline-slot`):** **오직 이 위치에만 마운트**됩니다. 풀팩 원클릭 다운로드, 즉시 일시중단·이어받기, 진행률, 캐시 초기화 제공(`지도 테스트` 버튼은 `v105`에서 제거).
   - **실전 여행 영어 검색 (632문장):** 키워드 검색·카테고리 필터·찜(`★`)·Web Speech API(`speakEnglish`) 원어민 발음 듣기.
2. **`계산기`:**
   - 실시간 USD/KRW 환율 조회(`aloha2026_fx_v1` 캐시 + 수동 조정 가능), 하와이 GET 소비세 **4.712%** 자동 계산, 팁 비율(15% / 18% / 20%) 포함 1인/총액 계산.
3. **`검색`:**
   - 일정·탐험·맛집·운전·숙소·쇼핑(**간편식·과일·재료·선물·득템·기념품 전체 포함**) 통합 실시간 검색 및 해당 탭/카드로 바로 점프.

### 3.2 하단 7개 메인 탭
1. **`일정` (Schedule):**
   - 상단 14일 날짜 칩(12/14–12/27) + **`달력` (타임라인 그리드) / `목록` (카드 리스트)** 전환.
   - 카테고리 배지 필터(`확정`, `학회`, `이벤트`, `추천(고려)`, `자유·휴식`). 각 일정 카드에서 상세 보기, 패스 월렛(`openPassWallet`), 관련 탭/지도 점프 지원.
2. **`탐험` (Explore):**
   - 서브탭: `엄마+아이 (16)`, `가족 코스 (52)`, `이벤트 (20)`, `가이드북`.
   - 일정 포함 여부(`📅 일정 포함` / `선택 후보`) 자동 배지 표시, 찜(`★`) 토글, 상세 시트 내 다중 사진 갤러리(핀치 줌·스와이프 라이트박스) 및 Google 지도 링크.
3. **`맛집` (Dining):**
   - 오아후 검증 맛집 48곳(`restaurants`), 지역·음식·아이 친화 필터, 예상 가족 식비(`fam-cost-pill`), 찜(`★`), 상세 시트 및 지도 연동.
4. **`운전` (Driving):**
   - Hertz 픽업·반납(`L753EEB8316`), 하와이 교통법규·좌회전·주차·차량 털이 주의(`drivingCards: 4`, `safetyTips: 5`), 주차 요금표 연동.
5. **`숙소` (Hotel):**
   - Aston Waikiki Sunset #2510 체크인·주차(6ft 제한·로비 게이트 카드)·풀키친·BBQ·세탁 정보(`hotelInfo: 8`), 주변 주차장 비교표(`parkingTable: 19`), 체크리스트형 짐 싸기 목록(`packing: 34`, `localStorage` 자동 저장).
   - **주의:** 숙소 탭에는 오프라인 풀팩 카드를 절대 넣지 않습니다 (`v97`에서 `도우미` 전용으로 통합 완료).
6. **`쇼핑` (Shopping):**
   - 상단 모드 전환: **`품목별`** / **`🏪 마트별 모아보기`** (코스트코·타깃·돈키호테·푸드랜드·홀푸드·ABC·와이켈레 등 7개 매장별 통합 뷰) + `모든 표 펼치기/접기` + 하단 카트 체크 카운터(`shopChecks`).
   - **5개 서브탭 1줄 고정 (`.is-shop-5`, 괄호 갯수 표기 없음):**
     - `간편식` (14종 — 2510호 풀키친·전자레인지 맞춤)
     - `과일·재료` (9종 — 12/25 성탄절 휴무 경고 포함)
     - `선물` (9종 — 실용·미식 선물, 양귀비 씨·생과일·육포 반입 금지 경고)
     - `득템` (10종 — 4.712% 저세율 아울렛·뷰티·한정판)
     - `기념품` (10종 — `v98` 전면 재정비: 먹거리·생활용품 제외, **순수 하와이 추억 굿즈**만 `아이 추억 (장난감·인형)` 5종 + `어른·가족 추억 (오브제·아트)` 5종으로 엄선. 각 항목 4장 이상 사진·정확한 매장 위치·2026 USD 가격 포함).
   - **자가 복구 안전장치 (`v100`):** `기념품` 배열이 비어 있으면 온라인 상태에서 자동으로 캐시 우회 재로딩을 1회 시도하고, 실패 시 수동 재로딩 버튼을 표시합니다.
7. **`지도` (Map):**
   - 아래 **4장**에서 심층 설명합니다.

---

## 4. 지도 엔진 (`map-core.js` + `map-routing.js` + `map-data.js`) 심층 구조

### 4.1 3-파일 분리 및 호스트 계약
- **`map-data.js` (`window.HAWAII_MAP_DATA`):** 147개 장소 메타데이터(좌표, 카테고리, 주차 등급 `freeParking`/`parkingTier`, 화장실 등급 `restroomGrade`, 차량 털이 위험 `breakInRisk`, 성탄절 휴무 `christmasClosed`, 별칭 등)와 4개 추천 드라이브 루트 보유.
- **`map-core.js` (`window.HawaiiMapModule`, `CONTRACT_VERSION: 1`):** `index.html`이 `init(container, hostApi)` → `mount()` / `unmount()` / `focusItem()` / `hasOpenPopup()` / `closePopup()` / `destroy()`로 제어.
  - **TIPS_DATA 자동 연동 (`enrichRecordsFromHostData`):** `map-data.js`의 147곳 중 **126곳**을 `explore`/`dining`/`shopping` 데이터와 자동 매칭하여 지도 시트 안에서도 상세 사진·리뷰·영업시간·팁을 바로 열 수 있습니다.
  - **히스토리/뒤로가기 소유권:** `popstate`와 `Escape` 키 이벤트 소유권은 `index.html`에 있습니다. `map-core.js`는 `hasOpenPopup()`과 `closePopup()`만 노출하고 독자적으로 `history.back()`을 호출하지 않습니다.
- **`map-routing.js` (`window.HawaiiRoadEngine`, `window.HawaiiOfflinePack`):** 순수 수학/경로/캐시 엔진.

### 4.2 주요 지도 기능 상세
1. **상단 검색바 + 햄버거 드로어(`☰`) + 레이어 팝오버(`🗺️`):**
   - 좌측 `☰` 버튼(`data-action="open-drawer"`): 14일 일정·5대 드라이브 코스·내 동선·운행 기준 모드 전환 (오프라인 풀팩 카드는 `v101`에서 제거되어 상단 `도우미` 모달 전용으로 단일화).
   - **CARTO 워터마크 방지 필수 규칙:** CARTO 타일 레이어는 반드시 `referrerPolicy: 'origin'`을 유지해야 하며, 실패 시 Esri 타일로 자동 폴백합니다.
2. **카테고리 필터 칩 & 14일 일정동선:**
   - 기본 필터는 `전체`(가장 좌측). 그 외 `일정동선`, `드라이브`, `맛집`, `실내`, `찜`, `무료주차`(`parking` → `freeParking` 또는 `parkingTier === 'free'`) 등.
   - `일정동선` 선택 시 14일 날짜 칩(`.amap-day-pill`)이 노출되며, 선택된 날짜는 진한 틸(`#0f6e6e`) / 오늘 날짜는 코랄(`#d94f30`) 불투명 배경으로 강조됩니다.
3. **4단계 색상 핀 체계:**
   - 일반/카테고리 핀(틸·오렌지·보라 등) 외에 경로 빌더 활성화 시 **경로 주변 추천 경유지 후보는 골드(`#f59e0b`) 핀**으로 구분 표시되어 탭 한 번으로 경유지 추가/제거가 가능합니다.
4. **경로 빌더 & 실시간/오프라인 라우팅:**
   - 상단 바: `[경로 종료]` (토스트 1.1초 후 자동 소멸, 취소 버튼 없음) + 출발/복귀 시간 요약 + `[접기 ▾]` 버튼.
   - 시트 내 `[🚗 차량 | 🚶 도보]` 세그먼트 스위치, 경유지 칩(언제든 `×`로 제거 가능), 출발 시간 프리셋(`08/09/10/13/15시` + `<input type="time">` 직접 입력), `⇄ 왕복` 토글, `Google 길안내 ↗`, 코스 저장(`aloha2026_courses_v75`), 카카오톡 텍스트 공유.
   - **온라인:** OSRM 공용 API로 실제 도로 폴리라인 계산 (결과는 `localStorage` 경로 캐시에 저장).
   - **오프라인 / 강제 오프라인(`isForceOffline()`):** OSRM 호출을 즉시 차단하고 `estimateOfflineRoute`로 주요 간선도로(`H-1`, `HI-63 Likelike`, `HI-83` 등) 기반 예상 거리·시간 산출.
5. **가족 안전 특화 기능 (우측 하단 플로팅 버튼 3종):**
   - **`🚻 A` (긴급 화장실 A등급 SOS, `findNearestRestroomA`):** 클릭 시 GPS 즉시 1회 조회(`2.5초` 타임아웃) → 오아후 밖(한국)이거나 거부 시 현재 지도 중심(오아후 내) → 숙소 순으로 기준점을 잡아 가장 가까운 외부 A등급 화장실을 탐색합니다(`v101`에서 숙소 본인 `0m` 제외). **코올라우 산맥 교차 검사(`crossesMountainBarrier`)**를 적용해 산맥 반대편 오추천을 방지합니다.
   - **`🏠` (숙소 복귀):** Aston Waikiki Sunset #2510 중심으로 즉시 이동.
   - **`🎯` (내 위치):** 오아후 내 GPS 수신 시 파란 위치 마커(`.amap-user-dot` + 반투명 헤일로)를 지도에 표시·갱신하고 이동(오아후 밖이면 숙소 기준 폴백).
6. **바텀시트 물리엔진 (`createSheetPhysics`):**
   - `closed` / `peek` / `half` / `full` 4단계 스냅. `half` 상태에서도 내부 추천 카드 목록이 자연스럽게 스크롤되도록 `overflow-y: auto`를 유지합니다.
   - **PC 데스크톱 레이아웃:** `body:not(.pc-mode)`와 `@media (max-width: 1023px)`에서만 `.map-shell` 하단 `61px` 여백을 두고, PC 좌측 레일 모드(`220px`)에서는 `bottom: 0`으로 빈 틈을 제거합니다.

---

## 5. 오프라인 풀팩 & 서비스 워커(`sw.js`) 캐시 아키텍처

오아후 노스쇼어·동부 해안·다이아몬드 헤드·기내 비행기 모드에서도 **지도 + 사진 + 전체 가이드**가 100% 동작하도록 2중 저장소(Cache API + IndexedDB)를 사용합니다.

### 5.1 캐시 및 DB 계층 구조

| 저장소 / 캐시명 | 관리 주체 | 저장 대상 | 버전 업그레이드 시 동작 |
| :--- | :--- | :--- | :--- |
| `aloha-2026-v108` (`CACHE_NAME`) | `sw.js` | `index.html`, `manifest.json`, 코어 데이터 JS 6종 (`?v=v108`) | 이전 버전 자동 삭제 |
| `aloha-map-assets-v108` (`MAP_ASSETS_CACHE`) | `sw.js` | `map-routing/data/core.js?v=v108` + Leaflet 3중 CDN (`jsdelivr`/`unpkg`/`cdnjs`) | 이전 버전 자동 삭제 |
| `aloha-static-v1` (`STATIC_CACHE`) | `sw.js` | `icon-192.png`, `icon-512.png` | 영구 유지 |
| `aloha-img-cors-v1` / `aloha-img-opaque-v2` | `sw.js` | 일반 브라우징 중 자동 캐시된 외부 이미지 (최대 150 / 15개 트리밍) | 영구 유지 |
| `aloha-offline-fullpack-v1` (`FULLPACK_CACHE`) | `map-routing.js` + `sw.js` | **오프라인 풀팩 사진 전체(고유 1,087장 / 다중 해상도 약 2,423 URL, `.slice` 제한 없음)** + Leaflet CDN | **사진·CDN은 영구 보존**, 동일 출처 구버전 `.js`/`.html`/`.json`만 `activate` 및 `앱 최신화` 시 자동 정리 (`v100` 추가) |
| `AlohaOfflineTilesV78` (IndexedDB) | `map-routing.js` | **오아후 전역 Esri 지도 타일 2,654장** (타일별 8초 `AbortController` 타임아웃, 부모 타일 업스케일 폴백 `getTileBlobWithParent`, `onerror`/`onblocked`/`tx.onabort` 복구 내장) | 영구 유지 (초기화 버튼으로만 삭제) |

### 5.2 `sw.js` (`v108`) 요청 라우팅 우선순위
1. **외부 Leaflet 3중 CDN:** `MAP_ASSETS_CACHE` → `FULLPACK_CACHE` → Network.
2. **외부 지도 타일 (CARTO / OSM / Esri):** 브라우저 네이티브 패스스루 (Referer 보존) — 오프라인 시 `map-core.js`가 IndexedDB(`AlohaOfflineTilesV78`)에서 직접 타일 Blob을 렌더링.
3. **외부 갤러리 이미지 (Wikimedia Commons 등):** `FULLPACK_CACHE` 최우선 → `IMG_CORS_CACHE` / `IMG_OPAQUE_CACHE` → Network (`referrerPolicy: 'no-referrer'`).
4. **네비게이션 (`index.html`):** **Network-First (2.5초 타임아웃)** → `CACHE_NAME` → `FULLPACK_CACHE`.
5. **동일 출처 정적/데이터 JS (`v100` 핵심 개선):**
   - **1순위:** `CACHE_NAME` / `MAP_ASSETS_CACHE`에서 **정확히 일치하는 최신 버전(`?v=v108`)**만 조회.
   - **2순위:** 캐시에 없으면 **반드시 네트워크에서 최신본을 먼저 수신**해 저장.
   - **3순위:** 네트워크가 완전히 실패한 **오프라인(비행기 모드)일 때만** `FULLPACK_CACHE` / `{ ignoreSearch: true }` 폴백 사용.

---

## 6. 스토리지 키·캐시 명칭·계약 인터페이스 전체 목록

기존 사용자의 체크리스트·찜·저장 코스·오프라인 풀팩이 날아가지 않도록 **아래 키 이름은 절대 임의로 변경하지 마세요.**

- **통합 앱 설정/체크 저장소 (`localStorage`):** `aloha2026_store_v1` (구 7개 레거시 키 `hawaii2026_checks`, `hawaii2026_shop_checks`, `hawaii2026_phrase_stars`, `hawaii2026_krw_rate`, `hawaii2026_sun_mode`, `hawaii2026_recent_search`, `hawaii2026_custom_packing` 자동 마이그레이션 유지)
- **화면 모드·환율·날씨 (`localStorage`):** `hawaii2026_dark_mode`, `hawaii2026_pc_mode`, `aloha2026_fx_v1`, `aloha2026_weather_v1`
- **지도·코스·오프라인 풀팩 (`localStorage`):**
  - `hawaii_map_carto_key` (CARTO API/스타일 설정)
  - `aloha_map_context_mode` (지도 컨텍스트 모드)
  - `aloha2026_courses_v75` (사용자가 저장한 맞춤 드라이브 코스 목록)
  - `aloha_v78_offline_meta` (오프라인 풀팩 다운로드 메타데이터·완료 상태)
- **전역 계약 객체:**
  - `window.HawaiiMapModule` (`CONTRACT_VERSION: 1`, `VERSION`, `init`, `mount`, `unmount`, `focusItem`, `hasOpenPopup`, `closePopup`, `destroy`, `getState`)
  - `window.HawaiiRoadEngine` (경로 계산·최적화·화장실 SOS·시간 예산 평가)
  - `window.HawaiiOfflinePack` (`FULLPACK_CACHE`, `isForceOffline`, `setForceOffline`, `countStoredTiles`, `readOfflineMeta`, `getStatus`, `downloadFullPack`, `abortDownload`, `clearPack`, `subscribe`)
  - `window.__mountAlohaOfflineSlotV108` (레거시 별칭 `V107`/`V106`/`V105`/`V104`/`V103`/`V102`/`V101`/`V100`/`V96`/`V95`/`V90` 함께 유지)

---

## 7. 코드 확인 및 로컬 검증 방법

### 7.1 로컬 Node.js 결정적 검증 (권장 — 2초 내 완료)
오프라인 VM 환경에서 Headless Chromium은 외부 폰트/지도/이미지 URL을 기다리다 타임아웃이 발생하기 쉽습니다. 배포 전에는 반드시 **Node.js `vm` + `node --check`**로 모든 스크립트 문법, 데이터 개수, 분기 구조를 자동 검증하세요.

```bash
# 1) 모든 독립 JS 파일 문법 검사
for f in schedule-data.js explore-data.js dining-tips-data.js shopping-data.js guidebook-data.js phrases-data.js map-data.js map-core.js map-routing.js sw.js; do
  node --check "$f" && echo "OK: $f"
done

# 2) index.html 내부 인라인 <script> 문법 + 전체 데이터 로드/개수 검증
node - << 'EOF'
const fs = require('fs'), vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');
let idx = 0;
for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
  new vm.Script(m[1], { filename: `index_inline_${idx++}.js` });
}
const ctx = {
  window: {
    SCHEDULE_DATA: { days: [], events: [] },
    TIPS_DATA: { restaurants: [], momKids: [], familyCourses: [], events: [], drivingCards: [], safetyTips: [], hotelInfo: [], parkingTable: [], packing: [], shopping: {} }
  }
};
ctx.globalThis = ctx;
for (const df of ['schedule-data.js','explore-data.js','dining-tips-data.js','shopping-data.js','guidebook-data.js','phrases-data.js','map-data.js']) {
  vm.runInNewContext(fs.readFileSync(df, 'utf8'), ctx);
}
console.log('INLINE SCRIPTS OK:', idx);
console.log('SOUVENIRS:', (ctx.window.TIPS_DATA.shopping.souvenirs || []).length);
console.log('MAP PLACES:', Object.keys(ctx.window.HAWAII_MAP_DATA.places || {}).length);
console.log('REPLACEMENT CHARS:', (html.match(/\uFFFD/g) || []).length);
EOF
```

### 7.2 수정 Diff 육안 검증 (필수)
특히 `index.html`의 `renderShopping()`이나 `map-core.js`의 이벤트 위임(`handleActionClick`)을 수정한 뒤에는 **반드시 `diff -u 이전버전/파일 새버전/파일`**을 출력해 의도치 않은 줄 삭제(`if/else` 병합, 핸들러 잘림)가 없는지 확인하세요.

### 7.3 실서버(GitHub Pages) 확인
- GitHub 커밋 후 GitHub Pages 빌드는 보통 **1–2분** 소요됩니다.
- 실기기(안드로이드/아이폰 PWA)에서는 **도우미 → 🔄 앱 최신화**를 눌러 상단 배지가 목표 버전(`v108` 등)으로 바뀌었는지 확인합니다.
- 외부 공개 URL(`https://sekyu-oh.github.io/hawaii-2026/`) 점검 시 로그인 페이지(`github.com/login`)에는 절대 접근하지 마세요.

---

## 8. 코드 제공 및 GitHub 배포 방식

사용자는 모바일 또는 PC 웹 브라우저에서 GitHub 웹 에디터로 코드를 직접 반영합니다. 따라서 다수의 대용량 파일(300KB 이상)을 채팅 텍스트로 붙여 넣지 말고, **단일 인터랙티브 배포 도우미 HTML (`hawaii-2026-vXX-deploy.html`)**을 생성해 Canvas로 제공하는 것이 표준 워크플로우입니다.

### 8.1 배포 도우미 HTML 설계 규칙
- 수정된 파일만 `STEP 1`, `STEP 2`, ... 카드로 구성하고, 각 파일 본문은 **UTF-8 Base64 인코딩**으로 내장합니다 (`TextDecoder('utf-8')`로 정확히 복원).
- 각 카드에 3개 버튼 제공: `📋 전체 코드 복사`, `⬇️ 파일 다운로드`, `GitHub 편집 열기 ↗` (`https://github.com/sekyu-oh/hawaii-2026/edit/main/<파일명>`).
- 카드 설명 문구(`summary`)에는 반드시 `escHtml()`을 적용해 `<style>` 같은 태그가 HTML을 깨뜨리지 않도록 합니다.
- 생성 후 배포 도우미 HTML 자체의 `<script>`도 `new vm.Script(...)`로 문법 검증한 뒤 Canvas에 표시합니다.

### 8.2 버전 업 & 커밋 순서 (절대 규칙)
1. **버전 동기화 체크:** 새 버전 `vXX` 배포 시 아래 4곳의 버전 문자열이 일치해야 합니다.
   - `index.html`: `DATA_VER = 'vXX'`, `APP_VER = 'vXX'`, `APP_UPDATED`, `schedule-data.js?v=vXX`, `map-routing.js?v=vXX`, `aloha-vXX-ui-fixes`, `__mountAlohaOfflineSlotVXX`
   - `sw.js`: `CACHE_VERSION = 'vXX'`
2. **커밋 순서:**
   - **STEP 1:** 수정된 데이터/모듈 JS 파일 (`shopping-data.js`, `map-core.js`, `map-routing.js` 등)
   - **STEP 2:** `index.html`
   - **STEP 3:** `GEMINI_HANDOVER.md` (해당 버전 진행현황·인벤토리·Post-Mortem 업데이트 반영)
   - **STEP 4 (항상 맨 마지막!):** `sw.js` — `sw.js`를 먼저 커밋하면 아직 올라가지 않은 새 JS/HTML을 구버전 상태로 프리캐시하는 레이스 컨디션이 발생합니다.

---


### `v135` (2026-12-15 지도 필터 전면 개편 — 들르기 버그 수정 · 실내 정교화 · 명소·해변/연말행사 신설 · 12/25 확정 스팟 엄선)
- **`map-data.js` (`v134`)**: ① `tags:['quickStop']` 25곳에 최상위 `quickStop: true` 동기화(`🚗 들르기` 0건 버그 + 경유지 보너스 정상화), ② `🎉 연말행사`(`holidayEvent: true`) 15곳 큐레이션(비물리 요약핀 `ev_xmas_summary` 제외), ③ `🎄 12/25 확정`(`xmasOpen: true`) 30여 곳 엄선(미검증 일반 식당 151곳 노출 문제 해소, 12/25 휴무 확정 마트/명소 `xmasOpen: false` 명시).
- **`map-core.js` (`v134`)**: ① 기본 필터 6개(`전체` · `일정동선` · `드라이브` · `명소·해변` · `맛집` · `찜`) + 추가 필터 7개(`☔ 실내` · `🚗 들르기` · `🛒 마트` · `🅿️ 무료주차` · `🚻 화장실 A` · `🎉 연말행사` · `🎄 12/25 확정`)로 재편, ② `☔ 실내`에서 야외 그늘(`shade: true`) 제외해 순수 실내 49곳만 표시, ③ `🎄 12/25 확정`은 `xmasOpen === true` 엄선 스팟만 표시.
- **`index.html` · `sw.js` (`v134`)**: 버전 및 캐시 `v134` 동기화.

### `v133` (2026-12-15 타겟 와이키키 지도 핀 추가 + '타겟/타깃' 검색 통합)
- **`map-data.js` (`v133`)**: ① **타겟·타깃 와이키키 (`mart_target_waikiki`, 2345 Kūhiō Ave · 인터내셔널 마켓 플레이스 1–2층 · 매일 07:00–23:00 · 숙소 도보 11분)** 신규 지도 핀 추가(총 182곳), ② 기존 **`mart_target_alamoana`** 표기를 `타겟·타깃 알라모아나 (Target Ala Moana)`로 보강해 '타겟', '타깃', 'Target' 모두 즉시 검색되도록 개선.
- **`index.html` · `sw.js` (`v133`)**: 버전 및 캐시 `v133` 동기화.

### `v132` (2026-12-15 25층 쓰레기 슈트 실사 반영 + 숙소 탭 5개 카테고리 재구성)
- **`dining-tips-data.js` (`v132`)**:
  - 신규 카드 **`🗑️ 25층 쓰레기 슈트(RUBBISH vs SOILED LINEN) · 1층 배출 · 청소`** 추가(총 12개 카드): 왼쪽 `SOILED LINEN`(직원 전용·잠금) vs 오른쪽 `RUBBISH`(투숙객용), 일반 비닐봉지·포케 용기(물기 제거·2겹)·빈 맥주캔 슈트 투입 가능, 유리병·큰 박스·포장재 1층 쓰레기장(`Ground Floor Trash Room`) 직접 배출·바닥 방치 금지(CCTV), 큰 쓰레기통 유리병 분리 보관 팁, 3일마다 청소(수/목 내선 `43` 확인) 가이드 반영.
  - 기존 풀키친 카드 내 구버전 쓰레기 문구('슈트 옆 바닥 이용')를 공식 안내('바닥 방치 금지 · 1층 직접 배출')로 정정.
  - 투숙 중 활용 빈도순으로 12개 카드 정렬(`stay` → `rules` → `amenity` → `deck6` → `checkin`).
- **`index.html` (`v132`)**: 숙소 탭 필터 칩을 **5개 직관 카테고리 + 건수 표시**(`객실·기기·Wi-Fi (3)` / `쓰레기·청소·규칙 (2)` / `세탁·타월·마트 (2)` / `6층 수영·BBQ (2)` / `체크인·주차·정산 (3)`)로 재구성 및 버전 `v132` 동기화.
- **`sw.js` (`v132`)**: 캐시 버전 `v132` 갱신.

### `v131` (2026-12-15 Aston Waikiki Sunset 체크인 공식 서류 3종 전체 반영)
- **`dining-tips-data.js` (`v131`)**: 12/15 체크인 시 프런트에서 수령한 Aqua-Aston 공식 웰컴 레터(1–2p), 객실 기기 그림 안내서, House Rules(`06.15.26`)의 실전 내용을 `TIPS_DATA.hotelInfo`에 전면 통합(총 11개 카드).
  - 신규 공식 카드 2종 추가: ① **체크인 공식 안내 · Wi-Fi(`WIFI@SUN`) · 객실 기기(샤워기 링 `PULL DOWN`·분쇄기·소파베드 침구=침실 옷장 선반) · 연락처(분실물 내선 `43`·보안 `1-808-368-9601`·`911`)**, ② **체크인 공식 하우스 룰 · 벌금·안전 필독**(요리 연기 복도 환기 절대 금지, 샤워 커튼 욕조 안쪽 필수=누수 최소 `$150`, 금연 `$425`, 발코니 수건/BBQ 금지, 스프링클러 금지, 정숙 `22:00–07:00`, 복도 적치 금지).
  - 기존 숙소 카드 수치 최신화: 주차 게이트 키 보증금 `$100` → **`$150`**, 하우스키핑 **5박 이상 3일마다 `08:00–16:00`(주방 제외)**, 각 층 **13호 옆** 셀프 세탁·건조 각 **`$2.25`** + 유료 세탁(`08:30`→`18:00`), 6층 BBQ **선착순 확정**, 6층 피트니스 **`07:00–21:00`(최대 6명·Fob 보증금 `$75`)**, 수영장 대형 매트·튜브·음주 금지, 어메니티 피 **DVDNOW** 포함.
- **`index.html` · `sw.js` (`v131`)**: 캐시 버전 및 프리캐시 쿼리 `v131` 동기화.

### `v130` (2026-12-14 전수 감사 기반 S·A급 누락 30곳 일괄 추가 + 공식·홍보 실사 갤러리 확장)
- **`dining-tips-data.js` (`v130`)**: (1) 2026 최신 영업 검증 S·A급 맛집 15곳 추가(총 78곳 — 도심 10곳: **카페 카일라**, **카메하메하 베이커리**, **헨리스 플레이스**, **고마 테이 라멘**, **푸드랜드 팜스 포케 바**, **프레시 캐치 카파훌루**, **팀호완 와이키키**, **알리시아스 마켓**, **테디스 비거 버거**, **메리만스 호놀룰루** / 외곽 5곳: **타니오카스 씨푸드**, **모에나 카페**, **할레이바 비치 하우스**, **마우이 마이크스**, **니코스 카일루아**; 와이마날로 Ono Steaks는 2026.12 폭풍 피해 복구 휴업 확인으로 제외), (2) 기존 3곳 지점·결제 최신화(**몽키포드 코올리나**, **코노스 할레이와·카일루아**, **레오나즈 말라사다모빌 카드 전용**).
- **`explore-data.js` (`v130`)**: (1) 가족 코스 5곳 추가(총 64곳 — **태양의 서커스 '아우아나'**, **하와이 글래스 바텀 보트**, **스위트 랜드 팜**, **호놀룰루 스카이라인 2단계**, **치프스 루아우**), (2) 겨울 유아 안전 해변 4곳 추가(총 19곳 — **카이오나 비치 파크**, **포카이 베이 비치 파크**, **와이알라에·쿠알로아 해변 탭 교차 연동**), (3) 12/14–27 한정 연말 행사 6곳 추가(총 27곳 — **호놀룰루 동물원 홀리데이 위켄드**, **알로힐라니 SCUBA Santa & 12/25 산타**, **후킬라우 마켓플레이스 크리스마스**, **알로하 카이 크리스마스 루아우**, **카일루아 목요·일요 마켓**, **로열 하와이안 밴드 무료 콘서트**), (4) 공식 사이트·보도자료·매거진·위키미디어 혼합 실사 갤러리(HTTP 200 검증) 적용. 전체 추천·등급 관리 항목 **204곳**(탐험 126 + 맛집 78).
- **`map-data.js` (`v130`)**: 신규 물리 장소 핀 23곳 추가 및 교차 연동 alias 7건 등록(총 181곳).
- **`index.html` · `sw.js` (`v130`)**: 캐시 버전 및 프리캐시 쿼리 `v130` 동기화.

### `v129` (2026-12-14 탐험·맛집 알짜 9곳 보강 & 전 항목 174곳 4단계 추천 등급·정렬 시스템 도입)
- **`explore-data.js` (`v129`)**: (1) 12월 노스쇼어 겨울 유일 유아 안전 라군 **쿠일리마 코브(터틀베이)** 해변 추가(총 15곳), (2) 2026 가을 알라모아나 센터 확장 이전 **키즈 시티 어드벤처 호놀룰루** 및 신장 제한·고비용 보류 참고용 **아틀란티스 잠수함** 가족 코스 추가(총 59곳), (3) **로열 하와이안 센터** 목요일 11:30 무료 케이키 훌라(만 5–10세) 보강, (4) 탐험 전 항목 111곳(`momKids` 16 · `familyCourses` 59 · `beaches` 15 · `events` 21)에 4단계 추천 등급(`S/A/B/C`) · 3축 점수(가성비·명성·가족적합) · 1줄 판정 사유 주입.
- **`dining-tips-data.js` (`v129`)**: (1) 2026 최신 영업 검증 알짜 맛집 6곳 추가(**돈카츠 타마후지**, **와이아홀레 포이 팩토리**, **더 피그 앤 더 레이디 카이무키 신점**, **오프 더 훅 포케 마켓**, **아델라스 컨트리 이터리**, **마우이 브루잉 컴퍼니 와이키키** → 총 63곳), (2) 전체 맛집 63곳에 4단계 등급(`S 16 / A 25 / B 15 / C 7`) · 3축 점수 · 판정 사유 주입.
- **`map-data.js` (`v129`)**: 신규 물리 장소 8곳 좌표·주차·화장실 등급·별칭 등록(총 158곳).
- **`index.html` (`v129`)**: (1) 안 1 메타바 통합 컨트롤(`.filter-meta-bar` 우측 `전체 | 👑S | 👍A | 👌B | ⚠️C` 세그먼트 + `추천순 ↕` 정렬 토글 — 모바일 세로 공간 손실 0px, 태블릿/PC 1줄 가로 정렬), (2) 카드 등급 필(`👑 S 필수` / `👍 A 강추` / `👌 B 선택` / `⚠️ C 주의`) 및 C등급 카드 주의 사유 스트립(`.tier-c-strip`), (3) 상세 모달 헤더 등급 필 + 3축 점수 판정 박스(`.tier-verdict-box`), (4) `학회` 탭 전환 시 C등급 빈 화면 방지 가드 및 `jumpToCard` 등급 필터 초기화, 다크/야외 고대비 모드 대응. `APP_UPDATED` `2026.12.14 13:30` 갱신.
- **`sw.js` (`v129`)**: 캐시 버전 및 프리캐시 쿼리 `v129` 동기화.
- **배포 파일 (6개, 커밋 순서 엄수):** `explore-data.js` → `dining-tips-data.js` → `map-data.js` → `index.html` → `GEMINI_HANDOVER.md` → `sw.js` (마지막)

### `v128` (2026-12-14 출발 직전 태블릿 세로·가로 회전 및 PC 모드 7대 안정화 핫픽스)
- **`map-core.js` (`v128`)**: (1) 세로→가로(`pc-mode`) 회전 시 인라인 `transform` 초기화 및 목록 모드(`Store.listModeOpen`)에서 빈/이전 푸터 노출 차단, (2) `.amap-root` `ResizeObserver` + `orientationchange` 리스너(`rAF` + 300ms 후속 `invalidateSize`) 및 `isPc` 전환 시 경로 `fitMapBounds` 재실행(`destroy()` 해제 포함), (3) PC 모드 `.amap-top` `z-index: 465` 상향으로 검색 자동완성·필터·14일 바 가림 해소.
- **`index.html` (`v128`)**: (4) PC 모드 우측 드로어 `.sheet-bg { padding: 0 }`, 닫기 애니메이션 우측 분기(`translate3d(100%, 0, 0)`), 터치 드래그 `pc-mode` 차단, (5) 인천공항 가이드 기본 펼침 키 `'icn_plan_a'` → `'icn_plan_final'` 3곳 동기화, (6) 1024–1279px 가로 2열 카드 그리드 내부 `.e-inline-tbl.is-rtbl` 자동 스택 카드화, (7) `.sheet-sticky-head` 기본 `display: flex` 적용, `APP_UPDATED` `2026.12.14 12:30` 갱신.
- **`sw.js` (`v128`)**: 캐시 버전 및 프리캐시 쿼리 `v128` 동기화.

## 9. 과거 장애·버그 발생 이력 및 근본 해결 방법 (Post-Mortem: v90–v108)

향후 유지보수 시 **절대 같은 실수를 반복하지 않도록** 실제 발생했던 모든 장애와 해결책을 기록합니다.

| 버전 | 발생 증상 | 근본 원인 | 해결 및 재발 방지책 |
| :---: | :--- | :--- | :--- |
| `v91` | 항공편 표기 오류(`KE053`), PC 지도 하단 61px 빈 여백, `parking` 필터 오동작 | `guidebook-data.js`(5곳)·`index.html`(1곳) 오기, 모바일 하단바 여백 CSS가 PC에도 적용, `parking` 필터 키 불일치 | 전체 `KE051`(11:10) 통일, `body:not(.pc-mode)` 분기 적용, `freeParking \|\| parkingTier === 'free'` 보정, 죽은 `.hmap-*` 및 중복 `<style>` 592줄 제거 |
| `v92` | 지도 상세 시트 닫을 때 뒤로가기 2중 실행, `half` 스냅에서 추천 카드 스크롤 불가 | `closeSheet` `popstate` 중복 처리, `half` 스냅에 `overflow-y: hidden` 고정 | `index.html` `popstate` 단일화, `overflow-y: auto` 허용, `map-data.js` 126/146곳 `TIPS_DATA` 자동 매칭 |
| `v93–v94` | 오프라인 풀팩 UI 미표시, 사진 1,500장 상한 절단, Esri 타일 다운로드 멈춤 | `#helper-offline-slot` 빈 `div` 존재만 체크(`!el`만 보고 `!el.children.length` 미체크), `.slice(0, 1500)` 하드캡, 타임아웃 부재 | `!el.children.length` 체크 추가, `.slice` 제한 제거(고유 1,087장/2,423 URL 전체 수신), Esri 타일당 8초 `AbortController` 타임아웃 및 `cache: 'reload'` 적용 |
| `v95` | 지도 검색창 좌측 3줄(`☰`) 메뉴 버튼 클릭 무반응, 일정동선 날짜 칩 투명화, 경로 종료 토스트 지연 | `v92` 패치 시 정규식/문자열 슬라이싱이 한 줄 `if` 핸들러 7개(`open-drawer`, `close-drawer`, `toggle-layer-pop` 등)를 통째로 삭제; `.amap-day-pill` CSS 변수 오타(`--am-surf` → `--am-surface`) | 7개 핸들러 전체 복구, CSS 변수 오타 수정, 경로 종료 토스트 취소 버튼 제거 및 1.1초 단축 |
| `v96` | 일정동선에서 **선택된 날짜 칩**이 투명하게 표시됨 | `.amap-day-pill.active` / `.active.today`에서 정의되지 않은 `--am-coral` 변수 참조 | `--am-coral: #d94f30` 명시 정의 및 `#0f6e6e`/`#d94f30` 불투명 단색 배경 적용. 전 데이터 항목 97건 이미지 4장 이상 보강 |
| `v97` | 오프라인 풀팩 카드가 `가이드`/`숙소`에 노출됨 | 사용자 요구와 다르게 다중 슬롯에 마운트됨 | 오프라인 풀팩 카드를 **`도우미` 모달(`#helper-offline-slot`) 전용**으로 단일화 (0ms 즉시 마운트) |
| `v98` | 쇼핑 5개 탭이 2줄로 줄바꿈됨 → 수정 후 **쇼핑탭 클릭 시 이동 불가** 장애 발생 | `v98` 수정 스크립트가 `renderShopping()` 내 `if (state.shopMode === 'store')`와 `else` 블록을 잘못 병합해 `else` 분기 전체가 소실됨 | **`v99`에서 즉시 복구:** `v97` 원본 기준으로 정확히 `.seg-bar`만 `.is-shop-5` 5등분 1줄 그리드로 교체하고 `diff -u` 검증 의무화 |
| `v99` | 쇼핑→`기념품` 탭을 열어도 카드가 0개(빈 화면)로 표시됨 | **치명적 캐시 충돌:** `도우미 → 🔄 앱 최신화`가 `aloha-2026-*`만 지우고 `aloha-offline-fullpack-v1`을 그대로 둔 상태에서, `sw.js`가 네트워크보다 먼저 `FULLPACK_CACHE.match(req, { ignoreSearch: true })`를 실행해 구버전 `shopping-data.js`(souvenirs 없음)를 반환 | **`v100` 영구 근본 해결:** (1) `sw.js`에서 온라인 JS 요청은 **정확한 버전(`?v=v100`) 캐시 → 네트워크 → 완전 오프라인일 때만 풀팩 폴백** 순으로 변경 (2) `sw.js` `activate`와 `manualAppRefresh()` 모두 풀팩 캐시 내 **동일 출처 구버전 `.js`/`.html`/`.json`만 자동 삭제**하고 사진·CDN은 100% 보존 (3) `기념품` 빈 배열 시 자동 캐시 우회 재로딩 + 수동 버튼 가드 추가 |
| `v101` | ① `탐험 → 해변` 이미지 대량 깨짐(429 ORB) 및 이올라니 궁전 404 ② 긴급 화장실 SOS(`🚻A`)가 항상 숙소 본인(`0m`) 추천 ③ 지도 모듈 로드 실패 시 `다시 시도` 무력화 ④ `🎯` 내 위치 마커 미표시 ⑤ 통합 검색 `위치로 이동` 쇼핑 마트별·해변 점프 실패 ⑥ `mom_kids_walk` `kuhio_beach_wall` 상세 무반응 ⑦ 지도 드로어 오프라인 카드 중복 | ① `upload.wikimedia.org` 1–4.6MB 직접 원본 URL 71건(해변 13곳 포함)이 `thumbUrl()`을 우회해 동시 요청 시 429 차단·404 1건 잔존 ② `sos-restroom`이 GPS/지도중심 미조회 + 숙소 자체 `restroomGrade: 'A'` ③ `#hmap-retry-btn`이 `ensureData` 미호출 ④ `userPos` 마커 렌더링 누락 ⑤ `jumpToCard` 쇼핑 모드/필터 초기화 및 해변 `data-card-sid` 누락 ⑥ `kuhio_beach_wall` `places` 미등록 ⑦ `renderQuickDrawer` 잔존 카드 | **`v101` 전면 해결:** ① 404 교체 + 92개 직접 원본 URL을 `Special:FilePath?width=800` 통일(해변 14/14 정상 로드) ② `sos-restroom` 즉시 GPS(2.5초) → 지도 중심 → 숙소 순 탐색 + `findNearestRestroomA`에서 숙소 본인(`dM < 25m`) 제외 ③ `#hmap-retry-btn` `ensureData` 재호출 + `render()` 실패 시 안전 격리 UI 노출 ④ `_userPosGroup` 파란 점 마커 추가 ⑤ `jumpToCard` 쇼핑 `shopMode='cat'`·세부 필터 초기화 및 해변 카드 `data-card-sid` 추가 ⑥ `map-data.js` 하단 IIFE로 `kuhio_beach_wall` 등록 ⑦ 지도 드로어 오프라인 카드 제거(`도우미` 전용 단일화) |
| `v102` | 12/14 체크인 시 1구간(`#5710817`, `$949.70`) 어메니티 피(`$207.75`)와 업그레이드(`$741.95`)가 `OH_1.pdf` 한 인보이스에 혼합 청구·숙박인원 미표기 확인 → 개인 신용카드 1장으로 2건 분리 결제 및 초보용 영어 안내 필요 | 호텔 기본 Pro-Forma Folio에 숙박인원 칸이 없고 두 항목이 합산되어 회사 출장비 정산 구비서류(어메니티 피 단독 인보이스 + 숙박인원 표기 + 결제영수증 + 카드 원화 청구서) 요건 미충족 위험 | **`v102` 기능 추가:** (1) `dining-tips-data.js` 하단 IIFE로 `숙소` 탭 최상단(`hotelInfo[0]`)에 2510호 예약번호(`#5710817`/`#5749912`)·개인카드 1장 2건 분리 결제(`$207.75`+`$741.95`)·인보이스 숙박인원 체크·초보 영어 전용 카드 추가 (2) `phrases-data.js`에 초보용 분리 결제·숙박인원·연박·주차카드 8문장(`ph-516`–`ph-523`, 총 523문장) 추가 (3) `schedule-data.js` 12/14 체크인 리마인드 반영 |
| `v103` | `v102` 체크인 카드의 영어 문장이 일반 텍스트 불릿(`details`)으로 뭉쳐 가독성이 떨어지고, 회사·개인·통합 연박 3건을 처음부터 순차적으로 진행하는 흐름이 부족 | `renderInfoModal`이 `details`를 단일 리스트로만 렌더링해 영어 원문·한국어 뜻·음성/크게보기 분리가 안 됨 | **`v103` UX 전면 개선:** `index.html`에 전용 `.ck-step-card`·`.ck-phrase-box`(`16.5px` 굵은 영문 + 한국어 뜻 + `🔊 듣기`/`📱 크게 보기`/`📋 복사`)·`.ck-memo-box`(프런트 제시용 영문 메모) 렌더러 추가, `dining-tips-data.js`를 STEP 1(정문 정차)–STEP 6(12/19 키 재인식·12/27 환불) 순차 가이드로 재구성, `phrases-data.js`에 `ph-524`(12/19 키 재인식) 추가 |
| `v104` | ① 모바일 카드형 모달 표에서 `$` 금액 하이라이트(`.hl-price`)가 별도 그리드 칸으로 쪼개져 줄바꿈 깨짐 ② 오프라인 풀팩이 `?width=800` 해변·갤러리 사진을 누락하고, 다운로드 중단·종료 시 진행률 메타가 저장되지 않아 UI가 `0`으로 리셋돼 보임 | ① `renderModalResponsiveTable` `<td>` 직하위에 `fmt(c)`를 그대로 출력해 텍스트·`.hl-price`가 그리드 셀로 분리됨 ② `collectAllAppImageUrls`가 `240/360/640`만 수집 + `sw.js` 정확 쿼리 매칭만 수행 + 중단 시 `OFFLINE_META_KEY` 미저장 | **`v104` 완결 해결:** ① `renderModalResponsiveTable` 값을 `<span class="rtbl-val">`로 감싸 앱 전체 반응형 표 금액 인라인 정렬 ② `collectAllAppImageUrls`에 `width=800` 추가 + `PHRASES_DB` 오타 수정 + `sw.js` Wikimedia 풀팩 `{ ignoreSearch: true }` 해상도 폴백 추가 ③ 사진/타일 100건마다 및 중단 시 `savePartialMeta()`로 `localStorage` 영속화하여 앱 재실행 후에도 완벽한 이어받기 UI 보장 |
| `v105` | ① 오프라인 풀팩 `다운로드 잠시 중단` 클릭 시 팝업을 닫았다 열기 전까지 버튼이 `이어받기`로 바뀌지 않고 `저장 중`으로 남아 혼란 유발 ② `이어받기 (기존 완료분 스킵)` 문구 중복·불필요한 `지도 테스트` 버튼 잔존 ③ 숙소 체크인 비교표에서 1구간(`kv`)·2구간(`wide`) 레이아웃 불균형으로 비용 텍스트 위치 어색 | ① `abortOfflineDownload` 및 중단 분기에서 `_isDownloading = false` 해제가 `finally`로 지연되어 `getOfflineStatusSync`가 계속 `'downloading'`을 반환 ② 불필요 문구 및 `data-off-test` 버튼 잔존 ③ `classifyColRole`이 3열 표 마지막 열(`2구간`)만 `wide`로 강제 분기 + `kv` 라벨폭 `76px` 협소 | **`v105` 정밀 다듬기:** ① `abortOfflineDownload()` 및 모든 중단 분기에서 `_isDownloading = false` 즉시 반영 → 중단 버튼 탭 즉시 배지(`이어받기 가능`)·버튼(`📥 이어받기`) 실시간 전환 ② `지도 테스트` 버튼·핸들러 안전 제거(기존 켜진 플래그 자동 해제 가드 포함) ③ `classifyColRole` 4열 이상일 때만 마지막 열 `wide` 적용 + `kv` 라벨폭 `114px` 확장으로 숙소 1·2구간 비용 표 대칭 정렬 |
| `v106` | 오프라인 풀팩 중단 후 `이어받기` 시 사진 숫자가 `413` → `136` 등으로 되돌아갔다가 다시 올라가고, 총 사진 수가 `3,355장`으로 과다 불어남 | ① 루프가 매번 `imgsSaved = 0`, `i = 0`부터 시작해 캐시 히트를 배치마다 `report()`하며 숫자가 역행 ② Wikimedia 사진을 `240/360/640/800px` 4종 중복 저장 ③ 빠른 중단→재개 시 이전 루프 `finally` 충돌 가능 | **`v106` 근본 최적화:** ① 시작 전 `imgCache.keys()`·IndexedDB `getAllKeys()` 1회 사전 스캔으로 미완료 항목만 필터링해 중단 숫자에서 역행 없이 즉시 이어받기 ② `sw.js` `ignoreSearch` 폴백과 연동해 Wikimedia 사진을 `800px` 단일 고화질 1종만 저장(총 사진 수 약 3배 축소·속도 3배 향상) ③ `_dlRunSeq` 단조 실행 ID 락으로 중단→즉시 재개 레이스 컨디션 원천 차단 |
| `v107` | 일정 상세 및 운전(렌터카·주유·주차) 카드에 현장 영어 문장이 없어 매번 `도우미`로 이동해 검색해야 하는 불편 | `renderEventModal`·`renderInfoModal`에 공통 초보 영어 카드 UI가 숙소 체크인 카드에만 국한됨 | **`v107` 기능 확장:** ① `index.html`에 공통 `renderQuickPhrasesBox`/`bindQuickPhrasesBox` 도입(`.ck-phrase-box` `16.5px` 영문 + 한국어 + `🔊 듣기`/`📱 크게 보기`/`📋 복사` 일관 디자인) ② `schedule-data.js` 하단 IIFE로 28개 핵심 일정(입국·Hertz·체크인·학회·엄마+아이·돌/와이메아/할레이바·스노클링·다이아몬드헤드·PCC·씨라이프·하나우마·쿠알로아·비숍·체크아웃/귀국)에 맞춤 영어 카드 내장 ③ `dining-tips-data.js` 하단 IIFE로 운전 카드 4종(Hertz 픽업·반납, 주유/코스트코, 주차/발리데이션, 긴급신고) 전체에 초보 영어 카드 내장 |
| `v108` | ① 일정·상세 페이지에 영어 문장을 중복 저장 시 불일치 우려 ② 현장 후기 기반 실전 문장(숙소·렌터카·주유·고빈도 7곳) 부족 ③ 맛집 필터 `전체 48` 숫자 흐림 | ① `schedule-data.js`·`dining-tips-data.js`가 영어 문자열을 직접 보유 ② 4문장 이상일 때 접기/펼치기 부재 ③ `.qfilter-btn.active .qf-cnt` 흰 글씨 스타일이 밝은 배경과 겹침 | **`v108` SSOT 아키텍처 전환 & 대폭 보강:** ① `phrases-data.js`에 26개 상황별 **단일 원본 영어 팩(`window.PHRASE_PACKS`)** 중앙 등록 및 `PHRASES_DB`(632문장) 자동 동기화 ② 일정·운전·숙소·탐험·쇼핑은 `phrasePacks` ID만 참조(불일치 원천 차단) + 기본 3문장 표시·`더 보기` 접기/펼치기 추가 ③ 숙소(소파베드 침구·중간청소·체크아웃) 및 차량(외관360도·6ft교체·배우자무료·LATCH·주유가승인) 실전 팁 보강 ④ `.dining-qf-row .qfilter-btn.active .qf-cnt` 진한 틸 대비 보정 |

| `v109` | ① 사진 앨범에서 사진 클릭 후 `✕ 사진 닫기` 탭 시 사진만 닫히지 않고 앨범 자체가 닫혀 도우미로 튕김 ② `📍 이 장소 자세히 보기 →` 클릭 시 다른 탭으로 강제 이동해 원래 사진으로 돌아오기 번거로움 ③ `+36장` 페이징이 좁고 해변 14곳 누락·`전체` 탭 중복 사진 존재 | ① `closeLightbox(false)`가 `history.back()` 직전 `ignoreNextPopstate = true`를 설정하지 않아 비동기 `popstate`가 `sheetBackHandler`(`openPassWallet`)를 실행 ② `renderLightbox`가 항상 `jumpToCard`로 탭 전환 수행 ③ `openPhotoAlbum`의 `pageLimit = 36` 고정 및 `T.beaches` 미포함·`cat::src` 기준 중복 제거만 적용 | **`v109` 사진 앨범 전면 개선:** ① `closeLightbox(false)`에 `ignoreNextPopstate` 350ms 가드 적용(사진만 깔끔히 닫힘) + `← 도우미` 히스토리 스택 정리 ② 사진 앨범 라이트박스에서 `📍 이 장소 자세히 보기 →` 클릭 시 앨범 위 인플레이스 상세 모달(`fromAlbum`)로 열리고 `← 사진으로`/`닫기`/뒤로가기 시 원래 사진·카테고리·검색어·스크롤 위치까지 완벽 복원 ③ 초기 **120장** + **`+120장 더 보기`** + **`전체 한 번에 보기`** 버튼 도입 ④ `T.beaches`(해변 14곳) 추가, `전체` 탭 URL 중복 제거(고유 1,101장), 스크롤 시 플로팅 `↑ 맨 위로` 버튼 추가 |

| `v110` | ① 사진 앨범 → 사진 → `이 장소 자세히 보기` → **휴대폰 뒤로가기**로 사진 복귀 후 다시 뒤로가기 시 사진만 닫히지 않고 PWA 앱이 종료됨 ② 사진 앨범 내 일부 타일이 `🌴 오프라인 · 이미지 미표시`로 깨짐(펄리지 기차·쿠히오 훌라·마루가메 우동 등) | ① `popstate`(비사용자 제스처) 내부에서 `openLightbox()`가 `history.pushState()`를 호출해 Android Chrome의 History Manipulation Intervention(뒤로가기 가로채기 차단)이 발동 ② `v101` 변환 시 괄호 뒤 `).jpg`가 잘린 Wikimedia URL 9건(누적 49곳 영향) + 미존재 Wikimedia 7건 + 외부 핫링크/403/404/503 차단 8건 + `tripcdn.com` 4건 잔존 | **`v110` 근본 해결:** ① `renderInfoModal(fromAlbum)` 진입 시 사용자 탭으로 별도 히스토리(`pushSub: true`)를 쌓고, 뒤로가기 복귀 시 `openLightbox(..., { skipHistory: true })`로 `popstate` 내 `pushState` 호출 0건 달성(Android PWA 4단계 뒤로가기 100% 정상화) ② 잘린 Wikimedia 9건 `).jpg` 복원 + 미존재/차단 19건 검증된 Wikimedia Commons 사진으로 전면 교체(고유 Wikimedia 724건 0오류 검증 완료) |

| `v111` | 사진 앨범 상세 팝업에서 `닫기`·뒤로가기로 원래 사진에 복귀할 때 약 0.1초 동안 뒤쪽 사진 앨범 화면이 먼저 비쳐 보인 뒤 사진이 덮임 | `openPhotoAlbum(restoreState)`가 먼저 `openSheet()`로 상세 팝업을 앨범 그리드로 교체한 뒤 `openLightbox()`를 호출했고, `#lb-overlay`의 200ms `opacity` 페이드인 트랜지션 초반(22–38ms) 동안 뒤쪽 앨범이 노출됨 | **`v111` 무깜빡임 즉시 복원:** `openLightbox`에 `instant: true` 옵션(`transition: none` + 동기 리플로우 후 2프레임 뒤 트랜지션 원복) 추가 및 `restoreState` 경로에서 `openSheet()` 호출 **직전**에 `openLightbox(..., { skipHistory: true, instant: true })`를 선행 실행 → 첫 프레임부터 `opacity: 1.0`으로 단 1프레임도 앨범 비침 없음 |

| `v111` | 다중 모달 심층 시뮬레이션에서 잔존 히스토리 누수 4건 발견: ① 앨범·상세 모달에서 `닫기`/배경 클릭 시 `history.back()` 1회만 호출해 1–3개 유령 히스토리 잔존 ② 상세 모달 → `📱 크게 보기` → 뒤로가기 복귀 시 `renderInfoModal`이 `popstate` 안에서 `pushSub: true`를 재호출 ③ `openPhraseBig` `← 목록` 및 `renderInfoModal` `← 일정` 버튼이 `history.back()` 없이 콜백만 호출해 스택 누적 | `sheetHistPushed`가 불리언 1비트만 추적해 중첩 `sheet-sub` 깊이를 몰랐고, `renderInfoModal` 복귀 콜백에 `skipPush` 가드가 없었음 | **`v111` 다중 모달 히스토리 엔진 완결:** ① `sheetHistDepth` 정수 카운터로 `sheet`/`sheet-sub`/`skipHistory` 라이트박스 깊이를 정확히 추적해 `closeSheet(false)` 시 `history.go(-delta)` 1회로 항상 `depth=0` 복원 ② `renderInfoModal` `skipPush: true` 가드로 `📱 크게 보기` 복귀 시 `popstate` 내 `pushState` 0건 보장 ③ `← 목록`·`← 일정` 버튼도 `history.back()`으로 통일(6대 복합 스트레스 시나리오 전수 `depth=0`·`badPushes=0` 통과) |

| `v111` | 새 채팅방 전환 전 전체 버전·인수인계 문서 기준선 동기화 | 장기 대화 컨텍스트 정리 및 새 세션 기준점 확보 필요 | **`v111` 기준선 동기화:** `index.html`, `sw.js`, `GEMINI_HANDOVER.md` 전 버전·파일 인벤토리 일괄 동기화 (고유 이미지 1,093장·Wikimedia 724건 0오류·632문장 SSOT·4단계 뒤로가기 무결성 검증 상태 확정) |

| `v112` | 지도에서 장소 상세(`PlaceDetail`), 좌측 `☰` 메뉴(`QuickDrawer`), `🗺️` 레이어 팝오버, 필터 목록, 경로 빌더, 검색 드롭다운 등 오픈 후 뒤로가기 시 팝업이 닫히지 않고 PWA 앱이 즉시 종료됨. `FilterList`→`PlaceDetail` 1단계 복귀 불가 및 `RouteBuilder` 복귀 시 `scrollTop`·활성 핀 잔류, SOS GPS 2.5초 지연 레이스 존재 | `map-core.js`가 오버레이 진입 시 호스트 히스토리에 엔트리를 등록하지 않아 `popstate` 자체가 미발화(`index.html` L4334 데드 코드), `closePopup()`이 `fromPop` 인자를 무시하고 검색/추가필터/일정스트립/카드미리보기 감지 누락, 기존 `ignoreNextPopstate` 350ms 타이머 레이스 및 탭 전환 시 지도 히스토리 미정리 | **`v112` `AlohaHistory` 전역 통합 & 지도 뒤로가기 완결:** ① `index.html`에 `history.state.seq` 기반 무타이머 단일 스택 엔진(`AlohaHistory`)과 `inPopstate` 전역 가드(`badPushes=0`) 도입 ② `mapHostApi.syncMapStack` 선언적 차분 동기화(증가=`pushState`, 치환=`replaceState`, 감소=`popBy`)로 `map-core.js`의 `history.*` 직접 호출 0건 원칙 유지 ③ `map-core.js` `computeOverlayStack`·`closePopup({fromPop, closeAll})` 전면 개편(`PlaceDetail`/`QuickDrawer`/`LayerPop`/`FilterList`/`RouteBuilder`/`previewSpotId`/`SearchDrop`/`ExtraFilters`/`DayStrip` 100% 1단계 복귀 + `scrollTop` 복원 + `_sosReqSeq` 가드) ④ 지도↔호스트 상세 모달↔`📱 크게 보기`/5단계 사진 앨범·탭 전환·`openMapWithFocus` 18개 실브라우저(Chromium) E2E 시나리오 18/18 통과(`depth=0`, `badPushes=0`) |

---

## 10. 유지보수·기능 추가 실전 플레이북 & 릴리스 체크리스트

### 10.1 새 데이터 항목 추가 방법
- **새 쇼핑·기념품 카드 추가:** `shopping-data.js` 하단 `ALOHA_V98_SOUVENIRS_AND_IMG_ENRICH_START` 블록(또는 새 버전 블록)의 배열에 `{ group, title, badge, hours, fee, img, mapUrl, officialUrl, review, bullets, details, gallery }` 형식으로 추가합니다. `gallery`는 **최소 4장 이상**의 검증된 Wikimedia Commons URL(`?width=800`)을 넣어야 합니다.
- **새 탐험/맛집 카드 추가:** 각각 `explore-data.js` / `dining-tips-data.js` 하단에 IIFE 푸시 블록으로 추가하고, 지도에도 표시하려면 `map-data.js`의 `HAWAII_MAP_DATA.places`에 동일/유사 제목과 좌표·주차·화장실 등급을 등록합니다.
- **새 일정 추가/시간 변경:** `schedule-data.js`의 `events` 배열에서 해당 날짜(`date: '2026-12-XX'`) 항목을 수정합니다. 일정 변경 시 지도 `일정동선`은 `schedule-data.js`를 자동 참조해 동선을 재구성합니다.

### 10.2 모든 릴리스 전 필수 체크리스트
- [ ] `node --check`로 수정된 모든 `.js` 및 `sw.js` 문법 오류 0건 확인
- [ ] `index.html` 인라인 `<script>` `new vm.Script()` 통과 및 `\uFFFD`(깨진 UTF-8) 0건 확인
- [ ] `diff -u`로 의도치 않은 블록 삭제·분기 손상 없음 확인
- [ ] `DATA_VER`, `APP_VER`, `CACHE_VERSION`, `aloha-vXX-ui-fixes`, `__mountAlohaOfflineSlotVXX` 버전 일치 확인
- [ ] 고정 사실(`KE051`/`KE052`, `L753EEB8316`, `Aston Waikiki Sunset #2510` 6ft, 오프라인 풀팩 `도우미` 전용) 훼손 없음 확인
- [ ] `GEMINI_HANDOVER.md`에 최신 버전·진행현황·파일 인벤토리·Post-Mortem 이력 반영 및 배포 도우미 HTML 포함 확인
- [ ] 배포 도우미 HTML에서 `sw.js`가 **가장 마지막 STEP**에 배치되었는지 확인
- [ ] 사용자 안내 메시지에 반각 물결표(tilde) 미사용 확인

### v115 (2026-12-09) — 탐험·맛집·쇼핑 필터 전면 개편 & 학회/숙소 근처 가성비 점심 3곳 보강
- **탐험 필터 개편 (`index.html`, `explore-data.js`)**: `찜한 곳→⭐ 찜`, `일정 포함→📅 일정`, `잠깐 들르기→🚗 잠깐`, `우천 실내→☔ 실내`로 축약하고 `유모차OK` 삭제. 가족 코스 56곳에 `🐢 동물·바다`, `🚂 체험·탈것`, `🌿 자연·전망`, `🏛️ 문화·역사`, `🆓 무료(성인 기준)` 테마 필터 5종 추가, 엄마·아이 16곳에 `🏖️ 비치·공원`, `💃 무료공연`, `🛍️ 마트·몰` 필터 추가. v114 신규 4곳의 누락된 `area` 값 보완.
- **맛집 필터 개편 & 폐업 정리 (`index.html`, `dining-tips-data.js`)**: 퀵필터를 `⭐ 찜 · 🎓 학회·숙소근처(13곳) · 👶 아기의자 · 🥡 포장 · 🅿️ 주차`로 간결화하고 v114 신규 맛집 장르 4건을 기존 5대 장르에 통일. 영구 폐업 확인된 `시나몬스 앳 더 일리카이` 삭제(운전/학회 팁 카드 포함) 및 검증된 가성비 점심 3곳(`블루 워터 슈림프 · 힐튼 내`, `미 바비큐 · 숙소 도보 5분`, `베어풋 비치 카페 · 퀸즈 비치`) 추가(검증 이미지 12장).
- **쇼핑 그룹 통일 (`shopping-data.js`)**: v114 신규 4개 항목의 `group`을 기존 칩(`아울렛·뷰티·마트`, `가족 추억 기념`, `하와이 한정`, `대상별`)에 편입하여 1개짜리 고아 칩 제거.

### v116 (2026-12-10) — 12월 혹등고래 관찰 크루즈 실운항 검증 반영 & 무료 육지 관찰 명소 6선 추가
- **미운항 선사 삭제 (`explore-data.js`)**: Star of Honolulu 고래 크루즈는 2027년 1/2–3/20만 운항함을 공식 사이트 직접 확인 후 12월 후보에서 삭제(미운항 주의 문구만 명시).
- **12월 실제 운항 후보 4선 보강 (`explore-data.js`)**: 공식 사이트에서 12월 운항이 확인된 `Pink Sails Waikiki(12/15–4/15 · $47/$57)`, `Majestic by Atlantis(12/26–3/31 · 150ft 대형선 · 유모차 OK · $79/$39.50)`, `Hawaii Nautical(12월–4월 · Port Hilton 출발 · $99.95+)`, `Holokai Catamaran(12/1–3/31 · $50/$30)` + 서부 `Ocean Joy Cruises(12월–5월)` 반영.
- **무료 육지 혹등고래 관찰 명소 6선 신규 카드 추가 (`explore-data.js`)**: 실제 현지·Reddit 목격 후기 기반 마카푸우 등대 트레일 2번째 전망대 · 라나이 룩아웃 · 할로나 블로우홀 · 마카푸우 도로변 전망대 · 다이아몬드 헤드 로드 전망대 · 노스쇼어/스피팅 케이브 + 성공률 높이는 4대 관찰 팁(바람 약한 오전·15분 스캔·쌍안경·편광 선글라스) 정리.

### v117 (2026-12-10) — 상세 모달 스팟 카드 UI 신설 & 무료 고래 스팟 6선/크루즈 4선 가독성 전면 개편
- **신규 스팟 카드 컴포넌트 (`index.html`)**: 상세 모달에 `item.spotCards` 전용 카드 UI 추가(순위 뱃지 · 핵심 태그 · 한눈에 보는 설명 · 🅿️ 주차장 위치/요금 박스 · ⏰ 추천 시간 · 개별 Google 지도/예약 바로가기 버튼).
- **무료 육지 혹등고래 관찰 명소 6선 & 크루즈 4선 전면 정리 (`explore-data.js`)**: `·` 구분자 줄바꿈 깨짐 해소, 6개 무료 스팟(마카푸우 트레일·라나이 룩아웃·할로나 블로우홀·마카푸우 도로변 전망대·다이아몬드 헤드 로드 전망대·노스쇼어/스피팅 케이브) 각각의 주차장 정보와 Google 지도 버튼 탑재, 무료 스팟 카드에서 무관한 크루즈 체크인 영어 제거.

### v118 (2026-12-10) — 혹등고래 모음 ↔ 개별 스팟 상세페이지 양방향 연결 & 주차장/위치 지도 분리 · 검색 연동
- **스팟 카드 상세페이지 직링크 (`index.html`, `explore-data.js`)**: `무료 육지 혹등고래 관찰 명소 6선` 각 스팟 카드에 개별 상세페이지 이동 버튼(`📖 상세 →`) 및 뒤로가기(`← 이전으로`) 지원 추가.
- **주차장 vs 해당 위치 Google 지도 버튼 분리 (`explore-data.js`)**: 주차장과 전망대/선착장이 떨어진 곳(마카푸우 트레일 주차장 vs 2번째 전망대, 스피팅 케이브 `Lumahai St` 주차 vs 절벽 위치, Majestic Pier 6 vs Harbor Square $5 주차, Hawaii Nautical Port Hilton vs 할레코아 주차)은 각각 별도 지도 버튼 제공, 동일 위치는 `주차장 동일`로 단일화.
- **개별 카드 7곳 `혹등고래` 검색 & `🐢 동물·바다` 필터 연동 (`explore-data.js`, `index.html`)**: 마카푸우 트레일·할로나 블로우홀·마카푸우 도로변 전망대·다이아몬드헤드 전망대·노스쇼어·라이에 포인트·스피팅 케이브 7개 개별 카드에 `동물·바다` 태그와 `혹등고래` 안내 문구를 추가하여 통합 검색에서 `혹등고래` 입력 시 총 9개 카드가 즉시 검색됨.

### v119 (2026-12-10) — 무료 혹등고래 관찰 페이지에 생태·날씨·추천일 확률표 & 쌍안경 대안 추가
- **`explore-data.js` (`무료 육지 혹등고래 관찰 명소 6선`)**: 생태학적 특성(아침 연안 체류 · 풍속 10 mph/보퍼트 1–2 법칙 · 15분 잠수 주기), 12/15–26 호놀룰루 예보 기반 추천 관찰일·시간대·추정 확률 반응형 표(`12/23 1순위 · 12/22 2순위 · 12/19 3순위`), 쌍안경 없을 때 대처법(맨눈 포착 + 스마트폰 5–10배 줌 + 편광 선글라스 / 현지 마트 $10–$20 소형 쌍안경) 추가.

### v120 (2026-12-10) — 상세 모달 `카드 | 표` 전환 버튼 클릭 버그 수정
- **`index.html` (`renderInfoModal`)**: 상세 모달 내부 반응형 표(`renderModalResponsiveTable`)의 `[data-rtbl-view]` 클릭 이벤트 리스너가 누락되어 `표` 버튼이 작동하지 않던 버그를 수정하여 모든 상세 모달에서 `카드 ↔ 표` 전환이 정상 작동하도록 개선.

### v121 (2026-12-10) — 오아후 코스트코 4개 전 지점 지도 핀·영업시간·주유소 정보 추가
- **`map-data.js` / `shopping-data.js`**: 이윌레이(주유소 있음) · 하와이카이(주유소 없음 · 동부 쾌적) · 카폴레이(주유소 있음) · 와이피오(주유소 있음) 오아후 코스트코 4개 전 지점의 좌표 핀, 영업시간, 주유소 유무 및 12/24–25 휴무 정보를 통합 반영.

### v122 (2026-12-11) — 지도 드라이브 6대코스 상단 `호놀룰루 도심 핵심 루프` 추가
- **`map-routing.js` / `map-core.js` / `index.html`**: 지도 ☰ 메뉴 드라이브 프리셋을 5대코스 → 6대코스로 확장하고 최상단에 `호놀룰루 도심 핵심 루프 (체험·야경·장보기)` 추가.

### v123 (2026-12-12) — 첫날(12/14 월) 일정 개편 & 지도 7대코스 최상단 `Day 1 공항 → 호놀룰루 4대 번화가 도심 드라이브` 추가
- **`schedule-data.js`**: 12/14(월) 일정을 `KE051 도착(11:10) → Hertz 렌터카 수령(12:30–13:30) → 호놀룰루 도심·번화가 드라이브(13:30–15:45) → Aston Sunset 2510호 체크인(16:00) → 하와이카이 코스트코 장보기·저녁(16:50–20:00)` 순으로 개편.
- **`map-routing.js` / `map-core.js` / `index.html`**: 지도 ☰ 메뉴 드라이브 프리셋을 7대코스로 확장하고 최상단에 `Day 1 공항 → 호놀룰루 4대 번화가 도심 드라이브` 추가 (`HNL_ANCHOR` 출발 → 차이나타운·알로하타워·비숍St → 다운타운 이올라니·주청사 → 카카아코 벽화·SALT → 워드 빌리지 → 알라모아나·케아우모쿠 → 와이키키 칼라카우아 → 애스턴 와이키키 선셋 체크인). `Store.customOrigin` 편도 출발지 지원(지도 ✈️ 출발 핀, 구글맵 `origin`, 오프라인 풀팩 프리캐시 연동) 반영.

### v124 (2026-12-12) — Day 1 타임테이블 카드 겹침 해소 (체크인 16:00–17:45 / 코스트코 18:00–20:30)
- **`schedule-data.js`**: 12/14(월) `Aston Sunset 체크인`(`16:00–17:45`)과 `하와이카이 코스트코 장보기·저녁`(`18:00–20:30`) 시간 간격을 분리해 일정표 카드가 2열로 좁아지지 않고 전체 폭으로 표시되도록 조정.

### v127 (2026-12-14) — 태블릿 PWA 가로모드(PC 보기) 잠금 해제 (`manifest.json` orientation: any)
- **원인:** `manifest.json`의 `"orientation": "portrait"` 설정 때문에 안드로이드 태블릿에서 설치형 PWA로 실행 시 가로모드(PC 레이아웃)가 강제 차단됨.
- **해결:** `manifest.json`의 `orientation`을 `"any"`로 변경하고 `index.html`의 manifest 링크에 `?v=v127` 캐시 버스팅 적용.
- **배포 파일 (4개):** `manifest.json` → `index.html` → `GEMINI_HANDOVER.md` → `sw.js` (마지막)

### v126 (2026-12-14) — 인천공항(T2) 가이드 1순위 확정 동선 개편 (장인어른 하차 · 16:35 마티나 · 23:30 첫 기내식)
- **배경:** 12/14(월) 14:00 간석래미안자이 출발 시 장인어른 차량 드롭오프(주차·셔틀 0분, 겨울 외투 차량 보관으로 코트룸 생략) 및 KE051 첫 기내식(23:20–00:15) 완식 계획을 반영해 `guidebook-data.js`의 `incheonAirport` 섹션을 재설계.
- **주요 변경 (`guidebook-data.js`):**
  - 기존 5개 항목 중 중복/미방문 코스 2개(`icn_plan_a`, `icn_plan_b` 인스파이어) 삭제, 현장 레퍼런스 3개(`icn_matina`, `icn_airside`, `icn_landside`) 보완 유지.
  - 최상단에 추천 1순위 확정 코스(`icn_plan_final`) 신설: 14:45 T2 3F 3번 출입구 하차 → KB국민은행 400달러 수령 + 대한항공 C카운터 수속 → 15:35 일반구역 투어(3F 키네틱·트리·5F 홍보전망대) → 16:20 1D 패스트트랙 → 16:35 마티나 라운지 선입장(17:45 식사 조기 종료, 5.5시간+ 소화 확보) → 19:00–21:15 면세구역 풀투어(뽀로로·225번 전통문화·222번 아트윙·231번 타요) → 21:45 탑승 → 23:20–00:15 첫 기내식 완식.
  - `summaryBox`·`compareTable` 및 `index.html` 12/14 가이드 배너 문구 동기화.
- **배포 파일 (4개):** `guidebook-data.js` → `index.html` → `GEMINI_HANDOVER.md` → `sw.js` (마지막)

### v125 (2026-12-13) — Google Analytics 4 (`G-MMJ1F44JE4`) 연동 & SPA 탭 전환 추적 추가
- **`index.html`**: `<head>`에 GA4(`G-MMJ1F44JE4`) 비동기 `gtag.js` 스니펫 삽입 및 `render()` 내 `trackGaTab()` 연동으로 7개 탭(`일정·탐험·맛집·운전·숙소·쇼핑·지도`) 전환 시 `/hawaii-2026/#<tab>` 가상 페이지뷰 전송.
- **`sw.js`**: 외부 분석 도메인(`googletagmanager.com`, `google-analytics.com`, `analytics.google.com`) 명시적 패스스루 분기 추가로 오프라인/비행기 모드 간섭 완전 차단.

## v135 업데이트 요약 (2026-12-15)
- **지도 명소·해변 5개 특징별 분류 개편 (`map-data.js`, `map-core.js`)**:
  - 기존 단일 `명소·해변(82)` 칩을 상호 검토 확정 5개 칩(`🏖️ 해변·바다 18`, `🌿 자연·전망 17`, `🎡 체험·공연 20`, `🏛️ 역사·문화 10`, `🛍️ 타운·쇼핑 16` = 81곳)으로 세분화 (`🛒 마트 15`는 장보기 전용 별도 유지).
  - 중복 등록된 `mk_kuhio_beach`를 `kuhio_beach_wall`로 통합하고 모든 별칭(alias) 자동 리다이렉트 (총 181곳).
- **전체 181곳 좌표 전수 정밀 검증·보정 (`map-data.js`)**:
  - 5개 배치 전수 검증 + ArcGIS PointAddress/POI 교차 검증으로 소수점 6자리 WGS84 정밀 좌표 및 공식 영문명(`enName`)·주소(`address`) 일괄 반영.
  - 주요 보정: `와이키키 비치 워크 무료 훌라`(60m → 226 Lewers St 광장 무대), `Aston Waikiki Sunset` 숙소(262m → 229 Paoakalani Ave), `힐튼 하와이안 빌리지`(182m), `스위트 랜드 팜`(8.45km), `부츠 앤 키모스`(2.4km 이전지), `로미스 새우`(2.2km), `한국지도마을 전망대`(1.04km), `그린 월드 커피 팜`(1.11km), `코스트코 와이피오`(1.06km) 등 총 148곳 30m 이상 정밀 보정.
### v136 (2026-12-15) — 우측 하단 FAB 개편 (오아후 전체보기 추가 · 숙소 도보 반경 제거)
- **우측 하단 FAB 3버튼 정비 (`map-core.js`)**: 불필요한 `🏠` (숙소 도보 5·10·15분) 버튼을 제거하고, **`🏝️` (오아후 전체보기, `data-action="fit-oahu"`)** 버튼으로 교체 (`🚻A` → `🏝️` → `🎯`).
- **뷰포트 전용 줌아웃**: 현재 필터·선택 장소·바텀시트 상태를 유지한 채 지도 카메라만 오아후 전체 경계(`BBOX`)로 `fitBounds` 이동. 바텀시트 노출 높이와 우측 FAB 폭을 고려한 동적 패딩 적용 및 `이 지역에서 검색(boundsOnly)` 자동 해제.
- **버전 동기화**: `map-core.js`, `index.html`, `GEMINI_HANDOVER.md`, `sw.js` → `v136`.
### v137 (2026-12-15) — 오아후 전체보기 소수점 줌(`zoomSnap: 0.1`) 꽉 찬 화면 최적화
- **소수점 줌 허용 (`map-core.js`)**: Leaflet 기본 정수 줌(`zoomSnap: 1`) 때문에 전체보기 시 `z=9`(너무 작음)와 `z=10`(좌우 잘림) 사이에서 뚝 떨어지던 문제를 `zoomSnap: 0.1, zoomDelta: 0.5`로 해결.
- **오아후 해안선 밀착 경계 + 좌우 8px 여백**: `[[21.252, -158.282], [21.712, -157.648]]` 및 `paddingTopLeft: [8, topPad]`, `paddingBottomRight: [8, botPad]`로 모바일 화면 가로 약 96%에 오아후 섬이 잘림 없이 꽉 차도록 조정.
- **버전 동기화**: `map-core.js`, `index.html`, `GEMINI_HANDOVER.md`, `sw.js` → `v137`.
### v138 (2026-12-16) — 탐험 해변 오아후 전수 44곳 완성 + 지도 유명 해변 8곳 추가
- **`탐험 → 해변` 전수 확충 (`explore-data.js`)**: 기존 19곳에서 오아후 4개 권역 누락 해변 **25곳**을 전수 추가해 총 **44곳** 완성 (와이키키·남부 9, 동부 16, 노스쇼어 11, 서부 8). 기존 4곳(`카이오나`, `쿠알로아`, `포카이`, `와이알라에`)의 권역 필터 불일치 버그도 동시 수정.
- **`지도 → 🏖️ 해변·바다` 유명 해변 선별 추가 (`map-data.js`)**: 지도 가독성을 유지하기 위해 25곳 중 대표 유명 해변 **8곳**(마카푸우 비치 파크, 할로나 비치 코브, 벨로스 필드, 말라에카하나, 포트 드루시, 반자이 파이프라인/에후카이, 요코하마 베이, 일렉트릭 비치)만 6자리 검증 좌표로 추가 (`🏖️ 해변·바다` 18 → **26곳**, 전체 지도 장소 181 → **189곳**).
- **버전 동기화**: `explore-data.js`, `map-data.js`, `index.html`, `GEMINI_HANDOVER.md`, `sw.js` → `v138`.
### v140 (2026-12-17) — 주차장 정보 보강 및 지도 주차장 필터 리팩터링
- **`map-core.js` · `dining-tips-data.js`**: 지도 주차장 조건 판별 로직 리팩터링 및 맛집·명소 주차 정보·팁 보강.
- **버전 동기화**: `map-core.js`, `dining-tips-data.js`, `index.html`, `sw.js` → `v140`.

### v141 (2026-12-18) — 12/18(금) 실제 일정 반영 (하나우마 베이 + 동부 해안 전망대)
- **`schedule-data.js`**: 12/18(금) 실제 방문 동선 반영 (하나우마 베이 워크인 `08:00–15:00` → 동부 해안 전망대 드라이브 `15:10–16:00`: 라나이 룩아웃·할로나 블로우홀·하와이카이 룩아웃).
- **버전 동기화**: `schedule-data.js`, `index.html`, `sw.js` → `v141`.

### v142 (2026-12-19) — 12/19 일정 정비 및 12/22·12/24 하나우마 베이 중복 일정 삭제
- **`schedule-data.js`**: 12/18 하나우마 베이 방문 완료에 따라 12/22 하나우마 예약 리마인더 및 12/24 하나우마 슬롯 삭제, 12/19 숙소 6층 수영장·장보기 일정 정비.
- **버전 동기화**: `schedule-data.js`, `index.html`, `sw.js` → `v142`.

### v143 (2026-12-21) — 12/20(일)·12/21(월) 실제 일정 반영
- **`schedule-data.js`**:
  - **12/20(일) `스노클링·산책`**: 거북이 스노클링(`07:25–12:00`) 완료 처리 + 숙소 낮잠 휴식(`15:00`까지)·와이키키 해변 산책(`12:30–18:00`) 반영.
  - **12/21(월) `다이아·비숍`**: 다이아몬드 헤드(`07:35–10:15`) 완료 처리 + 비숍 박물관 T-Rex 관람(`12:00–15:00`) + 호오말루히아 식물원(`15:30–16:00`) + 알라모아나 센터(`16:30–19:00`) 반영.
- **버전 동기화**: `schedule-data.js`, `index.html`, `sw.js` → `v143`.

### v144 (2026-12-22) — 12/19(토) 실제 일정 반영 (돈키호테·팔라마 수퍼마켓·숙소 저녁)
- **`schedule-data.js`**: 12/19(토) 6층 수영장 물놀이(`09:30–12:00`) 후 **돈키호테 카헤카점**(`15:30–16:30`) → **팔라마 수퍼마켓 마칼로아점**(`16:30–17:30`) 장보기 및 **숙소 2510호 저녁 식사·휴식**(`18:00–20:00`, 6층 BBQ 미진행 반영)으로 수정.
- **버전 동기화**: `schedule-data.js`, `index.html`, `sw.js` → `v144`.

### v145 (2026-12-23) — 12/22 정리 · 12/23 실제 일정 반영 · 12/24–26 불꽃놀이 외 삭제 + 인수인계 문서 동기화
- **`schedule-data.js`**:
  - **12/22(화)**: 오전 `아침·PCC 출발 준비`(`d22-1`) 삭제.
  - **12/23(수) `씨라이프·코스트코`**: 씨라이프 파크 돌핀 알로하(`09:15–15:00`) → 마카푸우 등대 트레일 정상 완주(`15:15–17:30`) → 코스트코 이윌레이(`525 Alakawa St`, `18:00–20:30` 쇼핑·선물 구매) 실제 일정 반영.
  - **12/24(목)·12/25(금)·12/26(토)**: `12/25` **성탄 힐튼 불꽃놀이(`d25-fw`, `19:45`)**만 유지하고 나머지 일정 전체 삭제 (`sub`: `자유` · `성탄·불꽃` · `자유`).
- **`GEMINI_HANDOVER.md`**: `v138` → `v145` 누적 변경 이력 일괄 동기화 (이후 모든 버전 업 시 `sw.js` 직전 STEP에 `GEMINI_HANDOVER.md` 필수 포함).
- **버전 동기화**: `schedule-data.js`, `index.html`, `GEMINI_HANDOVER.md`, `sw.js` → `v145`.
