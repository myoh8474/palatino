"use client";
// 겹쳐 쌓이는 카드 — 왼쪽은 제목(작은 줄들 + 큰 단어), 오른쪽은 이미지 카드 묶음.
// 섹션에 들어서면 제목의 작은 줄이 아래에서 올라오고 큰 단어가 흐린 상태에서 진하게 채워진다.
// 묶음 전체가 화면에 고정된 채, 다음 카드가 아래에서 올라와 앞 카드를 덮는다(카드마다 GAP씩 아래에 멈춤).
// 덮이는 카드는 뒤로 살짝 기울고 조금 작아지며 글이 사라진다. 마지막 카드가 자리 잡으면 고정이 풀리고 묶음 전체가 함께 지나간다.
// (카드마다 따로 고정하면 끝 위치가 어긋나 앞 카드가 남아 보일 수 있어, 묶음 하나만 고정한다)
// <StackCards lead={["첫 줄", "둘째 줄"]} word="큰 단어" items={[{ title, desc, media }]} />
// 동작 줄이기 설정이거나 휴대폰 폭이면(staticMotion) 고정·겹침 없이 카드가 위아래로 나열되고 제목은 처음부터 진하게 보인다(globals.css).
import { useRef } from "react";
import { gsap, ScrollTrigger, useIsoLayoutEffect } from "./gsap";
import { staticMotion } from "./config";

const GAP = 28; // 카드마다 멈추는 위치를 이만큼 아래로 — 덮인 카드의 윗부분이 층층이 보인다
const STEP = 1.3; // 카드 한 장이 올라오는 데 쓰는 스크롤 길이 (화면 높이 배수) — 천천히 읽히도록 길게

export default function StackCards({ lead = [], word, items }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root || staticMotion()) return;
    const ctx = gsap.context(() => {
      const head = root.querySelector(".stackCards-head");
      const list = root.querySelector(".stackCards-list");
      const boxes = gsap.utils.toArray(".stackCards-item", root);
      const cards = boxes.map((b) => b.querySelector(".stackCards-card"));
      const txts = boxes.map((b) => b.querySelector(".stackCards-txt"));
      // 제목 활성화 (CSS 전환): 섹션 진입부터 고정이 풀린 뒤 묶음이 화면 위로 다 지나갈 때까지
      // (고정되는 요소 자신을 기준으로 "bottom top"을 쓰면 고정 길이가 빠져 고정 중에 꺼진다)
      const activate = (pinST) =>
        ScrollTrigger.create({
          trigger: root,
          start: "top 60%",
          end: pinST ? () => pinST.end + root.offsetHeight : "bottom top",
          toggleClass: { targets: head, className: "is-active" },
        });
      if (boxes.length < 2) {
        activate();
        return;
      }

      // 카드를 한 자리에 겹쳐 놓는다: 목록 높이 = 첫 카드 높이 + GAP × (장수 - 1)
      const layout = () => {
        gsap.set(boxes, { position: "absolute", left: 0, right: 0, marginTop: 0, top: (i) => i * GAP });
        gsap.set(list, { position: "relative", height: boxes[0].offsetHeight + GAP * (boxes.length - 1) });
      };
      layout();

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          // 묶음이 화면보다 작으면 화면 세로 가운데에서, 크면 위에서 80px 아래에서 고정
          start: () => (root.offsetHeight < window.innerHeight - 160 ? "center center" : "top 80px"),
          end: () => `+=${window.innerHeight * STEP * (boxes.length - 1 + 0.4)}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: layout,
        },
      });
      boxes.forEach((box, i) => {
        if (i === 0) return;
        const at = i - 1;
        // 앞 카드를 읽을 시간을 두고(0 ~ 0.35) 다음 카드가 올라온다(0.35 ~ 1)
        tl.fromTo(box, { y: () => window.innerHeight }, { y: 0, duration: 0.65 }, at + 0.35)
          .to(cards[i - 1], { rotateX: -6, scale: 0.92, duration: 0.65 }, at + 0.35)
          .to(txts[i - 1], { opacity: 0, duration: 0.35 }, at + 0.35);
      });
      tl.to({}, { duration: 0.4 }); // 마지막 카드가 잠시 머문 뒤 고정 해제
      activate(tl.scrollTrigger);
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
