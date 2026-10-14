---
paths:
  - "app/**/*.css"
---
# CSS 규칙

- 컬러·폰트·크기·여백·모션 속도는 `app/globals.css` 맨 위 `:root` 토큰으로 정의하고, 나머지에서는 변수만 쓴다. 새 hex·rgba 값을 직접 쓰지 않는다.
- 컬러 토큰(2026-10-12 값 교체, 이름은 그대로): 다크(`--navy` = 잉크 블랙), 라이트 그레이(`--ivory`, `--bg-alt`), 흰 배경(`--bg`), 포인트 블루(`--accent`), 텍스트(`--text`, `--text-muted`, `--on-dark`, `--on-dark-muted`), 선(`--line`, `--line-dark`).
- 포인트 블루(`--accent`)는 작은 라벨·hover·가는 선에만. 넓은 면을 칠하지 않는다.
- 폰트: 한글 SUIT(`--sans`), 영문·숫자 Inter(`--en`).
- 그라데이션은 이미지·영상 위 텍스트 가독성을 위한 다크 오버레이(`--veil`)에만.
- `box-shadow`, `border-radius`, 촘촘한 카드 나열 금지. 모서리는 모두 직각(2026-10-14 전체 라운드 제거). 원형 요소(`border-radius:50%` — 아이콘 버튼·배지·아바타·조직도 원)만 예외. 모션의 `clip-path: inset(... round Npx)`도 `round 0px`. GNB 드롭다운은 `--shadow-pop` 사용(`--radius-pop`은 0)
- 타입 스케일 토큰: `--t-display`, `--t-h1`, `--t-h2`, `--t-h3`, `--t-lead`, `--t-body`, `--t-caption`. 이 밖의 글자 크기를 새로 만들지 않는다.
- 행간: 헤드라인 1.15~1.25, 본문 1.7 전후. 한글은 `word-break:keep-all`.
- 텍스트 대비는 WCAG 4.5:1 이상.
- 새 미디어쿼리는 쓰지 않는다(모바일 미확정). `prefers-reduced-motion`은 예외.
