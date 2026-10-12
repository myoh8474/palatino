"use client";
// 스크롤 진행에 따라 안쪽 요소가 maxScale → 1로 줄어드는 효과 (스크롤과 연동).
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./motion/gsap";
import { prefersReducedMotion } from "./motion/config";

export default function ScrollZoom({ children, className = "", style = {}, maxScale = 1.08 }) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useIsoLayoutEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { scale: maxScale },
        { scale: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true } }
      );
    }, wrap);
    return () => ctx.revert();
  }, [maxScale]);

  return (
    <div ref={wrapRef} className={`scroll-zoom ${className}`} style={{ overflow: "hidden", ...style }}>
      <div ref={innerRef} className="scroll-zoom-inner">
        {children}
      </div>
    </div>
  );
}
