---
paths:
  - "app/components/**/*.js"
  - "app/**/page.js"
  - "app/layout.js"
---
# 인터랙션 규칙

- 라이브러리: `gsap`(+ `gsap/ScrollTrigger`), `lenis`. 추가가 필요하면 먼저 묻는다.
- 모션은 재사용 컴포넌트로만 만든다. 페이지 파일에 gsap 코드를 직접 쓰지 않는다.
  - `Reveal` — 스크롤 진입 시 아래에서 올라오며 나타남. `stagger` 속성이면 자식이 순차 등장
  - `SplitLines` — 헤드라인을 줄 단위로 마스크 안에서 밀어 올림
  - `ScrollZoom` — 스크롤 진행에 따라 이미지가 확대 상태에서 원래 크기로
  - `SmoothScroll` — Lenis 부드러운 스크롤 (layout에 한 번만)
  - `motion/PinExpand` — 화면 고정 상태에서 제목 아래의 작은 창이 전체 화면으로 열리고(이미지 먼저), 이어서 제목 아래 가운데에 설명 문구 등장 (스크롤 연동)
  - `motion/PinIntro` — 서브페이지 인트로: 화면 고정 상태에서 하단의 작은 이미지 카드가 전체 화면으로 커지고 문구가 하나씩 교체 (`SubIntro`가 사용)
  - `motion/StickyStack` — 섹션 스택: 각 섹션이 화면에 고정되고 다음 섹션이 올라오며 덮음, 큰 단어가 스크롤에 따라 이동 (혜택 페이지 `BenefitPage`가 사용)
  - `motion/Accordion` — 세로 목록: 오버 시 설명 펼침, `showAll`이면 모두 노출하고 오버한 항목만 확대
  - `motion/PanelAccordion` — 가로 아코디언: hover한 패널이 넓어지며 배경·설명 등장
  - `motion/BgTabs` — 풀스크린 목록: 설명은 모두 노출, hover한 항목만 밝아지고 배경이 서서히 바뀜
  - `motion/SectionSnap` — 섹션 스냅(근접형, `lenis/snap`): 섹션 경계 근처에서 멈추면 섹션 맨 위로 붙음. 화면보다 긴 섹션·고정 구간 안에서는 멈춤. 메인 페이지만 사용
- 새 유형이 필요하면 `app/components/motion/`에 컴포넌트를 추가한다. 공통 설정(이징·길이)은 `app/components/motion/config.js`.
- gsap은 클라이언트 컴포넌트에서 `gsap.context()`로 만들고 언마운트 시 `revert()`한다.
- 절제: 한 화면에서 동시에 움직이는 요소는 적게. 회전·튕김·과한 패럴랙스 금지.
- `prefers-reduced-motion: reduce`이면 모든 모션을 끄고 최종 상태로 보여준다.
- 헤더: 맨 위에서는 투명, 스크롤하거나 GNB에 마우스를 올리면 흰 배경. 메인에서는 아래로 스크롤하면 숨고 위로 스크롤하면 다시 나타난다(서브페이지는 탭이 헤더 아래에 붙어 있어 숨기지 않음). GNB hover 시 메뉴별 드롭다운(하위 메뉴 2개 이상), 우측 버튼으로 전체메뉴 오버레이. 메뉴 데이터는 `app/config/nav.js`에서만 읽는다.
