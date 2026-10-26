// HTML 내보내기 빌드 (npm run build:static) — 회사 윈도우 서버(IIS)에 올릴 out/ 폴더를 만든다.
// - STATIC_EXPORT=1 로 next build 를 실행한다 (next.config.mjs 에서 output:"export", trailingSlash 적용).
// - 서버가 있어야 동작하는 파일(*.server.js: 신청·문의 API, 내부 이미지 스튜디오)은 이 빌드에서 빠진다.
// - 일반 빌드(npm run build, Vercel)는 그대로다.
// - 빌드가 끝나면 deploy/iis/web.config 를 out/ 에 복사한다.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
fs.rmSync(path.join(root, "out"), { recursive: true, force: true });

const r = spawnSync("npx", ["next", "build"], { stdio: "inherit", shell: true, env: { ...process.env, STATIC_EXPORT: "1" } });
const code = r.status ?? 1;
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

if (code === 0) {
  const n = flattenSegments(path.join(root, "out"));
  console.log(`미리 불러오기 파일 ${n}개 점 이름 사본 생성`);
  fs.copyFileSync(path.join(root, "deploy/iis/web.config"), path.join(root, "out/web.config"));
  console.log("\n완료: out/ 폴더 안의 내용을 서버 사이트 폴더에 올리세요 (web.config 포함).");
}
process.exit(code);
