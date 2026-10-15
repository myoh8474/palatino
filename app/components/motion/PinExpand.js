"use client";
// 화면이 고정된 채, 가운데 제목 아래의 작은 창이 본문 폭의 와이드 배너로 커지고(이미지 먼저),
// 다 커지면 배너 안쪽 정중앙에 흰 글씨로 설명 문구가 나타난다 (스크롤 연동). 제목은 처음부터 같은 자리.
// 제목 · 배너를 한 묶음으로 화면 세로 가운데에 둔다. CSS 기본 배치가 마지막 상태라 동작 줄이기 설정이면 그대로 보인다.
// <PinExpand title="제목" media={<Media … />}>문구</PinExpand>
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { MOTION, prefersReducedMotion } from "./config";

const WINDOW = "inset(14% 32% 14% 32% round 0px)"; // 시작 창: 배너 가운데의 작은 창(배너 폭 36%), 직각
const SCROLL_LENGTH = "+=100%"; // 고정된 채 스크롤되는 길이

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
      // 0 ~ 0.6: 작은 창이 와이드 배너 크기로 커짐
      tl.fromTo(boxRef.current, { clipPath: WINDOW }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.6, ease: MOTION.easeInOut }, 0)
        .fromTo(mediaRef.current, { scale: 1.2 }, { scale: 1, duration: 0.6 }, 0)
        // 0.65 ~ 1: 배너 안쪽 정중앙에 설명 문구 등장
        .fromTo(copyRef.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 0.65);
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section className={`pin-expand${className ? ` ${className}` : ""}`}>
      <div className="pin-expand-stage" ref={stageRef}>
        <div className="wrap pin-expand-inner">
          <h2 className="pin-expand-title">{title}</h2>
          <div className="pin-expand-box" ref={boxRef}>
            <div className="pin-expand-media" ref={mediaRef}>
              {media}
            </div>
            <div className="pin-expand-veil" />
            <div className="pin-expand-copy" ref={copyRef}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
