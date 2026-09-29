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
    label: "협력사",
    image: null,
    children: [
      { label: "한국프리미엄브랜드진흥원", href: "/partners/premium-institute", image: null },
      { label: "탑브랜드협회", href: "/partners/topbrand", image: null },
      { label: "후원사", href: "/partners/sponsors", image: null },
    ],
  },
  {
    label: "멤버스혜택",
    image: null,
    children: [
      { label: "기업멤버혜택", href: "/benefit/corporate", image: null },
      { label: "개인멤버혜택", href: "/benefit/individual", image: null },
    ],
  },
  {
    label: "기업멤버 소개",
    image: null,
    children: [{ label: "기업멤버 소개", href: "/members/intro", image: null }],
  },
  {
    label: "멤버스 신청",
    image: null,
    children: [
      { label: "기업회원", href: "/apply/corporate", image: null },
      { label: "개인회원", href: "/apply/individual", image: null },
    ],
  },
];

export function groupHref(group) {
  return group.children[0].href;
}

export function isChildActive(pathname, child) {
  return pathname === child.href || pathname.startsWith(child.href + "/");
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
