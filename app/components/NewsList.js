"use client";

import { useState } from "react";
import Link from "next/link";
import { NEWS, PER_PAGE } from "../data/news";

export default function NewsList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = NEWS.filter(
    (n) => search === "" || n.title.includes(search) || n.summary.includes(search)
  );
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const items = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const offset = (page - 1) * PER_PAGE;

  function handleSearch(e) {
    setSearch(e.target.value);
    setPage(1);
  }

  return (
    <>
      <div className="news-meta-row">
        <span className="news-total">총 {filtered.length}건</span>
        <div className="news-search">
          <input
            type="text"
            placeholder="검색어를 입력하세요"
            value={search}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="news-list">
        {items.map((item, i) => (
          <Link href={`/members/news/${item.slug}`} className="news-item" key={item.id}>
            <span className="news-num">{offset + i + 1}</span>
            <span className="news-title">{item.title}</span>
            <span className="news-date">{item.date}</span>
          </Link>
        ))}
      </div>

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
    </>
  );
}
