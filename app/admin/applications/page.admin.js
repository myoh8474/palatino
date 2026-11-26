import { Suspense } from "react";
import ApplicationsList from "../../components/admin/ApplicationsList";

export default function AdminApplicationsPage() {
  return (
    <Suspense fallback={null}>
      <ApplicationsList />
    </Suspense>
  );
}
