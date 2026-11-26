-- 팔라티노 멤버스 관리자 1단계: 관리자 계정 · 신청서 · 공지/소식 · 파일 저장소
-- 적용: Supabase 프로젝트 palatino-members (2026-11-20). 다른 Postgres/Supabase로 옮길 때 이 파일을 그대로 실행한다.

-- ───────── 관리자 ─────────
-- 로그인 계정(auth.users) 중 이 표에 이메일이 있는 사람만 관리자. 가입만 해서는 아무 권한이 없다.
create table public.admins (
  email text primary key check (email = lower(email)),
  name text,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create policy "admins: 관리자만 조회" on public.admins
  for select to authenticated using ((select public.is_admin()));

-- ───────── 신청서 ─────────
-- kind: corporate = 기업 심사 요청(/apply), inquiry = 푸터 상담 접수
create table public.applications (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('corporate', 'inquiry')),
  status text not null default 'new' check (status in ('new', 'reviewing', 'done', 'rejected')),
  category text check (char_length(category) <= 50),
  company text not null check (char_length(company) between 1 and 100),
  brand text check (char_length(brand) <= 100),
  industry text check (char_length(industry) <= 100),
  name text not null check (char_length(name) between 1 and 50),
  dept text check (char_length(dept) <= 50),
  position text check (char_length(position) <= 50),
  phone text not null check (phone ~ '^[0-9+\- ]{7,20}$'),
  email text not null check (email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' and char_length(email) <= 200),
  message text check (char_length(message) <= 5000),
  attachments jsonb not null default '[]'::jsonb,
  privacy_agreed_at timestamptz not null,
  privacy_version text not null,
  admin_memo text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index applications_created_idx on public.applications (created_at desc);
create index applications_kind_status_idx on public.applications (kind, status);
alter table public.applications enable row level security;

-- 방문자는 표에 직접 쓰지 못하고 submit_application()으로만 접수한다 (검증·도배 방지를 한곳에서)
create policy "applications: 관리자 조회" on public.applications
  for select to authenticated using ((select public.is_admin()));
create policy "applications: 관리자 수정" on public.applications
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "applications: 관리자 삭제" on public.applications
  for delete to authenticated using ((select public.is_admin()));

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger applications_touch before update on public.applications
  for each row execute function public.touch_updated_at();

-- 접수 함수: 필수값·동의 확인, 같은 연락처/이메일로 10분에 3건 넘게 들어오면 거절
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
  v_id bigint;
begin
  if coalesce(payload ->> 'website', '') <> '' then
    raise exception 'rejected' using errcode = 'P0001'; -- 자동 입력(봇) 감지용 숨김 칸
  end if;
  if v_kind not in ('corporate', 'inquiry') then
    raise exception '잘못된 신청 종류입니다.' using errcode = 'P0001';
  end if;
  if coalesce((payload ->> 'privacyAgreed')::boolean, false) is not true then
    raise exception '개인정보 수집·이용에 동의해 주세요.' using errcode = 'P0001';
  end if;
  if jsonb_typeof(v_files) <> 'array' or jsonb_array_length(v_files) > 5 then
    raise exception '첨부 파일 정보가 올바르지 않습니다.' using errcode = 'P0001';
  end if;
  -- 첨부 경로는 방문자가 올릴 수 있는 폴더(applications/)만 허용
  if exists (
    select 1 from jsonb_array_elements(v_files) f
    where coalesce(f ->> 'path', '') !~ '^applications/[0-9a-f-]{36}/[^/]+$'
  ) then
    raise exception '첨부 파일 정보가 올바르지 않습니다.' using errcode = 'P0001';
  end if;
  if (
    select count(*) from public.applications a
    where a.created_at > now() - interval '10 minutes'
      and (a.phone = v_phone or a.email = v_email)
  ) >= 3 then
    raise exception '잠시 후 다시 시도해 주세요.' using errcode = 'P0001';
  end if;

  insert into public.applications (
    kind, category, company, brand, industry, name, dept, position, phone, email, message,
    attachments, privacy_agreed_at, privacy_version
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
    nullif(btrim(payload ->> 'message'), ''),
    v_files,
    now(),
    coalesce(nullif(payload ->> 'privacyVersion', ''), 'unknown')
  ) returning id into v_id;
  return v_id;
exception
  when check_violation or not_null_violation then
    raise exception '입력 내용을 다시 확인해 주세요.' using errcode = 'P0001';
end;
$$;
revoke all on function public.submit_application(jsonb) from public;
grant execute on function public.submit_application(jsonb) to anon, authenticated;

-- ───────── 공지사항 · 멤버스 소식 ─────────
create table public.news (
  id bigint generated always as identity primary key,
  category text not null default '공지' check (category in ('공지', '소식')),
  title text not null check (char_length(title) between 1 and 200),
  summary text check (char_length(summary) <= 500),
  body text not null default '',
  cover_path text,
  is_published boolean not null default false,
  is_pinned boolean not null default false,
  published_at date not null default (now() at time zone 'Asia/Seoul')::date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index news_list_idx on public.news (is_published, is_pinned desc, published_at desc, id desc);
alter table public.news enable row level security;

create policy "news: 공개 글은 누구나 조회" on public.news
  for select to anon, authenticated using (is_published or (select public.is_admin()));
create policy "news: 관리자 작성" on public.news
  for insert to authenticated with check ((select public.is_admin()));
create policy "news: 관리자 수정" on public.news
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "news: 관리자 삭제" on public.news
  for delete to authenticated using ((select public.is_admin()));

create trigger news_touch before update on public.news
  for each row execute function public.touch_updated_at();

-- ───────── 파일 저장소 ─────────
-- application-files: 신청 첨부(비공개). 방문자는 applications/{uuid}/파일 로 올리기만, 보기는 관리자만.
-- public-media: 공지 이미지 등 사이트에 보이는 파일(공개 읽기, 관리자만 올림).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('application-files', 'application-files', false, 10485760, array[
    'application/pdf', 'image/jpeg', 'image/png',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  ]),
  ('public-media', 'public-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']);

create policy "application-files: 방문자 업로드" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'application-files' and name ~ '^applications/[0-9a-f-]{36}/[^/]+$');
create policy "application-files: 관리자 조회" on storage.objects
  for select to authenticated using (bucket_id = 'application-files' and (select public.is_admin()));
create policy "application-files: 관리자 삭제" on storage.objects
  for delete to authenticated using (bucket_id = 'application-files' and (select public.is_admin()));

create policy "public-media: 관리자 업로드" on storage.objects
  for insert to authenticated with check (bucket_id = 'public-media' and (select public.is_admin()));
create policy "public-media: 관리자 수정" on storage.objects
  for update to authenticated using (bucket_id = 'public-media' and (select public.is_admin()));
create policy "public-media: 관리자 삭제" on storage.objects
  for delete to authenticated using (bucket_id = 'public-media' and (select public.is_admin()));
