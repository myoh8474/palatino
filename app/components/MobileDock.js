"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  {
    label: "소개",
    href: "/about/intro",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    label: "혜택",
    href: "/benefit/corporate",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 21V8l8-5 8 5v13" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    label: "홈",
    href: "/",
    home: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 11l9-7 9 7" />
        <path d="M5 10v10h14V10" />
      </svg>
    ),
  },
  {
    label: "멤버스",
    href: "/members/intro",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 14c2.8 0 5 2.2 5 5" />
      </svg>
    ),
  },
  {
    label: "신청",
    href: "/apply/corporate",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
];

export default function MobileDock() {
  const pathname = usePathname();

  return (
    <nav className="mobile-dock" aria-label="빠른 이동">
      {ITEMS.map((item) => {
        const active = item.home ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={item.home ? "dock-home" : `dock-item${active ? " on" : ""}`}
          >
            {item.icon}
            {!item.home && <span>{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
