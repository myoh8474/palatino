"use client";
// gsap + ScrollTrigger를 한 곳에서 등록해 모든 모션 컴포넌트가 같이 쓴다.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// 서버 렌더링 중에는 useEffect, 브라우저에서는 그리기 전에 실행되는 useLayoutEffect
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export { gsap, ScrollTrigger };
