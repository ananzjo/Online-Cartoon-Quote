import type { Metadata } from "next";
import { HowPage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("طريقة الطلب | باكورا", "من المواصفات للمراجعة، وبعدين تأكيد الكمية وموعد التجهيز.");

export default function Page() {
  return <HowPage />;
}
