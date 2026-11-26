import { SITE_URL } from "./config/seo";

// 검색엔진 안내 파일 → /robots.txt (빌드 때 파일로 만들어짐)
// 사이트 전체 수집 허용, 데이터 창구(/api)는 수집하지 않음. 사이트 지도 위치를 알려 준다.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
