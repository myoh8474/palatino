# 팔라티노 멤버스 — 윈도우 서버(IIS) 배포 안내

화면은 HTML·CSS·JS·이미지 파일(정적 사이트)입니다. 신청 접수·멤버스 소식 데이터는 Supabase(인터넷 데이터 저장소)에 있고 브라우저가 직접 접속하므로, 회사 서버에는 PHP·Node.js가 필요 없습니다(2026-12-04). (PHP 버전 안내 `docs/server-setup.md`는 나중에 PHP 호스팅으로 옮길 때용)

관리자 화면은 서버에 올리지 않습니다. 담당자 PC에서 실행합니다(`docs/admin.md`).

## 1. 올릴 파일 만들기 (개발 PC)

```
npm run build:static
```

- 끝나면 프로젝트 안에 `out` 폴더가 생깁니다. **`out` 폴더 안의 내용 전체**가 올릴 파일입니다. 크기는 약 13MB입니다.
- `out/web.config`(IIS 설정)이 함께 들어 있습니다. 지우지 마세요. (2026-12-04부터 `out/api` PHP는 없음 — 서버에 남은 `api` 폴더는 지워도 됩니다)
- **`out/index.html`을 더블클릭해서 열면 디자인·이미지가 깨져 보입니다(정상).** 웹서버에서만 제대로 보입니다. PC에서 미리 보려면 `npm run preview:static` 실행 후 http://localhost:4100 을 엽니다.

## 2. IIS 사이트 만들기 (서버, 처음 한 번)

1. 서버에 웹 폴더를 만듭니다. 예: `D:\wwwroot\palatinomembers`
2. `out` 폴더 안의 내용을 그 폴더에 복사합니다. `out` 폴더 자체가 아니라 그 **안의** `index.html`, `about`, `_next`, `images`, `web.config` 등입니다.
3. IIS 관리자 → 사이트 추가
   - 실제 경로: 위 웹 폴더
   - 바인딩: `http` · 포트 80 · 호스트 이름 `palatinomembers.kr`, 같은 방식으로 `www.palatinomembers.kr` 추가
4. https(443) 바인딩을 추가하고 SSL 인증서를 연결합니다.
   - 애드포시스 SSL 부가서비스 인증서를 쓰거나, 무료 인증서(Let's Encrypt)를 자동 발급·갱신하는 win-acme 같은 도구를 씁니다.
5. 응용 프로그램 풀은 **관리 코드 없음**으로 두면 됩니다(.NET 불필요).

`web.config`에 들어 있는 설정은 아래와 같습니다. 서버 정책상 web.config를 쓸 수 없으면 IIS 관리자에서 같은 내용을 직접 설정합니다.

| 설정 | 값 |
|---|---|
| 기본 문서 | `index.html` — 각 페이지는 `/about/intro/index.html`처럼 폴더 + index.html로 되어 있음 |
| 404 오류 페이지 | `404.html` 파일을 보여 주고 상태 코드 404로 응답(오류 페이지 응답 방식: **파일**) |
| MIME 형식 | `.txt`, `.json`, `.mp4`, `.webp`, `.woff2`, `.svg` |

> `.txt` 파일은 페이지 이동을 빠르게 하는 데이터입니다. 막지 마세요. 이름에 `$`가 들어간 파일(`__next.members.$d$slug...txt`)도 정상 파일입니다.

## 3. 도메인 연결 (호스팅케이알, 처음 한 번)

DNS 레코드 관리에서 아래처럼 입력합니다. 네임서버는 바꾸지 않습니다.

| 유형 | 호스트 | 값 |
|---|---|---|
| A | `@` | 회사 서버 공인 IP |
| A | `www` | 회사 서버 공인 IP |

> 예전에 Vercel용 값(216.198.79.1, 64.29.17.1, vercel-dns CNAME)을 넣었다면 지우고 위 값으로 바꿉니다.

## 4. 수정 후 다시 올리기

1. 개발 PC에서 `npm run build:static`을 실행합니다.
2. 서버 웹 폴더의 기존 파일을 **모두 지운 뒤** 새 `out` 폴더 안의 내용을 복사합니다. 덮어쓰기만 하면 예전 파일이 남을 수 있습니다. 설정(`palatino-private`)과 첨부·이미지(`palatino-data`)는 사이트 폴더 바깥에 있어 지워지지 않습니다.

### 바뀐 파일만 올리기 (2026-12-03)

1. `npm run build:static`
2. `npm run deploy:diff` → 마지막 배포(`deploy/last-deployed.json`)와 비교해 새로 생겼거나 바뀐 파일만 `deploy-changes/` 폴더에 같은 구조로 모입니다. 목록도 화면에 나옵니다.
3. `deploy-changes/` 폴더 **안의** 내용을 서버 사이트 폴더에 **덮어쓰기**로 올립니다.
4. 다 올렸으면 `npm run deploy:mark` → 지금 빌드를 "마지막 배포"로 기록합니다. `deploy/last-deployed.json`을 커밋해 둡니다.

- 문구·화면을 고치면 공통 JS 파일 이름이 바뀌어 거의 모든 페이지의 index.html·.txt가 같이 바뀝니다(정상). 이미지만 바꾸면 그 이미지 하나만 나옵니다.
- 예전 빌드에만 있던 파일은 목록만 보여 줍니다. 서버에 남아 있어도 화면에는 영향이 없습니다.
- 기록이 서버와 어긋났다고 의심되면 `npm run deploy:server-baseline`으로 실제 사이트에서 파일을 받아 기록을 다시 만듭니다(PHP·`.user.ini`·web.config는 서버가 내용을 주지 않으므로 지금 빌드와 같다고 봅니다).

## 5. 이 방식에서 동작하지 않는 것

- 관리자 화면(`/admin`)은 공개 사이트 빌드에 들어가지 않습니다(2026-11-24). `npm run build:admin`으로 만든 폴더를 담당자 PC에서 실행합니다.
- 내부용 이미지 스튜디오(`/image-studio`): 개발 PC에서 `npm run dev`로만 씁니다.

## 6. 확인

- `https://palatinomembers.kr` 메인이 열리는지
- 메뉴로 다른 페이지로 이동되는지
- 주소를 직접 입력했을 때 열리는지 (예: `https://palatinomembers.kr/about/intro/`)
- 없는 주소에서 404 페이지가 나오는지
- 멤버스 소식 목록·상세가 보이는지, 하단 상담 폼으로 테스트 접수가 되는지(관리자 화면에서 확인)
- `/admin/`이 404인지(공개 사이트에 관리자 화면이 없어야 함)
