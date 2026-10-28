---
paths:
  - "app/**/*.css"
---
# CSS 규칙

- 컬러·폰트·크기·여백·모션 속도는 `app/globals.css` 맨 위 `:root` 토큰으로 정의하고, 나머지에서는 변수만 쓴다. 새 hex·rgba 값을 직접 쓰지 않는다.
- 컬러 토큰(2026-10-16 값 교체, 이름은 그대로): 다크(`--navy` = 초콜릿 브라운), 크림(`--ivory`, `--bg-alt`), 흰 배경(`--bg`), 포인트 브론즈 골드(`--accent`, 어두운 바탕에서는 `--accent-light`), 보조 토프(`--accent-2`), 텍스트(`--text`, `--text-muted`, `--on-dark`, `--on-dark-muted`), 선(`--line`, `--line-dark`).
- 포인트 골드(`--accent`)는 작은 라벨·hover·가는 선에만. 넓은 면을 칠하지 않는다. 어두운 바탕(초콜릿 브라운·이미지) 위 작은 글씨에는 `--accent-light`.
- 폰트: 한글 SUIT(`--sans`), 영문·숫자 Inter(`--en`), 영문 큰 제목·영문 라벨·장식 영문 Cormorant Garamond(`--en-serif`). 한글에는 세리프를 쓰지 않는다.
- 그라데이션은 이미지·영상 위 텍스트 가독성을 위한 다크 오버레이(`--veil`)에만.
- `box-shadow`, `border-radius`, 촘촘한 카드 나열 금지. 모서리는 모두 직각(2026-10-14 전체 라운드 제거). 원형 요소(`border-radius:50%` — 아이콘 버튼·배지·아바타·조직도 원)만 예외. 모션의 `clip-path: inset(... round Npx)`도 `round 0px`. GNB 드롭다운은 `--shadow-pop` 사용(`--radius-pop`은 0)
- 타입 스케일 토큰(2026-10-15 정리, 값은 1920/1440px): `--t-h1` 대제목 60/45(히어로·인트로·상세 제목), `--t-h2` 섹션 제목 42/32(굵기 800), `--t-h3` 항목 제목 26/22(700), `--t-lead` 리드 22/18, `--t-body` 본문 17, `--t-caption` 메타·버튼·폼 14, `--t-eyebrow` 섹션 위 라벨 14(600, 포인트 골드), `--t-nav` GNB 대메뉴 16(2026-10-21 추가, GNB 전용). `--t-display`는 장식용 큰 글자 전용. 이 밖의 글자 크기를 새로 만들지 않는다. 예외: 서브문구(메인 히어로·서브페이지 인트로·혜택 히어로)는 PC 토큰 + 8px, 태블릿·휴대폰 토큰 + 2px(2026-10-28 사용자 요청).
- 행간: 헤드라인 1.35~1.5(2026-10-27 가독성 지적으로 1.15~1.25에서 넓힘 — globals.css "제목 행간 넓힘" 구역), 본문 1.7 전후. 한글은 `word-break:keep-all`.
- 버튼(2026-10-28 통일): 배경 채움 없이 1px 라인만. 밝은 바탕은 `--text` 선, 어두운 바탕은 `--on-dark` 선, hover·선택 상태는 골드(`--accent` / 어두운 바탕 `--accent-light`). globals.css "버튼 통일" 구역. 단, 글자가 "자세히 보기"뿐인 링크 버튼(.moreBtn.is-plain)은 박스 없이 글자 + 화살표만.
- 텍스트 대비는 WCAG 4.5:1 이상.
- 반응형(2026-10-21 시작): 기준은 태블릿 `(max-width:1024px)`, 휴대폰 `(max-width:767px)` 두 개만 쓴다. 반응형 규칙은 `app/globals.css` 맨 끝 "반응형" 구역에 모으고, 먼저 `:root` 토큰(여백·글자·헤더 높이)을 다시 정의해 해결한 뒤 남는 것만 개별 규칙으로 덮어쓴다. 다른 폭의 미디어쿼리를 새로 만들지 않는다. `prefers-reduced-motion`은 예외.
- 휴대폰 폭에서는 화면 고정(pin)·스냅 모션을 끈다(`motion/config.js`의 `staticMotion()`). 고정형 컴포넌트의 정지 상태 CSS는 `@media (prefers-reduced-motion: reduce), (max-width:767px)`로 함께 쓴다.
