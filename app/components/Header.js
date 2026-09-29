"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_GROUPS, groupHref, isGroupActive } from "../config/nav";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <Link className="brand" href="/">
          팔라티노 멤버스
        </Link>
        <nav className="gnb">
          {NAV_GROUPS.map((group) => (
            <div className="gnb-item" key={group.label}>
              <Link
                className={`gnb-link${isGroupActive(pathname, group) ? " on" : ""}`}
                href={groupHref(group)}
              >
                {group.label}
              </Link>
              {group.children.length > 1 && (
                <div className="gnb-drop">
                  {group.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={pathname === child.href ? "on" : ""}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="header-right">
          <Link className="btn-cta" href="/apply/corporate">
            멤버스 신청
          </Link>
          <button className="menu-toggle" onClick={() => setMenuOpen(true)}>
            MENU
          </button>
        </div>
      </header>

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
