"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_GROUPS, groupHref, isGroupActive } from "../config/nav";

// 헤더 상태
// - 맨 위: 투명 (메인은 히어로 위라 밝은 글자, 서브페이지는 어두운 글자)
// - 스크롤하거나 메뉴에 마우스를 올리면: 흰 배경
// - 아래로 스크롤하면 위로 숨고, 위로 스크롤하면 다시 나타남
// - GNB hover: 메뉴별 드롭다운 (하위 메뉴가 2개 이상일 때)
// - 우측 점 9개 버튼: 전체메뉴(사이트맵) 오버레이
export default function Header() {
  const pathname = usePathname();
  // 페이지 맨 위가 어두운 비주얼(메인 히어로, 서브비주얼)이면 밝은 글자로 시작
  // (서브페이지 인트로는 흰 배경에서 시작하므로, 실제로 어두운 비주얼이 있는지는 화면에서 확인한다)
  const [overDark, setOverDark] = useState(pathname === "/" || pathname === "/apply");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [navHover, setNavHover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setNavHover(false);
  }

  useEffect(() => {
    setOverDark(!!document.querySelector(".sec1, .subVisual, .stackHero"));
  }, [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // 서브페이지는 탭이 헤더 바로 아래에 붙어 있어 헤더를 숨기지 않는다
      setHidden(!document.querySelector(".subTab") && y > lastY && y > 200);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = scrolled || navHover;
  const cls = ["site-header", solid ? "is-solid" : "", overDark && !solid ? "on-hero" : "", hidden && !navHover ? "is-hidden" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={cls}>
        <div className="header-inner">
          <Link className="brand" href="/">
            <span className="brand-en">PALATINO MEMBERS</span>
            <span className="brand-ko">팔라티노 멤버스</span>
          </Link>
          <nav className="gnb" onMouseEnter={() => setNavHover(true)} onMouseLeave={() => setNavHover(false)}>
            {NAV_GROUPS.map((group) => (
              <div className="gnb-item" key={group.label}>
                <Link className={`gnb-link${isGroupActive(pathname, group) ? " on" : ""}`} href={groupHref(group)}>
                  {group.label}
                </Link>
                {group.children.length > 1 && (
                  <div className="gnb-drop">
                    {group.children.map((child) => (
                      <Link key={child.href} href={child.href} className={pathname === child.href ? "on" : ""}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="header-right">
            <button className="all-menu-btn" type="button" aria-label="전체메뉴" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} />
              ))}
            </button>
          </div>
        </div>
      </header>

      <div className={`sitemap${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen} data-lenis-prevent>
        <div className="sitemap-inner">
          <div className="sitemap-top">
            <Link className="brand" href="/" tabIndex={menuOpen ? 0 : -1}>
              <span className="brand-en">PALATINO MEMBERS</span>
              <span className="brand-ko">팔라티노 멤버스</span>
            </Link>
            <button className="sitemap-close" type="button" aria-label="전체메뉴 닫기" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} />
          </div>
          <div className="sitemap-list">
            {NAV_GROUPS.map((group) => (
              <div className="sitemap-col" key={group.label}>
                <h3>{group.label}</h3>
                {group.children.map((child) => (
                  <Link key={child.href} href={child.href} className={pathname === child.href ? "on" : ""} tabIndex={menuOpen ? 0 : -1}>
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
