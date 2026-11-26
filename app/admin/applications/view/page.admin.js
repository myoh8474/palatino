import { Suspense } from "react";
import ApplicationView from "../../../components/admin/ApplicationView";

export default function AdminApplicationViewPage() {
  return (
    <Suspense fallback={null}>
      <ApplicationView />
    </Suspense>
  );
}
