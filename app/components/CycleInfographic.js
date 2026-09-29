"use client";

import { useEffect, useRef, useState } from "react";

export default function CycleInfographic() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`cycle-wrap${active ? " cycle-active" : ""}`} ref={ref}>
      <div className="cycle-circles">
        <div className="cycle-circle cycle-c1">
          <div className="c-who">팔라티노</div>
          <div className="c-val">엄격한 심사로<br />인증을 완료</div>
        </div>
        <div className="cycle-circle cycle-c2">
          <div className="c-who">기업멤버스</div>
          <div className="c-val">업종 대표<br />브랜드 자격 획득</div>
        </div>
        <div className="cycle-circle cycle-c3">
          <div className="c-who">개인멤버스</div>
          <div className="c-val">인증된 기업을<br />만나는 확신</div>
        </div>
      </div>
    </div>
  );
}
