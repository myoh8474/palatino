// HTML 내보내기 빌드
//   npm run build:static → out/            회사 윈도우 서버(IIS)에 올릴 공개 사이트 + 데이터 창구(out/api, PHP)
//   npm run build:admin  → dist/palatino-admin/   담당자 PC에서 여는 관리자 화면 (공개 사이트에는 올리지 않음)
// - STATIC_EXPORT=1 로 next build 를 실행한다 (next.config.mjs 에서 output:"export", trailingSlash 적용).
// - 서버가 있어야 동작하는 파일(*.server.js)은 이 빌드에서 빠진다. 관리자 화면(*.admin.js)은 build:admin 에서만 들어간다.
// - 일반 빌드(npm run build, Vercel)는 그대로다.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const ADMIN = process.argv[2] === "admin";
const out = path.join(root, "out");
fs.rmSync(out, { recursive: true, force: true });

const env = { ...process.env, STATIC_EXPORT: "1", ...(ADMIN && { ADMIN_BUILD: "1" }) };
const r = spawnSync("npx", ["next", "build"], { stdio: "inherit", shell: true, env });
const code = r.status ?? 1;
if (code !== 0) process.exit(code);

// 페이지 이동 미리 불러오기 파일: Next가 __next.about/intro/__PAGE__.txt 처럼 폴더로 만들지만
// 브라우저는 __next.about.intro.__PAGE__.txt 로 요청한다 (Vercel은 서버에서 바꿔 줌). 정적 서버(IIS)용으로 점 이름 사본을 만든다.
function flattenSegments(dir) {
  let n = 0;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!ent.isDirectory()) continue;
    const full = path.join(dir, ent.name);
    if (ent.name.startsWith("__next.")) {
      const walk = (d, parts) => {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
          const p = path.join(d, e.name);
          if (e.isDirectory()) walk(p, [...parts, e.name]);
          else if (e.name.endsWith(".txt")) {
            fs.copyFileSync(p, path.join(dir, [...parts, e.name].join(".")));
            n++;
          }
        }
      };
      walk(full, [ent.name]);
    } else n += flattenSegments(full);
  }
  return n;
}

const n = flattenSegments(out);
console.log(`미리 불러오기 파일 ${n}개 점 이름 사본 생성`);

if (!ADMIN) {
  fs.copyFileSync(path.join(root, "deploy/iis/web.config"), path.join(out, "web.config"));
  // 데이터는 Supabase(2026-12-04~) — 회사 서버에 PHP를 둘 수 없어 out/api(PHP)는 더 넣지 않는다.
  // PHP 버전(server/api)은 보관 중. PHP 호스팅으로 옮기면 아래를 되살린다(설정 파일 config.php 는 넣지 않음):
  // fs.cpSync(path.join(root, "server/api"), path.join(out, "api"), { recursive: true, filter: (src) => path.basename(src) !== "config.php" });
  if (fs.existsSync(path.join(out, "admin"))) throw new Error("공개 사이트 빌드에 관리자 화면(/admin)이 들어갔습니다.");
  console.log("\n완료: out/ 폴더 안의 내용을 서버 사이트 폴더에 올리세요 (web.config 포함). 데이터는 Supabase.");
} else {
  // 관리자 화면 묶음: site/(화면 파일) + 관리자 열기.bat + server.ps1 + admin-config.json
  const dist = path.join(root, "dist/palatino-admin");
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });
  // 이름 바꾸기(rename)는 윈도우에서 폴더가 잠겨 실패할 때가 있어 복사 후 지운다.
  // out/ 을 지우는 이유: 관리자 화면이 든 빌드를 실수로 공개 서버에 올리지 않도록
  fs.cpSync(out, path.join(dist, "site"), { recursive: true });
  fs.rmSync(out, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  fs.cpSync(path.join(root, "deploy/admin-app"), dist, { recursive: true });
  // 데이터 연결(Supabase)은 화면 코드에 들어 있다(lib/supabase.js). 여기서는 "사이트 보기" 주소만
  const config = { siteUrl: process.env.PALATINO_SITE_URL || "https://www.palatinomembers.kr" };
  fs.writeFileSync(path.join(dist, "site/admin-config.json"), JSON.stringify(config, null, 2) + "\n");
  console.log(`\n완료: dist/palatino-admin 폴더를 담당자 PC에 복사하고 '관리자 열기.bat'을 실행하세요. (데이터: Supabase)`);
}
process.exit(0);
