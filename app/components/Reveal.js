"use client";
// 스크롤 진입 시 아래에서 올라오며 나타남.
// <Reveal>…</Reveal>          → 묶음 전체가 한 번에
// <Reveal stagger>…</Reveal>  → 직계 자식이 순서대로
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./motion/gsap";
import { MOTION, prefersReducedMotion } from "./motion/config";

export default function Reveal({ children, className = "", stagger = false, delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const targets = stagger ? Array.from(el.children) : el;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: MOTION.distance },
        {
          autoAlpha: 1,
          y: 0,
          duration: MOTION.duration,
          ease: MOTION.ease,
          delay,
          stagger: stagger ? MOTION.stagger : 0,
          scrollTrigger: { trigger: el, start: MOTION.start, once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [stagger, delay]);

  return (
    <Tag ref={ref} className={`reveal${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
