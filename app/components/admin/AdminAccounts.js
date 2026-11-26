"use client";

import { useCallback, useEffect, useState } from "react";
import { adminCall } from "@/lib/adminApi";
import { formatDateTime } from "./format";

// 관리자 계정 — 담당자 추가, 사용 중지/다시 사용, 비밀번호 재설정, 내 비밀번호 변경
// 모든 관리자의 권한은 같다. 비밀번호: 영문·숫자 포함 10자 이상
export default function AdminAccounts() {
  const [rows, setRows] = useState(null);
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    adminCall("admins", "list")
      .then((d) => {
        setRows(d.items);
        setMe(d.me);
      })
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function toggle(r) {
    const next = !r.is_active;
    if (!next && !confirm(`${r.email} 계정을 사용 중지합니다. 이 계정으로는 로그인할 수 없게 됩니다.`)) return;
    try {
      await adminCall("admins", "set_active", { id: r.id, active: next });
      load();
    } catch (e) {
      alert(e.message);
    }
  }

  async function resetPassword(r) {
    const password = prompt(`${r.email} 계정의 새 비밀번호 (영문·숫자 포함 10자 이상)\n담당자에게 따로 알려 주고, 로그인 후 바로 바꾸도록 안내하세요.`);
    if (!password) return;
    try {
      await adminCall("admins", "reset_password", { id: r.id, password });
      alert("비밀번호를 바꿨습니다.");
      load();
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <>
      <header className="adm-head">
        <h1>관리자 계정</h1>
      </header>
      {error && <p className="form-error">{error}</p>}

      <div className="adm-card is-flush">
        <table className="adm-table">
          <thead><tr><th>이름</th><th>이메일</th><th>상태</th><th>마지막 로그인</th><th>만든 날</th><th></th></tr></thead>
          <tbody>
            {rows === null && <tr><td colSpan={6} className="adm-muted">불러오는 중…</td></tr>}
            {rows?.map((r) => (
              <tr key={r.id}>
                <td>{r.name}{r.id === me && <span className="adm-badge is-pin">나</span>}</td>
                <td>{r.email}</td>
                <td>
                  {r.is_active ? <span className="adm-badge is-done">사용</span> : <span className="adm-badge">중지</span>}
                  {r.is_locked && <span className="adm-badge is-locked">잠김</span>}
                </td>
                <td>{formatDateTime(r.last_login_at) || "-"}</td>
                <td>{formatDateTime(r.created_at)}</td>
                <td>
                  <div className="adm-actions">
                    <button type="button" className="adm-btn is-small" onClick={() => resetPassword(r)}>비밀번호 재설정</button>
                    {r.id !== me && (
                      <button type="button" className="adm-btn is-small" onClick={() => toggle(r)}>{r.is_active ? "사용 중지" : "다시 사용"}</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="adm-grid is-even">
        <AddAdmin onDone={load} />
        <ChangePassword />
      </div>
    </>
  );
}

function AddAdmin({ onDone }) {
  const empty = { name: "", email: "", password: "" };
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      await adminCall("admins", "create", { ...form, email: form.email.trim() });
      setForm(empty);
      setNotice("계정을 만들었습니다. 담당자에게 이메일과 비밀번호를 따로 알려 주세요.");
      onDone();
    } catch (err) {
      setNotice(err.message);
    }
    setBusy(false);
  }

  return (
    <form className="adm-card" onSubmit={submit}>
      <h2>담당자 추가</h2>
      <label className="adm-field">
        <span>이름</span>
        <input type="text" value={form.name} onChange={set("name")} maxLength={50} required />
      </label>
      <label className="adm-field">
        <span>이메일 (로그인 아이디)</span>
        <input type="email" autoComplete="off" value={form.email} onChange={set("email")} required />
      </label>
      <label className="adm-field">
        <span>처음 비밀번호 (영문·숫자 포함 10자 이상)</span>
        <input type="text" autoComplete="off" value={form.password} onChange={set("password")} minLength={10} required />
      </label>
      <div className="adm-actions">
        <button type="submit" className="adm-btn is-primary" disabled={busy}>{busy ? "만드는 중…" : "계정 만들기"}</button>
        {notice && <span className="adm-muted" role="status">{notice}</span>}
      </div>
    </form>
  );
}

function ChangePassword() {
  const empty = { current: "", next: "", confirm: "" };
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (form.next !== form.confirm) return setNotice("새 비밀번호 확인이 일치하지 않습니다.");
    setBusy(true);
    setNotice("");
    try {
      await adminCall("account", "password", { current: form.current, next: form.next });
      setForm(empty);
      setNotice("비밀번호를 바꿨습니다.");
    } catch (err) {
      setNotice(err.message);
    }
    setBusy(false);
  }

  return (
    <form className="adm-card" onSubmit={submit}>
      <h2>내 비밀번호 변경</h2>
      <label className="adm-field">
        <span>현재 비밀번호</span>
        <input type="password" autoComplete="current-password" value={form.current} onChange={set("current")} required />
      </label>
      <label className="adm-field">
        <span>새 비밀번호 (영문·숫자 포함 10자 이상)</span>
        <input type="password" autoComplete="new-password" value={form.next} onChange={set("next")} minLength={10} required />
      </label>
      <label className="adm-field">
        <span>새 비밀번호 확인</span>
        <input type="password" autoComplete="new-password" value={form.confirm} onChange={set("confirm")} minLength={10} required />
      </label>
      <div className="adm-actions">
        <button type="submit" className="adm-btn is-primary" disabled={busy}>{busy ? "바꾸는 중…" : "비밀번호 바꾸기"}</button>
        {notice && <span className="adm-muted" role="status">{notice}</span>}
      </div>
    </form>
  );
}
