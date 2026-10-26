"use client";
// 스크롤 카피 — 화면 높이의 빈 화면 가운데에서, 스크롤에 따라 글자가 한 자씩 나타난다.
// 1단계 문구가 다 나타나면 위로 밀려 올라가고, 그 아래에 2단계 문구가 한 자씩 나타난다 (스크롤 연동, 고정 없음).
// 지금까지 나타난 문구가 늘 화면 가운데에 오도록 묶음 전체를 옮기므로, 마지막에는 전체 문구가 한 화면에 함께 보인다.
// <ScrollRevealCopy label="멤버스 혜택" phases={[["첫 줄", "둘째 줄"], ["마지막 문장"]]} />
// 화면 읽기 프로그램에는 전체 문장을 한 번에 읽어 주고, 글자 조각은 숨긴다.
// 동작 줄이기 설정이거나 휴대폰 폭이면(staticMotion) 애니메이션 없이 마지막 상태(전체 문구)를 그대로 보여 준다.
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { staticMotion } from "./config";
import { splitEmphasis, plainText } from "../emphasis";

// {중괄호} 부분은 강조 글자(.em) — app/components/emphasis.js
function Chars({ text }) {
  return splitEmphasis(text).flatMap((part, j) =>
    Array.from(part.text).map((ch, i) => (
      <span className={`revealCopy-char${part.em ? " em" : ""}`} key={`${j}-${i}`}>
        {ch}
      </span>
    ))
  );
}

export default function ScrollRevealCopy({ label, phases, className = "" }) {
  const ref = useRef(null);
  const fullText = plainText(phases.map((lines) => lines.join(" ")).join(" "));

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || staticMotion()) return;
    const ctx = gsap.context(() => {
      const phaseEls = gsap.utils.toArray(".revealCopy-phase");
      gsap.set(".revealCopy-char, .revealCopy-label", { opacity: 0 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "center bottom", end: "bottom+=25% bottom", scrub: true, invalidateOnRefresh: true },
      });
      const inner = el.querySelector(".revealCopy-inner");
      // k단계까지 나타났을 때 그 부분이 가운데 오도록 하는 이동 거리 (묶음 전체는 CSS로 가운데 정렬되어 있다)
      const offsetUntil = (k) => {
        const last = phaseEls[k];
        const shown = last.offsetTop + last.offsetHeight;
        return (inner.offsetHeight - shown) / 2;
      };
      // CSS의 가운데 정렬(translateY -50%)을 yPercent로 유지하고, 그 위에 y 이동을 더한다
      gsap.set(inner, { yPercent: -50, y: () => offsetUntil(0) });
      phaseEls.forEach((phase, i) => {
        const chars = phase.querySelectorAll(".revealCopy-char, .revealCopy-label");
        // 2단계부터는 앞 문구가 위로 올라가며 자리를 내준다
        if (i > 0) tl.to(inner, { y: () => offsetUntil(i), duration: 0.6, ease: "power2.inOut" });
        tl.to(chars, { opacity: 1, stagger: 0.05 }, i > 0 ? "<0.2" : undefined);
      });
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
