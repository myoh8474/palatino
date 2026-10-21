/** @type {import('next').NextConfig} */
const nextConfig = {
  // 개발 서버 전용 (배포에는 영향 없음): 127.0.0.1 접속, 같은 와이파이의 휴대폰에서 이 PC 주소로 접속(반응형 확인)을 허용
  allowedDevOrigins: ["127.0.0.1", "192.168.0.68"],
};

export default nextConfig;
