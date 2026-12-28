import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { StaticLocaleShell } from "@/components/providers/StaticLocaleShell";
import type { Locale } from "@/lib/carton";

export async function LocaleShell({ children }: { children: ReactNode }) {
  if (process.env.NEXT_PUBLIC_GITHUB_PAGES === "true") {
    return <StaticLocaleShell>{children}</StaticLocaleShell>;
  }

  const store = await cookies();
  const initialLocale: Locale = store.get("packora-locale")?.value === "en" ? "en" : "ar";
  return <LocaleProvider initialLocale={initialLocale}>{children}</LocaleProvider>;
}
