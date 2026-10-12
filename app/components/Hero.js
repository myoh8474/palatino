"use client";
// 메인 히어로 — 풀스크린 이미지/영상 + 줄 단위 헤드라인 등장 + 스크롤 시 배경 확대·문구 흐려짐
import { useRef } from "react";
import Media from "./Media";
import { gsap, useIsoLayoutEffect } from "./motion/gsap";
import { prefersReducedMotion } from "./motion/config";

export default function Hero({ eyebrow, lines, sub, children, media }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // 1) 첫 등장
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-media", { scale: 1.18 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
        .fromTo(".hero-eyebrow", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.4)
        .fromTo(".hero .split-line-inner", { yPercent: 110 }, { yPercent: 0, duration: 1.3, ease: "power4.out", stagger: 0.18 }, 0.55)
        .fromTo([".hero p.sub", ".hero-ctas"], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 1.2)
        .fromTo(".hero-scroll", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 1.6);

      // 2) 스크롤하면 배경이 천천히 내려가고 문구는 위로 흐려지며 사라짐
      gsap.to(".hero-media-wrap", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-inner", {
        y: -90,
        autoAlpha: 0.15,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <header className="hero" ref={ref}>
      <div className="hero-media-wrap">
        <Media className="hero-media" {...media} />
        <div className="hero-veil" />
      </div>
      <div className="wrap hero-inner">
        {eyebrow && <div className="hero-eyebrow">{eyebrow}</div>}
        <h1 className="split-lines">
          {lines.map((line, i) => (
            <span className="split-line" key={i}>
              <span className="split-line-inner">{line}</span>
            </span>
          ))}
        </h1>
        {sub && <p className="sub">{sub}</p>}
        {children && <div className="hero-ctas">{children}</div>}
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </header>
  );
}
