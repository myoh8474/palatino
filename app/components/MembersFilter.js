"use client";

import { useState } from "react";
import Link from "next/link";
import { YEARS, CATEGORIES, BRANDS, getBrandSlug } from "../data/brands";

export default function MembersFilter() {
  const [year, setYear] = useState(YEARS[0]);
  const [industry, setIndustry] = useState("전체");
  const [sub, setSub] = useState("전체");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);

  const PER_PAGE = 15;

  const activeCategory = CATEGORIES.find((c) => c.label === industry) ?? null;

  function selectIndustry(label) {
    setIndustry(label);
    setSub("전체");
    setPage(1);
  }

  const filtered = BRANDS.filter(
    (b) =>
      b.year === year &&
      (industry === "전체" || b.industry === industry) &&
      (sub === "전체" || b.sub === sub)
  );

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="members-layout">

      {/* 좌측 사이드바 */}
      <aside className="members-sidebar">
        <div className="members-sidebar-box">
          <div className="members-sidebar-label">업종</div>
          <button
            type="button"
            className={`members-sidebar-item${industry === "전체" ? " active" : ""}`}
            onClick={() => selectIndustry("전체")}
          >
            전체
          </button>
          {CATEGORIES.map((cat) => (
            <div key={cat.label}>
              <button
                type="button"
                className={`members-sidebar-item${industry === cat.label ? " active" : ""}`}
                onClick={() => selectIndustry(cat.label)}
              >
                {cat.label}
              </button>
              {industry === cat.label && (
                <div className="members-sidebar-subs">
                  <button
                    type="button"
                    className={`members-sidebar-sub${sub === "전체" ? " active" : ""}`}
                    onClick={() => setSub("전체")}
                  >
                    전체
                  </button>
                  {cat.subs.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`members-sidebar-sub${sub === s ? " active" : ""}`}
                      onClick={() => setSub(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* 우측 콘텐츠 */}
      <div className="members-content">

        {/* 연도 탭 */}
        <div className="members-year-tabs">
          {YEARS.map((y) => (
            <button
              key={y}
              type="button"
              className={`members-year-tab${y === year ? " active" : ""}`}
              onClick={() => { setYear(y); setPage(1); }}
            >
              {y}
            </button>
          ))}
        </div>

        <div className="members-meta-bar">
          <span className="members-count">총 <strong>{filtered.length}</strong>개 기업</span>
          <div className="members-sort">
            <button className={`members-sort-btn${sort === "latest" ? " active" : ""}`} onClick={() => { setSort("latest"); setPage(1); }}>최신순</button>
            <button className={`members-sort-btn${sort === "name" ? " active" : ""}`} onClick={() => { setSort("name"); setPage(1); }}>이름순</button>
          </div>
        </div>

        {paged.length > 0 ? (
          <div className="brand-grid">
            {paged.map((b, i) => (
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

        {totalPages > 1 && (
          <div className="news-pagination">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                className={`news-page-btn${p === page ? " active" : ""}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
