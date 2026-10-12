---
paths:
  - "app/**/*.css"
---
# CSS 규칙

- 컬러·폰트·크기·여백·모션 속도는 `app/globals.css` 맨 위 `:root` 토큰으로 정의하고, 나머지에서는 변수만 쓴다. 새 hex·rgba 값을 직접 쓰지 않는다.
- 컬러 토큰: 네이비(`--navy`), 아이보리(`--ivory`, `--bg`, `--bg-alt`), 골드(`--accent`), 텍스트(`--text`, `--text-muted`, `--on-dark`, `--on-dark-muted`), 선(`--line`, `--line-dark`).
- 골드(`--accent`)는 가는 선·작은 영문 라벨에만. 면을 칠하지 않는다.
- 그라데이션은 이미지·영상 위 텍스트 가독성을 위한 네이비 오버레이(`--veil`)에만.
- `box-shadow`, `border-radius`, 촘촘한 카드 나열 금지. (예외: 기존 서브비주얼 탭은 디자인 단계에서 정리 예정)
- 타입 스케일 토큰: `--t-display`, `--t-h1`, `--t-h2`, `--t-h3`, `--t-lead`, `--t-body`, `--t-caption`. 이 밖의 글자 크기를 새로 만들지 않는다.
- 행간: 헤드라인 1.15~1.25, 본문 1.7 전후. 한글은 `word-break:keep-all`.
- 텍스트 대비는 WCAG 4.5:1 이상.
- 새 미디어쿼리는 쓰지 않는다(모바일 미확정). `prefers-reduced-motion`은 예외.
