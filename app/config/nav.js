import { MALL_URL } from "./links";

// Shared GNB / sub-page menu configuration.
// Each top-level group's own href is always its first child's href,
// so "click the top-level menu -> go to its first sub-menu page" holds by construction.
export const NAV_GROUPS = [
  {
    label: "팔라티노 소개",
    image: null,
    children: [{ label: "팔라티노 소개", href: "/about/intro", image: null }],
  },
  {
    label: "인증안내",
    image: null,
    children: [
      { label: "인증개요", href: "/certification/overview", image: null },
      { label: "인증조직", href: "/certification/organization", image: null },
    ],
  },
  {
    label: "주최·주관",
    image: null,
    children: [
      { label: "대한민국 탑브랜드협회", href: "/partners/topbrand", image: null }, // 2026-10-27 순서 변경: 주최(탑브랜드) → 주관 2곳 (메인 주최·주관과 같은 순서)
      { label: "한국경제인협회 국제경영원", href: "/partners/international-management", image: null },
      { label: "한국 프리미엄브랜드 진흥원", href: "/partners/premium-institute", image: null },
    ],
  },
  {
    label: "멤버스 혜택",
    image: null,
    children: [
      { label: "기업멤버 혜택", href: "/benefit/corporate", image: null },
      { label: "팔라티노 플랫폼", href: "/benefit/individual", image: null },
    ],
  },
  {
    label: "기업멤버 소개",
    image: null,
    children: [{ label: "기업멤버 소개", href: "/members/intro", image: null }],
  },
  {
    label: "멤버스 소식",
    image: null,
    children: [{ label: "멤버스 소식", href: "/members/news", image: null }],
  },
  {
    label: "기업 심사 요청",
    image: null,
    children: [
      { label: "기업 심사 요청", href: "/apply", image: null },
    ],
  },
];

// GNB 오른쪽(기업 심사 요청 옆) 바깥 사이트 버튼 — 새 창으로 연다. 전체메뉴(휴대폰)에도 같은 링크가 나온다. (2026-11-30 사용자 요청)
export const MALL_LINK = { label: "팔라티노몰 바로가기", href: MALL_URL };

export function groupHref(group) {
  return group.children[0].href;
}

// 주소 비교: HTML 내보내기(trailingSlash)에서는 주소 끝에 / 가 붙으므로("/apply/") 끝의 / 를 빼고 비교한다
export function samePath(a, b) {
  const trim = (s) => (s.length > 1 ? s.replace(/\/$/, "") : s);
  return trim(a) === trim(b);
}

export function isChildActive(pathname, child) {
  return samePath(pathname, child.href) || pathname.startsWith(child.href + "/");
}

export function isGroupActive(pathname, group) {
  return group.children.some((c) => isChildActive(pathname, c));
}

export function findActiveGroup(pathname) {
  return NAV_GROUPS.find((g) => isGroupActive(pathname, g)) ?? null;
}

export function findActiveChild(pathname) {
  const group = findActiveGroup(pathname);
  if (!group) return null;
  return group.children.find((c) => isChildActive(pathname, c)) ?? null;
}
