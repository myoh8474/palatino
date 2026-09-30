# Changelog

## 2026-09-30 (세션 7)

### 사업개념 v2 반영 — 용어 전면 정비
- "인증" → "선정", "개인멤버스" → "팔라티노 클럽", "기업멤버스 신청" → "기업 심사 요청" / "클럽 가입하기"
- "협력사" → "주최·주관", 메뉴 띄어쓰기 정비 ("기업멤버 혜택", "멤버스 혜택", "클럽 혜택")
- ApplyTabs, CtaBand, nav.js, page.js, benefit 페이지들, about/intro 페이지 전반 반영
- docs/business-concept-v2.md 참고 문서 저장

### 서브페이지 헤더 좌측 정렬 통일
- `.sub-page-header-inner`: padding 고정값 → `var(--wrap-px)` 로 통일, text-align:left 전역 적용
- `.intro-copy`: max-width:none, margin:0, text-align:left — wrap 기준선 동일 맞춤

### GridOverlay 추가 (G 키 토글)
- `app/components/GridOverlay.js` 신규 — wrap 경계(1680px) + 12컬럼 그리드(24px gap) 오버레이

### CycleInfographic 섹션 재설계
- 동그라미 → 이미지 섬네일(4:3) + 텍스트 3컬럼 플로우 레이아웃
- IntersectionObserver 등장 애니메이션 유지, 화살표 제거
- 문구: 팔라티노/기업회원/팔라티노 클럽 역할 구분 텍스트

### 이미지 그리드 gap 24px 통일
- criteria-grid, target-grid, feature-row, brand-grid 모두 gap:24px 통일

### 기타 문구 수정
- 홈 "팔라티노란?" → "팔라티노 멤버스란?", K브랜드 멤버십 정의 문구 교체
- "선정된 팔라티노 기업회원" (이전: "인증된 팔라티노 멤버스")
- about/intro 탄생배경 소비자 문구 수정, benefit-name font 축소 (clamp 26px~38px)

---

## 2026-09-29 (세션 6)

### 홈 멤버스혜택 카드 호버 텍스트 확대
- `.lifestyle-mark` font-size: 17px → 24px, SVG 아이콘 26px → 32px (카테고리 제목)
- `.lifestyle-more p` font-size: 13.5px → 17px, max-width 320px → 360px (설명 텍스트)
- `.lifestyle-btn` font-size: 13px → 15px (자세히 보기 버튼)

### 멤버스 혜택 페이지 텍스트 확대 (이전 세션 연속)
- `.benefit-name`: clamp(72px, 7vw, 130px) — 혜택 제목 대폭 확대
- `.benefit-desc`: clamp(18px, 1.6vw, 28px) — 혜택 설명 확대

---

## 2026-09-29 (세션 5)

### /apply 통합 멤버스 신청 페이지 신규 구현
- `app/apply/page.js` 신규 생성 — 단일 신청 페이지 (서버 컴포넌트)
- `app/components/ApplyTabs.js` 신규 생성 — 클라이언트 탭 컴포넌트 (기업/개인 전환)
- 구성: ① 신청 절차 (기업 5단계 / 개인 4단계 수평 스텝) ② 개인정보 동의 체크박스 ③ 신청문의 폼 (탭별 다른 필드)
- 동의 미체크 시 제출 버튼 비활성화 처리
- `app/config/nav.js` — "멤버스 신청" 하위 메뉴를 단일 `/apply` 경로로 단순화
- `app/globals.css` — `.apply-tabs`, `.apply-steps`, `.privacy-box`, `.apply-block` 등 신규 CSS 추가

---

## 2026-09-29 (세션 4)

### certification/organization 다수 개선
- org2 상단 여백 최종 20px로 축소
- 조직별 역할 sec-eyebrow·sec-title 가운데 정렬
- role-card 박스 레이아웃으로 재설계: SVG 아이콘(72px) + 대형 serif 타이틀 + 설명
- role-card hover 시 어두운 배경+밝은 텍스트 전환 (0.3s)
- org2-head 동그라미(200px) 적용, 아이콘 제거, 위원장 텍스트만 표시
- org2-dept-head 아이콘 제거, org2 가로 폭 축소(860px), 내부 여백 조정
- 운영원칙 4:3 썸네일+하단 설명 그리드 구성, 제목 가운데 정렬
- 썸네일 빗금(빗금 패턴) 전체 제거 — `.ph` 클래스 단색 회색으로 변경
- 심사위원 소개 제목 가운데 정렬
- 하단 ContactBox → CtaBand 컴포넌트로 교체

### about/intro 선순환 인포그래픽 재구성
- 서브타이틀 문구 업데이트 (팔라티노 인증제도 설명 문장)
- "팔라티노란 무엇인가" 섹션 삭제
- 철학·흐름 섹션 제목 가운데 정렬
- 3개 겹치는 원형 선순환 인포그래픽(`CycleInfographic` 신규 컴포넌트)으로 교체
- 스크롤 진입 시 IntersectionObserver 기반 애니메이션(원 순차 등장, 연결선 drawing)

### partners/premium-institute 헤더 개편
- SubPageHeader에 `supertitle` 신규 prop 추가 (SubPageHeader.js, globals.css)
- 페이지 헤더: `label="Partners"`, `supertitle="한국프리미엄브랜드진흥원"`, `title="인증 기준의 설계자"` 구조로 재구성
- 5번 연계성 섹션 삭제, 헤더 서브타이틀에 통합

### pillars 스타일 개선
- 가운데 정렬, 높이 증가(padding 72px), 타이틀 font-weight:800, 화이트 기본배경, hover 시 어두운 색 전환

---

## 2026-09-29 (세션 3)

### certification/organization 조직도 섹션 상단 여백 축소
- 첫 번째 섹션(org2)에 `style={{ paddingTop:"60px" }}` 추가 — SubPageHeader와의 간격 축소

---

## 2026-09-29 (세션 2)

### 멤버스혜택 lifestyle-split 높이·비율 수정
- `.lifestyle-split`: `height:50vh; min-height:380px; max-height:520px` — landscape 비율 확보
- `.benefit-sec` 신규 클래스: `padding:80px 0 0` (섹션 상단 여백 독립 조정)
- `.lifestyle-split`을 `.wrap` 안으로 유지 (풀 블리드 X, 파르나스호텔 참고)

### 글로벌 스타일 정리 (세션 2)
- 히어로 타이틀 최대 80px로 축소 (`--t-display: clamp(52px,4.2vw,80px)`)
- 섹션 세로 여백 150px (`--sec-v: 150px`)
- 모든 `.sec-title`에 `font-weight:700` 적용
- 서브 텍스트 컬러 `#555555` 전역 적용 (`--text-muted`)
- intro-copy `max-width:1400px`, 2줄 분리, `word-break:keep-all`
- 히어로 콘텐츠 세로 중앙 정렬
- 모바일 미디어쿼리 전체 제거 (데스크톱 전용)
- 인증된 팔라티노 멤버스: 자동 스크롤 캐러셀 신규 구현 (3초/칸, 10개, 프로그레스바)
- 기업멤버 전체 보기 링크 우측 정렬
- intro-copy 하단 와이드 이미지 밴드 추가
- 인증된 팔라티노 멤버스·멤버스혜택·CTA 섹션에 `full-sec` 적용

---

## 2026-09-29

### MembersFilter 리디자인 (Daewoong Bio 스타일)
- `app/components/MembersFilter.js` 전면 재작성
  - 4컬럼 카드 그리드 (`COLUMNS = 4`)
  - 검색바 (`.members-search-wrap > .members-search`) + 정렬 옵션 (최신순/이름순)
  - 결과 수 표시 (`.members-meta-bar`)
  - 카드 구조: `.brand-card > .brand-card-img + .brand-card-body`

### 컬러 규칙 위반 정리
- `app/globals.css`에서 `--brass`, `--brass-light` 토큰 제거
- 다크모드 블록 제거
- 모든 warm rgba 값 및 브랜드 컬러 참조 제거
- 컬러 토큰: `--bg`, `--bg-deep`, `--line`, `--line-dark`, `--text`, `--text-muted`, `--on-dark`, `--on-dark-muted` 만 유지

### 타이포그래피 스케일 재설정 (1순위)
- `app/globals.css` — `:root`에 타입 스케일 토큰 추가
  - `--t-display: clamp(64px, 5.4vw, 104px)`
  - `--t-h1: clamp(48px, 3.75vw, 72px)`
  - `--t-h2: clamp(36px, 2.7vw, 52px)`
  - `--t-h3: clamp(26px, 1.77vw, 34px)`
  - `--t-lead: clamp(18px, 1.25vw, 24px)`
  - `--t-body: 19px`
  - `--t-caption: 15px`
- 레이아웃 토큰 추가: `--max: 1680px`, `--wrap-px: 120px`, `--sec-v: 200px`
- `body` 폰트 사이즈 `var(--t-body)` (19px), `line-height: 1.75`
- `.wrap` 패딩 120px (미디어쿼리 제거)
- `section` 패딩 200px (미디어쿼리 제거)
- `.hero h1` → `var(--t-display)`, `line-height: 1.15`
- `.sec-title` → `var(--t-h2)`
- `.sec-lead` → `var(--t-lead)`
- `.manifesto p`, `.intro-copy p`, `.sub-visual h1`, `.sub-page-header-inner .title/.subtitle`, `.benefit-name` 모두 스케일 토큰 적용
