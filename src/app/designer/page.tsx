import type { Metadata } from "next";
import { Suspense } from "react";
import { DesignerStudio } from "@/components/designer/DesignerStudio";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "مصمّم علب الكرتون | الطراز الحديث للتعبئة و التغليف",
  "عدّل نوع العلبة والمقاس والفلوت والطباعة، وراجع المجسّم قبل طلب السعر.",
);

export default function DesignerPage() {
  return (
    <Suspense fallback={<div className="container-shell py-16">…</div>}>
      <DesignerStudio />
    </Suspense>
  );
}
