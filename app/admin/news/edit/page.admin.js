import { Suspense } from "react";
import NewsEditor from "../../../components/admin/NewsEditor";

export default function AdminNewsEditPage() {
  return (
    <Suspense fallback={null}>
      <NewsEditor />
    </Suspense>
  );
}
