import type { Metadata } from "next";
import { ProductsPage } from "@/components/marketing/InnerPages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("خطوط التغليف | الطراز الحديث للتعبئة و التغليف", "علب شحن، علب قفل ذاتي، صواني، بيتزا، عرض، وكرتون مرن.");

export default function Page() {
  return <ProductsPage />;
}
