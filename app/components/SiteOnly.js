"use client";

import { usePathname } from "next/navigation";

// 관리자 페이지(/admin)에서는 사이트 헤더·푸터·부드러운 스크롤 등을 그리지 않는다.
export default function SiteOnly({ children }) {
  const pathname = usePathname() ?? "";
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;
  return children;
}
