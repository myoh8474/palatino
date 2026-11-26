"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { adminCall } from "@/lib/adminApi";
import { KIND_LABEL, STATUS_LABEL } from "@/lib/applications";
import { downloadCsv, formatDateTime } from "./format";

// 신청서 목록 — 종류·상태 필터, 검색(회사·브랜드·담당자·연락처·이메일), 엑셀(CSV) 내보내기
export default function ApplicationsList() {
  const router = useRouter();
  const params = useSearchParams();
  const kind = params.get("kind") ?? "";
  const status = params.get("status") ?? "";
  const q = params.get("q") ?? "";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const [rows, setRows] = useState(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(q);
  const [perPage, setPerPage] = useState(20);

  useEffect(() => {
    let alive = true;
    adminCall("applications", "list", { kind, status, q, page })
      .then((d) => {
        if (!alive) return;
        setError("");
        setRows(d.items);
        setTotal(d.total);
        setPerPage(d.perPage);
      })
      .catch((e) => {
        if (!alive) return;
        setError(e.message || "목록을 불러오지 못했습니다.");
        setRows([]);
      });
    return () => { alive = false; };
  }, [kind, status, q, page]);

  function setParam(next) {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    if (!("page" in next)) p.delete("page");
    router.push(`/admin/applications/?${p.toString()}`);
  }

  async function exportCsv() {
    let data;
    try {
      data = (await adminCall("applications", "export", { kind, status, q })).items;
    } catch (e) {
      return alert(e.message || "내보내기에 실패했습니다.");
    }
    downloadCsv(
      `팔라티노_신청서_${new Date().toISOString().slice(0, 10)}.csv`,
      ["번호", "접수일시", "종류", "상태", "상담 항목", "회사명", "브랜드명", "업종", "담당자", "부서", "직책", "연락처", "이메일", "내용", "첨부", "동의 일시", "동의 문구 판", "관리자 메모"],
      data.map((r) => [
        r.id, formatDateTime(r.created_at), KIND_LABEL[r.kind], STATUS_LABEL[r.status], r.category, r.company, r.brand, r.industry,
        r.name, r.dept, r.position, r.phone, r.email, r.message, (r.attachments ?? []).map((a) => a.name).join(" / "),
        formatDateTime(r.privacy_agreed_at), r.privacy_version, r.admin_memo,
      ])
    );
  }

  const pages = Math.ceil(total / perPage);

  return (
    <>
      <header className="adm-head">
        <h1>신청서 관리</h1>
        <button type="button" className="adm-btn" onClick={exportCsv} disabled={!total}>엑셀(CSV) 내보내기</button>
      </header>

      <div className="adm-filters">
        <select aria-label="종류" value={kind} onChange={(e) => setParam({ kind: e.target.value })}>
          <option value="">전체 종류</option>
          {Object.entries(KIND_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select aria-label="상태" value={status} onChange={(e) => setParam({ status: e.target.value })}>
          <option value="">전체 상태</option>
          {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <form onSubmit={(e) => { e.preventDefault(); setParam({ q: search.trim() }); }} className="adm-search">
          <input type="search" placeholder="회사·브랜드·담당자·연락처·이메일" aria-label="검색" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button type="submit" className="adm-btn">검색</button>
        </form>
        <span className="adm-muted">총 {total}건</span>
      </div>

      {error && <p className="form-error">{error}</p>}
      <div className="adm-card is-flush">
        <table className="adm-table">
          <thead>
            <tr><th>번호</th><th>접수일시</th><th>종류</th><th>회사명 / 브랜드</th><th>업종</th><th>담당자</th><th>연락처</th><th>상태</th></tr>
          </thead>
          <tbody>
            {rows === null && <tr><td colSpan={8} className="adm-muted">불러오는 중…</td></tr>}
            {rows?.length === 0 && <tr><td colSpan={8} className="adm-muted">해당하는 신청서가 없습니다.</td></tr>}
            {rows?.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{formatDateTime(r.created_at)}</td>
                <td>{KIND_LABEL[r.kind]}{r.category ? ` · ${r.category}` : ""}</td>
                <td><Link className="adm-link" href={`/admin/applications/view/?id=${r.id}`}>{r.company}{r.brand ? ` / ${r.brand}` : ""}</Link></td>
                <td>{r.industry}</td>
                <td>{r.name}</td>
                <td>{r.phone}</td>
                <td><span className={`adm-badge is-${r.status}`}>{STATUS_LABEL[r.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="adm-pager">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button key={p} type="button" className={p === page ? "is-on" : undefined} onClick={() => setParam({ page: String(p) })}>{p}</button>
          ))}
        </div>
      )}
    </>
  );
}
