"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { BRANDS, getBrandSlug } from "../data/brands";

const INDUSTRIES = [
  "뷰티·코스메틱", "F&B·외식", "웨딩·이벤트", "주얼리·시계",
  "리빙·홈퍼니싱", "패션·잡화", "헬스&웰니스", "인테리어·건축자재",
];

const ITEMS = INDUSTRIES.map((industry) => {
  const brand = BRANDS.find((b) => b.industry === industry);
  return {
    industry,
    href: brand ? `/members/${getBrandSlug(brand)}` : "/members/intro",
    name: brand?.name ?? "[확정 필요: 브랜드명]",
    desc: "[확정 필요: 브랜드 한 줄 소개]",
  };
});

const CARD_W = 380;
const GAP = 24;
const STEP = CARD_W + GAP;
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
          transform: `translateX(-${index * STEP}px)`,
          transition: animate ? "transform 0.5s cubic-bezier(0.4,0,0.2,1)" : "none",
        }}
      >
        {items.map((item, i) => (
          <Link className="mc-card" href={item.href} key={i}>
            <div className="mc-img">
              <span>[이미지] 업종 대표 브랜드 · 4:3</span>
            </div>
            <div className="mc-body">
              <div className="mc-badge">{item.industry}</div>
              <div className="mc-name">{item.name}</div>
              <div className="mc-desc">{item.desc}</div>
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
