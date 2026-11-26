"use client";

// 사이트 → 회사 서버 데이터 창구(/api, PHP + MySQL, 코드는 server/api/).
// 사이트와 같은 도메인에 있으므로 주소 앞부분 없이 /api 로 부른다.
// 개발 중 PC에서 다른 서버를 쓰려면 환경변수 NEXT_PUBLIC_API_BASE 로 바꾼다(예: http://localhost:8080/api).
export const API_BASE = (process.env.NEXT_PUBLIC_API_BASE || "/api").replace(/\/$/, "");

const NETWORK = "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.";

// 서버 응답은 항상 { ok, ... } 또는 { ok:false, error, code }
export async function apiRequest(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`${API_BASE}/${path}`, { method, body });
  } catch {
    throw new Error(NETWORK);
  }
  const data = await res.json().catch(() => null);
  if (!data) throw new Error(NETWORK);
  if (!data.ok) {
    const err = new Error(data.error || NETWORK);
    err.code = data.code;
    throw err;
  }
  return data;
}

// 공지 대표 이미지 주소 (서버의 data 폴더 → media.php 로만 보임)
export function mediaUrl(name, base = API_BASE) {
  return name ? `${base}/media.php?f=${encodeURIComponent(name)}` : null;
}
