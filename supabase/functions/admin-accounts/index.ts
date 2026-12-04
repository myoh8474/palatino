// 관리자 계정 관리 — Supabase Edge Function (2026-12-04)
// 로그인 계정 만들기·사용 중지·비밀번호 재설정은 서비스 키가 필요해 브라우저에서 바로 할 수 없으므로 여기서 한다.
// 부르는 쪽: lib/adminApi.js accountsFn() → supabase.functions.invoke("admin-accounts", { body: { action, ... } })
// action: setup(setup_key, name, email, password) | list | create(email, name, password) | set_active(id, active) | reset_password(id, password)
// 응답은 항상 200 + { ok, error, code } (프로젝트 규칙). setup 외에는 로그인한 "사용 중" 관리자만.
// 배포 설정: verify_jwt = false (첫 관리자 만들기는 로그인 전이라 직접 확인한다).
// 비밀 값: SETUP_KEY — 첫 관리자 만들기 열쇠. 관리자가 한 명이라도 있으면 setup은 동작하지 않는다.
// 비밀 값을 바꾼 뒤 반영이 안 되면 함수를 다시 배포한다(실행 중인 함수가 예전 값을 기억할 수 있음).
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: Record<string, unknown>) =>
  new Response(JSON.stringify(data), { status: 200, headers: { ...cors, "Content-Type": "application/json" } });
const ok = (data: Record<string, unknown> = {}) => json({ ok: true, ...data });
const fail = (error: string, code = "error") => json({ ok: false, error, code });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BAN_FOREVER = "876000h";

function passwordProblem(p: unknown) {
  const s = String(p ?? "");
  if (s.length < 10) return "비밀번호는 10자 이상으로 정해 주세요.";
  if (!/[A-Za-z]/.test(s) || !/[0-9]/.test(s)) return "비밀번호에 영문과 숫자를 함께 넣어 주세요.";
  return null;
}

function sameText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return fail("잘못된 요청입니다.");

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const body = await req.json().catch(() => ({}));
  const action = String(body.action ?? "");

  const log = (adminId: string | null, email: string, act: string, target = "", detail = "") =>
    db.from("admin_logs").insert({ admin_id: adminId, admin_email: email, action: act, target: target.slice(0, 100), detail: detail.slice(0, 500), ip });

  async function newAccount(emailRaw: unknown, nameRaw: unknown, password: unknown) {
    const email = String(emailRaw ?? "").trim().toLowerCase();
    const name = String(nameRaw ?? "").trim().slice(0, 50);
    if (!EMAIL.test(email) || email.length > 200) return { error: "이메일을 다시 확인해 주세요." };
    if (!name) return { error: "이름을 입력해 주세요." };
    const bad = passwordProblem(password);
    if (bad) return { error: bad };
    // 로그인 계정과 연결된 관리자만 "이미 있음". 연결 안 된 옛 줄(11/20 시험)은 아래 upsert가 덮어쓴다
    const { data: dup } = await db.from("admins").select("email").eq("email", email).not("user_id", "is", null).maybeSingle();
    if (dup) return { error: "이미 등록된 이메일입니다." };
    const created = await db.auth.admin.createUser({ email, password: String(password), email_confirm: true });
    if (created.error || !created.data.user) return { error: "계정을 만들지 못했습니다. 이미 쓰는 이메일인지 확인해 주세요." };
    const ins = await db.from("admins").upsert({ email, name, user_id: created.data.user.id, is_active: true }, { onConflict: "email" });
    if (ins.error) {
      await db.auth.admin.deleteUser(created.data.user.id);
      return { error: "계정을 만들지 못했습니다." };
    }
    return { id: created.data.user.id, email, name };
  }

  // ── 첫 관리자 만들기 (로그인 전) ──
  if (action === "setup") {
    const key = (Deno.env.get("SETUP_KEY") ?? "").trim();
    const { count } = await db.from("admins").select("email", { count: "exact", head: true }).not("user_id", "is", null);
    if ((count ?? 0) > 0) return fail("이미 관리자 계정이 있습니다. 로그인해 주세요.", "done");
    // 열쇠가 아직 등록되지 않은 경우를 따로 알린다(관리자가 생기면 setup 자체가 닫히므로 이 정보는 그때까지만 의미 있음)
    if (!key) return fail("설치 열쇠가 아직 서버에 등록되지 않았습니다. Supabase Edge Functions → Secrets 에 SETUP_KEY 를 저장해 주세요.", "setup_key_missing");
    if (!sameText(key, String(body.setup_key ?? "").trim())) return fail("설치 열쇠가 맞지 않습니다. 담당자에게 확인해 주세요.", "setup_key");
    const r = await newAccount(body.email, body.name, body.password);
    if ("error" in r) return fail(r.error!, "invalid");
    await log(r.id, r.email, "admin_setup", r.email, "첫 관리자 계정 생성");
    return ok();
  }

  // ── 여기부터는 로그인한 사용 중 관리자만 ──
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: who } = await db.auth.getUser(token);
  if (!who?.user) return fail("로그인 시간이 지났습니다. 다시 로그인해 주세요.", "auth");
  const { data: me } = await db.from("admins").select("user_id, email, is_active").eq("user_id", who.user.id).maybeSingle();
  if (!me?.is_active) return fail("사용할 수 없는 계정입니다. 다시 로그인해 주세요.", "auth");

  const target = async (id: unknown) => {
    const { data } = await db.from("admins").select("user_id, email").eq("user_id", String(id ?? "")).maybeSingle();
    return data;
  };

  switch (action) {
    case "list": {
      const { data, error } = await db.from("admins").select("user_id, email, name, is_active, last_login_at, created_at").order("created_at");
      if (error) return fail("계정 목록을 불러오지 못했습니다.");
      const items = (data ?? []).filter((a) => a.user_id).map((a) => ({
        id: a.user_id, email: a.email, name: a.name ?? "", is_active: a.is_active, is_locked: false,
        last_login_at: a.last_login_at, created_at: a.created_at,
      }));
      return ok({ items, me: me.user_id });
    }
    case "create": {
      const r = await newAccount(body.email, body.name, body.password);
      if ("error" in r) return fail(r.error!, "invalid");
      await log(me.user_id, me.email, "admin_create", r.email, r.name);
      return ok();
    }
    case "set_active": {
      const active = body.active === true;
      const t = await target(body.id);
      if (!t) return fail("계정을 찾을 수 없습니다.", "notfound");
      if (t.user_id === me.user_id && !active) return fail("내 계정은 사용 중지할 수 없습니다.", "invalid");
      const u = await db.from("admins").update({ is_active: active }).eq("user_id", t.user_id);
      if (u.error) return fail("저장하지 못했습니다.");
      // 사용 중지 = 로그인 차단(기존 로그인도 갱신되지 않음). DB 규칙도 is_active 를 확인한다.
      await db.auth.admin.updateUserById(t.user_id, { ban_duration: active ? "none" : BAN_FOREVER });
      await log(me.user_id, me.email, active ? "admin_activate" : "admin_deactivate", t.email);
      return ok();
    }
    case "reset_password": {
      const bad = passwordProblem(body.password);
      if (bad) return fail(bad, "invalid");
      const t = await target(body.id);
      if (!t) return fail("계정을 찾을 수 없습니다.", "notfound");
      const u = await db.auth.admin.updateUserById(t.user_id, { password: String(body.password) });
      if (u.error) return fail("비밀번호를 바꾸지 못했습니다.");
      await log(me.user_id, me.email, "admin_reset_password", t.email);
      return ok();
    }
  }
  return fail("잘못된 요청입니다.");
});
