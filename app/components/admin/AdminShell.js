"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminCall, adminConfig, getToken, onAuthLost, setToken } from "@/lib/adminApi";

// 관리자 화면 틀 — 로그인 확인(Supabase, lib/adminApi.js) → 왼쪽 메뉴 + 본문.
// 화면을 숨기는 것은 편의일 뿐이고, 실제 데이터 권한은 DB 규칙(RLS)이 요청마다 로그인 정보로 확인한다.
const NAV = [
  { href: "/admin", label: "대시보드" },
  { href: "/admin/applications", label: "신청서 관리" },
  { href: "/admin/news", label: "공지·멤버스 소식" },
  { href: "/admin/accounts", label: "관리자 계정" },
  { href: "/admin/logs", label: "활동 기록" },
];

const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);

export default function AdminShell({ children }) {
  const pathname = usePathname() ?? "";
  // undefined = 확인 중, null = 로그인 필요, 객체 = 로그인한 관리자
  const [admin, setAdmin] = useState(undefined);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [notice, setNotice] = useState("");
  const [config, setConfig] = useState(null);

  const showLogin = useCallback(async (message = "") => {
    setAdmin(null);
    setNotice(message);
    try {
      const { needsSetup } = await adminCall("setup", "status");
      setNeedsSetup(needsSetup);
    } catch (e) {
      setNotice(e.message);
    }
  }, []);

  useEffect(() => {
    adminConfig().then(setConfig);
    const off = onAuthLost((message) => showLogin(message));
    (async () => {
      if (!getToken()) return showLogin();
      try {
        const { admin } = await adminCall("account", "me");
        setAdmin(admin);
      } catch (e) {
        if (e.code !== "auth") showLogin(e.message);
      }
    })();
    return off;
  }, [showLogin]);

  async function logout() {
    try {
      await adminCall("account", "logout");
    } catch {}
    setToken(null);
    showLogin();
  }

  function signedIn({ token, admin }) {
    setToken(token);
    setNotice("");
    setNeedsSetup(false);
    setAdmin(admin);
  }

  if (admin === undefined) {
    return <div className="adm-center"><p className="adm-muted">확인 중…</p></div>;
  }
  if (admin === null) {
    return needsSetup ? <SetupForm onDone={signedIn} notice={notice} /> : <LoginForm onDone={signedIn} notice={notice} />;
  }

  const active = (href) => (href === "/admin" ? pathname === "/admin" || pathname === "/admin/" : pathname.startsWith(href));

  return (
    <AdminContext.Provider value={{ admin, config }}>
      <div className="adm">
        <aside className="adm-side">
          <Link href="/admin" className="adm-brand" aria-label="팔라티노 멤버스 관리자 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/logo-white.png" alt="팔라티노 멤버스" width="1000" height="240" />
            <span>관리자</span>
          </Link>
          <nav aria-label="관리자 메뉴">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={active(n.href) ? "is-on" : undefined} aria-current={active(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="adm-side-foot">
            {config && <a href={config.siteUrl} target="_blank" rel="noreferrer">사이트 보기 ↗</a>}
            <p className="adm-muted">{admin.name} · {admin.email}</p>
            <button type="button" className="adm-btn is-small" onClick={logout}>로그아웃</button>
          </div>
        </aside>
        <main className="adm-main">{children}</main>
      </div>
    </AdminContext.Provider>
  );
}

// 로그인·첫 계정 화면 위 로고 (흰 카드 → 밝은 바탕용 로고)
function LoginLogo() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="adm-login-logo" src="/images/brand/logo.png" alt="팔라티노 멤버스" width="1000" height="240" />;
}

function LoginForm({ onDone, notice }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      onDone(await adminCall("login", null, { email: email.trim(), password }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="adm-center">
      <form className="adm-login" onSubmit={handleSubmit}>
        <LoginLogo />
        <h1>관리자 로그인</h1>
        {notice && !error && <p className="adm-muted" role="status">{notice}</p>}
        <label className="adm-field">
          <span>이메일</span>
          <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="adm-field">
          <span>비밀번호</span>
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="adm-btn is-primary" disabled={busy}>{busy ? "로그인 중…" : "로그인"}</button>
      </form>
    </div>
  );
}

// 관리자가 한 명도 없을 때만 보이는 첫 계정 만들기 (서버 설정의 설치 열쇠 필요)
function SetupForm({ onDone, notice }) {
  const [form, setForm] = useState({ setup_key: "", name: "", email: "", password: "", confirm: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirm) return setError("비밀번호 확인이 일치하지 않습니다.");
    setBusy(true);
    setError("");
    try {
      const { setup_key, name, email, password } = form;
      onDone(await adminCall("setup", "create", { setup_key, name, email: email.trim(), password }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="adm-center">
      <form className="adm-login" onSubmit={handleSubmit}>
        <LoginLogo />
        <h1>첫 관리자 계정 만들기</h1>
        <p className="adm-muted">아직 관리자 계정이 없습니다. 개발 담당자에게 받은 설치 열쇠를 넣고 계정을 만드세요.</p>
        {notice && !error && <p className="adm-muted" role="status">{notice}</p>}
        <label className="adm-field">
          <span>설치 열쇠</span>
          <input type="password" autoComplete="off" value={form.setup_key} onChange={set("setup_key")} required />
        </label>
        <label className="adm-field">
          <span>이름</span>
          <input type="text" autoComplete="name" value={form.name} onChange={set("name")} maxLength={50} required />
        </label>
        <label className="adm-field">
          <span>이메일 (로그인 아이디)</span>
          <input type="email" autoComplete="username" value={form.email} onChange={set("email")} required />
        </label>
        <label className="adm-field">
          <span>비밀번호 (영문·숫자 포함 10자 이상)</span>
          <input type="password" autoComplete="new-password" value={form.password} onChange={set("password")} minLength={10} required />
        </label>
        <label className="adm-field">
          <span>비밀번호 확인</span>
          <input type="password" autoComplete="new-password" value={form.confirm} onChange={set("confirm")} minLength={10} required />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="adm-btn is-primary" disabled={busy}>{busy ? "만드는 중…" : "계정 만들고 시작하기"}</button>
      </form>
    </div>
  );
}
