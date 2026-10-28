"use client";
// 큰 카피 — 화면 높이의 빈 화면 가운데에 라벨과 문구.
// 2026-10-28: 스크롤에 따라 글자가 한 자씩 나타나던 효과를 없애고, 섹션이 보이면 라벨·문구가 한 번에 살짝 아래에서 올라온다.
// <ScrollRevealCopy label="멤버스 혜택" phases={[["첫 줄", "둘째 줄"], ["마지막 문장"]]} />
// 줄 안의 "|"는 휴대폰에서만, "^"는 PC·태블릿에서만 줄바꿈(.br-m / .br-pc). 화면 읽기 프로그램에는 전체 문장을 한 번에 읽어 주고, 글자 조각은 숨긴다.
// CSS 기본 상태가 마지막 상태라, 동작 줄이기 설정이면 처음부터 모두 보인다.
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { MOTION, prefersReducedMotion } from "./config";
import { splitEmphasis, plainText } from "../emphasis";

// {중괄호} 부분은 강조 글자(.em) — app/components/emphasis.js
function Chars({ text }) {
  return splitEmphasis(text).flatMap((part, j) =>
    Array.from(part.text).map((ch, i) =>
      ch === "|" || ch === "^" ? (
        <br className={ch === "|" ? "br-m" : "br-pc"} key={`${j}-${i}`} />
      ) : (
        <span className={`revealCopy-char${part.em ? " em" : ""}`} key={`${j}-${i}`}>
          {ch}
        </span>
      )
    )
  );
}

export default function ScrollRevealCopy({ label, phases, className = "" }) {
  const ref = useRef(null);
  const fullText = plainText(phases.map((lines) => lines.join(" ")).join(" ")).replace(/[|^]/g, "");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gsap.utils.toArray(".revealCopy-label, .revealCopy-line"),
        { autoAlpha: 0, y: MOTION.distance },
        {
          autoAlpha: 1,
          y: 0,
          duration: MOTION.duration,
          ease: MOTION.ease,
          stagger: MOTION.stagger,
          scrollTrigger: { trigger: ".revealCopy-inner", start: MOTION.start, once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className={`revealCopy${className ? ` ${className}` : ""}`} ref={ref}>
      <h3 className="revealCopy-sr">{fullText}</h3>
      <div className="revealCopy-inner" aria-hidden="true">
        {phases.map((lines, i) => (
          <div className="revealCopy-phase" key={i}>
            {i === 0 && label && <span className="revealCopy-label">{label}</span>}
            {lines.map((line) => (
              <span className="revealCopy-line" key={line}>
                <Chars text={line} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
