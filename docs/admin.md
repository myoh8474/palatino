# 관리자 페이지 운영 안내

관리자 화면은 **공개 사이트에 없습니다**(`palatinomembers.kr/admin` 주소 없음). 담당자 PC에서 실행합니다.
데이터는 회사 서버(PHP + MySQL)에 있습니다. 서버 설치는 `docs/server-setup.md`.

## 구성

| 항목 | 내용 |
|---|---|
| 관리자 화면 | `npm run build:admin` → `dist/palatino-admin` 폴더. 담당자 PC에 복사 후 `관리자 열기.bat` 실행 → `http://localhost:4300/admin/` |
| 데이터 창구 | `server/api/` (PHP). 공개 사이트 빌드(`npm run build:static`) 때 `out/api`로 함께 들어감 |
| DB 구조 | `server/sql/001_schema.sql` (MySQL) |
| 서버 주소 | 관리자 화면 폴더의 `site/admin-config.json` → `apiBase`. 빌드 때 환경변수 `PALATINO_API_BASE`로 바꿀 수 있음 (기본 `https://www.palatinomembers.kr/api`) |
| PC 실행 방식 | 윈도우 기본 PowerShell로 이 PC 안에서만 열리는 웹서버를 띄움(`server.ps1`). 따로 설치할 프로그램 없음 |

## 기능

- **로그인**: 이메일·비밀번호. 5회 실패 시 15분 잠금, 30분 미사용·브라우저 닫기·최대 12시간이면 자동 로그아웃
- **첫 관리자 만들기**: 관리자가 한 명도 없을 때만 보임. 서버 설정(config.php)의 설치 열쇠(`setup_key`) 필요
- **대시보드**: 새 신청·검토중 수, 공개/비공개 글 수, 최근 신청 5건
- **신청서 관리**: 기업 심사 요청(/apply)과 푸터 상담 접수 목록, 종류·상태 필터, 검색, 상세 보기, 첨부 서류 내려받기, 상태(접수·검토중·완료·반려)와 관리자 메모, 삭제(첨부 파일 함께), 엑셀(CSV) 내보내기
- **공지·멤버스 소식**: 글쓰기·수정·삭제, 공지/소식 분류, 게시일, 공개 여부, 상단 고정, 대표 이미지(JPG·PNG·WEBP 5MB). 공개 글은 사이트 `/members/news`에 바로 보임
- **관리자 계정**: 담당자 추가, 사용 중지/다시 사용, 비밀번호 재설정, 내 비밀번호 변경 (모든 관리자 권한 같음)
- **활동 기록**: 로그인(실패 포함), 신청서 열람·처리·삭제, 첨부 내려받기, 내보내기, 글·계정 변경 — 누가·언제·무엇을·어느 IP에서

## 개발

- 관리자 화면 파일은 `app/admin/**/*.admin.js`. 이 이름의 파일은 관리자 빌드(`ADMIN_BUILD=1`)에서만 페이지가 됩니다(`next.config.mjs`).
- 개발 서버: `npm run dev:admin` → `http://localhost:3000/admin`. 서버 주소는 환경변수 `NEXT_PUBLIC_ADMIN_API_BASE` (없으면 운영 서버). 이 주소(`http://localhost:3000`)를 서버 config.php의 `dev_origins`에 넣어야 접속됩니다.
- 공개 사이트 개발 서버(`npm run dev`)에서 신청·소식을 시험하려면 `NEXT_PUBLIC_API_BASE`에 서버 주소를 넣고 같은 방식으로 `dev_origins`에 추가합니다.

## 오픈 전 확인할 것

- https: 2026-11-25 적용됨(www.palatinomembers.kr · palatinomembers.kr, GlobalSign AlphaSSL, 2027-06-12 만료 — 만료 전 갱신 필요). 남은 일: http → https 자동 이동 설정, 웹방화벽 SSL 등록 도메인 확인(메일에는 .co.kr로 등록했다고 되어 있음)
- [확정 필요: 개인정보 수집·이용 동의 문구와 보유 기간] — 신청 폼(/apply, 푸터)의 "자세히 보기" 내용. 확정되면 `lib/applications.js`의 `PRIVACY_VERSION`을 새 날짜로 바꿉니다(신청서마다 어떤 문구에 동의했는지 기록됨).
- [확정 필요: 접속 기록(활동 기록) 보관 기간], [확정 필요: 백업 주기]
- 보유 기간이 정해지면 기간이 지난 신청서를 지우는 기능을 넣습니다.

## 이전 Supabase 구성

2026-11-20에 만든 Supabase 프로젝트 `palatino-members`는 회사 서버 버전을 올리기 전까지 지금 사이트(11/20 빌드)가 계속 사용합니다. 새 버전을 올리고 동작을 확인한 뒤 프로젝트를 정리합니다(남은 데이터: 테스트 신청 1건, 예시 소식 5건 — 예시 소식은 `server/sql/002_sample_news.sql`로 옮김). 당시 DB 구조는 `supabase/migrations/`.

## 다음 단계 (예정)

신청 알림 메일 · 개인정보 보유 기간 관리 · 기업멤버 관리 · 심사위원 관리 · 사이트 기본 정보 · 메인 팝업
