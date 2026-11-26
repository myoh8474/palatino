"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { adminCall } from "@/lib/adminApi";
import { formatDateTime } from "./format";

// 관리자 활동 기록 — 누가 언제 무엇을 했는지 (로그인, 신청서 열람·수정·삭제, 첨부 내려받기, 내보내기, 글·계정 변경)
// 보관 기간: [확정 필요: 접속 기록 보관 기간]
const ACTION_LABEL = {
  login: "로그인",
  login_fail: "로그인 실패",
  login_lock: "로그인 잠금",
  logout: "로그아웃",
  password_change: "내 비밀번호 변경",
  admin_setup: "첫 관리자 생성",
  admin_create: "관리자 추가",
  admin_activate: "관리자 다시 사용",
  admin_deactivate: "관리자 사용 중지",
  admin_reset_password: "관리자 비밀번호 재설정",
  application_view: "신청서 열람",
  application_update: "신청서 처리",
  application_delete: "신청서 삭제",
  application_export: "신청서 내보내기",
  file_download: "첨부 내려받기",
  news_create: "글 작성",
  news_update: "글 수정",
  news_delete: "글 삭제",
};

export default function AdminLogs() {
  const router = useRouter();
  const page = Math.max(1, Number(useSearchParams().get("page")) || 1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    adminCall("logs", "list", { page })
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e.message));
    return () => { alive = false; };
  }, [page]);

  const pages = data ? Math.ceil(data.total / data.perPage) : 0;

  return (
    <>
      <header className="adm-head">
        <h1>활동 기록</h1>
      </header>
      <p className="adm-muted adm-help">개인정보(신청서)를 누가 언제 열람·수정·삭제·내려받았는지 확인할 수 있습니다.</p>
      {error && <p className="form-error">{error}</p>}
      <div className="adm-card is-flush">
        <table className="adm-table">
          <thead><tr><th>일시</th><th>관리자</th><th>활동</th><th>대상</th><th>내용</th><th>접속 IP</th></tr></thead>
          <tbody>
            {!data && !error && <tr><td colSpan={6} className="adm-muted">불러오는 중…</td></tr>}
            {data?.items.length === 0 && <tr><td colSpan={6} className="adm-muted">기록이 없습니다.</td></tr>}
            {data?.items.map((r) => (
              <tr key={r.id}>
                <td>{formatDateTime(r.created_at)}</td>
                <td>{r.admin_email}</td>
                <td>{ACTION_LABEL[r.action] ?? r.action}</td>
                <td>{r.target}</td>
                <td>{r.detail}</td>
                <td>{r.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div className="adm-pager">
          {Array.from({ length: Math.min(pages, 50) }, (_, i) => i + 1).map((p) => (
            <button key={p} type="button" className={p === page ? "is-on" : undefined} onClick={() => router.push(`/admin/logs/?page=${p}`)}>{p}</button>
          ))}
        </div>
      )}
    </>
  );
}
