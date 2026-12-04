"use client";

import { publicFileUrl } from "./supabase";

// 2026-12-04: 데이터 창구가 회사 서버 PHP(/api)에서 Supabase로 바뀜(lib/supabase.js).
// PHP 버전 코드는 server/ 에 보관 — 나중에 PHP 호스팅으로 옮길 때 다시 쓴다.

// 공지 대표 이미지 주소 (Supabase 공개 저장소 public-media). 두 번째 인자는 예전 호출 호환용(쓰지 않음)
export function mediaUrl(name) {
  return publicFileUrl(name);
}
