import type { Metadata } from "next";
import { FlexiblePage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("الكرتون المرن | الطراز الحديث للتعبئة و التغليف", "حدد مواصفات الكرتون المرن واطلب السعر حسب الوزن.");

export default function Page() {
  return <FlexiblePage />;
}
