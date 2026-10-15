"use client";
// 겹쳐 쌓이는 카드 — 왼쪽은 고정 제목(작은 줄들 + 큰 단어), 오른쪽은 이미지 카드 목록.
// 섹션에 들어서면 제목의 작은 줄이 아래에서 올라오고 큰 단어가 흐린 상태에서 진하게 채워진다.
// 스크롤하면 카드가 화면 위쪽에 차례로 멈추고(카드마다 GAP씩 아래), 다음 카드가 그 위로 올라와 덮는다.
// 덮이는 카드는 뒤로 살짝 기울고 조금 작아지며 글이 흐려진다. 마지막 카드는 온전히 남는다.
// <StackCards lead={["첫 줄", "둘째 줄"]} word="큰 단어" items={[{ title, desc, media }]} />
// 동작 줄이기 설정이면 고정·겹침 없이 카드가 위아래로 나열되고 제목은 처음부터 진하게 보인다(globals.css).
import { useRef } from "react";
import { gsap, ScrollTrigger, useIsoLayoutEffect } from "./gsap";
import { prefersReducedMotion } from "./config";

const TOP = 140; // 카드가 멈추는 화면 위쪽 위치(px)
const GAP = 28; // 카드마다 멈추는 위치를 이만큼 아래로 — 덮인 카드의 윗부분이 층층이 보인다

export default function StackCards({ lead = [], word, items }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // 제목 활성화 (CSS 전환)
      ScrollTrigger.create({
        trigger: root,
        start: "top 60%",
        end: "bottom top",
        toggleClass: { targets: root.querySelector(".stackCards-head"), className: "is-active" },
      });

      const boxes = gsap.utils.toArray(".stackCards-item", root);
      const last = boxes[boxes.length - 1];
      boxes.slice(0, -1).forEach((box, i) => {
        const start = `top ${TOP + i * GAP}px`;
        const end = `top ${TOP + (boxes.length - 1) * GAP}px`;
        ScrollTrigger.create({ trigger: box, start, endTrigger: last, end, pin: true, pinSpacing: false });
        const card = box.querySelector(".stackCards-card");
        gsap.to(card, {
          rotateX: -6,
          scale: 0.92,
          ease: "none",
          scrollTrigger: { trigger: box, start, endTrigger: last, end, scrub: true },
        });
        gsap.to(card.querySelector(".stackCards-txt"), {
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: box, start, end: "+=40%", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="stackCards" ref={ref}>
      <div className="stackCards-head">
        <h3 className="stackCards-lead">
          {lead.map((line) => (
            <span className="stackCards-line" key={line}>
              <span>{line}</span>
            </span>
          ))}
          <span className="stackCards-word">{word}</span>
        </h3>
      </div>
      <div className="stackCards-list">
        {items.map((item, i) => (
          <div className="stackCards-item" key={item.title}>
            <div className="stackCards-card">
              <div className="stackCards-img">{item.media}</div>
              <div className="stackCards-txt">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
