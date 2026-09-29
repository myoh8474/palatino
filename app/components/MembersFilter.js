"use client";

import { useState } from "react";
import Link from "next/link";
import { YEARS, CATEGORIES, BRANDS, getBrandSlug } from "../data/brands";

export default function MembersFilter() {
  const [year, setYear] = useState(YEARS[0]);
  const [industry, setIndustry] = useState("전체");
  const [sub, setSub] = useState("전체");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("latest");

  const activeCategory = CATEGORIES.find((c) => c.label === industry) ?? null;

  function selectIndustry(label) {
    setIndustry(label);
    setSub("전체");
  }

  const filtered = BRANDS.filter(
    (b) =>
      b.year === year &&
      (industry === "전체" || b.industry === industry) &&
      (sub === "전체" || b.sub === sub) &&
      (search === "" || b.name.includes(search))
  );

  const COLUMNS = 3;

  return (
    <>
      {/* Year tabs */}
      <div className="year-tabs">
        {YEARS.map((y) => (
          <button
            key={y}
            type="button"
            className={`year-tab${y === year ? " active" : ""}`}
            onClick={() => setYear(y)}
          >
            {y}
          </button>
        ))}
      </div>

      {/* Category chips */}
      <div className="chip-row">
        <span
          className={`chip${industry === "전체" ? " active" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => selectIndustry("전체")}
        >
          전체
        </span>
        {CATEGORIES.map((cat) => (
          <span
            key={cat.label}
            className={`chip${industry === cat.label ? " active" : ""}`}
            role="button"
            tabIndex={0}
            onClick={() => selectIndustry(cat.label)}
          >
            {cat.label}
          </span>
        ))}
      </div>

      {/* Sub-category chips */}
      {activeCategory && (
        <div className="chip-row-sub">
          <span
            className={`chip-sub${sub === "전체" ? " active" : ""}`}
            role="button"
            tabIndex={0}
            onClick={() => setSub("전체")}
          >
            전체
          </span>
          {activeCategory.subs.map((s) => (
            <span
              key={s}
              className={`chip-sub${sub === s ? " active" : ""}`}
              role="button"
              tabIndex={0}
              onClick={() => setSub(s)}
            >
              {s}
            </span>
          ))}
        </div>
      )}

      {/* Search bar */}
      <div className="members-search-wrap">
        <div className="members-search">
          <input
            type="text"
            placeholder="기업명으로 검색하세요."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="button" onClick={() => {}}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" width="16" height="16">
              <circle cx="9" cy="9" r="6" />
              <path d="M13.5 13.5L18 18" />
            </svg>
            검색
          </button>
        </div>
      </div>

      {/* Count + sort bar */}
      <div className="members-meta-bar">
        <span className="members-count">
          총 <strong>{filtered.length}</strong>개 기업
        </span>
        <div className="members-sort">
          <button
            className={`members-sort-btn${sort === "latest" ? " active" : ""}`}
            onClick={() => setSort("latest")}
          >
            최신순
          </button>
          <button
            className={`members-sort-btn${sort === "name" ? " active" : ""}`}
            onClick={() => setSort("name")}
          >
            이름순
          </button>
        </div>
      </div>

      {/* Brand grid */}
      {filtered.length > 0 ? (
        <div className="brand-grid">
          {filtered.map((b, i) => (
            <Link href={`/members/${getBrandSlug(b)}`} className="brand-card" key={`${b.industry}-${b.sub}-${i}`}>
              <div className="brand-card-img">
                {b.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.logo} alt={b.name} />
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M4 21V8l8-5 8 5v13" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                )}
              </div>
              <div className="brand-card-body">
                <div className="brand-badge">{b.industry}</div>
                <div className="brand-name">{b.name}</div>
                <div className="brand-meta">{b.sub} · {b.year} 인증 · {b.consecutive}년 연속</div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p style={{ marginTop: "48px", fontSize: "14px", color: "var(--text-muted)" }}>
          해당 조건에 맞는 멤버스가 아직 없습니다.
        </p>
      )}
    </>
  );
}
