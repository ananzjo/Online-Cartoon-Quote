import type { Metadata } from "next";
import { HomePage } from "@/components/marketing/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "الطراز الحديث للتعبئة و التغليف | تصميم علب الكرتون وطلب السعر",
  "صمّم علبة الكرتون، شوفها مجسّمة، وبعدين اطلب عرض السعر.",
);

export default function Page() {
  return <HomePage />;
}
