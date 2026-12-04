# 팔라티노 멤버스 사이트 개발 지침

## 프로젝트 목표

- 팔라티노 멤버스 소개 사이트를 실제 서비스로 개발하고 운영 가능한 품질로 완성한다.
- 이미 구현된 화면과 기능은 출발점이다. 유지보수에 한정하지 말고, 사용자 요구와 합의된 범위에 따라 필요한 기능을 구현한다.
- 기술 구성: Next.js 16 App Router, React 19, JavaScript. 스타일은 `app/globals.css`, 모션은 GSAP/ScrollTrigger와 Lenis를 사용한다.
- 명령: `npm run dev`, `npm run build`, `npm run lint`, `npm run build:static`(회사 윈도우 서버용 HTML 내보내기 → `out/`, 안내는 `docs/deploy-iis.md`. 바뀐 파일만 올릴 때 `npm run deploy:diff`), `npm run build:admin`(담당자 PC용 관리자 화면 → `dist/palatino-admin/`), `npm run dev:admin`.

## 주요 경로

- `/` 메인
- `/about/intro` 팔라티노 소개
- `/certification/overview`, `/certification/organization` 인증 안내
- `/partners/premium-institute`, `/partners/topbrand` 주최·주관 기관
- `/benefit/corporate`, `/benefit/individual` 멤버스 혜택
- `/members/intro`, `/members/[slug]` 기업멤버 목록·상세
- `/members/news`, `/members/news/view/?id=글번호` 멤버스 소식 목록·상세
- `/admin` 관리자 화면 (신청서·공지·계정·활동 기록) — 공개 사이트에는 없고 담당자 PC에서만 실행
- `/apply` 멤버스 신청

메뉴 설정은 `app/config/nav.js`, 콘텐츠 데이터는 `app/data/`에서 관리한다. 공통 UI와 동작은 `app/components/` 및 `app/components/motion/`의 구현을 우선 살핀다.

## 제품·콘텐츠 기준

- 화면 구조, 확정 문구, 인증 관련 사실은 `docs/palatino-members-site-plan.md`를 기준으로 한다.
- 기존 URL과 합의된 페이지 구성을 보존한다. 변경이 필요한 경우 영향 범위와 대안을 먼저 제시하고 사용자 확인을 받는다.
- 미확정 정보는 지어내지 않는다. 필요한 위치에 `[확정 필요: 항목]`으로 표시한다. 확인되지 않은 심사 기준·기관 역할·실적·비용·혜택을 사실처럼 쓰지 않는다.
- `docs/palatino-members-project-summary.md` 및 `docs/claude-design-prompts.md`는 참고 자료다. 현재 코드, 사이트 기획서, 최신 사용자 결정을 우선한다.
- 실제 결제, 개인정보 처리, 신청 정보 보관, 이메일·문자 알림 등 외부 효과가 있는 기능은 정책·요건·운영 방식을 확인한 뒤 구현한다. 구현되지 않은 기능을 운영 중인 것처럼 안내하지 않는다.

## 디자인과 스타일

- 현재 사이트 방향(2026-10-16 변경): 화이트·크림 바탕, 초콜릿 브라운 다크, 브론즈 골드 포인트, 와이드 레이아웃, 큰 타이포그래피와 절제된 움직임. 상세 기준은 `app/globals.css`와 `docs/changelog.md`의 최신 기록을 확인한다.
- 한글은 SUIT, 영문·숫자는 Inter, 영문 큰 제목·라벨은 Cormorant Garamond를 사용한다. 실제 폰트 설정은 `app/layout.js`를 따른다.
- 스타일은 `app/globals.css`와 기존 CSS 변수·클래스 체계를 우선 사용한다. Tailwind와 CSS-in-JS는 도입하지 않는다.
- 현재 데스크톱 우선 레이아웃을 유지한다. 반응형·모바일 범위가 명시되지 않은 작업은 임의로 전체 대응 범위를 확대하지 말고, 필요한 경우 확인한다.
- 참고 사이트는 분위기와 동작 아이디어만 참고한다. 코드, 이미지·영상, 문구를 복사하지 않는다.

## 컴포넌트와 인터랙션

- 새 UI를 만들기 전에 공통 컴포넌트와 기존 패턴을 확인해 재사용한다. 메뉴 항목과 순서는 `app/config/nav.js`에서만 관리한다.
- 모션은 가능한 한 재사용 컴포넌트로 구현한다. GSAP 사용 시 클라이언트 컴포넌트에서 `gsap.context()`로 관리하고 정리하며, `prefers-reduced-motion: reduce` 환경을 지원한다.
- 새 인터랙션은 목적과 사용 흐름에 맞게 구현하고, 기존 내비게이션·키보드 접근성·스크롤 동작을 깨뜨리지 않는다.

## 이미지와 미디어

- 교체 가능한 이미지·영상은 `app/components/Media.js`를 사용하고, 파일명·용도·비율 규칙은 `public/images/README.md`를 따른다.
- 미디어 자리를 추가하거나 바꾸면 이미지 안내 문서도 함께 갱신한다. 원본 사용 권한이 확인된 자산만 포함한다.
- 실제 서비스에 사용할 수 없는 샘플·임시 미디어는 최종 자산인 것처럼 표시하지 않는다.

## 서비스 기능과 현재 구현 범위

- (2026-12-04) 데이터는 **Supabase** 프로젝트 `palatino-members`(서울 리전, 무료 요금제)에 둔다. 회사 서버(IIS)에 PHP를 둘 수 없어 사용자가 결정(사이트 HTML은 회사 서버 그대로). 브라우저가 Supabase에 직접 접속하며 코드는 `lib/supabase.js`(접속·공개 키), `lib/news.js`·`lib/applications.js`(공개), `lib/adminApi.js`(관리자)로만 부른다. 권한은 DB 규칙(RLS)·DB 함수로 막고, DB 변경은 `supabase/migrations/`에 날짜 붙인 SQL로 남긴다. 서비스 키는 화면 코드에 넣지 않는다 — 관리자 계정 만들기·사용 중지·비밀번호 재설정·첫 관리자는 Edge Function `supabase/functions/admin-accounts`. 사이트는 정적 HTML로 내보내므로 Next.js 서버 기능(API 라우트, 서버 컴포넌트에서 DB 읽기)을 새로 만들지 않는다.
- 무료 요금제: 오래 쓰지 않으면 프로젝트가 일시 정지되고 자동 백업이 없다. 접수가 늘면 PHP 호스팅으로 옮길 예정 — 그때 쓸 PHP + MySQL 버전(`server/api/`, `server/sql/`, `docs/server-setup.md`)은 보관 중(2026-11-24 작성, 지금은 빌드에 넣지 않음).
- 관리자 화면은 공개 사이트에 넣지 않는다. 관리자 페이지 파일은 `app/admin/**/*.admin.js`로 두며 관리자 빌드(`ADMIN_BUILD=1`)에서만 페이지가 된다. 화면은 `adminCall(endpoint, action, fields)` 형태로 부르고, `lib/adminApi.js`가 Supabase 요청으로 바꾼다(예전 PHP 창구와 같은 이름·응답 모양).
- 사용 중인 신청 폼(`/apply`의 ApplyTabs, 푸터 FooterInquiry)은 `lib/applications.js`의 `submitApplication()` → 첨부는 비공개 저장소 `application-files`, 입력값은 DB 함수 `submit_application()`으로 저장한다. 관리자 운영 안내는 `docs/admin.md`.
- `app/api/*`(*.server.js, Next.js 라우트 — 보관 중인 PHP `server/api`와 다름)와 CorporateApplyForm·IndividualJoinForm·InquiryForm은 이전 구조로 현재 화면에서 쓰지 않는다. 신청 알림 메일은 아직 없다.
- 개인정보 동의 문구·보유 기간은 [확정 필요]. 확정 전에는 실제 접수 운영을 시작한 것처럼 안내하지 않는다.
- 작업할 기능의 완료 조건과 운영상 요구사항을 분명히 하고, 외부 서비스 연동이나 데이터 보관 방식을 임의로 선택하지 않는다. 정책 선택이 필요하면 사용자에게 확인한다.

## 개발·검증 원칙

- 변경 전에 저장소의 `AGENTS.md`와 작업 대상에 해당하는 `.claude/rules/` 지침을 읽는다.
- 이 프로젝트의 Next.js 버전은 기존 버전과 동작이 다를 수 있다. Next.js API나 규약을 변경할 때는 `node_modules/next/dist/docs/`의 관련 문서를 먼저 확인하고 저장소의 `AGENTS.md`를 따른다.
- 요구사항과 관련된 파일만 수정하고, 변경으로 발생한 회귀를 점검한다. 적절한 범위에서 lint, build 또는 관련 테스트를 실행하고 실행하지 못한 검증은 결과에 명시한다.
- 코드·콘텐츠·스타일을 변경한 경우 `docs/changelog.md` 맨 위에 날짜와 핵심 변경을 기록한다.
- 세부 규칙: 스타일 `.claude/rules/css.md`, 모션 `.claude/rules/motion.md`, 이미지 `.claude/rules/images.md`, 콘텐츠·데이터 `.claude/rules/content.md`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
