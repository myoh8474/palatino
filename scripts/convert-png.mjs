// public/images 아래의 .png를 같은 이름의 웹용 .jpg로 바꾼다. (npm run images:png)
// - 가로 2560px보다 크면 줄이고(비율 유지), 투명 영역은 잉크 블랙으로 채운다.
// - 같은 이름의 .jpg가 있으면 덮어쓴다. 원본 .png는 img/originals/ 아래 같은 경로로 옮긴다.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const IMAGES = path.join(ROOT, "public", "images");
const ORIGINALS = path.join(ROOT, "img", "originals");
const MAX_WIDTH = 2560;

function findPngs(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return findPngs(full);
    return entry.name.toLowerCase().endsWith(".png") ? [full] : [];
  });
}

const pngs = findPngs(IMAGES);
if (pngs.length === 0) console.log("바꿀 .png가 없습니다.");

for (const file of pngs) {
  const rel = path.relative(IMAGES, file).split(path.sep).join("/");
  const jpg = file.replace(/\.png$/i, ".jpg");
  const input = fs.readFileSync(file); // 원본을 옮기기 전에 메모리로 읽어 둔다
  const info = await sharp(input)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .flatten({ background: "#111111" })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(jpg);
  const backup = path.join(ORIGINALS, rel);
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  fs.renameSync(file, backup);
  console.log(`${rel} → ${rel.replace(/\.png$/i, ".jpg")} (${info.width}×${info.height}, ${Math.round(info.size / 1024)}KB), 원본: img/originals/${rel}`);
}
