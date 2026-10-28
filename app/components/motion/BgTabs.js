"use client";
// 블랙 배경 탭 — 왼쪽에 기관 목록(설명은 모두 펼침), 오른쪽 위 이미지 + 오른쪽 아래 큰 영문 글자.
// 마우스를 올리거나 포커스한 항목만 밝아지고 나머지는 흐려지며, 오른쪽 이미지가 그 항목의 사진으로 서서히 바뀐다(2026-10-26).
// items: [{ role?, title, desc, href, more, media? }] — desc의 "\n"은 PC·태블릿에서만 줄바꿈(휴대폰은 화면 폭에 맞춰 흐름) — media가 있는 항목이 하나라도 있으면 이미지 영역을 보인다 (태블릿·휴대폰은 숨김)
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
            <li className={i === active ? "active" : ""} key={Array.isArray(item.title) ? item.title.join() : item.title}>
              {/* role: 항목 위 작은 라벨 (주최·주관), title: 문자열 또는 여러 줄 배열 (2026-10-26) */}
              {item.role && <p className="serviceRole">{item.role}</p>}
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
                {Array.isArray(item.title) ? item.title.map((t) => <span className="serviceTitleLine" key={t}>{t}</span>) : item.title}
              </button>
              <div className="desc" onMouseEnter={() => setActive(i)}>
                <p>
                  {String(item.desc).split("\n").map((line, j, arr) => (
                    <span key={j}>{line}{j < arr.length - 1 && <> <br className="br-pc" /></>}</span>
                  ))}
                </p>
                <Link href={item.href} className={`moreBtn${item.more === "자세히 보기" ? " is-plain" : ""}`} onFocus={() => setActive(i)}>
                  {item.more}
                  <i className="arr" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        {(big || items.some((it) => it.media)) && (
          <div className="serviceVisual">
            {items.some((it) => it.media) && (
              <div className="serviceThumb" aria-hidden="true">
                {items.map((it, i) => (
                  <div className={`serviceThumb-img${i === active ? " is-on" : ""}`} key={i}>
                    {it.media}
                  </div>
                ))}
              </div>
            )}
            {big && <p className="serviceBig">{big}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
