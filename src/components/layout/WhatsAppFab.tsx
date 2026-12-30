"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { site, whatsappUrl } from "@/lib/site";

export function WhatsAppFab() {
  const { t, locale } = useLocale();
  const text = locale === "ar" ? `مرحبا، بدي عرض سعر من ${site.nameAr}` : `Hello, I need a quote from ${site.name}`;
  return (
    <a
      className="whatsapp-fab"
      href={whatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t.whatsappFab}
    </a>
  );
}
