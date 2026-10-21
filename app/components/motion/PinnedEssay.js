"use client";
// 고정 에세이 — 화면이 고정된 채, 왼쪽 큰 이미지(위에 섹션 제목)는 제자리에서 다음 사진으로 서서히 바뀌고
// 오른쪽 글 단락들이 위로 흘러간다. 지금 읽는 단락은 글자색이 왼쪽부터 진하게 채워진다 (스크롤 연동).
// <PinnedEssay en="Activities" title="주요 활동" items={[{ title, desc, media }]} />
// 동작 줄이기 설정이거나 휴대폰 폭이면(staticMotion) 고정 없이 이미지와 글이 차례로 나열된다(globals.css).
import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "./gsap";
import { staticMotion } from "./config";

export default function PinnedEssay({ en, title, items }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || staticMotion()) return;
    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray(".pinnedEssay-img", el);
      const boxes = gsap.utils.toArray(".pinnedEssay-box", el);
      const col = el.querySelector(".pinnedEssay-col");
      const view = el.querySelector(".pinnedEssay-view");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${window.innerHeight * items.length}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
      boxes.forEach((box, i) => {
        // i번째 단락을 가운데로 끌어올리고, 글자를 채우고, 왼쪽 이미지를 바꾼다
        const y = () => -(box.offsetTop - (view.offsetHeight - box.offsetHeight) / 2);
        if (i > 0) {
          tl.to(col, { y, duration: 1 })
            .to(imgs[i], { autoAlpha: 1, duration: 0.6 }, "<0.2");
        } else {
          tl.set(col, { y });
        }
        tl.to(box.querySelectorAll(".pinnedEssay-fill"), { backgroundPosition: "0% 0%", duration: 1 }, i > 0 ? "<0.2" : 0);
      });
    }, el);
    return () => ctx.revert();
  }, [items.length]);

  return (
    <section className="pinnedEssay" ref={ref}>
      <div className="innerWrap pinnedEssay-inner">
        {/* 1행 왼쪽: 섹션 제목 / 2행: 이미지 | 글 칸 — 이미지와 글 칸의 위·아래 끝이 같다 */}
        <div className="pinnedEssay-head">
          {en && <p className="pinnedEssay-en">{en}</p>}
          <h2 className="pinnedEssay-title">{title}</h2>
        </div>
        <div className="pinnedEssay-media">
          {items.map((item, i) => (
            <div className={`pinnedEssay-img${i === 0 ? " is-first" : ""}`} key={item.title}>
              {item.media}
            </div>
          ))}
        </div>
        <div className="pinnedEssay-view">
          <div className="pinnedEssay-col">
            {items.map((item, i) => (
              <div className="pinnedEssay-box" key={item.title}>
                <span className="pinnedEssay-num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="pinnedEssay-tit pinnedEssay-fill">{item.title}</h3>
                {item.desc && <p className="pinnedEssay-desc pinnedEssay-fill">{item.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
