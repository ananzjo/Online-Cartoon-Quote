import type { Metadata } from "next";
import { BlogPage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("ملاحظات الكرتون | الطراز الحديث للتعبئة و التغليف", "مقالات قصيرة عن قياس المنتج واختيار الفلوت ونوع العلبة.");

export default function Page() {
  return <BlogPage />;
}
