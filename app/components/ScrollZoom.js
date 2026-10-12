"use client";
import { useEffect, useRef } from "react";

export default function ScrollZoom({ children, className = "", style = {}, maxScale = 1.08 }) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const tick = () => {
      const { top, height } = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - top) / (vh + height)));
      inner.style.transform = `scale(${maxScale - (maxScale - 1) * progress})`;
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    return () => window.removeEventListener("scroll", tick);
  }, [maxScale]);

  return (
    <div ref={wrapRef} className={className} style={{ overflow: "hidden", ...style }}>
      <div ref={innerRef} style={{ willChange: "transform", width: "100%", height: "100%" }}>
        {children}
      </div>
    </div>
  );
}
