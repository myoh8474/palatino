"use client";
// 화면이 고정된 채 오른쪽의 작은 창이 전체 화면으로 열리고, 그 위에 문구가 나타난다 (스크롤 연동).
// <PinExpand title="제목" media={<Media … />}>문구</PinExpand>
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { MOTION, prefersReducedMotion } from "./config";

const WINDOW = "inset(32% 12% 32% 60% round 16px)"; // 시작 창: 폭 28% · 높이 36%, 화면 오른쪽, 둥근 모서리
const SCROLL_LENGTH = "+=150%"; // 고정된 채 스크롤되는 길이

export default function PinExpand({ title, media, children, className = "" }) {
  const stageRef = useRef(null);
  const boxRef = useRef(null);
  const mediaRef = useRef(null);
  const copyRef = useRef(null);

  useIsoLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: stage, start: "top top", end: SCROLL_LENGTH, pin: true, scrub: true },
      });
      tl.fromTo(boxRef.current, { clipPath: WINDOW }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.7, ease: MOTION.easeInOut }, 0)
        .fromTo(mediaRef.current, { scale: 1.2 }, { scale: 1, duration: 0.7 }, 0)
        .fromTo(copyRef.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.7);
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section className={`pin-expand${className ? ` ${className}` : ""}`}>
      <div className="pin-expand-stage" ref={stageRef}>
        <div className="wrap pin-expand-head">
          <h2 className="pin-expand-title">{title}</h2>
        </div>
        <div className="pin-expand-box" ref={boxRef}>
          <div className="pin-expand-media" ref={mediaRef}>
            {media}
          </div>
          <div className="pin-expand-veil" />
          {/* 창 안쪽에서만 보이는 밝은 색 제목 (창이 지나가는 만큼만 색이 바뀐다) */}
          <div className="wrap pin-expand-head" aria-hidden="true">
            <div className="pin-expand-title">{title}</div>
          </div>
          <div className="wrap pin-expand-copy" ref={copyRef}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
