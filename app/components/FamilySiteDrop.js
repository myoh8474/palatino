"use client";

import { useState, useRef, useEffect } from "react";
import { MALL_URL } from "../config/links";

const SITES = [
  { label: "한국프리미엄 진흥원", url: "https://www.kpbrand.kr/" },
  // "탑브랜드"(https://www.top-brand.kr/)는 2026-12-03 사용자 요청으로 삭제
  { label: "팔라티노몰", url: MALL_URL }, // 2026-11-30 링크 연결, 이름 "팔라티노 쇼핑몰" → "팔라티노몰" (사용자 요청)
];

export default function FamilySiteDrop() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="family-wrap" ref={ref}>
      {open && (
        <ul className="family-list">
          {SITES.map(({ label, url }) =>
            url ? (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer">{label}</a>
              </li>
            ) : (
              <li key={label} className="family-tbd">{label} <span>(미정)</span></li>
            )
          )}
        </ul>
      )}
      <button className="family-btn" onClick={() => setOpen((v) => !v)}>
        패밀리 사이트
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transform: open ? "none" : "rotate(180deg)", transition: "transform .2s" }}>
          <path d="M1 5L5 1L9 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}
