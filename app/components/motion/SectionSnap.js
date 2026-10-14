"use client";
// 섹션 스냅: 섹션 경계 근처에서 스크롤을 멈추면 가까운 섹션 맨 위로 자석처럼 붙는다 (Lenis snap, 근접형).
// <SectionSnap>{섹션들}</SectionSnap> — 감싼 요소의 바로 아래 자식 하나하나를 섹션으로 본다.
// 화면보다 긴 섹션(고정 모션 구간 포함)은 안쪽을 지나는 동안 스냅을 멈추고, 섹션 끝이 화면 아래에 맞는 위치에도 붙는다.
// 동작 줄이기 설정이면 Lenis가 없으므로 스냅도 걸리지 않는다.
import Snap from "lenis/snap";
import { useEffect, useRef } from "react";
import { getLenis } from "./SmoothScroll";
import { ScrollTrigger } from "./gsap";
import { prefersReducedMotion } from "./config";

const SNAP = { type: "proximity", distanceThreshold: "35%", duration: 0.9, debounce: 300 };
const TALL = 1.05; // 화면 높이의 1.05배를 넘으면 긴 섹션

export default function SectionSnap({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let snap = null;
    let lenis = null;
    let removers = [];
    let freeZones = []; // [시작, 끝] — 이 구간 안에서는 스냅하지 않는다
    let rafId = 0;
    let offScroll = null;

    const compute = () => {
      if (!snap || !rootRef.current) return;
      removers.forEach((remove) => remove());
      removers = [];
      freeZones = [];
      const vh = window.innerHeight;
      const points = new Set([0, Math.round(lenis.limit)]);
      for (const el of rootRef.current.children) {
        const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
        const height = el.offsetHeight;
        points.add(top);
        if (height > vh * TALL) {
          const end = top + height - vh;
          points.add(end);
          freeZones.push([top + 2, end - 2]);
        }
      }
      points.forEach((value) => removers.push(snap.add(value)));
      onScroll({ scroll: window.scrollY });
    };

    const onScroll = ({ scroll }) => {
      if (!snap) return;
      const free = freeZones.some(([a, b]) => scroll > a && scroll < b);
      if (free && !snap.isStopped) snap.stop();
      else if (!free && snap.isStopped) snap.start();
    };

    // Lenis는 layout의 SmoothScroll이 만든다. 아직 없으면 다음 프레임에 다시 확인한다.
    const init = () => {
      lenis = getLenis();
      if (!lenis) {
        rafId = requestAnimationFrame(init);
        return;
      }
      snap = new Snap(lenis, SNAP);
      offScroll = lenis.on("scroll", onScroll);
      ScrollTrigger.addEventListener("refresh", compute); // 고정 구간(pin) 길이가 바뀌면 다시 계산
      compute();
    };
    const timer = setTimeout(init, 0);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      ScrollTrigger.removeEventListener("refresh", compute);
      offScroll?.();
      removers.forEach((remove) => remove());
      snap?.destroy();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
