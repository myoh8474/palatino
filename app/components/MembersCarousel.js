"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { BRANDS, getBrandSlug } from "../data/brands";
import Media from "./Media";

const INDUSTRIES = [
  "뷰티·코스메틱", "F&B·외식", "웨딩·이벤트", "주얼리·시계",
  "리빙·홈퍼니싱", "패션·잡화", "헬스&웰니스", "인테리어·건축자재",
];

const ITEMS = INDUSTRIES.map((industry) => {
  // 상세 페이지가 있는 브랜드를 먼저 보여 준다
  const brand = BRANDS.find((b) => b.industry === industry && b.slug) ?? BRANDS.find((b) => b.industry === industry);
  return {
    industry,
    href: brand ? `/members/${getBrandSlug(brand)}` : "/members/intro",
    name: brand?.name ?? "",
    desc: "", // 브랜드 한 줄 소개 미정 — 비어 있으면 표시하지 않음 (2026-11-30 [확정 필요] 표시 삭제)
  };
});

// 카드 폭은 CSS 변수 --mc-card-w(globals.css, 화면 폭에 따라 다름), 간격은 .mc-track gap(8px)과 같아야 한다
const STEP = "(var(--mc-card-w) + 8px)";
const DURATION = 3000;

export default function MembersCarousel({ footerLink }) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  // 복제 아이템으로 seamless 루프
  const items = [...ITEMS, ...ITEMS]; // seamless loop 복제

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => prev + 1);
      setAnimate(true);
    }, DURATION);
    return () => clearInterval(timer);
  }, [paused]);

  // 복제 구간 도달 시 트랜지션 없이 처음으로 리셋
  useEffect(() => {
    if (index >= ITEMS.length) {
      const t = setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 500);
      return () => clearTimeout(t);
    }
  }, [index]);

  const shift = (dir) => {
    setAnimate(true);
    setIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return ITEMS.length - 1;
      return next;
    });
  };

  return (
    <div className="mc-outer">
      <div
        className="mc-track"
        style={{
          transform: `translateX(calc(${STEP} * ${-index}))`,
          transition: animate ? "transform 0.5s cubic-bezier(0.4,0,0.2,1)" : "none",
        }}
      >
        {items.map((item, i) => (
          <Link className="mc-card" href={item.href} key={i}>
            <Media
              className="thumbBox"
              src={`main/04_member-${(i % ITEMS.length) + 1}`}
              label={`${item.industry} 대표 브랜드`}
              ratio="1:1"
            />
            <div className="textArea">
              <p className="cat">{item.industry}</p>
              {item.name && <h6 className="contentTitle">{item.name}</h6>}
              {item.desc && <p className="contentText">{item.desc}</p>}
            </div>
          </Link>
        ))}
      </div>

      <div className="mc-controls">
        <div className="mc-progress-wrap">
          <div
            className="mc-progress-bar"
            style={{ width: `${((index % ITEMS.length) + 1) / ITEMS.length * 100}%` }}
          />
        </div>
        <div className="mc-arrows">
          <button className="mc-btn" onClick={() => shift(-1)} aria-label="이전">‹</button>
          <button
            className="mc-btn mc-pause"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "재생" : "정지"}
          >
            {paused ? "▶" : "⏸"}
          </button>
          <button className="mc-btn" onClick={() => shift(1)} aria-label="다음">›</button>
        </div>
        {footerLink && <div className="mc-footer-link">{footerLink}</div>}
      </div>
    </div>
  );
}
