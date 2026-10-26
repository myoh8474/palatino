"use client";
// 메인 히어로 — lines·sub의 {중괄호}는 강조 글자. 풀스크린 이미지/영상 + 가운데 큰 헤드라인(줄 단위 등장) + 배경이 느리게 움직임(켄 번스) + 스크롤 시 배경 이동·문구 흐려짐
import { useRef } from "react";
import Media from "./Media";
import { Emph } from "./emphasis";
import { gsap, useIsoLayoutEffect } from "./motion/gsap";
import { prefersReducedMotion } from "./motion/config";

export default function Hero({ lines, sub, children, media }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // 1) 첫 등장
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-media", { scale: 1.18 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
        .fromTo(".split-line-inner", { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "power4.out", stagger: 0.15 }, 0.4)
        .fromTo([".sub", ".hero-ctas"], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 1.1)
        .fromTo(".scrollDown", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 1.5);

      // 1-2) 등장 뒤 아주 느린 확대 + 옆 흐름을 왕복 반복 → 정지 사진이 촬영 영상처럼 보인다 (켄 번스)
      //      확대(8%)가 이동(2%)보다 커서 가장자리가 비지 않는다.
      gsap.to(".hero-media", {
        scale: 1.08,
        xPercent: -2,
        duration: 18,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 2.6,
      });

      // 2) 스크롤하면 배경이 천천히 내려가고 문구는 위로 흐려지며 사라짐
      gsap.to(".bg", {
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
    <section className="sec sec1 hero" ref={ref}>
      <div className="bg">
        <Media className="hero-media" {...media} />
        <div className="hero-veil" />
      </div>
      <div className="innerWrap hero-inner">
        <h1 className="sec1Title split-lines">
          {lines.map((line, i) => (
            <span className="split-line" key={i}>
              <span className="split-line-inner"><Emph text={line} /></span>
            </span>
          ))}
        </h1>
        {/* sub의 "\n"은 휴대폰에서만 줄바꿈 (.br-m) */}
        {sub && (
          <p className="sub">
            {sub.split("\n").map((part, i) => (
              <span key={i}>
                {i > 0 && <br className="br-m" />}
                <Emph text={part} />
              </span>
            ))}
          </p>
        )}
        {children && <div className="hero-ctas">{children}</div>}
      </div>
      <span className="scrollDown" aria-hidden="true">
        SCROLL
      </span>
    </section>
  );
}
