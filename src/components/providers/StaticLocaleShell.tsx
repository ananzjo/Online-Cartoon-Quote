"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import type { Locale } from "@/lib/carton";

function subscribe() {
  return () => {};
}

function getLocale(): Locale {
  return document.cookie.split("; ").includes("packora-locale=en") ? "en" : "ar";
}

export function StaticLocaleShell({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getLocale, () => "ar" as const);
  return <LocaleProvider key={locale} initialLocale={locale}>{children}</LocaleProvider>;
}
