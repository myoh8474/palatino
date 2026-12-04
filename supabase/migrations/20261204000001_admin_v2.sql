-- 팔라티노 멤버스 — 데이터 저장을 Supabase로 다시 (2026-12-04)
-- 회사 서버(IIS)에 PHP를 둘 수 없어, 사이트는 회사 서버(HTML)·데이터는 Supabase로 정함(사용자 결정).
-- 20261120000001_admin_core.sql 위에 PHP 버전(server/)의 기능을 맞춰 보강한다:
--   관리자 사용 중지·마지막 로그인, 활동 기록, 접속지 기준 도배 방지, 첨부 파일 실제 업로드 확인, 첫 관리자 여부 확인.
-- 관리자 계정 만들기·사용 중지·비밀번호 재설정은 Edge Function admin-accounts(서비스 키)가 한다.

create extension if not exists pgcrypto with schema extensions;

-- ───────── 관리자 ─────────
-- 로그인 계정(auth.users)과 1:1. is_active = false 이면 로그인해도 아무 권한이 없다.
alter table public.admins add column if not exists user_id uuid unique references auth.users (id);
alter table public.admins add column if not exists is_active boolean not null default true;
alter table public.admins add column if not exists last_login_at timestamptz;
-- 11/20 시험 때 이메일만 넣어 둔 줄(user_id 없음)은 지우지 않고 무시한다(삭제 문장 없이 적용하려고).
-- 로그인 계정과 연결된 줄(user_id 있음)만 관리자로 본다. 같은 이메일로 첫 관리자를 만들면 Edge Function이 그 줄을 덮어쓴다.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.user_id = auth.uid() and a.is_active
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 요청한 사람의 접속지(IP) — Supabase가 넘겨주는 요청 머리글에서 읽는다
create or replace function public.request_ip()
returns text
language sql
stable
set search_path = ''
as $$
  select btrim(split_part(coalesce(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ''), ',', 1));
$$;
revoke all on function public.request_ip() from public;

-- ───────── 활동 기록 ─────────
create table if not exists public.admin_logs (
  id bigint generated always as identity primary key,
  admin_id uuid,
  admin_email text not null default '',
  action text not null,
  target text not null default '',
  detail text not null default '',
  ip text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists admin_logs_created_idx on public.admin_logs (created_at desc);
alter table public.admin_logs enable row level security;
create policy "admin_logs: 관리자 조회" on public.admin_logs
  for select to authenticated using ((select public.is_admin()));
-- 쓰기는 log_action()으로만 (누가·어디서는 서버가 채운다)

create or replace function public.log_action(p_action text, p_target text default '', p_detail text default '')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text;
begin
  select a.email into v_email from public.admins a where a.user_id = auth.uid() and a.is_active;
  if v_email is null then
    raise exception '로그인이 필요합니다.' using errcode = 'P0001', hint = 'auth';
  end if;
  insert into public.admin_logs (admin_id, admin_email, action, target, detail, ip)
  values (auth.uid(), v_email, left(coalesce(p_action, ''), 40), left(coalesce(p_target, ''), 100), left(coalesce(p_detail, ''), 500), public.request_ip());
end;
$$;
revoke all on function public.log_action(text, text, text) from public;
grant execute on function public.log_action(text, text, text) to authenticated;

-- 로그인한 관리자 정보 (관리자가 아니거나 사용 중지면 null)
create or replace function public.admin_me()
returns json
language sql
stable
security definer
set search_path = ''
as $$
  select json_build_object('id', a.user_id, 'email', a.email, 'name', coalesce(a.name, ''))
  from public.admins a
  where a.user_id = auth.uid() and a.is_active;
$$;
revoke all on function public.admin_me() from public;
grant execute on function public.admin_me() to authenticated;

-- 로그인 직후: 마지막 로그인 시각·활동 기록 남기고 관리자 정보 돌려줌
create or replace function public.admin_after_login()
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v json;
begin
  v := public.admin_me();
  if v is null then return null; end if;
  update public.admins set last_login_at = now() where user_id = auth.uid();
  perform public.log_action('login');
  return v;
end;
$$;
revoke all on function public.admin_after_login() from public;
grant execute on function public.admin_after_login() to authenticated;

-- 관리자가 한 명도 없는지 (첫 관리자 만들기 화면을 보일지)
create or replace function public.admin_needs_setup()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select not exists (select 1 from public.admins where user_id is not null);
$$;
revoke all on function public.admin_needs_setup() from public;
grant execute on function public.admin_needs_setup() to anon, authenticated;

-- ───────── 신청서 접수 ─────────
alter table public.applications add column if not exists ip_hash text not null default '';

-- 접수 함수: 필수값·동의 확인, 첨부가 실제로 올라온 파일인지 확인, 도배 방지
--   같은 연락처·이메일 10분 3건, 같은 접속지 10분 10건
create or replace function public.submit_application(payload jsonb)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_kind text := payload ->> 'kind';
  v_phone text := btrim(coalesce(payload ->> 'phone', ''));
  v_email text := lower(btrim(coalesce(payload ->> 'email', '')));
  v_files jsonb := coalesce(payload -> 'attachments', '[]'::jsonb);
  v_ip_hash text := encode(extensions.digest(public.request_ip() || '|palatino-members', 'sha256'), 'hex');
  v_clean jsonb := '[]'::jsonb;
  f jsonb;
  o record;
  v_id bigint;
begin
  if coalesce(payload ->> 'website', '') <> '' then
    raise exception '접수할 수 없습니다.' using errcode = 'P0001'; -- 자동 입력(봇) 감지용 숨김 칸
  end if;
  if v_kind is null or v_kind not in ('corporate', 'inquiry') then
    raise exception '잘못된 신청 종류입니다.' using errcode = 'P0001';
  end if;
  if coalesce((payload ->> 'privacyAgreed')::boolean, false) is not true then
    raise exception '개인정보 수집·이용에 동의해 주세요.' using errcode = 'P0001';
  end if;
  if jsonb_typeof(v_files) <> 'array' or jsonb_array_length(v_files) > 5 then
    raise exception '첨부 파일 정보가 올바르지 않습니다.' using errcode = 'P0001';
  end if;
  if (
    select count(*) from public.applications a
    where a.created_at > now() - interval '10 minutes' and (a.phone = v_phone or a.email = v_email)
  ) >= 3 or (
    select count(*) from public.applications a
    where a.created_at > now() - interval '10 minutes' and a.ip_hash = v_ip_hash
  ) >= 10 then
    raise exception '잠시 후 다시 시도해 주세요.' using errcode = 'P0001';
  end if;

  -- 첨부: 방문자 폴더(applications/uuid/)에 최근 1시간 안에 실제로 올라왔고, 다른 신청서에 쓰이지 않은 파일만
  for f in select * from jsonb_array_elements(v_files) loop
    if coalesce(f ->> 'path', '') !~ '^applications/[0-9a-f-]{36}/[^/]+$' then
      raise exception '첨부 파일 정보가 올바르지 않습니다.' using errcode = 'P0001';
    end if;
    select so.metadata into o from storage.objects so
    where so.bucket_id = 'application-files' and so.name = f ->> 'path' and so.created_at > now() - interval '1 hour';
    if not found or exists (
      select 1 from public.applications a where a.attachments @> jsonb_build_array(jsonb_build_object('path', f ->> 'path'))
    ) then
      raise exception '첨부 파일을 다시 올려 주세요.' using errcode = 'P0001';
    end if;
    v_clean := v_clean || jsonb_build_array(jsonb_build_object(
      'key', left(regexp_replace(coalesce(f ->> 'key', ''), '[^A-Za-z]', '', 'g'), 30),
      'label', left(coalesce(f ->> 'label', ''), 50),
      'path', f ->> 'path',
      'name', left(coalesce(nullif(f ->> 'name', ''), 'file'), 200),
      'size', coalesce((o.metadata ->> 'size')::bigint, 0),
      'type', coalesce(o.metadata ->> 'mimetype', '')
    ));
  end loop;

  insert into public.applications (
    kind, category, company, brand, industry, name, dept, position, phone, email, message,
    attachments, privacy_agreed_at, privacy_version, ip_hash
  ) values (
    v_kind,
    nullif(btrim(payload ->> 'category'), ''),
    btrim(coalesce(payload ->> 'company', '')),
    nullif(btrim(payload ->> 'brand'), ''),
    nullif(btrim(payload ->> 'industry'), ''),
    btrim(coalesce(payload ->> 'name', '')),
    nullif(btrim(payload ->> 'dept'), ''),
    nullif(btrim(payload ->> 'position'), ''),
    v_phone,
    v_email,
    nullif(btrim(replace(payload ->> 'message', E'\r\n', E'\n')), ''),
    v_clean,
    now(),
    left(coalesce(nullif(payload ->> 'privacyVersion', ''), 'unknown'), 40),
    v_ip_hash
  ) returning id into v_id;
  return v_id;
exception
  when check_violation or not_null_violation then
    raise exception '입력 내용을 다시 확인해 주세요.' using errcode = 'P0001';
end;
$$;
revoke all on function public.submit_application(jsonb) from public;
grant execute on function public.submit_application(jsonb) to anon, authenticated;

-- ───────── 보안 점검 후 (2026-12-04, 별도 적용 admin_v2_anon_grants) ─────────
-- Supabase는 새 함수에 anon 실행 권한을 따로 주므로, 관리자 전용 함수는 anon에서 뺀다
revoke execute on function public.admin_me() from anon;
revoke execute on function public.admin_after_login() from anon;
revoke execute on function public.log_action(text, text, text) from anon;
revoke execute on function public.request_ip() from anon, authenticated;
