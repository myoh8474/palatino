"use client";

import { supabase, errorMessage } from "./supabase";

// 관리자 화면 → Supabase (2026-12-04, 회사 서버 PHP /api/admin 대신)
// 관리자 화면은 공개 사이트에 올리지 않고 담당자 PC에서 실행한다(npm run build:admin → dist/palatino-admin).
// 화면 코드가 바뀌지 않도록 예전과 같은 adminCall(endpoint, action, fields) 형태·같은 응답 모양을 유지한다.
// 권한은 화면이 아니라 DB 규칙(RLS)·함수(supabase/migrations/)와 Edge Function admin-accounts 가 확인한다.
// 로그인 정보는 sessionStorage(브라우저를 닫으면 사라짐). 30분 미사용·로그인 후 12시간이면 자동 로그아웃.

const DEFAULT_SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.palatinomembers.kr";
const MARK = "pm_admin_token";
const SINCE = "pm_admin_since";
const SEEN = "pm_admin_seen";
const IDLE_MS = 30 * 60 * 1000;
const MAX_MS = 12 * 60 * 60 * 1000;
const PAGE = 20;
const LOG_PAGE = 50;
const STATUSES = ["new", "reviewing", "done", "rejected"];
const WRONG = "이메일 또는 비밀번호가 올바르지 않습니다.";

// 실행 폴더의 admin-config.json (siteUrl — "사이트 보기" 링크). 없으면 기본값
let configPromise;
export function adminConfig() {
  configPromise ??= fetch("/admin-config.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((c) => ({ siteUrl: String(c.siteUrl || DEFAULT_SITE).replace(/\/$/, "") }));
  return configPromise;
}

const store = {
  get: (k) => {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      if (v == null) sessionStorage.removeItem(k);
      else sessionStorage.setItem(k, String(v));
    } catch {}
  },
};

// 로그인 여부 표시(값 자체는 의미 없음 — 실제 로그인 정보는 Supabase가 sessionStorage에 따로 둔다)
export function getToken() {
  return store.get(MARK);
}

export function setToken(token) {
  if (token) {
    const now = Date.now();
    store.set(MARK, "1");
    store.set(SINCE, now);
    store.set(SEEN, now);
  } else {
    store.set(MARK, null);
    store.set(SINCE, null);
    store.set(SEEN, null);
    supabase().auth.signOut({ scope: "local" }).catch(() => {});
  }
}

// 로그인이 풀렸을 때(시간 초과·사용 중지) 화면이 로그인 창으로 돌아가도록 알림
const authListeners = new Set();
export function onAuthLost(fn) {
  authListeners.add(fn);
  return () => authListeners.delete(fn);
}

function fail(message, code = "error") {
  const e = new Error(message);
  e.code = code;
  return e;
}

function authLost(message = "로그인이 필요합니다.") {
  setToken(null);
  authListeners.forEach((fn) => fn(message));
  return fail(message, "auth");
}

// Supabase 결과 확인. DB 함수가 hint='auth' 로 거절하면 로그인 창으로
function check({ data, error, count }, fallback) {
  if (error) {
    if (error.hint === "auth" || error.code === "PGRST301" || /JWT/i.test(error.message || "")) throw authLost("로그인 시간이 지났습니다. 다시 로그인해 주세요.");
    throw fail(errorMessage(error, fallback));
  }
  return count === undefined || count === null ? data : { data, count };
}

async function requireSession() {
  if (!getToken()) throw authLost();
  const now = Date.now();
  const since = Number(store.get(SINCE)) || 0;
  const seen = Number(store.get(SEEN)) || 0;
  if (now - seen > IDLE_MS || now - since > MAX_MS) throw authLost("로그인 시간이 지났습니다. 다시 로그인해 주세요.");
  const { data } = await supabase().auth.getSession();
  if (!data.session) throw authLost("로그인 시간이 지났습니다. 다시 로그인해 주세요.");
  store.set(SEEN, now);
  return data.session;
}

async function log(action, target = "", detail = "") {
  check(await supabase().rpc("log_action", { p_action: action, p_target: String(target), p_detail: String(detail) }), "활동 기록을 남기지 못했습니다.");
}

function checkPassword(password) {
  if (String(password || "").length < 10) throw fail("비밀번호는 10자 이상으로 정해 주세요.", "invalid");
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) throw fail("비밀번호에 영문과 숫자를 함께 넣어 주세요.", "invalid");
}

const bool = (v) => v === true || v === "1" || v === 1 || v === "true";
const text = (v, max) => {
  const s = v == null ? "" : String(v).trim();
  return s === "" ? null : s.slice(0, max);
};
const seoulToday = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

// 관리자 계정 만들기·사용 중지·비밀번호 재설정·첫 관리자 — Edge Function(서비스 키는 서버에만)
async function accountsFn(body) {
  const { data, error } = await supabase().functions.invoke("admin-accounts", { body });
  if (error) throw fail("서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.", "network");
  if (!data?.ok) {
    if (data?.code === "auth") throw authLost(data.error);
    throw fail(data?.error || "처리하지 못했습니다.", data?.code);
  }
  return data;
}

// ───────── 신청서 ─────────
function appFilter(query, { kind, status, q }) {
  if (kind === "corporate" || kind === "inquiry") query = query.eq("kind", kind);
  if (STATUSES.includes(status)) query = query.eq("status", status);
  const term = text(q, 100)?.replace(/[,()%*\\]/g, " ").trim();
  if (term) {
    const like = `%${term}%`;
    query = query.or(["company", "brand", "name", "phone", "email"].map((c) => `${c}.ilike.${like}`).join(","));
  }
  return query;
}

function appRow(r) {
  const { ip_hash: _ip, attachments, ...rest } = r; // 접속지 해시는 화면에 보내지 않음
  return {
    ...rest,
    attachments: (attachments || []).map((f) => ({ id: f.path, key: f.key, label: f.label, name: f.name, size: f.size, type: f.type, path: f.path })),
  };
}

const appTitle = (r) => `#${r.id} ${r.company}`;

async function getApp(id) {
  return check(await supabase().from("applications").select("*").eq("id", id).maybeSingle(), "신청서를 불러오지 못했습니다.");
}

const applications = {
  async list(f) {
    const page = Math.max(1, Number(f.page) || 1);
    let query = supabase()
      .from("applications")
      .select("id, kind, status, category, company, brand, industry, name, phone, email, created_at", { count: "exact" });
    query = appFilter(query, f)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range((page - 1) * PAGE, page * PAGE - 1);
    const { data, count } = check(await query, "신청서를 불러오지 못했습니다.");
    return { items: data, total: count, perPage: PAGE };
  },
  async get({ id }) {
    const row = await getApp(Number(id));
    if (!row) return { item: null };
    await log("application_view", appTitle(row));
    return { item: appRow(row) };
  },
  async update({ id, status, memo }) {
    if (!STATUSES.includes(status)) throw fail("처리 상태를 다시 선택해 주세요.", "invalid");
    const old = await getApp(Number(id));
    if (!old) throw fail("신청서를 찾을 수 없습니다.", "notfound");
    const row = check(
      await supabase().from("applications").update({ status, admin_memo: text(memo, 5000) }).eq("id", old.id).select("*").single(),
      "저장하지 못했습니다."
    );
    await log("application_update", appTitle(old), old.status !== status ? `상태 ${old.status} → ${status}` : "메모 수정");
    return { item: appRow(row) };
  },
  async delete({ id }) {
    const old = await getApp(Number(id));
    if (!old) throw fail("신청서를 찾을 수 없습니다.", "notfound");
    const paths = (old.attachments || []).map((f) => f.path).filter(Boolean);
    if (paths.length) check(await supabase().storage.from("application-files").remove(paths), "첨부 파일을 지우지 못했습니다.");
    check(await supabase().from("applications").delete().eq("id", old.id), "삭제하지 못했습니다.");
    await log("application_delete", appTitle(old), `첨부 ${paths.length}개 함께 삭제`);
    return {};
  },
  async export(f) {
    let query = supabase().from("applications").select("*");
    query = appFilter(query, f).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(5000);
    const items = check(await query, "신청서를 불러오지 못했습니다.").map(appRow);
    await log("application_export", `${items.length}건`, [f.kind, f.status, f.q].filter(Boolean).join(" "));
    return { items };
  },
  async file({ file_id }) {
    const path = String(file_id || "");
    const owner = check(
      await supabase().from("applications").select("id, company, attachments").filter("attachments", "cs", JSON.stringify([{ path }])).maybeSingle(),
      "파일을 찾을 수 없습니다."
    );
    if (!owner) throw fail("파일을 찾을 수 없습니다.", "notfound");
    const { data, error } = await supabase().storage.from("application-files").download(path);
    if (error) throw fail(errorMessage(error, "파일을 내려받지 못했습니다."));
    const name = (owner.attachments || []).find((a) => a.path === path)?.name || path.split("/").pop();
    await log("file_download", appTitle(owner), name);
    return data; // Blob
  },
};

// ───────── 공지·멤버스 소식 ─────────
const COVER = /^news\/news-[a-f0-9]{32}\.(jpg|png|webp)$/;
const IMAGE_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

async function removeCover(path) {
  if (path && COVER.test(path)) await supabase().storage.from("public-media").remove([path]);
}

const news = {
  async list() {
    const items = check(
      await supabase().from("news").select("id, category, title, is_published, is_pinned, published_at, updated_at").order("id", { ascending: false }),
      "글 목록을 불러오지 못했습니다."
    );
    return { items };
  },
  async get({ id }) {
    return { item: check(await supabase().from("news").select("*").eq("id", Number(id)).maybeSingle(), "글을 불러오지 못했습니다.") };
  },
  async save(f) {
    const id = Number(f.id) || 0;
    const title = text(f.title, 200);
    if (!title) throw fail("제목을 입력해 주세요.", "invalid");
    const body = String(f.body ?? "").replace(/\r\n/g, "\n");
    if (body.length > 1000000) throw fail("본문을 다시 확인해 주세요.", "invalid");
    const cover = text(f.cover_path, 80);
    if (cover && !COVER.test(cover)) throw fail("대표 이미지를 다시 올려 주세요.", "invalid");
    const row = {
      category: f.category === "소식" ? "소식" : "공지",
      title,
      summary: text(f.summary, 500),
      body,
      cover_path: cover,
      is_published: bool(f.is_published),
      is_pinned: bool(f.is_pinned),
      published_at: /^\d{4}-\d{2}-\d{2}$/.test(String(f.published_at || "")) ? f.published_at : seoulToday(),
    };
    const db = supabase();
    let saved;
    if (id) {
      const old = check(await db.from("news").select("id, cover_path").eq("id", id).maybeSingle(), "글을 불러오지 못했습니다.");
      if (!old) throw fail("글을 찾을 수 없습니다.", "notfound");
      saved = check(await db.from("news").update(row).eq("id", id).select("*").single(), "저장하지 못했습니다.");
      if (old.cover_path && old.cover_path !== cover) await removeCover(old.cover_path);
      await log("news_update", `#${id} ${title}`, row.is_published ? "공개" : "비공개");
    } else {
      saved = check(await db.from("news").insert(row).select("*").single(), "저장하지 못했습니다.");
      await log("news_create", `#${saved.id} ${title}`, row.is_published ? "공개" : "비공개");
    }
    return { item: saved };
  },
  async delete({ id }) {
    const old = check(await supabase().from("news").select("id, title, cover_path").eq("id", Number(id)).maybeSingle(), "글을 불러오지 못했습니다.");
    if (!old) throw fail("글을 찾을 수 없습니다.", "notfound");
    check(await supabase().from("news").delete().eq("id", old.id), "삭제하지 못했습니다.");
    await removeCover(old.cover_path);
    await log("news_delete", `#${old.id} ${old.title}`);
    return {};
  },
  // 대표 이미지: JPG·PNG·WEBP 5MB 이하. 실제 이미지인지 브라우저에서 열어 보고 올린다
  async upload({ file }) {
    if (!(file instanceof Blob)) throw fail("이미지를 올리지 못했습니다.", "invalid");
    if (file.size > 5 * 1024 * 1024) throw fail("5MB 이하 이미지만 올릴 수 있습니다.", "invalid");
    const ext = IMAGE_TYPES[file.type];
    if (!ext) throw fail("JPG·PNG·WEBP 이미지만 올릴 수 있습니다.", "invalid");
    try {
      (await createImageBitmap(file)).close?.();
    } catch {
      throw fail("JPG·PNG·WEBP 이미지만 올릴 수 있습니다.", "invalid");
    }
    const hex = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
    const path = `news/news-${hex}.${ext}`;
    check(await supabase().storage.from("public-media").upload(path, file, { contentType: file.type, upsert: false }), "이미지를 저장하지 못했습니다.");
    return { path };
  },
};

// ───────── 처리표 ─────────
const handlers = {
  setup: {
    async status() {
      return { needsSetup: check(await supabase().rpc("admin_needs_setup"), "서버에 연결하지 못했습니다.") === true };
    },
    async create({ setup_key, name, email, password }) {
      checkPassword(password);
      await accountsFn({ action: "setup", setup_key, name, email, password });
      return handlers.login[""]({ email, password });
    },
  },
  login: {
    async ""({ email, password }) {
      const db = supabase();
      const { error } = await db.auth.signInWithPassword({ email: String(email || "").trim().toLowerCase(), password: String(password || "") });
      if (error) {
        if (error.status === 429 || /rate|too many/i.test(error.message || "")) throw fail("로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.", "locked");
        if (/fetch|network/i.test(error.message || "")) throw fail("서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.", "network");
        throw fail(WRONG, "login");
      }
      const admin = check(await db.rpc("admin_after_login"), WRONG);
      if (!admin) {
        await db.auth.signOut({ scope: "local" });
        throw fail(WRONG, "login");
      }
      return { token: "1", admin };
    },
  },
  account: {
    async me() {
      const admin = check(await supabase().rpc("admin_me"), "확인하지 못했습니다.");
      if (!admin) throw authLost("사용할 수 없는 계정입니다. 다시 로그인해 주세요.");
      return { admin };
    },
    async logout() {
      await log("logout").catch(() => {});
      await supabase().auth.signOut({ scope: "local" });
      return {};
    },
    async password({ current, next }) {
      const db = supabase();
      const { data } = await db.auth.getUser();
      const email = data?.user?.email;
      if (!email) throw authLost();
      const { error } = await db.auth.signInWithPassword({ email, password: String(current || "") });
      if (error) throw fail("현재 비밀번호가 맞지 않습니다.", "invalid");
      checkPassword(next);
      const res = await db.auth.updateUser({ password: next });
      if (res.error) throw fail(errorMessage(res.error, "비밀번호를 바꾸지 못했습니다."));
      await db.auth.signOut({ scope: "others" }); // 다른 곳에 남은 로그인은 끊는다
      await log("password_change");
      return {};
    },
  },
  dashboard: {
    async ""() {
      const db = supabase();
      const count = async (table, col, val) => check(await db.from(table).select("id", { count: "exact", head: true }).eq(col, val), "불러오지 못했습니다.").count;
      const [fresh, reviewing, published, drafts, recent] = await Promise.all([
        count("applications", "status", "new"),
        count("applications", "status", "reviewing"),
        count("news", "is_published", true),
        count("news", "is_published", false),
        db.from("applications").select("id, kind, status, company, name, created_at").order("created_at", { ascending: false }).order("id", { ascending: false }).limit(5),
      ]);
      return { stats: { fresh, reviewing, published, drafts }, recent: check(recent, "불러오지 못했습니다.") };
    },
  },
  applications,
  news,
  admins: {
    list: () => accountsFn({ action: "list" }),
    create: ({ email, name, password }) => (checkPassword(password), accountsFn({ action: "create", email, name, password })),
    set_active: ({ id, active }) => accountsFn({ action: "set_active", id, active: bool(active) }),
    reset_password: ({ id, password }) => (checkPassword(password), accountsFn({ action: "reset_password", id, password })),
  },
  logs: {
    async list({ page }) {
      const p = Math.max(1, Number(page) || 1);
      const { data, count } = check(
        await supabase()
          .from("admin_logs")
          .select("id, admin_email, action, target, detail, ip, created_at", { count: "exact" })
          .order("id", { ascending: false })
          .range((p - 1) * LOG_PAGE, p * LOG_PAGE - 1),
        "활동 기록을 불러오지 못했습니다."
      );
      return { items: data, total: count, perPage: LOG_PAGE };
    },
  },
};

const PUBLIC = new Set(["setup", "login"]);

// endpoint·action 은 예전 PHP 창구 이름 그대로 (예: adminCall("applications", "list", { page: 1 }))
export async function adminCall(endpoint, action, fields = {}) {
  const fn = handlers[endpoint]?.[action ?? ""];
  if (!fn) throw fail("잘못된 요청입니다.");
  if (!PUBLIC.has(endpoint)) await requireSession();
  try {
    return await fn(fields);
  } catch (e) {
    if (e.code) throw e;
    throw fail(errorMessage(e));
  }
}

// Blob 을 파일로 저장
export function saveBlob(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
