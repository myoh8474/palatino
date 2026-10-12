"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_GROUPS, findActiveGroup, groupHref, isGroupActive } from "../config/nav";

// 헤더 상태
// - 맨 위: 투명 (메인은 히어로 위라 밝은 글자, 서브페이지는 네이비 글자)
// - 스크롤하거나 메뉴에 마우스를 올리면: 네이비 배경
// - GNB hover: 전체 폭 메가 드롭다운 (메뉴 그룹별 열)
export default function Header() {
  const pathname = usePathname();
  // 페이지 맨 위가 어두운 비주얼(메인 히어로, 서브비주얼)이면 밝은 글자로 시작
  const overDark = pathname === "/" || !!findActiveGroup(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setMegaOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const solid = scrolled || megaOpen;
  const cls = ["site-header", solid ? "is-solid" : "", overDark && !solid ? "on-hero" : "", megaOpen ? "mega-open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={cls} onMouseLeave={() => setMegaOpen(false)}>
        <Link className="brand" href="/">
          <span className="brand-en">PALATINO MEMBERS</span>
          <span className="brand-ko">팔라티노 멤버스</span>
        </Link>
        <nav
          className="gnb"
          onMouseEnter={() => setMegaOpen(true)}
        >
          {NAV_GROUPS.map((group) => (
            <div className="gnb-item" key={group.label}>
              <Link className={`gnb-link${isGroupActive(pathname, group) ? " on" : ""}`} href={groupHref(group)}>
                {group.label}
              </Link>
            </div>
          ))}
        </nav>
        <div className="header-right">
          <button className="menu-toggle" onClick={() => setMenuOpen(true)}>
            MENU
          </button>
        </div>

        <div className="mega" aria-hidden={!megaOpen}>
          <div className="mega-inner">
            {NAV_GROUPS.map((group) => (
              <div className={`mega-col${isGroupActive(pathname, group) ? " on" : ""}`} key={group.label}>
                <div className="mega-title">{group.label}</div>
                {group.children.map((child) => (
                  <Link key={child.href} href={child.href} className={pathname === child.href ? "on" : ""} tabIndex={megaOpen ? 0 : -1}>
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </header>
      <div className={`mega-dim${megaOpen ? " on" : ""}`} aria-hidden="true" />

      <div className={`full-menu${menuOpen ? " open" : ""}`}>
        <button className="fm-close" onClick={() => setMenuOpen(false)}>
          닫기 ×
        </button>
        <div className="full-menu-inner">
          {NAV_GROUPS.map((group, i) => (
            <details className="fm-group" key={group.label} open={i === 0}>
              <summary>{group.label}</summary>
              <div className="fm-sub">
                {group.children.map((child) => (
                  <Link key={child.href} href={child.href}>
                    {child.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
