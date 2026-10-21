"use client";
// 넓어지는 이미지 + 문장 — 가운데 제목 아래의 좁은 이미지가 스크롤에 따라 본문 폭 전체로 넓어지고,
// 이어서 제목과 설명 줄이 아래에서 차례로 떠오른다 (스크롤 연동, 고정 없음).
// 폭(width)을 바꾸면 이미지 높이가 함께 변해 페이지 길이가 달라지고 아래쪽 고정 구간(PinnedEssay 등)이 끝날 때 화면이 튄다.
// 그래서 자리는 처음부터 최종 크기로 두고, 보이는 영역(clip-path)만 가운데에서 양옆으로 넓힌다.
// <WidenImage title={<>첫 줄<br />둘째 줄</>} lines={["설명 줄", ...]} media={<Media … />} />
// CSS 기본 배치가 마지막 상태(넓은 이미지 · 보이는 글)라 동작 줄이기 설정이거나 휴대폰 폭이면(staticMotion) 효과 없이 그대로 보인다.
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { staticMotion } from "./config";

export default function WidenImage({ title, lines = [], media }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || staticMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 85%", end: "top 5%", scrub: 1 },
      });
      tl.fromTo(".widenImage-img", { clipPath: "inset(10% 29% 10% 29% round 0px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0)
        .fromTo(".widenImage-tit", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.1)
        .fromTo(".widenImage-line", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.12 }, 0.6);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="widenImage" ref={ref}>
      <h2 className="widenImage-tit">{title}</h2>
      <div className="widenImage-img">{media}</div>
      {lines.length > 0 && (
        <div className="widenImage-txt">
          {lines.map((line, i) => (
            <p className="widenImage-line" key={i}>
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
