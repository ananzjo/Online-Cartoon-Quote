import type { Metadata } from "next";
import { FaqPage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("أسئلة قبل الطلب | الطراز الحديث للتعبئة و التغليف", "إجابات عن السعر والمقاس والحد الأدنى والمعاينة.");

export default function Page() {
  return <FaqPage />;
}
