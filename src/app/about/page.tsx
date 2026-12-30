import type { Metadata } from "next";
import { AboutPage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("عن باكورا", "باكورا موقع لطلب علب الكرتون حسب المقاس مع معاينة ثلاثية الأبعاد.");

export default function Page() {
  return <AboutPage />;
}
