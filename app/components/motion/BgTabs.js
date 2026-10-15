"use client";
// 블랙 배경 탭 — 왼쪽에 기관 목록(설명은 모두 펼침), 오른쪽 아래에 큰 영문 글자. 이미지 없는 타이포그래피 구성.
// 마우스를 올리거나 포커스한 항목만 밝아지고 나머지는 흐려진다.
// items: [{ title, desc, href, more }]
import Link from "next/link";
import { useState } from "react";

export default function BgTabs({ title, big, items }) {
  const [active, setActive] = useState(0);

  return (
    <section className="sec sec5">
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
        {big && (
          <div className="serviceVisual">
            <p className="serviceBig">{big}</p>
          </div>
        )}
      </div>
    </section>
  );
}
