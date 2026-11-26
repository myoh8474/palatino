import AdminShell from "../components/admin/AdminShell";

// 관리자 페이지 — 검색엔진에 노출하지 않는다. 사이트 헤더·푸터는 SiteOnly가 숨긴다.
export const metadata = {
  title: "관리자 | 팔라티노 멤버스",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
