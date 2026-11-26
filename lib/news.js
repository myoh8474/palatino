"use client";

import { apiRequest } from "./api";

// 멤버스 소식(공지사항) — 관리자 화면에서 쓴 글을 회사 서버(/api/news.php)에서 읽는다. 공개 글만 온다.
// 상세 주소: /members/news/view/?id=글번호 (HTML만 올리는 서버에서도 열리도록 2026-11-20 변경)
export const PER_PAGE = 10;

export function newsHref(id) {
  return `/members/news/view/?id=${id}`;
}

// "2027-03-15" → "2027.03.15"
export function formatDate(d) {
  return d ? String(d).slice(0, 10).replace(/-/g, ".") : "";
}

export async function fetchPublishedNews() {
  return (await apiRequest("news.php")).items;
}

// 공개되지 않았거나 없는 글이면 null
export async function fetchNews(id) {
  return (await apiRequest(`news.php?id=${encodeURIComponent(id)}`)).item;
}
