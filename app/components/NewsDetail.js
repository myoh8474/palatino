"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import SubPageHeader from "./SubPageHeader";
import { fetchNews, formatDate } from "@/lib/news";
import { mediaUrl } from "@/lib/api";

// 멤버스 소식 상세 본문 — 주소의 ?id= 글을 불러온다. 공개되지 않았거나 없는 글은 안내 문구.
export default function NewsDetail() {
  const id = Number(useSearchParams().get("id"));
  const valid = Number.isInteger(id) && id > 0;
  const [loaded, setLoaded] = useState({ id: null, item: null });
  // undefined = 불러오는 중, null = 없음
  const item = !valid ? null : loaded.id === id ? loaded.item : undefined;

  useEffect(() => {
    if (!valid) return;
    fetchNews(id)
      .then((d) => {
        const ok = d || null; // 서버는 공개 글만 돌려준다
        setLoaded({ id, item: ok });
        if (ok) document.title = `${ok.title} | 팔라티노 멤버스`;
      })
      .catch(() => setLoaded({ id, item: null }));
  }, [id, valid]);

  const title = item === undefined ? " " : item ? item.title : "글을 찾을 수 없습니다";
  const cover = mediaUrl(item?.cover_path);

  return (
    <>
      <SubPageHeader label="News" title={title} hideBanner />
      <section className="subSec">
        <div className="innerWrap">
          <div className="news-detail">
            {item && (
              <>
                <div className="news-detail-meta">
                  <span className="news-date">{formatDate(item.published_at)}</span>
                  <span className="news-category">{item.category}</span>
                </div>
                <div className="news-detail-body">
                  {/* 관리자가 올린 이미지(회사 서버 /api/media.php) — 파일 교체형 Media 자리가 아니라 글마다 다른 첨부 이미지 */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {cover && <img className="news-detail-cover" src={cover} alt="" />}
                  {item.body.split("\n").map((line, i) => (line === "" ? <br key={i} /> : <p key={i}>{line}</p>))}
                </div>
              </>
            )}
            {item === null && <p className="news-empty">삭제되었거나 공개되지 않은 글입니다.</p>}
            <div className="news-detail-back">
              <Link href="/members/news" className="news-back-link">← 목록으로</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
