"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminCall } from "@/lib/adminApi";
import { useAdmin } from "./AdminShell";
import { formatDate, newsHref } from "@/lib/news";

// 공지·멤버스 소식 목록 — 공개/비공개, 상단 고정 표시. 글쓰기·수정은 NewsEditor
export default function NewsAdminList() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const site = useAdmin()?.config?.siteUrl ?? "";

  useEffect(() => {
    adminCall("news", "list")
      .then(({ items }) => setRows(items))
      .catch((e) => {
        setError(e.message);
        setRows([]);
      });
  }, []);

  return (
    <>
      <header className="adm-head">
        <h1>공지·멤버스 소식</h1>
        <Link href="/admin/news/edit/" className="adm-btn is-primary">새 글 쓰기</Link>
      </header>
      <p className="adm-muted adm-help">최근에 등록한 글이 위에 보입니다. 공개로 저장한 글은 사이트의 멤버스 소식(/members/news)에 바로 보입니다(고정 글은 맨 위).</p>
      {error && <p className="form-error">{error}</p>}
      <div className="adm-card is-flush">
        <table className="adm-table">
          <thead><tr><th>번호</th><th>분류</th><th>제목</th><th>게시일</th><th>공개</th><th></th></tr></thead>
          <tbody>
            {rows === null && <tr><td colSpan={6} className="adm-muted">불러오는 중…</td></tr>}
            {rows?.length === 0 && <tr><td colSpan={6} className="adm-muted">아직 글이 없습니다.</td></tr>}
            {rows?.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.category}{r.is_pinned && <span className="adm-badge is-pin">고정</span>}</td>
                <td><Link className="adm-link" href={`/admin/news/edit/?id=${r.id}`}>{r.title}</Link></td>
                <td>{formatDate(r.published_at)}</td>
                <td>{r.is_published ? <span className="adm-badge is-done">공개</span> : <span className="adm-badge">비공개</span>}</td>
                <td>{r.is_published && <a className="adm-link" href={site + newsHref(r.id)} target="_blank" rel="noreferrer">사이트에서 보기 ↗</a>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
