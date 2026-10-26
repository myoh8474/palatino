"use client";
// 서브페이지 인트로 — 화면이 고정된 채 하단 가운데의 이미지 카드가 전체 화면으로 커진다.
// 상단 타이틀은 작아진 채 계속 남고, 이미지가 다 커진 뒤 문구가 하나씩 아래에서 올라온다 (스크롤 연동).
// slides: [{ title, desc? }] — 개수에 따라 고정 길이가 자동으로 정해진다.
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { staticMotion } from "./config";

const PER_STEP = 70; // 단계(이미지 확대 1 + 문구 수)마다의 스크롤 길이 (화면 높이의 %)
const TITLE_SCALE = 0.55; // 이미지가 다 커진 뒤 상단 타이틀 크기 비율
const CARD = "inset(42% 24% 6% 24% round 0px)"; // 시작 카드: 하단 가운데 (globals.css의 .intro-media와 같은 값)

// hideTitle: 처음에는 타이틀을 보여주고, 스크롤하면 작아져 남는 대신 위로 사라지게 한다.
export default function PinIntro({ label, role, heading, slides, media, hideTitle = false }) {
  const ref = useRef(null);
  const count = slides.length;

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || staticMotion()) return;
    const ctx = gsap.context(() => {
      const texts = gsap.utils.toArray(".intro-text");
      const bars = gsap.utils.toArray(".intro-progress span");

      const onDark = getComputedStyle(el).getPropertyValue("--on-dark").trim();

      // 초기 상태: 문구는 모두 숨기고 타이틀만 진입 페이드인
      gsap.set(texts, { autoAlpha: 0, y: 60 });
      gsap.from(".intro-label-inner", { autoAlpha: 0, y: 30, duration: 1, ease: "power3.out" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => "+=" + (window.innerHeight * (count + 1) * PER_STEP) / 100,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress * (count + 1) - 1; // 이미지 확대 단계가 끝난 뒤부터 채운다
            bars.forEach((b, i) => b.style.setProperty("--p", gsap.utils.clamp(0, 1, p - i)));
          },
        },
      });

      // 단계 1: 이미지 확대 + 타이틀은 작아지며 흰색으로
      // (시작값을 직접 적는다 — 브라우저가 CSS의 inset 값을 줄여 돌려줘서 보간이 어긋나기 때문)
      tl.fromTo(".intro-media", { clipPath: CARD }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0)
        .to(".intro-media-inner", { scale: 1, duration: 1.4 }, 0)
        .to(".intro-dim", { opacity: 0.45, duration: 1 }, 0.2)
        .to(".intro-hint", { autoAlpha: 0, duration: 0.2 }, 0);
      if (hideTitle) {
        tl.to(".intro-label", { autoAlpha: 0, y: -60, duration: 0.5 }, 0.25);
      } else {
        tl.to(".intro-label", { scale: TITLE_SCALE, duration: 1 }, 0).to(".intro-label h1", { color: onDark, duration: 0.25 }, 0.6);
      }

      // 단계 2~: 이미지가 다 커진 뒤 문구 등장·교체 (아래에서 올라오고, 위로 사라짐). 마지막 문구는 남는다.
      texts.forEach((text, i) => {
        const at = 1 + i;
        tl.to(text, { autoAlpha: 1, y: 0, duration: 0.45 }, at);
        if (i < texts.length - 1) tl.to(text, { autoAlpha: 0, y: -60, duration: 0.45 }, at + 0.7);
      });

      // 마지막 문구가 잠시 머문 뒤 고정 해제
      tl.to({}, { duration: 0.5 });
    }, el);
    return () => ctx.revert();
  }, [count, hideTitle]);

  return (
    <div className="pinIntro-wrap">
      <section className="pinIntro" ref={ref}>
        <div className="intro-media">
          <div className="intro-media-inner">{media}</div>
          <div className="intro-dim" />
        </div>

        <div className="intro-label">
          <div className="intro-label-inner">
            {(label || role) && (
              <span>
                {label}
                {role && <em className="intro-role">{role}</em>}
              </span>
            )}
            <h1>{heading}</h1>
          </div>
        </div>

        <div className="intro-texts">
          {slides.map((s, i) => (
            <div className="intro-text" key={i}>
              <h2>{s.title}</h2>
              {s.desc && <p>{s.desc}</p>}
            </div>
          ))}
        </div>

        <div className="intro-progress" aria-hidden="true">
          {slides.map((_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className="intro-hint" aria-hidden="true">
          SCROLL
          <i />
        </div>
      </section>
    </div>
  );
}
