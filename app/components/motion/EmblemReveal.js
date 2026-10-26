"use client";
// 엠블럼 소개 — 연한 배경 위 가운데 엠블럼, 그 아래 제목과 문장이 스크롤에 따라 차례로 나타난다 (화면 고정, 스크롤 연동).
// 제목은 아래에서 떠오르고, 문장은 흐린 글자가 왼쪽부터 한 자씩 진해진다. 마지막에 버튼이 나타난다.
// <EmblemReveal bg={<Media … />} emblem={{ src, width, height, alt }} title="제목" lines={["문장", …]} more={<Link … />} />
// 글자 조각(span)은 이어진 글로 읽히므로 따로 화면 읽기용 문장을 두지 않는다 (복사 시 문장이 두 번 붙지 않게).
// CSS 기본 상태가 마지막 상태라, 동작 줄이기 설정이거나 휴대폰 폭이면(staticMotion) 고정 없이 모든 글이 처음부터 보인다.
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { staticMotion } from "./config";
import { splitEmphasis } from "../emphasis";

const SCROLL_LENGTH = "+=160%"; // 고정된 채 스크롤되는 길이

// {중괄호} 부분은 강조 글자(.em) — app/components/emphasis.js, "\n"은 줄바꿈
function Chars({ text }) {
  return (
    <>
      {splitEmphasis(text).flatMap((part, j) =>
        Array.from(part.text).map((ch, i) =>
          ch === "\n" ? (
            <br key={`${j}-${i}`} />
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
    if (!el || staticMotion()) return;
    const ctx = gsap.context(() => {
      const lineEls = gsap.utils.toArray(".emblemReveal-line");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: SCROLL_LENGTH, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      // 0 ~ 0.5: 제목이 아래에서 떠오름
      tl.fromTo(".emblemReveal-title", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0);
      // 문장마다 흐린 글자가 왼쪽부터 한 자씩 진해짐
      lineEls.forEach((line, i) => {
        const chars = line.querySelectorAll(".emblemReveal-char");
        tl.fromTo(chars, { opacity: 0.15 }, { opacity: 1, duration: 0.02, stagger: 0.02 }, i === 0 ? 0.5 : ">");
      });
      // 마지막: 버튼 등장 후 잠시 머문 뒤 고정 해제
      tl.fromTo(".emblemReveal-more", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3 }, ">")
        .to({}, { duration: 0.4 });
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
