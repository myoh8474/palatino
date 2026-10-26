// HTML 내보내기 결과(out/) 미리보기 — npm run preview:static → http://localhost:4100
// IIS처럼 동작하는 단순 정적 서버: 파일 그대로, 폴더면 index.html, 없으면 404.html (주소 변환 없음)
// out/index.html 을 파일로 직접 열면(file://) 디자인·이미지가 깨진다 — 반드시 이 명령이나 웹서버로 연다.
const http = require("http"), fs = require("fs"), path = require("path");
const [dir = path.join(process.cwd(), "out"), port = "4100"] = process.argv.slice(2);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".ico": "image/x-icon", ".woff2": "font/woff2", ".webp": "image/webp" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(dir, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!p.endsWith("/")) { res.writeHead(301, { Location: p + "/" }); return res.end(); } // IIS도 폴더 주소에 / 를 붙여 보냄
    f = path.join(f, "index.html");
  }
  if (!fs.existsSync(f)) { res.writeHead(404, { "Content-Type": types[".html"] }); return fs.createReadStream(path.join(dir, "404.html")).pipe(res); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(Number(port), () => console.log("미리보기: http://localhost:" + port + "  (끄려면 Ctrl+C)"));
