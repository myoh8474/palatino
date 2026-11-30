"use client";
// 좌우 분할 쇼케이스 — 화면을 채운 배경 이미지 위를 가운데 세로선으로 나눠 두 항목을 보여 준다.
// 한쪽에 마우스를 올리거나(키보드 포커스·탭 포함) 하면 배경이 그 항목의 이미지로 서서히 바뀌고,
// 그쪽 절반만 조금 더 어두워지며 설명과 링크가 나타난다. 처음에는 첫 항목이 선택된 상태.
// items: [{ en, title, lead, desc?, href?, external?, more?, media: <Media … /> }] — external이면 새 창으로 여는 바깥 링크 — 두 개 기준. desc의 {중괄호}는 강조 글자
// label: 배너 위 가운데 섹션 라벨 (선택)
// 동작 줄이기 설정이면 globals.css에서 전환 시간을 0으로 둔다.
// 휴대폰 폭도 좌우 분할 그대로 — 누른 쪽이 선택되고, 선택된 쪽에만 버튼이 보이며 그 칸을 누르면 이동한다(globals.css).
import Link from "next/link";
import { useState } from "react";
import { Emph } from "../emphasis";

export default function SplitShowcase({ items, label }) {
  const [active, setActive] = useState(0);

  return (
    <div className="splitShow">
      <div className="splitShow-bg" aria-hidden="true">
        {items.map((item, i) => (
          <div className={`splitShow-img${i === active ? " is-on" : ""}`} key={item.title}>
            {item.media}
          </div>
        ))}
        <span className="splitShow-veil" />
      </div>

      <div className="splitShow-cols">
        {items.map((item, i) => (
          <div
            className={`splitShow-col${i === active ? " is-active" : ""}`}
            key={item.title}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <div className="splitShow-text">
              {item.en && <span className="splitShow-en">{item.en}</span>}
              <h4 className="splitShow-tit">{item.title}</h4>
              <p className="splitShow-lead">{item.lead}</p>
              <div className="splitShow-more">
                {item.desc && <p><Emph text={item.desc} /></p>}
                {item.href && (() => {
                  const cls = `moreBtn${(item.more ?? "자세히 보기") === "자세히 보기" ? " is-plain" : ""}`;
                  const inner = (
                    <>
                      {item.more ?? "자세히 보기"}
                      <i className="arr" />
                    </>
                  );
                  // external: 바깥 사이트는 새 창으로
                  return item.external ? (
                    <a href={item.href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>
                  ) : (
                    <Link href={item.href} className={cls}>{inner}</Link>
                  );
                })()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 배너 위 가운데 섹션 라벨 (2026-10-26 기획 피드백: "멤버스 혜택") */}
      {label && <h3 className="splitShow-label">{label}</h3>}

      {/* 가운데 세로선 위 + 표시 */}
      <span className="splitShow-plus" aria-hidden="true" />
    </div>
  );
}
