import { SITE_URL, SITEMAP_PAGES } from "./config/seo";

// 검색엔진 사이트 지도 → /sitemap.xml (빌드 때 파일로 만들어짐)
// 기업멤버 상세(/members/[slug])는 아직 예시 브랜드라 넣지 않는다 — 실제 선정 결과가 나오면 추가.
// 멤버스 소식 글(/members/news/view/?id=)은 관리자 화면에서 쓰는 글이라 빌드 때 목록을 알 수 없어 넣지 않는다.
export const dynamic = "force-static";

export default function sitemap() {
  const lastModified = new Date();
  return SITEMAP_PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/members/news/" ? "weekly" : "monthly",
    priority,
  }));
}
