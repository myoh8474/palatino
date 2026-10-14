# Changelog

## 2026-10-14 — 메인 "팔라티노 멤버스란?" 섹션 가운데 구성

- 제목을 왼쪽 → 가운데(화면 위쪽 1/3 지점, 고정)로, 시작 창을 화면 오른쪽 → 제목 아래 가운데(폭 36%·높이 46%)로 변경. 시작할 때 제목이 창에 가리지 않고 검정으로 온전히 보임
- 스크롤 순서: 0~60% 이미지 창이 전체 화면으로 열리며 지나가는 만큼 제목이 흰색으로 → 65~100% 설명 문구·링크가 제목 아래 가운데에 등장. 고정 길이(화면 1.5배)는 유지
- CSS 기본 배치를 마지막 상태로 두어 동작 줄이기 설정이면 열린 이미지 + 가운데 문구가 바로 보임
- 제목 크기 축소: clamp(36px, 3.75vw, 72px) → clamp(32px, 3.125vw, 60px) (히어로 제목과 같은 크기)

## 2026-10-14 — 메인 히어로 배경 움직임 (켄 번스)

- `Hero`: 첫 등장 확대(2.6초)가 끝난 뒤 배경이 18초 동안 8% 확대 + 왼쪽으로 2% 흐르고 되돌아오기를 반복 (`sine.inOut`). 정지 사진이 영상처럼 보이게 함
- 동작 줄이기 설정이면 기존처럼 움직이지 않음

## 2026-10-14 — PNG 이미지 대응

- `Media`: 같은 이름의 `.jpg`가 없으면 `.png`를 한 번 더 시도 (PNG로 저장해도 회색 박스로 깨지지 않음)
- `npm run images:png` 추가(`scripts/convert-png.mjs`): `public/images` 아래 `.png`를 같은 이름의 웹용 `.jpg`(가로 최대 2560px)로 바꾸고 원본은 `img/originals/`로 이동
- 다시 PNG로 저장된 메인 히어로를 변환: `main/01_hero.jpg` 2560×1086, 약 285KB

## 2026-10-14 — 메인 히어로 이미지 교체

- 새로 넣은 `main/01_hero.png`(라운지 인테리어, 3168×1344)를 웹용 `main/01_hero.jpg`(2560×1086, 약 290KB)로 변환해 적용. `Media`는 `.jpg`만 불러오므로 파일명은 `.jpg` 유지
- PNG 원본(7.8MB)은 공개 폴더에서 빼서 `img/main_hero.png`로 보관
- 히어로 문구(제목·부제·버튼)를 화면 아래쪽 왼쪽 → 화면 정중앙(세로·가로 가운데)으로 이동
- 히어로 배경에 블랙 20% 막을 기존 그라데이션(`--veil`) 위에 추가 (가운데 문구 가독성)
- 히어로 제목 크기 축소: clamp(36px, 3.75vw, 72px) → clamp(32px, 3.125vw, 60px) (1920px 화면 기준 72 → 60px)

## 2026-10-14 — 푸터 상단 상담 폼 (접수 연결 전)

- 푸터를 "상단 간단 상담 폼 + 하단 회사 정보" 구성으로 변경. 새 컴포넌트 `app/components/FooterInquiry.js`
- 폼: 상담 항목(초안: 기업 심사 문의 / 클럽 가입 문의 / 기타 문의)·이름·연락처·개인정보 동의. 전화번호 표시는 넣지 않음
- 접수 저장·알림 방식과 개인정보 동의 문구가 미확정이라 제출 버튼은 "접수 준비 중"으로 비활성, 동의 상세는 `[확정 필요]` 표시
- `/apply` 페이지에서는 숨김
- 푸터 폼과 겹치는 "기업 심사 문의" 섹션(CtaBand)을 인증조직·기업멤버 상세 페이지에서 제거. `CtaBand`·`InquiryForm` 컴포넌트 파일은 남겨 둠(현재 미사용)

## 2026-10-14 — 메인 섹션 스냅

- `app/components/motion/SectionSnap.js` 추가: Lenis에 포함된 `lenis/snap`(근접형)으로, 섹션 경계 근처에서 스크롤을 멈추면 가까운 섹션 맨 위로 붙는다 (거리 기준 화면 높이의 35%, 0.9초)
- 화면보다 긴 섹션(팔라티노 멤버스란? 고정 확장 구간 등)은 안쪽을 지나는 동안 스냅을 멈추고, 섹션 끝이 화면 아래에 맞는 위치에도 붙음. 페이지 맨 아래(푸터)도 스냅 지점
- 메인 페이지(`app/page.js`)만 적용. 동작 줄이기 설정이면 꺼짐. 새 라이브러리 없음

## 2026-10-14 — 메인 섹션 타이틀 굵기

- 메인 섹션 큰 타이틀(`.containerSubTitle`: 기업회원·멤버스 혜택 등) 굵기 500 → 800 (서브페이지 섹션 타이틀 `.bigCopy`와 같은 굵기)

## 2026-10-14 — 메인 멤버스 혜택 레이아웃

- 타이틀("멤버스 혜택" / "기업과 개인, 서로 다른 방식으로 같은 가치를 얻습니다.")을 기업회원 섹션처럼 한 단 가운데 정렬로 변경. 부제는 문구 그대로 "기업과 개인," 뒤에서 줄바꿈해 두 줄
- 기업멤버·클럽 혜택 아코디언을 화면 전체 폭 → 본문 폭(`innerWrap`) 안으로 넣고 테두리로 감쌈
- 섹션을 화면 높이(100vh, 최소 720px)에 맞추고, 타이틀 아래 남는 높이를 아코디언이 채움

## 2026-10-14 — 메인 기업회원 섹션 타이틀 가운데 정렬

- 메인 sec3 "선정된 팔라티노 기업회원 / 업종당 단 하나…" 타이틀을 한 단으로 쌓아 가운데 정렬 (`.titleArea.center` 추가, 다른 섹션은 기존 좌우 배치 유지)

## 2026-10-14 — 사이트 전체 라운드 제거

- `app/globals.css`의 둥근 모서리 36곳을 모두 직각(`border-radius:0`)으로 변경: 카드·이미지 썸네일·박스·배너·조직도 박스·혜택 아코디언·버튼(`.btn`, 필터, 검색창, 신청 버튼)·태그·GNB 드롭다운(`--radius-pop` 0) 등
- 원형 요소(`50%`: 화살표·맨 위로 버튼, 캐러셀 버튼, 아바타, 조직도 위원장 원, 원형 목록)는 유지
- 모션 `clip-path`의 둥근 모서리도 제거: 메인 소개 확장(`PinExpand` 시작 창 16px), 서브페이지 인트로 카드(`PinIntro`·`.intro-media` 24px) → 0
- `.claude/rules/css.md`에 직각 원칙 반영

## 2026-10-14 — 인증조직 페이지 하위 메뉴 탭 제거

- `/certification/organization` 상단 인트로 아래의 탭(인증개요 / 인증조직)을 제거 (`tabs={[]}`). 인증개요 페이지와 같은 방식, 이동은 GNB로
- 같은 페이지 인트로에 `hideTitle` 적용: 스크롤하면 "Organization / 인증조직" 타이틀이 작게 남지 않고 위로 사라짐 (인증개요와 동일)
- 인트로 문구를 2줄로 변경: "인증의 신뢰는 누가, 어떻게 판단하는지에서 시작됩니다. / 팔라티노 인증을 운영하는 조직과 그 원칙을 소개합니다." (기획서에 해당 문구 없음, 사용자 확정)
- 조직도 위원장 원 배경을 잉크 블랙 → 포인트 블루(`--accent`)로 변경. 부서명 칸은 검정 유지 (블루 → 검정 → 흰색 위계)
- 조직도 섹션(#chart): 회색 배경 → 흰 배경, 조직도 박스(`.org2-box`)를 베이지 톤(새 토큰 `--beige` #F3EEE5)으로 칠하고 업무 항목 칸은 흰 바탕. 조직도 표는 최대 폭 1100px로 줄여 박스 안 가운데 정렬. 상단에 가운데 정렬 타이틀(라벨 "조직도" / "팔라티노 인증 조직 구성", 초안) 추가. 잠시 넣었던 배경 이미지 자리는 제거
- 조직별 역할 섹션(#roles): 화면 높이에 맞춤(`fullH`, 내용 세로 가운데) + 타이틀 가운데 정렬
- 심사위원 소개 섹션(#judges) 타이틀 "팔라티노를 심사하는 사람들" 가운데 정렬
- 운영 원칙 섹션(#principles): 타이틀 가운데 정렬, 문구 "네 가지 원칙으로 운영합니다" → "모든 심사는 같은 원칙 위에서 이루어집니다. / 팔라티노 인증의 네 가지 운영 원칙을 소개합니다." 2줄 (기획서에 없음, 사용자 확정)
- 심사위원 소개: 4열 원형 아바타 카드 → 2열 "프로필 사진(5:6, `certification/organization/04_judge-1~4`) + 이름·소속·분야" 구성으로 변경 (`.judgeList`/`.judgeItem`). 사진 파일은 아직 없음, 심사위원 정보는 기존 임시값 유지
- 조직별 역할 카드: 상단에 이미지 자리(`certification/organization/02_role-1~3`, 3:2) 추가, 아래 아이콘·제목·설명. 이미지 추가로 카드 높이 확대. 이미지 파일은 아직 없음
- `SubIntro`에 `image` 속성 추가(없으면 기존처럼 메뉴 그룹 공용 이미지). 인증조직 인트로에 전용 이미지 `visuals/certification-organization.jpg`(회의 실루엣 사진, 1920×1080) 적용. 인증개요 인트로는 그대로

## 2026-10-14 — 메인 멤버스 혜택 패널 배경 이미지 적용

- 기업멤버 혜택: 체크 블록 사진 → `public/images/main/05_benefit-corporate.jpg` (1600×1200, 중앙 크롭)
- 클럽 혜택: 악수 사진 → `public/images/main/05_benefit-club.jpg` (1600×1200, 중앙 크롭)
- 원본은 `img/benefit_corporate.jpg`, `img/benefit_club.jpg`에 보존. 출처·라이선스는 README에 확정 필요로 표시

## 2026-10-14 — 메인 멤버스 혜택 섹션 흰 배경

- 메인 sec4(멤버스 혜택)의 잉크 블랙 전체 배경을 흰 배경(`--bg`)으로 변경. 제목·부제는 기본 텍스트 색
- 닫힌 패널은 흰 바탕에 검은 글자, 열린 패널만 이미지 위 흰 글자 (인증개요 `.sec4.light`와 같은 방식). 구분선은 `--line`

## 2026-10-14 — 기업회원 캐러셀 임시 이미지

- `public/images/main/04_member-1~8.jpg` 생성: 기존 샘플과 같은 모양(빛 번짐 + 금색 아치 + SAMPLE 표시), 840×840, 어두운/밝은 톤 교차. 실제 브랜드 이미지로 같은 이름 덮어쓰기 필요
- `scripts/sample-images.py`에 위 8장 항목과 Windows 글꼴 경로 추가 (이 PC에는 Python이 없어 이번 이미지는 헤드리스 Edge 캔버스로 같은 방식으로 그림)

## 2026-10-14 — 메인 소개 확장 섹션 이미지 적용

- `img/main_01.jpg`를 중앙 기준 16:9(1920×1080)으로 최적화해 PinExpand 배경 이미지로 적용
- 원본은 보존하고 이미지 안내를 갱신

## 2026-10-14 — 메인 히어로 이미지 적용

- `img/main.jpg`를 1920×1080 웹용 JPG로 최적화해 `public/images/main/01_hero.jpg`에 적용
- 원본 파일은 유지하고 기존 `Hero`의 이미지 경로를 사용

## 2026-10-14 — Nano Banana 이미지 스튜디오 추가

- 운영자 비밀번호로 보호되는 비공개 `/image-studio` 화면과 Gemini API 이미지 생성 엔드포인트 추가
- 생성 결과 미리보기와 다운로드 제공. 키·비밀번호는 `.env.local`에만 두며 이미지는 자동 저장하지 않음
- 현재 지원 모델은 Nano Banana 2.1 이미지 생성이며, 영상 생성은 범위에서 제외

## 2026-10-14 — 개발 현황 기준으로 작업 지침 갱신

- 실제 서비스 개발을 위한 새 루트 `CLAUDE.md` 생성
- 현재 페이지·기술 구조, 디자인·콘텐츠 기준, 운영 기능의 구현 상태와 검증 원칙 정리

## 2026-10-12 — 서브페이지 고정 인트로 + 메인·인증개요 세부 조정

- 서브페이지 인트로(`SubIntro` + `motion/PinIntro`, `scroll-pin-intro.html` 시안 기준): 흰 배경에 라벨·페이지명·첫 문구 → 스크롤하면 하단 이미지 카드가 전체 화면으로 커지고 문구가 하나씩 교체 → 고정 해제 후 탭·본문. 문구 1개당 화면 높이의 90%만큼 고정
  - 적용: 팔라티노 소개, 인증개요, 인증조직, 주최·주관 2곳, 멤버스 혜택 2곳, 기업멤버 소개, 멤버스 소식. 기존 서브비주얼 + 2단 헤드를 대체
  - 미적용: 멤버스 신청(`/apply`, 헤드카피 없음), 브랜드 상세, 소식 상세
  - 헤더: 페이지 맨 위에 어두운 비주얼이 실제로 있을 때만 밝은 글자로 시작
- 혜택 페이지 2곳(`BenefitPage` + `motion/StickyStack`, `poscoflow_esg_management` 시안 기준): 풀스크린 히어로(라벨 + 페이지명) → 다크 소개(헤드카피 + 혜택 원형 목록, 누르면 해당 혜택으로 이동) → 혜택별 풀스크린 섹션이 차례로 덮이는 스택(유리 카드 + 큰 단어) → 신청 안내. 고정 인트로·하위 페이지 탭은 이 두 페이지에서 뺌
- 서브페이지 인트로 조정: 문구는 이미지가 다 커진 뒤 등장, 상단 타이틀은 55%로 줄어 계속 노출, 문구는 화면 정중앙
- 팔라티노 소개: 인트로 타이틀은 스크롤 시 사라짐, 섹션 탭 삭제, 탄생배경·흐름 헤드 가운데 정렬, 철학은 왼쪽 타이틀 + 오른쪽 목록(`motion/Accordion` showAll: 모두 노출, 오버 시 확대, 큰 번호), 흐름 카드에 서브문구 초안 추가
- 인증개요: 인트로 타이틀 스크롤 시 사라짐·첫 문구와 하위 페이지 탭 삭제, 인증 기준은 흰 배경·본문 폭·화면 높이 맞춤 아코디언, 인증 절차는 배경 이미지 + 반투명 카드 5개(화살표 배지, 아이콘), 인증 주기와 자격은 본문 폭 배너 안에 왼쪽 타이틀 + 카드 4개, 문의 폼 삭제. 섹션 타이틀 3곳은 두 줄 초안 문구
- 서브페이지 섹션 타이틀(`.bigCopy`): 52px·600 → 36px·800
- 인증개요 "인증 기준": 카드 4장 → 다크 가로 아코디언(`PanelAccordion`, 링크 없이 설명만)
- 아코디언 높이: 고정 900px → 화면 높이의 64% (메인 멤버스 혜택 포함)
- 메인: 히어로·sec2 제목 96px → 72px, sec2 확장 후 문구를 오른쪽 블록으로(제목은 왼쪽 유지), 기업회원 섬네일 높이를 화면 높이의 36%로·카드 간격 8px·세로 간격 축소, 주최·주관은 설명 모두 노출 + 오버 시 색만 변경
## 2026-10-12 — 전 페이지를 NOVAREX 시안 레이아웃으로 재구성

사용자 결정: 기존 규칙보다 시안과의 유사도를 우선한다. 내용(문구)은 팔라티노 것을 그대로 쓴다.

- 스타일: 시안 `css/style.css`의 구조·수치를 `app/globals.css` 끝에 "NOVAREX 시안 기준 레이아웃" 블록으로 옮김. 클래스 이름도 시안과 동일. 본문 폭 여백 `--wrap-px` 120px → `clamp(20px,4vw,80px)`
- 메인: sec1 히어로(하단 좌측 큰 타이틀) → sec2 이미지 확장(pin) → sec3 기업회원(세로 긴 카드 캐러셀) → sec4 멤버스 혜택(다크 가로 아코디언) → sec5 주최·주관(탭 + 배경 전환) → sec6 인증 기준(이미지 + 4개 링크) → sec7 철학(왼쪽 고정 타이틀 + 리스트) → sec8 신청 링크 카드 2개
  - sec5~7은 기획서 메인 명세에 없는 섹션. 서브페이지에 있던 문구를 그대로 가져와 채움. 기존 메인 하단의 문의 폼(`CtaBand`)은 메인에서 제외
- 서브페이지 공통: 서브비주얼(560px, 좌하단 경로 + 큰 제목) → 탭(`SubTab`, 헤더 아래 고정) → 섹션(`SubSec`: 왼쪽 라벨 · 오른쪽 큰 카피, 흰색/회색 교차)
  - 탭은 하위 페이지가 2개 이상이면 하위 페이지, 팔라티노 소개는 페이지 안 섹션(스크롤 위치에 따라 표시)
  - 카드(`cardGrid`/`card`), 박스(`infoBox`), 표(`specTable`), 절차(`processList`), 필터 버튼(`filterBtns`)으로 각 페이지 내용 재배치
- 신규 컴포넌트: `SubSec`, `SubTab`, `motion/PanelAccordion`, `motion/BgTabs`. `Hero`·`SubVisual`·`SubPageHeader`·`Footer`·`CtaBand`·`PartnerContactBand`·`CycleInfographic`·`MembersFilter`·`MembersCarousel` 재작성
- 빠진 것: 인증 절차 단계별 원형 이미지·배경 이미지, 혜택 페이지의 좌우 교차 레이아웃
- 예외: 기업멤버 소개(`/members/intro`)의 목록 영역은 기존 레이아웃 유지 — 좌측 업종 사이드바, 연도 탭, 정렬, 3열 브랜드 카드 (`MembersFilter`·`page.js`를 이전 상태로 되돌림)
- 수정: 소식 상세(`/members/news/[slug]`)가 404이던 문제(`params`를 `await`하지 않음) 수정
- 지침: `CLAUDE.md` 5번에 "시안 우선" 명시, `.claude/rules/motion.md`에 새 모션 컴포넌트 추가

## 2026-10-12 — 컬러·폰트 전면 교체 + GNB 재구성 (NOVAREX 시안 기준)

- 컬러: 네이비·아이보리·골드 → 화이트·잉크 블랙·포인트 블루(`#2F6BFF`). 토큰 이름은 그대로 두고 `:root` 값만 교체해 전 페이지에 반영
- 폰트: Pretendard → SUIT(한글) + Inter(영문·숫자, `--en`). `app/layout.js`의 폰트 링크 교체
- GNB: 전체 폭 메가 드롭다운 → 메뉴별 드롭다운(하위 메뉴 2개 이상인 메뉴만). 스크롤·hover 시 흰 배경, 아래로 스크롤하면 숨고 위로 스크롤하면 다시 나타남. 헤더 높이 84px → 72px, 로고·메뉴를 본문 폭에 맞춤
- 전체메뉴: 우측 점 9개 버튼 → 다크 사이트맵 오버레이(4열, Esc로 닫기). 기존 `MENU` 버튼·아코디언 메뉴 대체
- 시안의 언어(KO) 버튼은 기획서에 없어 넣지 않음
- 지침 갱신: `CLAUDE.md` 5번, `.claude/rules/css.md`, `.claude/rules/motion.md`를 새 톤·헤더 동작에 맞게 수정

## 2026-10-12 — 메인 페이지: 와이드 레이아웃·pin 확장 (NOVAREX 시안의 레이아웃·움직임 참고)

- 토큰: `--t-display` 최대 80px → 88px, `--sec-v-lg: 200px`(메인 섹션 상하 여백) 추가. 컬러·폰트·각진 모서리는 기존 규칙 유지
- 히어로: 가운데 정렬 → 하단 좌측 정렬, SCROLL 표시는 우측 하단으로 이동 (문구·버튼 동일)
- `PinExpand` 신규(`app/components/motion/`): 화면 고정 상태에서 오른쪽 작은 창이 전체 화면으로 열리고 문구 등장. "팔라티노 멤버스란?" + 대표 비주얼 밴드를 이 섹션 하나로 합침 (문구 동일)
- `.sec-head.split` 신규: 왼쪽 제목 · 오른쪽 설명 2단 헤드. 기업회원·멤버스 혜택 섹션에 적용
- 기업회원 캐러셀 카드 hover 시 이미지 12px 떠오름
- 이미지: `main/03_brand-band` 권장 비율 16:4 → 16:9 (1920×1080). README·샘플 스크립트 값만 수정, 샘플 이미지 재생성은 하지 않음

## 2026-10-12 — 디자인·인터랙션 단계 시작 (브랜치 `design-interaction`)

### 지침
- `CLAUDE.md` v2: 와이어프레임 단계 → 디자인·인터랙션 단계로 전환 (컬러·이미지·애니메이션 허용)
- `.claude/rules/` (css·motion·images·content), `.claude/skills/` (new-section·add-motion·add-image), `.claude/agents/` (design-reviewer·content-checker) 추가

### 공통 기반
- 컬러 토큰: 딥 네이비 `#0F1D30` · 아이보리 `#F6F1E7` · 샴페인 골드 `#B89D6E`. 기존 토큰 이름은 유지하고 값만 교체, 하드코딩 색상 전부 토큰으로 치환
- 모션: `gsap`, `lenis` 설치. `SmoothScroll`(Lenis), `Reveal`·`ScrollZoom`을 GSAP ScrollTrigger 기반으로 재작성(사용법 동일), `SplitLines` 신규. 동작 줄이기 설정 시 모두 꺼짐
- 이미지: `Media` 컴포넌트 신규 — `public/images/{경로}.jpg`(히어로는 `.mp4` 우선)를 불러오고, 파일이 없으면 회색 박스 + 라벨. 전 페이지의 회색 박스(.ph) 56곳을 `Media`로 교체
- 예시 이미지: `scripts/sample-images.py`로 SAMPLE 표시 이미지 56장 생성, `public/images/README.md`에 파일명·용도·권장 크기 표

### 헤더·히어로·푸터
- 헤더: 맨 위 투명(어두운 비주얼 위에서는 밝은 글자) → 스크롤 시 네이비. GNB hover 시 전체 폭 메가 드롭다운 + 배경 딤, 활성 메뉴 골드 밑줄
- 메인 히어로(`Hero`): 풀스크린 이미지/영상, 배경 줌아웃 → 헤드라인 줄 단위 등장 → 서브·버튼 순차 등장, 스크롤 시 배경 패럴랙스·문구 흐려짐, SCROLL 표시
- 서브비주얼: 이미지 + 네이비 오버레이, 제목 줄 등장
- 푸터: 네이비 + 골드 헤어라인, 브랜드명 확대

## 2026-10-07

### Claude Design용 페이지별 프롬프트 문서 추가
- `docs/claude-design-prompts.md` 신규: 공통 디자인 시스템(딥 네이비 & 아이보리 · Pretendard · 스톡 이미지) + 13개 화면별 프롬프트
- 각 프롬프트는 현재 코드의 섹션 순서·문구를 그대로 반영, 미확정 항목은 [확정 필요] 처리
- 코드 변경 없음

---

## 2026-09-30 (세션 16)

### 인증절차 섹션 풀블리드 이미지 배경 처리

- `certification/overview/page.js`: 인증절차 섹션을 `section-fullbg`로 변경, `.section-fullbg-ph` div로 풀블리드 이미지 자리 추가
- `globals.css`: `.section-dark` 제거 → `.section-fullbg` + `.section-fullbg-ph` 규칙으로 대체
  - `.section-fullbg-ph`: `position:absolute; inset:0` 풀커버 이미지 플레이스홀더, 좌하단에 이미지 라벨 표기
  - `.wrap`: `position:relative; z-index:1`로 콘텐츠가 배경 위에 오버레이
  - 하위 텍스트·이미지 카드·화살표 모두 on-dark 컬러 유지

---

## 2026-09-30 (세션 15)

### 인증 기준 — 세로 리스트 아코디언 + 서브문구 초기 노출

- `certification/overview/page.js`: 가로 패널 구조를 세로 리스트로 전면 재설계
  - 4개 행(`.criteria-row`): 좌측 텍스트(번호 + 타이틀 + 설명) / 우측 이미지 플레이스홀더(460px)
  - 호버 시 행 높이 160px → 260px 확장(transition 0.55s), 설명 텍스트 페이드인+슬라이드업
  - 우측 `.ph` 이미지 scale(1.05) 줌인(transition 0.6s)
- `globals.css`: `.target-accordion` 전체 제거 → `.criteria-list/.criteria-row/.criteria-copy/.criteria-img` 추가
- `SubPageHeader.js`: `visible` 초기값 `false` → `true`로 변경해 서브문구 페이지 로드 즉시 표시

---

## 2026-09-30 (세션 14)

### 인증 기준 섹션 — 가로 아코디언 전환 (임시, 세션 15에서 교체)

- `certification/overview/page.js`: 기준 그리드 className을 `target-grid` → `target-accordion`으로 변경
- `globals.css`: `.target-accordion` + `.target-card` 플렉스 아코디언 레이아웃 추가
- `.target-grid`는 하단 인증 주기 섹션용으로 유지

---

## 2026-09-30 (세션 13)

### 서브배너 ScrollZoom 적용

- `SubPageHeader.js`: 서브배너 `.ph`를 `<ScrollZoom className="ph" maxScale={1.15} />`로 교체
- 서브페이지 진입 시 서브배너가 scale(1.15)에서 시작, 스크롤하면서 scale(1.0)으로 자연스럽게 줄어드는 줌인 효과
- 기존 CSS 픽스(`.ph:has(> div[style*="will-change"])`)로 배경색이 scale되는 inner div에 정상 적용됨

---

## 2026-09-30 (세션 12)

### 서브페이지 Reveal 전체 적용 + split 이미지 ScrollZoom

#### Reveal 추가 (기존에 없던 섹션)
- `about/intro`: 탄생배경·철학·신뢰 흐름 3개 섹션 전체
- `benefit/corporate`: CTA 섹션
- `benefit/individual`: CTA 섹션
- `partners/premium-institute`: 기관소개·주요특징·주요활동 3개 섹션

#### split `.ph` 이미지 영역 → ScrollZoom 적용
- `about/intro`: 탄생배경 섹션 좌측 이미지 컬럼
- `partners/topbrand`: 기관소개 섹션 좌측 이미지 컬럼
- `partners/premium-institute`: 기관소개 섹션 좌측 이미지 컬럼
- 스크롤에 따라 scale(1.08)→scale(1.0)으로 서서히 당겨지는 효과
- 와이드 이미지 밴드(홈)와 동일한 ScrollZoom 방식으로 통일

---

## 2026-09-30 (세션 11)

### 스크롤 인터랙션 — 요소 나타남 + 이미지 줌

#### ScrollZoom 컴포넌트 신규 (`app/components/ScrollZoom.js`)
- 스크롤에 따라 이미지가 scale(1.08) → scale(1.0)으로 서서히 줄어드는 줌 효과
- `overflow:hidden` + `will-change:transform`으로 성능 처리
- 홈 페이지 이미지 밴드(`.wide-img-band`)에 적용

#### Reveal 개선
- easing: `ease` → `cubic-bezier(0.22,1,0.36,1)` (자연스러운 감속)
- 이동거리: `translateY(28px)` → `translateY(48px)` (더 입체감 있는 등장)
- 지속시간: `0.7s` → `0.9s`
- 홈 페이지 전체 섹션(팔라티노 소개 문구, 기업회원 카드, 혜택 섹션)에 Reveal 적용

#### 서브비주얼 배경 줌인 (CSS)
- 서브페이지 진입 시 `.sub-visual .frame`이 scale(1.07) → scale(1.0)으로 자연스럽게 확대 정착
- `@keyframes subFrameZoom`, 1.8s cubic-bezier(0.22,1,0.36,1)

---

## 2026-09-30 (세션 10)

### 홈 메인 페이지 — 스티키 스태킹 스크롤 인터랙션 적용
- 모든 섹션에 `position:sticky; top:0` 적용, z-index 순차 증가(1→6)
- 배경색 교차: 히어로(어두운 bg) → 흰색 → 회색(#f2f2f2) → 흰색 → 회색 → CTA(반투명 rgba)
- 스크롤 시 뒤 섹션이 앞 섹션 위로 올라오는 레이어드 효과

### 전역 폰트 최소값 15px 적용
- globals.css에서 11/12/13/14px 값 전부 15px로 일괄 변경

### SubPageHeader 타이틀 통일
- 모든 서브페이지 타이틀 `--t-h1` (clamp 48~72px), weight 700, letter-spacing -.02em으로 통일

### 혜택 페이지 타이틀 재작성
- `/benefit/corporate`: "팔라티노 선정이 브랜드를 / 사업 기회로 만듭니다." (2줄, 서브문구 없음)
- `/benefit/individual`: "팔라티노가 검증한 브랜드만 / 경험하는 자격입니다." (2줄, 서브문구 없음)

### 서브문구 행간·간격 조정
- `.subtitle` line-height 1.2, `.subtitle + .subtitle` margin-top 8px
- `/certification/overview` 서브문구 4줄 분리
- `/partners/topbrand` 서브문구 3줄 분리

### split 섹션 본문 폰트 통일
- `.split .copy p` → font-size 22px, line-height 1.9 (전체 페이지 일괄 적용)
- `/partners/premium-institute` h2 2줄 처리
- `/about/intro` 설명 문구 동일 스타일 적용

### benefit-sec 하단 간격 120px
- `.benefit-sec` padding-bottom 120px 추가 (이전: 80px)

---

## 2026-09-30 (세션 9)

### /certification/organization 인증조직 페이지 개선
- SubPageHeader 타이틀 좌측 정렬 (centered 제거)
- 조직도 `.org2-box` 보더 박스로 감싸기 (1px 라인, 패딩 60px 80px)
- "조직별 역할" 섹션 → `.role-box` 회색 배경 박스 + 반투명 카드 패턴 적용
  - 회색 배경 박스(이미지 자리, 16:7 비율) 안에 eyebrow/타이틀 가운데 정렬
  - 각 역할 카드: rgba(255,255,255,0.82) 배경 + backdrop-filter:blur(2px)
  - 플레이스홀더 라벨 "[이미지] 역할 배경 비주얼 · 16:7" 우하단 표시

### /members/news 뉴스 목록 페이지 재설계 (hanvit-ind.com 참고)
- 상단 커스텀 헤더: 영문 eyebrow "News" + 한글 대형 타이틀(h1)
- 탭 칩 삭제, 총 N건 + 검색창 메타 로우로 대체
- 목록 항목: 번호 | 제목 | 날짜 grid 구조
- 하단 페이지네이션 추가 (PER_PAGE=3)

### /members/intro 기업멤버 소개 페이지 페이징 추가
- PER_PAGE=15 (3열 5행), 페이지 변경 시 상단 초기화 없음
- 연도탭·업종 필터·정렬 변경 시 페이지 1로 리셋

### /apply 문의하기 페이지 전면 재설계 (hanvit-ind.com 참고)
- SubPageHeader 제거, SubVisual → 탭 바로 시작
- 탭별: 혜택 대표 타이틀(h1급 헤드라인 + lead) → 절차 박스 → 문의 폼 순서
- 절차: 회색 배경 박스(이미지 자리, aspect-ratio 16:5) 안에 타이틀 + 반투명 스텝 카드
- 폼: 개인정보 동의(접기/펼치기 + 수집항목 표) + label좌/input우 테이블형
- 폼 타이틀·절차 타이틀 가운데 정렬

---

## 2026-09-30 (세션 8)

### partners/topbrand 전면 개편
- subtitle → "탑브랜드 기업 대표들의 모임이자 팔라티노 멤버스 프로젝트의 주최 조직입니다."
- 기관소개 h2 → "기업 대표들이 함께 만드는 K브랜드 네트워크"
- 본문: K브랜드 결집·경영 교류·코마케팅 중심으로 재구성
- "개인멤버스" 2곳 → "클럽 회원"
- 신규 섹션 "팔라티노 인증과의 연계" 추가 — 선정 기업이 협회 회원사가 됨을 설명

---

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
