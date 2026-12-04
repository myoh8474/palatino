"use client";

import { supabase, errorMessage } from "./supabase";

// 멤버스 소식(공지사항) — 관리자 화면에서 쓴 글을 Supabase news 표에서 읽는다. DB 규칙상 방문자에게는 공개 글만 보인다.
// 상세 주소: /members/news/view/?id=글번호 (HTML만 올리는 서버에서도 열리도록 2026-11-20 변경)
export const PER_PAGE = 10;

export function newsHref(id) {
  return `/members/news/view/?id=${id}`;
}

// "2027-03-15" → "2027.03.15"
export function formatDate(d) {
  return d ? String(d).slice(0, 10).replace(/-/g, ".") : "";
}

function check({ data, error }) {
  if (error) throw new Error(errorMessage(error, "소식을 불러오지 못했습니다."));
  return data;
}

export async function fetchPublishedNews() {
  return check(
    await supabase()
      .from("news")
      .select("id, category, title, summary, published_at, is_pinned")
      .eq("is_published", true)
      .order("is_pinned", { ascending: false })
      .order("id", { ascending: false })
  );
}

// { item, prev, next } — 공개되지 않았거나 없는 글이면 item이 null. prev·next는 { id, title } 또는 null (2026-12-04)
// 이전 글 = 바로 앞에 쓴 공개 글(번호가 작은 쪽), 다음 글 = 바로 뒤에 쓴 공개 글
export async function fetchNews(id) {
  const db = supabase();
  const item = check(
    await db
      .from("news")
      .select("id, category, title, summary, body, cover_path, published_at")
      .eq("id", id)
      .eq("is_published", true)
      .maybeSingle()
  );
  if (!item) return { item: null, prev: null, next: null };
  const [prev, next] = await Promise.all([
    db.from("news").select("id, title").eq("is_published", true).lt("id", id).order("id", { ascending: false }).limit(1).maybeSingle(),
    db.from("news").select("id, title").eq("is_published", true).gt("id", id).order("id", { ascending: true }).limit(1).maybeSingle(),
  ]);
  return { item, prev: check(prev), next: check(next) };
}
