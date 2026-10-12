"use client";
// 세로 아코디언 — 항목에 마우스를 올리면(키보드는 포커스) 설명이 펼쳐진다. 한 번에 하나만 열린다 (첫 항목은 열린 채 시작).
// 마우스 감지는 제목이 아니라 항목 전체(li)에 둔다 — 위 항목이 접히며 밀려 올라와도 커서가 같은 항목 안에 남도록.
// showAll을 주면 설명을 모두 펼쳐 두고, 마우스를 올린 항목만 커지고 나머지는 흐려진다.
// items: [{ title, desc }]
import { useState } from "react";

export default function Accordion({ items, showAll = false }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className={`accList${showAll ? " all" : ""}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li className={isOpen ? "open" : ""} key={i} onMouseEnter={() => setOpen(i)}>
            <button type="button" aria-expanded={showAll ? undefined : isOpen} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span className="tit">{item.title}</span>
              <i className="ico" aria-hidden="true" />
            </button>
            <div className="body">
              <div className="inner">
                <p>{item.desc}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
