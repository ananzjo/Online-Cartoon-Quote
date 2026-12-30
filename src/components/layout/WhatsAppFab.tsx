"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { whatsappUrl } from "@/lib/site";

export function WhatsAppFab() {
  const { t, locale } = useLocale();
  const text = locale === "ar" ? "مرحبا، بدي عرض سعر من باكورا" : "Hello, I need a Packora quote";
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
