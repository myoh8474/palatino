"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { findActiveGroup } from "../config/nav";

export default function SubVisual() {
  const pathname = usePathname();
  const group = findActiveGroup(pathname);
  if (!group) return null;

  return (
    <header className="sub-visual">
      <div className="frame" style={group.image ? { backgroundImage: `url(${group.image})` } : undefined} />
      <h1>{group.label}</h1>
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
