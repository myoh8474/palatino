"use client";
// 화면이 고정된 채 제목 아래의 작은 창이 전체 화면으로 열리고(이미지 먼저, 지나가는 만큼 제목이 흰색으로),
// 다 열린 뒤 제목 아래 가운데에 설명 문구가 나타난다 (스크롤 연동). 제목은 처음부터 같은 자리.
// CSS의 기본 배치는 마지막 상태(제목 위 · 문구 아래)라서 동작 줄이기 설정이면 그대로 보인다.
// <PinExpand title="제목" media={<Media … />}>문구</PinExpand>
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { MOTION, prefersReducedMotion } from "./config";

const WINDOW = "inset(46% 32% 8% 32% round 0px)"; // 시작 창: 폭 36% · 높이 46%, 제목 아래 가운데, 직각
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
      // 0 ~ 0.6: 이미지 창이 가운데에서 전체 화면으로 열림
      tl.fromTo(boxRef.current, { clipPath: WINDOW }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.6, ease: MOTION.easeInOut }, 0)
        .fromTo(mediaRef.current, { scale: 1.2 }, { scale: 1, duration: 0.6 }, 0)
        // 0.65 ~ 1: 설명 문구 등장
        .fromTo(copyRef.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 0.65);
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
