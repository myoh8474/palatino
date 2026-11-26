// SEO 이미지 만들기 (node scripts/make-seo-images.cjs): 탭 아이콘(app/icon.png, app/favicon.ico), 홈 화면 아이콘(app/apple-icon.png), 공유 미리보기(public/images/brand/og.jpg)
// 원본: 새 로고 원본 img/originals/brand/logo.png → 엠블럼(왼쪽 왕관 기둥)만 잘라 씀
const fs = require("fs");
const sharp = require("sharp");
const BROWN = "#2A1D16"; // --navy (초콜릿 브라운)

(async () => {
  // 원본에서 흰색 버전 만들기 (검정 → 흰색, 골드 → 밝은 골드) — public/images/brand/logo-white.png 와 같은 규칙, 해상도는 원본 그대로
  const src = await sharp("img/originals/brand/logo.png").trim().png().toBuffer();
  const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] - data[i + 2] > 30) { data[i] = 0xd4; data[i + 1] = 0xb2; data[i + 2] = 0x7c; }
    else { data[i] = 255; data[i + 1] = 255; data[i + 2] = 255; }
  }
  const whiteFull = await sharp(data, { raw: info }).png().toBuffer();

  // 엠블럼 범위: 왼쪽에서 첫 번째로 비어 있는 세로줄까지
  const colHas = (x) => { for (let y = 0; y < info.height; y++) if (data[(y * info.width + x) * 4 + 3] > 20) return true; return false; };
  let end = 0;
  while (end < info.width && colHas(end)) end++;
  const emblem = await sharp(whiteFull).extract({ left: 0, top: 0, width: end, height: info.height }).trim().png().toBuffer();

  // 정사각 아이콘: 브라운 바탕 + 흰 엠블럼 (밝은·어두운 탭 모두에서 보이도록)
  async function squareIcon(size, padRatio) {
    const inner = Math.round(size * (1 - padRatio * 2));
    const e = await sharp(emblem).resize({ width: inner, height: inner, fit: "inside" }).png().toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background: BROWN } })
      .composite([{ input: e, gravity: "center" }]).png().toBuffer();
  }
  fs.writeFileSync("app/icon.png", await squareIcon(512, 0.12));
  fs.writeFileSync("app/apple-icon.png", await squareIcon(180, 0.14));

  // favicon.ico — PNG 16·32·48 을 담은 ICO (오래된 브라우저·네이버 수집기용)
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map((s) => squareIcon(s, 0.08)));
  const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
  let offset = 6 + 16 * sizes.length;
  const entries = sizes.map((s, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(offset, 12);
    offset += pngs[i].length;
    return e;
  });
  fs.writeFileSync("app/favicon.ico", Buffer.concat([header, ...entries, ...pngs]));

  // 공유 미리보기 1200×630: 브라운 바탕 + 가운데 흰 로고
  const logo = await sharp(whiteFull).resize({ width: 760 }).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: BROWN } })
    .composite([{ input: logo, gravity: "center" }])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile("public/images/brand/og.jpg");

  for (const f of ["app/icon.png", "app/apple-icon.png", "public/images/brand/og.jpg"]) {
    const m = await sharp(f).metadata();
    console.log(f, `${m.width}x${m.height}`, fs.statSync(f).size + "B");
  }
  console.log("app/favicon.ico", fs.statSync("app/favicon.ico").size + "B");
})();
