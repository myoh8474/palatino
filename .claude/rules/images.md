---
paths:
  - "public/images/**"
  - "app/**/*.js"
---
# 이미지·영상 규칙 — 파일만 바꾸면 반영되는 구조

- 이미지·영상 자리는 반드시 `Media` 컴포넌트(`app/components/Media.js`)로 만든다. `<img>`나 `backgroundImage`를 직접 쓰지 않는다.
- 파일은 `public/images/` 아래 고정 이름으로 둔다: `{페이지}/{섹션번호}_{용도}.jpg`
  - 예: `public/images/main/01_hero.jpg` → `<Media src="main/01_hero" ... />`
  - 영상은 같은 이름의 `.mp4` + `video` 속성. 영상이 없으면 같은 이름의 `.jpg`를 보여준다.
- 같은 이름으로 덮어쓰면 코드 수정 없이 반영되어야 한다. 파일이 없으면 회색 박스 + `[이미지] 용도 · 비율` 라벨이 보인다.
- `label`, `ratio` 속성을 반드시 단다. 비율은 레이아웃 의도대로.
- 참고 사이트의 이미지·영상은 쓰지 않는다. 예시 이미지는 "SAMPLE" 표시가 있는 자체 생성 이미지 또는 출처 표기 가능한 무료 이미지만.
- `public/images/README.md` 표(파일명 · 용도 · 비율 · 권장 크기)를 이미지 자리 추가·삭제 때 함께 갱신한다.
