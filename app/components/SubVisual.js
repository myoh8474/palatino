"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { findActiveGroup, groupHref } from "../config/nav";
import Media from "./Media";
import SplitLines from "./SplitLines";

// 서브페이지 상단 비주얼 — 이미지 파일: public/images/visuals/{첫 하위메뉴 경로}.jpg
export default function SubVisual() {
  const pathname = usePathname();
  const group = findActiveGroup(pathname);
  if (!group) return null;
  const key = groupHref(group).slice(1).replace(/\//g, "-");

  return (
    <header className="sub-visual">
      <Media className="frame" src={`visuals/${key}`} label={`${group.label} 상단 비주얼`} ratio="16:6" />
      <div className="sub-visual-veil" />
      <SplitLines as="h1" lines={[group.label]} onLoad delay={0.2} key={pathname} />
      {group.children.length > 1 && (
        <nav className="sub-visual-tabs">
          {group.children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className={`sub-visual-tab${pathname === child.href ? " on" : ""}`}
            >
              {child.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
