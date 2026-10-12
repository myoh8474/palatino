"use client";
// 풀스크린 탭 — 설명은 모두 펼쳐 두고, 마우스를 올린 항목만 밝아지며 배경이 서서히 바뀐다.
// items: [{ title, desc, href, more, media: <Media … /> }]
import Link from "next/link";
import { useState } from "react";

export default function BgTabs({ title, big, items }) {
  const [active, setActive] = useState(0);

  return (
    <section className="sec sec5">
      {items.map((item, i) => (
        <div className={`servicesBg${i === active ? " active" : ""}`} key={item.title}>
          {item.media}
        </div>
      ))}
      <div className="innerWrap">
        <h3 className="containerTitle">{title}</h3>
        <ul className="serviceTabs">
          {items.map((item, i) => (
            <li className={i === active ? "active" : ""} key={item.title}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
                {item.title}
              </button>
              <div className="desc" onMouseEnter={() => setActive(i)}>
                <p>{item.desc}</p>
                <Link href={item.href} className="moreBtn" onFocus={() => setActive(i)}>
                  {item.more}
                  <i className="arr" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        {big && <p className="serviceBig">{big}</p>}
      </div>
    </section>
  );
}
