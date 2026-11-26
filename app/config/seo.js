// 검색엔진·SNS 공유용 공통 설정 (2026-11-26)
// - 대표 주소(SITE_URL): https + www. palatinomembers.kr / http / .co.kr 로 들어와도 검색엔진에는 이 주소 하나로 알린다(canonical).
// - 페이지 설명(description)은 각 페이지에 이미 있는 확정 문구에서 가져온다. 새 주장을 만들지 않는다.
// - 공유 미리보기 이미지: public/images/brand/og.jpg (1200×630, 카카오톡·페이스북 등)
export const SITE_URL = "https://www.palatinomembers.kr";
export const SITE_NAME = "팔라티노 멤버스";
export const DEFAULT_DESCRIPTION =
  "팔라티노 멤버스는 5년 이상 한 이름으로 한 분야를 지켜온 국내 중소·중견기업 브랜드 가운데 엄격한 심사를 통과한 업종별 탑브랜드 단 한곳에 주어지는 명품 K-브랜드 자격입니다.";

export const OG_IMAGE = { url: "/images/brand/og.jpg", width: 1200, height: 630, alt: "팔라티노 멤버스 PALATINO MEMBERS" };

// 검색엔진 사이트 지도에 넣는 공개 페이지 (주소 끝 / 는 HTML 내보내기 주소 형식과 같게)
export const SITEMAP_PAGES = [
  { path: "/", priority: 1 },
  { path: "/about/intro/", priority: 0.8 },
  { path: "/certification/overview/", priority: 0.8 },
  { path: "/certification/organization/", priority: 0.7 },
  { path: "/partners/topbrand/", priority: 0.6 },
  { path: "/partners/international-management/", priority: 0.6 },
  { path: "/partners/premium-institute/", priority: 0.6 },
  { path: "/benefit/corporate/", priority: 0.7 },
  { path: "/benefit/individual/", priority: 0.6 },
  { path: "/members/intro/", priority: 0.7 },
  { path: "/members/news/", priority: 0.6 },
  { path: "/apply/", priority: 0.8 },
];

// 페이지 메타데이터: 제목·설명·대표 주소·공유 미리보기
// path 를 주지 않으면 대표 주소를 넣지 않는다(주소 뒤 ?id= 로 내용이 바뀌는 페이지 등)
export function pageMeta({ title, description = DEFAULT_DESCRIPTION, path }) {
  return {
    title,
    description,
    ...(path && { alternates: { canonical: path } }),
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_NAME,
      title,
      description,
      ...(path && { url: path }),
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

// 검색엔진 사이트 소유 확인 코드 — 네이버 서치어드바이저·구글 서치콘솔에 사이트를 등록할 때 받는 "HTML 태그" 값의 content 부분.
// 받으면 아래 따옴표 안에 넣고 다시 빌드해서 올린다. 비어 있으면 태그를 넣지 않는다.
export const SITE_VERIFICATION = {
  naver: "5bc6aee34a2c62117cccf46aeb31b7fdc2f94d97", // 2026-11-26 네이버 서치어드바이저
  google: "pXXv11u4ejb0BSNP31EdKMR0TUW0fc3Ox0GNJp0iEi0", // 2026-11-26 구글 서치콘솔 (URL 접두어 https://www.palatinomembers.kr)
};

export function verificationMeta() {
  const { naver, google } = SITE_VERIFICATION;
  if (!naver && !google) return {};
  return {
    verification: {
      ...(google && { google }),
      ...(naver && { other: { "naver-site-verification": naver } }),
    },
  };
}
