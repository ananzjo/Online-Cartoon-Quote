import type { Metadata } from "next";
import { RequestsPage } from "@/components/marketing/RequestsPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("طلبات الجهاز | الطراز الحديث للتعبئة و التغليف", "راجع طلبات عرض السعر المحفوظة على هذا الجهاز.");

export default function Page() {
  return <RequestsPage />;
}
