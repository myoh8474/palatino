// 바뀐 파일만 배포하기 (2026-12-03)
//   npm run deploy:diff   out/ 과 마지막 배포 기록(deploy/last-deployed.json)을 비교해
//                         새로 생겼거나 바뀐 파일만 deploy-changes/ 폴더에 같은 폴더 구조로 모은다.
//   npm run deploy:mark   서버에 다 올린 뒤 실행 — 지금 out/ 을 "마지막 배포"로 기록한다 (이 파일은 커밋).
//   npm run deploy:server-baseline
//                         기록이 서버와 어긋났을 때: 실제 사이트에서 파일을 받아 비교해 기록을 다시 만든다.
//                         PHP(api/*.php)·.user.ini·web.config는 서버가 내용을 주지 않으므로 지금 out/ 과 같다고 본다.
// 순서: npm run build:static → npm run deploy:diff → deploy-changes/ 안의 내용을 서버 사이트 폴더에 덮어쓰기 → npm run deploy:mark
// 서버에서 지울 파일(예전 빌드에만 있던 파일)은 목록만 보여 준다. 남아 있어도 화면에는 영향이 없다.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const OUT = path.join(root, "out");
const RECORD = path.join(root, "deploy/last-deployed.json");
const CHANGES = path.join(root, "deploy-changes");
const SITE = "https://www.palatinomembers.kr";
const mode = process.argv[2];

const sha = (buf) => crypto.createHash("sha1").update(buf).digest("hex");

function listOut() {
  if (!fs.existsSync(OUT)) throw new Error("out/ 폴더가 없습니다. 먼저 npm run build:static 을 실행하세요.");
  const files = {};
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else files[path.relative(OUT, p).split(path.sep).join("/")] = sha(fs.readFileSync(p));
    }
  };
  walk(OUT);
  return files;
}

function save(files, note) {
  fs.writeFileSync(RECORD, JSON.stringify({ note, savedAt: new Date().toISOString(), files }, null, 1) + "\n");
}

if (mode === "mark") {
  save(listOut(), "npm run deploy:mark");
  console.log(`마지막 배포 기록을 지금 out/ 으로 바꿨습니다: ${path.relative(root, RECORD)} (커밋해 두세요)`);
} else if (mode === "server-baseline") {
  const now = listOut();
  const files = {};
  let same = 0, diff = 0, missing = 0;
  for (const rel of Object.keys(now)) {
    if (/\.(php|ini)$/.test(rel) || rel.endsWith("web.config")) { files[rel] = now[rel]; same++; continue; }
    const url = `${SITE}/${rel.split("/").map(encodeURIComponent).join("/")}`;
    const res = await fetch(url);
    if (res.status !== 200) { missing++; continue; } // 서버에 없음 → 기록에서 빼서 "새 파일"로 잡히게
    const h = sha(Buffer.from(await res.arrayBuffer()));
    files[rel] = h;
    if (h === now[rel]) same++; else diff++;
  }
  save(files, `서버(${SITE})에서 받아 만든 기록`);
  console.log(`서버 기준 기록 완료 — 같음 ${same}, 다름 ${diff}, 서버에 없음 ${missing}`);
} else {
  const now = listOut();
  if (!fs.existsSync(RECORD)) throw new Error("마지막 배포 기록이 없습니다. npm run deploy:server-baseline 으로 먼저 만드세요.");
  const last = JSON.parse(fs.readFileSync(RECORD, "utf8")).files;
  const changed = Object.keys(now).filter((rel) => last[rel] !== now[rel]).sort();
  const gone = Object.keys(last).filter((rel) => !(rel in now)).sort();

  fs.rmSync(CHANGES, { recursive: true, force: true });
  for (const rel of changed) {
    const to = path.join(CHANGES, rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(path.join(OUT, rel), to);
  }
  console.log(`\n바뀐·새 파일 ${changed.length}개 → deploy-changes/`);
  for (const rel of changed) console.log(`  ${last[rel] ? "바뀜" : "새 파일"}  ${rel}`);
  if (gone.length) {
    console.log(`\n(참고) 이번 빌드에 없는 예전 파일 ${gone.length}개 — 서버에 남아 있어도 화면에는 영향 없음`);
    for (const rel of gone.slice(0, 20)) console.log(`  ${rel}`);
    if (gone.length > 20) console.log(`  … 외 ${gone.length - 20}개`);
  }
  if (changed.length) console.log("\ndeploy-changes/ 폴더 안의 내용을 서버 사이트 폴더에 덮어쓰기로 올린 뒤 npm run deploy:mark 를 실행하세요.");
  else console.log("\n올릴 파일이 없습니다.");
}
