"use client";
// 헤드라인을 줄 단위로 마스크 안에서 밀어 올리며 등장시킨다.
// <SplitLines as="h1" lines={["첫 줄", "둘째 줄"]} />
// onLoad: true면 페이지 로드 직후, false면 스크롤 진입 시
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./motion/gsap";
import { MOTION, prefersReducedMotion } from "./motion/config";

export default function SplitLines({ lines, as: Tag = "div", className = "", onLoad = false, delay = 0 }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".split-line-inner"),
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.2,
          ease: "power4.out",
          stagger: MOTION.stagger * 1.5,
          delay,
          scrollTrigger: onLoad ? undefined : { trigger: el, start: MOTION.start, once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [onLoad, delay]);

  return (
    <Tag ref={ref} className={`split-lines${className ? ` ${className}` : ""}`}>
      {lines.map((line, i) => (
        <span className="split-line" key={i}>
          <span className="split-line-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
