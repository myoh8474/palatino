/** @type {import('next').NextConfig} */
const nextConfig = {
  // 개발 서버 전용: localhost:3000을 다른 프로젝트가 쓰는 경우 127.0.0.1로 접속할 수 있게 허용 (배포에는 영향 없음)
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
