"use client";
// 서브비주얼 아래에 붙는 탭. href가 "#"으로 시작하면 페이지 안 섹션으로 스크롤하고, 아니면 페이지 이동.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLenis } from "./motion/SmoothScroll";
import { samePath } from "../config/nav";

const OFFSET = 140; // 헤더 + 탭 높이만큼 띄운다

export default function SubTab({ tabs }) {
  const pathname = usePathname();
  const anchors = tabs.filter((t) => t.href.startsWith("#"));
  const [current, setCurrent] = useState(anchors[0]?.href ?? null);

  // 스크롤 위치에 따라 현재 섹션 탭 표시
  useEffect(() => {
    if (anchors.length === 0) return;
    const onScroll = () => {
      let now = anchors[0].href;
      for (const t of anchors) {
        const el = document.getElementById(t.href.slice(1));
        if (el && el.getBoundingClientRect().top <= OFFSET + 20) now = t.href;
      }
      setCurrent(now);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  function go(e, href) {
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    e.preventDefault();
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -OFFSET + 1 });
    else el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav className="subTab">
      <div className="innerWrap">
        <ul>
          {tabs.map((t) => (
            <li key={t.href}>
              {t.href.startsWith("#") ? (
                <a href={t.href} className={current === t.href ? "on" : ""} onClick={(e) => go(e, t.href)}>
                  {t.label}
                </a>
              ) : (
                <Link href={t.href} className={samePath(pathname, t.href) ? "on" : ""}>
                  {t.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
