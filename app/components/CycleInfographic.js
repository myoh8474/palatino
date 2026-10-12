"use client";

import { useEffect, useRef, useState } from "react";
import Media from "./Media";

const STEPS = [
  {
    who: "팔라티노",
    val: "심사·선정 완료",
    img: "[이미지] 팔라티노 심사 장면 · 4:3",
  },
  {
    who: "기업회원",
    val: "업종 대표 브랜드 자격 획득",
    img: "[이미지] 기업 대표 브랜드 · 4:3",
  },
  {
    who: "팔라티노 클럽",
    val: "선정된 기업을 만나는 확신",
    img: "[이미지] 소비자 브랜드 경험 · 4:3",
  },
];

export default function CycleInfographic() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`flow-row${active ? " flow-active" : ""}`} ref={ref}>
      {STEPS.map((s, i) => (
        <div className="flow-item" key={s.who}>
          <Media className="flow-img ph" src={`about/cycle-${i + 1}`} label={s.img} />
          <div className="flow-body">
            <div className="flow-who">{s.who}</div>
            <div className="flow-val">{s.val}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
