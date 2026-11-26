"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PER_PAGE, fetchPublishedNews, formatDate, newsHref } from "@/lib/news";

// 멤버스 소식 목록 — 관리자 화면에서 공개한 글을 불러온다. 상단 고정 글이 먼저, 그다음 최신순.
export default function NewsList() {
  const [news, setNews] = useState(null); // null = 불러오는 중
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchPublishedNews().then(setNews).catch(() => setFailed(true));
  }, []);

  const filtered = (news ?? []).filter(
    (n) => search === "" || n.title.includes(search) || (n.summary ?? "").includes(search)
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
            aria-label="소식 검색"
            value={search}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="news-list" aria-busy={news === null && !failed}>
        {failed && <p className="news-empty">소식을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>}
        {news === null && !failed && <p className="news-empty">불러오는 중…</p>}
        {news && items.length === 0 && <p className="news-empty">{search ? "검색 결과가 없습니다." : "등록된 소식이 없습니다."}</p>}
        {items.map((item, i) => (
          <Link href={newsHref(item.id)} className="news-item" key={item.id}>
            <span className="news-num">{item.is_pinned ? <em className="news-pin">공지</em> : filtered.length - (offset + i)}</span>
            <span className="news-title">{item.title}</span>
            <span className="news-date">{formatDate(item.published_at)}</span>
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
              aria-current={p === page ? "page" : undefined}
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
