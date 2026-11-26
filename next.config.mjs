/** @type {import('next').NextConfig} */

// HTML 내보내기 빌드(npm run build:static, 회사 윈도우 서버 IIS용)일 때만 켠다. 일반 빌드(Vercel)는 그대로.
const STATIC_EXPORT = process.env.STATIC_EXPORT === "1";
// 관리자 화면 빌드(npm run build:admin, npm run dev:admin)일 때만 app/admin 의 *.admin.js 를 페이지로 읽는다.
// 공개 사이트 빌드에는 관리자 화면이 아예 들어가지 않는다(주소 /admin 없음). 관리자 화면은 담당자 PC에서 실행.
const ADMIN_BUILD = process.env.ADMIN_BUILD === "1";

// 서버가 있어야 동작하는 파일(이전 신청·문의 API, 내부 이미지 스튜디오)은 *.server.js 로 둔다.
// 일반 빌드는 server.js 도 페이지·라우트로 읽고, HTML 내보내기는 js 만 읽어 이 파일들을 건너뛴다.
const pageExtensions = [...(ADMIN_BUILD ? ["admin.js"] : []), ...(STATIC_EXPORT ? [] : ["server.js"]), "js"];

const nextConfig = {
  // 개발 서버 전용 (배포에는 영향 없음): 127.0.0.1 접속, 같은 와이파이의 휴대폰에서 이 PC 주소로 접속(반응형 확인)을 허용
  allowedDevOrigins: ["127.0.0.1", "192.168.0.68"],
  pageExtensions,
  ...(STATIC_EXPORT && {
    output: "export",
    // /about/intro → /about/intro/index.html — 서버에 주소 변환 설정 없이도 열린다
    trailingSlash: true,
  }),
};

export default nextConfig;
