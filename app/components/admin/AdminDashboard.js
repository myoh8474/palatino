"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminCall } from "@/lib/adminApi";
import { KIND_LABEL, STATUS_LABEL } from "@/lib/applications";
import { formatDateTime } from "./format";

// 대시보드 — 처리 안 된 신청 수, 최근 신청 5건, 소식 글 수
export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    adminCall("dashboard")
      .then(({ stats, recent }) => {
        setStats(stats);
        setRecent(recent);
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <header className="adm-head">
        <h1>대시보드</h1>
      </header>
      {error && <p className="form-error">{error}</p>}
      <div className="adm-stats">
        <Link href="/admin/applications/?status=new"><strong>{stats?.fresh ?? "–"}</strong><span>새 신청</span></Link>
        <Link href="/admin/applications/?status=reviewing"><strong>{stats?.reviewing ?? "–"}</strong><span>검토중</span></Link>
        <Link href="/admin/news"><strong>{stats?.published ?? "–"}</strong><span>공개 소식</span></Link>
        <Link href="/admin/news"><strong>{stats?.drafts ?? "–"}</strong><span>비공개 글</span></Link>
      </div>
      <section className="adm-card">
        <div className="adm-card-head">
          <h2>최근 신청</h2>
          <Link href="/admin/applications" className="adm-link">전체 보기 →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="adm-muted">아직 들어온 신청이 없습니다.</p>
        ) : (
          <table className="adm-table">
            <thead><tr><th>접수일시</th><th>종류</th><th>회사명</th><th>담당자</th><th>상태</th></tr></thead>
            <tbody>
              {recent.map((r) => (
                <tr key={r.id}>
                  <td>{formatDateTime(r.created_at)}</td>
                  <td>{KIND_LABEL[r.kind]}</td>
                  <td><Link href={`/admin/applications/view/?id=${r.id}`} className="adm-link">{r.company}</Link></td>
                  <td>{r.name}</td>
                  <td><span className={`adm-badge is-${r.status}`}>{STATUS_LABEL[r.status]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
