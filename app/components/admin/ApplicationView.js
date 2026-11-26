"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { adminCall, saveBlob } from "@/lib/adminApi";
import { KIND_LABEL, STATUS_LABEL } from "@/lib/applications";
import { formatDateTime, formatSize } from "./format";

// 신청서 상세 — 내용 보기, 첨부 내려받기, 처리 상태·관리자 메모 저장, 삭제 (열람·내려받기는 활동 기록에 남는다)
export default function ApplicationView() {
  const router = useRouter();
  const id = Number(useSearchParams().get("id"));
  const valid = Number.isInteger(id) && id > 0;
  const [loaded, setRow] = useState(undefined);
  const row = valid ? loaded : null;
  const [status, setStatus] = useState("new");
  const [memo, setMemo] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!valid) return;
    adminCall("applications", "get", { id })
      .then(({ item }) => {
        setRow(item ?? null);
        if (item) {
          setStatus(item.status);
          setMemo(item.admin_memo ?? "");
        }
      })
      .catch(() => setRow(null));
  }, [id, valid]);

  async function save() {
    setSaving(true);
    setNotice("");
    try {
      const { item } = await adminCall("applications", "update", { id, status, memo });
      setRow(item);
      setNotice("저장했습니다.");
    } catch (e) {
      setNotice(e.message || "저장하지 못했습니다.");
    }
    setSaving(false);
  }

  async function openFile(file) {
    try {
      saveBlob(await adminCall("applications", "file", { file_id: file.id }, { file: true }), file.name);
    } catch (e) {
      alert(e.message || "파일을 열 수 없습니다.");
    }
  }

  async function remove() {
    if (!confirm("이 신청서와 첨부 파일을 완전히 삭제합니다. 되돌릴 수 없습니다. 계속할까요?")) return;
    try {
      await adminCall("applications", "delete", { id });
      router.push("/admin/applications/");
    } catch (e) {
      alert(e.message || "삭제하지 못했습니다.");
    }
  }

  if (row === undefined) return <p className="adm-muted">불러오는 중…</p>;
  if (row === null) return <p className="adm-muted">신청서를 찾을 수 없습니다. <Link className="adm-link" href="/admin/applications/">목록으로</Link></p>;

  const fields = [
    ["종류", KIND_LABEL[row.kind] + (row.category ? ` · ${row.category}` : "")],
    ["접수일시", formatDateTime(row.created_at)],
    ["회사명", row.company],
    ["브랜드명", row.brand],
    ["업종", row.industry],
    ["담당자", [row.name, row.dept, row.position].filter(Boolean).join(" · ")],
    ["연락처", row.phone],
    ["이메일", row.email],
    ["개인정보 동의", `${formatDateTime(row.privacy_agreed_at)} (문구 판: ${row.privacy_version})`],
  ];

  return (
    <>
      <header className="adm-head">
        <div>
          <Link href="/admin/applications/" className="adm-link">← 신청서 목록</Link>
          <h1>{row.company}{row.brand ? ` / ${row.brand}` : ""}</h1>
        </div>
        <span className={`adm-badge is-${row.status}`}>{STATUS_LABEL[row.status]}</span>
      </header>

      <div className="adm-grid">
        <section className="adm-card">
          <h2>신청 내용</h2>
          <dl className="adm-dl">
            {fields.map(([k, v]) => v ? (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>) : null)}
          </dl>
          {row.message && (
            <>
              <h3 className="adm-sub">내용</h3>
              <p className="adm-pre">{row.message}</p>
            </>
          )}
          {row.attachments?.length > 0 && (
            <>
              <h3 className="adm-sub">첨부 서류</h3>
              <ul className="adm-files">
                {row.attachments.map((a) => (
                  <li key={a.id}>
                    <span>{a.label}</span>
                    <button type="button" className="adm-link" onClick={() => openFile(a)}>{a.name}</button>
                    <span className="adm-muted">{formatSize(a.size)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="adm-card">
          <h2>처리</h2>
          <label className="adm-field">
            <span>상태</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="adm-field">
            <span>관리자 메모 (신청자에게 보이지 않음)</span>
            <textarea rows={6} value={memo} onChange={(e) => setMemo(e.target.value)} />
          </label>
          <div className="adm-actions">
            <button type="button" className="adm-btn is-primary" onClick={save} disabled={saving}>{saving ? "저장 중…" : "저장"}</button>
            {notice && <span className="adm-muted" role="status">{notice}</span>}
          </div>
          <p className="adm-muted adm-meta">마지막 수정 {formatDateTime(row.updated_at)}</p>
          <hr className="adm-hr" />
          <button type="button" className="adm-btn is-danger" onClick={remove}>신청서 삭제</button>
        </section>
      </div>
    </>
  );
}
