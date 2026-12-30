import type { Metadata } from "next";
import { ContactPage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("تواصل مع المبيعات | الطراز الحديث للتعبئة و التغليف", "ابعث المواصفات أو سؤال عن الخامة لطلب عرض السعر.");

export default function Page() {
  return <ContactPage />;
}
