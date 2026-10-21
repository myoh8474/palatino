// 모션 공통 설정 — 속도·이징을 바꾸려면 이 파일만 고친다.
export const MOTION = {
  ease: "power3.out",
  easeInOut: "power2.inOut",
  duration: 1.1, // 기본 등장 시간(초)
  distance: 48, // Reveal 이동 거리(px)
  stagger: 0.12, // 순차 등장 간격(초)
  start: "top 85%", // 화면 아래 15% 지점에 닿으면 시작
};

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// 휴대폰 폭 — globals.css 반응형 구역의 (max-width:767px)와 같은 값 (2026-10-21)
export const COMPACT_QUERY = "(max-width: 767px)";
export function isCompactScreen() {
  return typeof window !== "undefined" && window.matchMedia(COMPACT_QUERY).matches;
}

// 화면 고정(pin)·스냅처럼 큰 화면 전제의 모션을 끌지: 동작 줄이기 설정이거나 휴대폰 폭이면 끈다.
// 끄면 각 컴포넌트는 동작 줄이기와 같은 정지 상태(위에서 아래로 나열)로 보인다 — CSS도 같은 조건을 함께 쓴다.
// 처음 불러올 때의 폭으로 정해진다 (창 크기를 바꿔 기준을 넘나들면 새로고침해야 바뀐다).
export function staticMotion() {
  return prefersReducedMotion() || isCompactScreen();
}
