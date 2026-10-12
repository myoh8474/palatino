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
- 새 유형이 필요하면 `app/components/motion/`에 컴포넌트를 추가한다. 공통 설정(이징·길이)은 `app/components/motion/config.js`.
- gsap은 클라이언트 컴포넌트에서 `gsap.context()`로 만들고 언마운트 시 `revert()`한다.
- 절제: 한 화면에서 동시에 움직이는 요소는 적게. 회전·튕김·과한 패럴랙스 금지.
- `prefers-reduced-motion: reduce`이면 모든 모션을 끄고 최종 상태로 보여준다.
- 헤더: 맨 위에서는 투명, 스크롤하면 네이비 배경. GNB hover 시 전체 폭 메가 드롭다운. 메뉴 데이터는 `app/config/nav.js`에서만 읽는다.
