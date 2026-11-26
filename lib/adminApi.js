"use client";

// 관리자 화면 → 회사 서버 관리자 창구(/api/admin/*.php)
// 관리자 화면은 공개 사이트에 올리지 않고 담당자 PC에서 실행한다(npm run build:admin → dist/palatino-admin).
// 서버 주소는 실행 폴더의 admin-config.json 에서 읽는다 → 주소가 바뀌어도 다시 빌드할 필요 없음.
// 로그인 토큰은 sessionStorage(브라우저를 닫으면 사라짐)에 두고, 모든 요청을 POST form-data 로 보낸다.

const TOKEN_KEY = "pm_admin_token";
const DEFAULT_API = process.env.NEXT_PUBLIC_ADMIN_API_BASE || "https://www.palatinomembers.kr/api";
const DEFAULT_SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.palatinomembers.kr";

let configPromise;
export function adminConfig() {
  configPromise ??= fetch("/admin-config.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((c) => ({
      apiBase: String(c.apiBase || DEFAULT_API).replace(/\/$/, ""),
      siteUrl: String(c.siteUrl || DEFAULT_SITE).replace(/\/$/, ""),
    }));
  return configPromise;
}

export function getToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {}
}

// 로그인이 풀렸을 때(시간 초과·다른 곳에서 비밀번호 변경) 화면이 로그인 창으로 돌아가도록 알림
const authListeners = new Set();
export function onAuthLost(fn) {
  authListeners.add(fn);
  return () => authListeners.delete(fn);
}

function fail(message, code) {
  const e = new Error(message);
  e.code = code;
  return e;
}

// endpoint: "applications" → /api/admin/applications.php
// fields 값: 문자열·숫자·true/false(→ "1"/"0")·File. null/undefined 는 보내지 않음
// { file: true } 이면 파일 응답을 Blob 으로 돌려준다
export async function adminCall(endpoint, action, fields = {}, { file = false } = {}) {
  const { apiBase } = await adminConfig();
  const body = new FormData();
  if (action) body.append("action", action);
  const token = getToken();
  if (token) body.append("token", token);
  for (const [k, v] of Object.entries(fields)) {
    if (v == null) continue;
    body.append(k, typeof v === "boolean" ? (v ? "1" : "0") : v);
  }

  let res;
  try {
    res = await fetch(`${apiBase}/admin/${endpoint}.php`, { method: "POST", body });
  } catch {
    throw fail(`서버에 연결하지 못했습니다(${apiBase}). 인터넷 연결을 확인하고, 계속되면 서버 담당자에게 문의해 주세요.`, "network");
  }
  const type = res.headers.get("content-type") || "";
  if (file && res.ok && !type.includes("application/json")) return res.blob();

  const data = await res.json().catch(() => null);
  if (!data) throw fail("서버 응답을 읽지 못했습니다. 서버 담당자에게 문의해 주세요.", "server");
  if (!data.ok) {
    if (data.code === "auth") {
      setToken(null);
      authListeners.forEach((fn) => fn(data.error));
    }
    throw fail(data.error || "처리하지 못했습니다.", data.code);
  }
  return data;
}

// Blob 을 파일로 저장
export function saveBlob(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
