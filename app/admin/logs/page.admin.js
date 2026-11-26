import { Suspense } from "react";
import AdminLogs from "../../components/admin/AdminLogs";

export default function AdminLogsPage() {
  return (
    <Suspense fallback={null}>
      <AdminLogs />
    </Suspense>
  );
}
