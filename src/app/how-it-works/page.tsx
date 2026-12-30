import type { Metadata } from "next";
import { HowPage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("طريقة الطلب | الطراز الحديث للتعبئة و التغليف", "من المواصفات للمراجعة، وبعدين تأكيد الكمية وموعد التجهيز.");

export default function Page() {
  return <HowPage />;
}
