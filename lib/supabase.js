"use client";

import { createClient } from "@supabase/supabase-js";

// 데이터 저장소 — Supabase 프로젝트 palatino-members (서울 리전). 2026-12-04 회사 서버 PHP 대신 다시 사용(사용자 결정).
// 사이트(회사 서버 IIS의 HTML)와 관리자 화면(담당자 PC)이 브라우저에서 바로 접속한다.
// 아래 공개 키(publishable)는 화면 코드에 들어가도 되는 키다. 실제 권한은 DB 규칙(RLS)과 함수가 막는다
// (supabase/migrations/). 서비스 키(service_role)는 절대 여기에 넣지 않는다.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bfjnixkugwnammqgxwzb.supabase.co";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY || "sb_publishable_euiTMQLXD5j2Sj8yr6toIg_OeqIYYO1";

let client;

// 방문자·관리자 공용. 로그인 정보는 sessionStorage(브라우저를 닫으면 사라짐)에 둔다 — 관리자 화면 기준
export function supabase() {
  client ??= createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      storage: typeof window !== "undefined" ? window.sessionStorage : undefined,
      storageKey: "pm-admin-auth",
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });
  return client;
}

// 공지 대표 이미지 등 공개 파일 주소 (공개 저장소 public-media)
export function publicFileUrl(path) {
  return path ? `${SUPABASE_URL}/storage/v1/object/public/public-media/${path.split("/").map(encodeURIComponent).join("/")}` : null;
}

// Supabase 오류 → 화면에 보일 문장. DB 함수가 raise 한 한국어 문장은 그대로 쓴다
export function errorMessage(error, fallback = "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.") {
  if (!error) return fallback;
  const msg = String(error.message || "");
  if (/[가-힣]/.test(msg)) return msg;
  if (/Failed to fetch|NetworkError|network/i.test(msg)) return "서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.";
  return fallback;
}
