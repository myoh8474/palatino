"use client";
// 엠블럼 소개 — 연한 배경 위 가운데 엠블럼, 그 아래 제목·문장·버튼.
// 2026-10-28: 화면 고정·글자가 한 자씩 진해지는 효과를 없애고, 섹션이 보이면 제목·문장·버튼이 한 번에 살짝 아래에서 올라온다.
// <EmblemReveal bg={<Media … />} emblem={{ src, width, height, alt }} title="제목" lines={["문장", …]} more={<Link … />} />
// 글자 조각(span)은 이어진 글로 읽히므로 따로 화면 읽기용 문장을 두지 않는다 (복사 시 문장이 두 번 붙지 않게).
// CSS 기본 상태가 마지막 상태라, 동작 줄이기 설정이면 처음부터 모두 보인다.
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { MOTION, prefersReducedMotion } from "./config";
import { splitEmphasis } from "../emphasis";

// {중괄호} 부분은 강조 글자(.em) — app/components/emphasis.js, "\n"은 줄바꿈, "|"는 휴대폰에서만 줄바꿈(.br-m)
function Chars({ text }) {
  return (
    <>
      {splitEmphasis(text).flatMap((part, j) =>
        Array.from(part.text).map((ch, i) =>
          ch === "\n" ? (
            <br key={`${j}-${i}`} />
          ) : ch === "|" ? (
            <br className="br-m" key={`${j}-${i}`} />
          ) : (
            <span className={`emblemReveal-char${part.em ? " em" : ""}`} key={`${j}-${i}`}>
              {ch}
            </span>
          )
        )
      )}
    </>
  );
}

export default function EmblemReveal({ bg, emblem, title, lines = [], more }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [".emblemReveal-title", ...gsap.utils.toArray(".emblemReveal-line"), ".emblemReveal-more"],
        { autoAlpha: 0, y: MOTION.distance },
        {
          autoAlpha: 1,
          y: 0,
          duration: MOTION.duration,
          ease: MOTION.ease,
          stagger: MOTION.stagger,
          scrollTrigger: { trigger: ".emblemReveal-title", start: MOTION.start, once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [lines.length]);

  return (
    <section className="emblemReveal" ref={ref}>
      <div className="emblemReveal-bg">{bg}</div>
      <div className="wrap emblemReveal-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="emblemReveal-emblem" src={emblem.src} alt={emblem.alt} width={emblem.width} height={emblem.height} />
        <h2 className="emblemReveal-title">{title}</h2>
        {lines.map((text, i) => (
          <p className={`emblemReveal-line${i === 0 ? " is-lead" : ""}`} key={i}>
            <Chars text={text} />
          </p>
        ))}
        {more && <div className="emblemReveal-more">{more}</div>}
      </div>
    </section>
  );
}
