"use client";
// 가로 아코디언 — 마우스를 올리거나 포커스한 패널이 넓어지며 배경 이미지와 설명이 나타난다.
// items: [{ title, pts?, desc, media: <Media … />, href?, more? }] — href가 없으면 링크 없이 설명만, pts는 제목 옆 배점
import Link from "next/link";
import { useState } from "react";

export default function PanelAccordion({ items }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="productsList">
      {items.map((item, i) => (
        <li
          className={`listItem${i === active ? " active" : ""}`}
          key={item.title}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          {item.media}
          <div className="itemWrap">
            <div>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <p className="tit">
                {item.title}
                {item.pts && <span className="pts">{item.pts}</span>}
              </p>
            </div>
            <div className="itemContent">
              <p>{item.desc}</p>
              {item.href && (
                <Link href={item.href} className="moreBtn">
                  {item.more}
                  <i className="arr" />
                </Link>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
