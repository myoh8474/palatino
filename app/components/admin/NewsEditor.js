"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { adminCall } from "@/lib/adminApi";
import { mediaUrl } from "@/lib/api";
import { useAdmin } from "./AdminShell";
import { newsHref } from "@/lib/news";

const today = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); // KST 기준 오늘
const empty = { category: "공지", title: "", summary: "", body: "", cover_path: null, is_published: false, is_pinned: false, published_at: today() };

// 공지·소식 글쓰기/수정 — ?id= 가 없으면 새 글. 본문은 줄바꿈 그대로 보인다(빈 줄 = 문단 나눔).
export default function NewsEditor() {
  const router = useRouter();
  const idParam = useSearchParams().get("id");
  const id = idParam ? Number(idParam) : null;
  const [form, setForm] = useState(id ? null : empty);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const config = useAdmin()?.config;

  useEffect(() => {
    if (!id) return;
    adminCall("news", "get", { id })
      .then(({ item }) => setForm(item ?? false))
      .catch(() => setForm(false));
  }, [id]);

  const set = (key) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: v }));
  };

  async function uploadCover(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return alert("5MB 이하 이미지만 올릴 수 있습니다.");
    setBusy(true);
    try {
      const { path } = await adminCall("news", "upload", { file });
      setForm((f) => ({ ...f, cover_path: path }));
    } catch (err) {
      alert(err.message || "이미지를 올리지 못했습니다. JPG·PNG·WEBP 파일인지 확인해 주세요.");
    }
    setBusy(false);
  }

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setNotice("");
    const payload = {
      category: form.category,
      title: form.title.trim(),
      summary: form.summary?.trim() || null,
      body: form.body,
      cover_path: form.cover_path,
      is_published: form.is_published,
      is_pinned: form.is_pinned,
      published_at: form.published_at || today(),
    };
    try {
      const { item } = await adminCall("news", "save", { id: id || null, ...payload });
      setNotice("저장했습니다.");
      if (!id) router.replace(`/admin/news/edit/?id=${item.id}`);
      else setForm(item);
    } catch (err) {
      setNotice(err.message || "저장하지 못했습니다. 제목을 확인해 주세요.");
    }
    setBusy(false);
  }

  async function remove() {
    if (!confirm("이 글을 삭제합니다. 되돌릴 수 없습니다. 계속할까요?")) return;
    try {
      await adminCall("news", "delete", { id }); // 대표 이미지도 서버에서 함께 지운다
      router.push("/admin/news/");
    } catch (err) {
      alert(err.message || "삭제하지 못했습니다.");
    }
  }

  if (form === null) return <p className="adm-muted">불러오는 중…</p>;
  if (form === false) return <p className="adm-muted">글을 찾을 수 없습니다. <Link className="adm-link" href="/admin/news/">목록으로</Link></p>;

  return (
    <form onSubmit={save}>
      <header className="adm-head">
        <div>
          <Link href="/admin/news/" className="adm-link">← 글 목록</Link>
          <h1>{id ? "글 수정" : "새 글 쓰기"}</h1>
        </div>
        <div className="adm-actions">
          {id && form.is_published && <a className="adm-link" href={(config?.siteUrl ?? "") + newsHref(id)} target="_blank" rel="noreferrer">사이트에서 보기 ↗</a>}
          <button type="submit" className="adm-btn is-primary" disabled={busy}>{busy ? "저장 중…" : "저장"}</button>
        </div>
      </header>
      {notice && <p className="adm-muted" role="status">{notice}</p>}

      <div className="adm-grid">
        <section className="adm-card">
          <label className="adm-field">
            <span>제목 *</span>
            <input type="text" value={form.title} onChange={set("title")} maxLength={200} required />
          </label>
          <label className="adm-field">
            <span>요약 (목록 검색에 쓰임, 선택)</span>
            <input type="text" value={form.summary ?? ""} onChange={set("summary")} maxLength={500} />
          </label>
          <label className="adm-field">
            <span>본문 (줄바꿈 그대로 보임, 빈 줄은 문단 나눔)</span>
            <textarea rows={18} value={form.body} onChange={set("body")} />
          </label>
        </section>

        <section className="adm-card">
          <label className="adm-field">
            <span>분류</span>
            <select value={form.category} onChange={set("category")}>
              <option value="공지">공지</option>
              <option value="소식">소식</option>
            </select>
          </label>
          <label className="adm-field">
            <span>게시일</span>
            <input type="date" value={form.published_at ?? ""} onChange={set("published_at")} />
          </label>
          <label className="adm-check">
            <input type="checkbox" checked={form.is_published} onChange={set("is_published")} />
            사이트에 공개
          </label>
          <label className="adm-check">
            <input type="checkbox" checked={form.is_pinned} onChange={set("is_pinned")} />
            목록 맨 위에 고정
          </label>

          <div className="adm-field">
            <span>대표 이미지 (본문 위에 보임, 선택 · JPG/PNG/WEBP 5MB 이하)</span>
            {form.cover_path && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="adm-cover" src={mediaUrl(form.cover_path, config?.apiBase)} alt="대표 이미지 미리보기" />
            )}
            <div className="adm-actions">
              <label className="adm-btn">
                {form.cover_path ? "이미지 바꾸기" : "이미지 올리기"}
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadCover} hidden />
              </label>
              {form.cover_path && <button type="button" className="adm-btn" onClick={() => setForm((f) => ({ ...f, cover_path: null }))}>이미지 빼기</button>}
            </div>
          </div>

          {id && (
            <>
              <hr className="adm-hr" />
              <button type="button" className="adm-btn is-danger" onClick={remove}>글 삭제</button>
            </>
          )}
        </section>
      </div>
    </form>
  );
}
