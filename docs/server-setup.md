# 팔라티노 멤버스 — 데이터 창구(PHP + MySQL) 서버 설치 안내

> **2026-12-04: 지금은 쓰지 않습니다.** 회사 서버에 PHP를 둘 수 없어 데이터는 Supabase에 둡니다(`docs/admin.md`). 이 문서는 나중에 PHP 호스팅으로 옮길 때를 위해 보관합니다.

대상: 회사 서버(IIS) 담당자. 사이트 `palatinomembers.kr`가 이미 IIS에 올라가 있다는 전제입니다.

## 구성

```
https://www.palatinomembers.kr/          공개 사이트 (HTML 파일, 지금과 같음)
https://www.palatinomembers.kr/api/      데이터 창구 (PHP) ← 이번에 추가
MySQL DB                                 신청서·공지·관리자 계정·활동 기록
data 폴더 (사이트 폴더 바깥)              신청서 첨부 서류, 공지 대표 이미지
관리자 화면                              담당자 PC에서 실행 (서버에 올리지 않음)
```

- 사이트에서 신청서를 내면 `/api/submit.php`가 DB와 data 폴더에 저장합니다.
- 멤버스 소식 페이지는 `/api/news.php`에서 공개 글을 읽습니다.
- 관리자 화면은 담당자 PC의 `http://localhost:4300`에서 열리고 `/api/admin/*.php`를 부릅니다.

## 필요한 것

| 항목 | 조건 |
|---|---|
| PHP | 7.4 이상 권장 (7.2 이상 동작하도록 작성). IIS FastCGI로 `.php` 실행 |
| PHP 확장 | `pdo_mysql`, `json` (필수) · `fileinfo` (있으면 사용) |
| MySQL | 5.7 이상 또는 MariaDB 10.3 이상, utf8mb4 |
| https | 적용 필요 (관리자 비밀번호·신청자 개인정보가 오가므로). http로 들어오면 https로 이동되게 설정 |

## 설치 순서 (처음 한 번)

### 0. PHP 설치 (IIS, 서버에 PHP가 없을 때)

먼저 서버에 PHP가 있는지 확인합니다: 명령 프롬프트에서 `php -v`, 또는 IIS 관리자 → 서버 → **처리기 매핑**에 `*.php`가 있는지. 같은 서버의 다른 사이트(예: palatino.co.kr)가 PHP를 쓰고 있다면 이미 설치되어 있을 수 있습니다 — 그때는 4번(처리기 매핑)만 이 사이트에 적용되는지 확인합니다.

1. **CGI 기능 켜기**: 서버 관리자 → 역할 및 기능 추가 → 웹 서버(IIS) → 웹 서버 → 응용 프로그램 개발 → **CGI** 체크 (FastCGI가 함께 설치됨)
2. **Visual C++ 재배포 패키지(x64)** 설치: Microsoft 공식 "최신 지원 Visual C++ 재배포 가능 패키지"
3. **PHP 받기**: https://windows.php.net/download 에서 **VS16/VS17 x64 Non Thread Safe** zip (8.2 또는 8.3 권장) → `C:\PHP`에 압축 풀기
4. **IIS에 연결**: IIS 관리자 → 서버(맨 위) → **처리기 매핑** → **모듈 매핑 추가**
   - 요청 경로 `*.php` · 모듈 `FastCgiModule` · 실행 파일 `C:\PHP\php-cgi.exe` · 이름 `PHP`
   - "FastCGI 응용 프로그램을 만드시겠습니까?" → 예
   - (대신 "PHP Manager for IIS"를 설치해 화면에서 등록해도 됩니다)
5. **php.ini 만들기**: `C:\PHP\php.ini-production`을 복사해 `C:\PHP\php.ini`로 이름을 바꾸고 아래를 찾아 고칩니다(앞의 `;` 지우기)
   ```
   extension_dir = "C:\PHP\ext"
   extension=pdo_mysql
   extension=fileinfo
   extension=mbstring
   cgi.fix_pathinfo = 0
   fastcgi.impersonate = 1
   date.timezone = Asia/Seoul
   upload_max_filesize = 12M
   post_max_size = 26M
   display_errors = Off
   log_errors = On
   ```
6. IIS 다시 시작(명령 프롬프트 관리자 권한 `iisreset`)
7. 확인: 사이트 폴더에 `phpinfo.php`(내용 `<?php phpinfo();`)를 잠깐 올려 열어 보고, `pdo_mysql`이 보이면 **바로 지웁니다**(서버 정보가 노출되므로).

MySQL이 없으면 MySQL Community Server 8.0(또는 MariaDB)을 설치하고 **외부 접속은 막아 둡니다**(같은 서버의 PHP만 `localhost`로 접속).

### 1. DB 만들기

```sql
CREATE DATABASE palatino CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'palatino'@'localhost' IDENTIFIED BY '(새 비밀번호)';
GRANT SELECT, INSERT, UPDATE, DELETE ON palatino.* TO 'palatino'@'localhost';
```

이어서 `server/sql/001_schema.sql`을 실행합니다(표 만들기 — 관리자 권한 계정으로 실행).
멤버스 소식 예시 글 5건을 넣으려면 `server/sql/002_sample_news.sql`도 실행합니다(선택).

### 2. 폴더 만들기 (사이트 폴더 바깥)

사이트 폴더가 `D:\web\palatinomembers`라면 예를 들어 아래처럼 만듭니다.

```
D:\web\palatino-private\config.php     설정 파일 (DB 비밀번호)
D:\web\palatino-data\                  첨부 서류·이미지 저장
```

- `palatino-private` 폴더 이름과 위치(사이트 폴더와 같은 상위 폴더)는 그대로 두면 자동으로 찾습니다. 다른 곳에 두려면 환경변수 `PALATINO_CONFIG`에 config.php 전체 경로를 넣습니다.
- `palatino-data`: IIS 앱 풀 계정(`IIS AppPool\(앱 풀 이름)` 또는 `IIS_IUSRS`)에 **수정(쓰기)** 권한을 줍니다.
- `palatino-private`: 앱 풀 계정에 **읽기** 권한만 줍니다.
- 두 폴더 모두 웹 주소로 열리면 안 됩니다(사이트 폴더 바깥이면 안전).

### 3. 설정 파일

`out/api/config.sample.php`를 `D:\web\palatino-private\config.php`로 복사하고 값을 채웁니다.

| 항목 | 넣을 값 |
|---|---|
| `db` | 1번에서 만든 DB 이름·계정·비밀번호 |
| `data_dir` | 2번의 data 폴더 경로 (예: `D:/web/palatino-data`) |
| `secret` | 40자 이상 무작위 문자열. 한 번 정하면 바꾸지 않음 |
| `setup_key` | 첫 관리자 계정을 만들 때 쓸 임시 열쇠(아무 문자열). 계정을 만든 뒤 `''`로 비움 |

### 4. 파일 올리기

개발 쪽에서 `npm run build:static`으로 만든 `out` 폴더 안의 내용을 사이트 폴더에 올립니다. `out/api` 폴더(PHP)가 함께 들어 있습니다.

- `api/web.config`: `_lib`, `config.php`, `.user.ini`를 주소로 열 수 없게 막고, 요청 크기를 26MB까지 허용합니다.
- `api/.user.ini`: PHP 업로드 한도(파일 12MB, 요청 26MB). 서버가 `.user.ini`를 읽지 않으면 php.ini에서 `upload_max_filesize = 12M`, `post_max_size = 26M`로 맞춰 주세요.

### 5. 관리자 창구 접속 제한 (권장)

IIS 관리자 → 사이트 → `api/admin` 폴더 → **IP 주소 및 도메인 제한**에서 회사 공인 IP만 허용합니다.
관리자 화면은 담당자 PC에서 열리지만 요청은 PC에서 서버로 직접 가므로, 회사 IP만 허용하면 회사 밖에서는 관리자 로그인을 시도할 수 없습니다.
(`/api/submit.php`, `/api/news.php`, `/api/media.php`는 방문자가 쓰므로 제한하지 않습니다.)

### 6. 확인

| 확인 | 기대 결과 |
|---|---|
| `https://www.palatinomembers.kr/api/news.php` | `{"ok":true,"items":[...]}` |
| `https://www.palatinomembers.kr/api/_lib/bootstrap.php` | 404 (열리면 안 됨) |
| `https://www.palatinomembers.kr/api/config.sample.php` | 404 |
| 사이트 하단 상담 폼으로 테스트 접수 | "상담 접수가 완료되었습니다" |
| 관리자 화면(담당자 PC)에서 첫 계정 만들기 → 로그인 | 테스트 신청이 목록에 보임 |

`{"ok":false,"error":"서버 설정 파일이 없습니다..."}`가 나오면 config.php 위치를 확인합니다. 그 밖의 오류 원인은 PHP 오류 로그에 `[palatino-api]`로 남습니다.

## 다시 올릴 때 (사이트 수정 후)

- 사이트 폴더의 기존 파일을 지우고 새 `out` 내용을 올려도 됩니다. 설정(`palatino-private`)과 데이터(`palatino-data`)는 사이트 폴더 바깥이라 지워지지 않습니다.
- DB 표 구조가 바뀌는 경우에는 `server/sql/`에 새 번호 파일이 추가되고, 그 파일만 실행하면 됩니다.

## 백업

- DB(`palatino`)와 `palatino-data` 폴더를 함께 백업해야 합니다. [확정 필요: 백업 주기·보관 위치]

## 보안 메모

- 관리자 비밀번호는 bcrypt 해시로만 저장하고, 로그인 토큰도 해시로만 저장합니다.
- 로그인 5회 실패 시 15분 잠금, 30분 미사용 시 자동 로그아웃, 최대 12시간.
- 신청서 첨부는 웹에서 직접 열리지 않는 data 폴더에 무작위 이름으로 저장되고, 관리자 로그인 후에만 내려받을 수 있습니다.
- 관리자 활동(로그인, 신청서 열람·수정·삭제·내려받기·내보내기, 글·계정 변경)은 `admin_logs` 표에 남습니다. [확정 필요: 접속 기록 보관 기간]
