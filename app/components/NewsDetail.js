"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { fetchNews, formatDate, newsHref } from "@/lib/news";
import { mediaUrl } from "@/lib/api";

// 멤버스 소식 상세 본문 — 주소의 ?id= 글을 불러온다. 공개되지 않았거나 없는 글은 안내 문구.
// 2026-12-04 개편: 상단 배너 없이 가운데 정렬 제목(분류 · 날짜 · 제목), 본문, 이전 글·다음 글, "목록으로" 버튼.

// 빈 줄로 문단을 나누고, 문단 안의 줄바꿈은 그대로 살린다
function Body({ text }) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .filter((para) => para.trim() !== "")
    .map((para, i) => (
      <p key={i}>
        {para.split("\n").map((line, j) => (
          <span key={j}>
            {j > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
    ));
}

function NavRow({ label, post, empty }) {
  return (
    <li className="news-view-nav-row">
      <span className="news-view-nav-label">{label}</span>
      {post ? (
        <Link href={newsHref(post.id)} className="news-view-nav-link">{post.title}</Link>
      ) : (
        <span className="news-view-nav-empty">{empty}</span>
      )}
    </li>
  );
}

export default function NewsDetail() {
  const id = Number(useSearchParams().get("id"));
  const valid = Number.isInteger(id) && id > 0;
  const [loaded, setLoaded] = useState({ id: null, data: null });
  // undefined = 불러오는 중, null = 없음
  const data = !valid ? null : loaded.id === id ? loaded.data : undefined;
  const item = data ? data.item : data;

  useEffect(() => {
    if (!valid) return;
    fetchNews(id)
      .then((d) => {
        const ok = d.item ? d : null; // 서버는 공개 글만 돌려준다
        setLoaded({ id, data: ok });
        if (ok) document.title = `${ok.item.title} | 팔라티노 멤버스`;
      })
      .catch(() => setLoaded({ id, data: null }));
  }, [id, valid]);

  const cover = mediaUrl(item?.cover_path);

  return (
    <section className="news-view">
      <div className="innerWrap">
        <article className="news-view-inner" aria-busy={item === undefined}>
          {item && (
            <>
              <header className="news-view-head">
                <p className="news-view-meta">
                  <span className="news-view-cat">{item.category}</span>
                  <time className="news-view-date" dateTime={String(item.published_at).slice(0, 10)}>{formatDate(item.published_at)}</time>
                </p>
                <h1 className="news-view-title">{item.title}</h1>
              </header>
              <div className="news-view-body">
                {/* 관리자가 올린 이미지(회사 서버 /api/media.php) — 파일 교체형 Media 자리가 아니라 글마다 다른 첨부 이미지 */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {cover && <img className="news-view-cover" src={cover} alt="" />}
                <Body text={item.body} />
              </div>
              <ul className="news-view-nav">
                <NavRow label="이전 글" post={data.prev} empty="이전 글이 없습니다." />
                <NavRow label="다음 글" post={data.next} empty="다음 글이 없습니다." />
              </ul>
            </>
          )}
          {item === null && (
            <header className="news-view-head">
              <h1 className="news-view-title">글을 찾을 수 없습니다</h1>
              <p className="news-view-missing">삭제되었거나 공개되지 않은 글입니다.</p>
            </header>
          )}
          {item !== undefined && (
            <div className="news-view-actions">
              <Link href="/members/news" className="btn btn-line">목록으로</Link>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
