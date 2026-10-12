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
