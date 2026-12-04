# 관리자 페이지 운영 안내

관리자 화면은 **공개 사이트에 없습니다**(`palatinomembers.kr/admin` 주소 없음). 담당자 PC에서 실행합니다.
데이터는 **Supabase** 프로젝트 `palatino-members`(서울 리전, 무료 요금제)에 있습니다(2026-12-04 — 회사 서버에 PHP를 둘 수 없어 결정).

## 구성

| 항목 | 내용 |
|---|---|
| 관리자 화면 | `npm run build:admin` → `dist/palatino-admin` 폴더. 담당자 PC에 복사 후 `관리자 열기.bat` 실행 → `http://localhost:4300/admin/`. 여러 PC에 복사해 각자 계정으로 써도 됨 |
| 데이터 연결 | `lib/supabase.js`(주소·공개 키), `lib/adminApi.js`(관리자), `lib/news.js`·`lib/applications.js`(사이트) |
| DB 구조·권한 | `supabase/migrations/` — 20261120000001(표·저장소·접수 함수), 20261204000001(관리자 사용 중지·활동 기록·도배 방지·첨부 확인). 권한은 표마다 규칙(RLS): 방문자는 접수 함수로 넣기와 공개 소식 읽기만, 나머지는 사용 중인 관리자만 |
| 파일 저장소 | `application-files`(신청 첨부, 비공개 — 관리자만 내려받기) · `public-media`(공지 대표 이미지, 공개) |
| 계정 관리 | Edge Function `admin-accounts`(`supabase/functions/`): 첫 관리자 만들기(설치 열쇠 = 비밀 값 `SETUP_KEY`), 계정 추가·사용 중지·비밀번호 재설정. 서비스 키는 이 함수 안에만 |
| PC 실행 방식 | 윈도우 기본 PowerShell로 이 PC 안에서만 열리는 웹서버를 띄움(`server.ps1`). 따로 설치할 프로그램 없음 |

**무료 요금제 주의**: 한동안 쓰지 않으면 프로젝트가 일시 정지됩니다(정지되면 사이트 신청 접수가 실패). 자동 백업이 없으니 신청서를 **엑셀(CSV) 내보내기로 주기적으로 받아 두세요.** 정지됐다면 Supabase 대시보드에서 다시 켭니다.

## 기능

- **로그인**: 이메일·비밀번호(Supabase 로그인, 시도 횟수 제한은 Supabase 기본값), 30분 미사용·브라우저 닫기·최대 12시간이면 자동 로그아웃
- **첫 관리자 만들기**: 관리자가 한 명도 없을 때만 보임. 설치 열쇠(Edge Function 비밀 값 `SETUP_KEY`) 필요
- **대시보드**: 새 신청·검토중 수, 공개/비공개 글 수, 최근 신청 5건
- **신청서 관리**: 기업 심사 요청(/apply)과 푸터 상담 접수 목록, 종류·상태 필터, 검색, 상세 보기, 첨부 서류 내려받기, 상태(접수·검토중·완료·반려)와 관리자 메모, 삭제(첨부 파일 함께), 엑셀(CSV) 내보내기
- **공지·멤버스 소식**: 글쓰기·수정·삭제, 공지/소식 분류, 게시일, 공개 여부, 상단 고정, 대표 이미지(JPG·PNG·WEBP 5MB). 공개 글은 사이트 `/members/news`에 바로 보임
- **관리자 계정**: 담당자 추가, 사용 중지/다시 사용, 비밀번호 재설정, 내 비밀번호 변경 (모든 관리자 권한 같음)
- **활동 기록**: 로그인(성공만 — 실패는 Supabase 로그인 기록에 남음), 신청서 열람·처리·삭제, 첨부 내려받기, 내보내기, 글·계정 변경 — 누가·언제·무엇을·어느 IP에서

## 개발

- 관리자 화면 파일은 `app/admin/**/*.admin.js`. 이 이름의 파일은 관리자 빌드(`ADMIN_BUILD=1`)에서만 페이지가 됩니다(`next.config.mjs`).
- 개발 서버: `npm run dev:admin` → `http://localhost:3000/admin`. 운영 Supabase에 바로 연결되니 시험 데이터는 지우고 끝내세요.
- 다른 Supabase 프로젝트로 시험하려면 환경변수 `NEXT_PUBLIC_SUPABASE_URL`·`NEXT_PUBLIC_SUPABASE_KEY`.
- DB를 바꾸면 `supabase/migrations/`에 새 날짜 파일을 만들고 적용한 뒤, Supabase 보안 점검(advisors)을 확인합니다.

## 오픈 전 확인할 것

- https: 2026-11-25 적용됨(www.palatinomembers.kr · palatinomembers.kr, GlobalSign AlphaSSL, 2027-06-12 만료 — 만료 전 갱신 필요). 남은 일: http → https 자동 이동 설정, 웹방화벽 SSL 등록 도메인 확인(메일에는 .co.kr로 등록했다고 되어 있음)
- [확정 필요: 개인정보 수집·이용 동의 문구와 보유 기간] — 신청 폼(/apply, 푸터)의 "자세히 보기" 내용. 확정되면 `lib/applications.js`의 `PRIVACY_VERSION`을 새 날짜로 바꿉니다(신청서마다 어떤 문구에 동의했는지 기록됨).
- [확정 필요: 접속 기록(활동 기록) 보관 기간], [확정 필요: 백업 주기]
- 보유 기간이 정해지면 기간이 지난 신청서를 지우는 기능을 넣습니다.

## PHP 버전 (보관)

2026-11-24에 만든 회사 서버용 PHP + MySQL 버전(`server/api/`, `server/sql/`, 설치 안내 `docs/server-setup.md`)은 지금 쓰지 않습니다. 접수가 늘어 PHP 호스팅을 구매하면 이 버전으로 옮기고 Supabase 데이터를 옮깁니다(`scripts/build-static.mjs`에서 `out/api` 복사를 되살림).

## 다음 단계 (예정)

신청 알림 메일 · 개인정보 보유 기간 관리 · 기업멤버 관리 · 심사위원 관리 · 사이트 기본 정보 · 메인 팝업
