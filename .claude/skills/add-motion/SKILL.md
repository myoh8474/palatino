---
name: add-motion
description: 특정 섹션이나 요소에 스크롤·hover 인터랙션을 추가하거나 새 모션 컴포넌트를 만들 때 사용.
---

# 모션 추가 절차

인자: 대상과 원하는 움직임 묘사 (예: `/add-motion 인증개요 절차 카드가 순서대로 올라오게`)

1. 대상 요소와 현재 감싸고 있는 모션 컴포넌트를 확인한다.
2. 기존 컴포넌트(`Reveal`, `SplitLines`, `ScrollZoom`)의 속성만으로 되는지 먼저 본다.
3. 새 유형이 필요하면 2~3안을 제안하고 기다린다. 각 안: 움직임 묘사, 트리거(진입 / 스크롤 연동 / hover), 길이·지연·이동 거리.
4. 선택된 안을 `app/components/motion/`의 새 컴포넌트로 구현한다. 페이지 파일에 gsap 코드를 직접 쓰지 않는다.
   - 공통 이징·길이는 `motion/config.js`에서 가져온다.
   - `prefers-reduced-motion`이면 최종 상태로 보여준다. 언마운트 시 `ctx.revert()`.
5. 한 화면에서 동시에 움직이는 요소가 많지 않은지 점검한다.
6. 새 컴포넌트를 만들었다면 `.claude/rules/motion.md` 목록에 한 줄 추가를 제안한다. changelog 기록.
