import { Suspense } from "react";
import { DesignerStudio } from "@/components/designer/DesignerStudio";

export default function DesignerPage() {
  return (
    <Suspense fallback={<div className="container-shell py-16">Loading…</div>}>
      <DesignerStudio />
    </Suspense>
  );
}
