"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Locale } from "@/lib/carton";
import { copy, type Copy } from "@/lib/i18n";

type LocaleContextValue = {
  locale: Locale;
  t: Copy;
  dir: "rtl" | "ltr";
  toggleLocale: () => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function persistLocale(locale: Locale) {
  window.localStorage.setItem("packora-locale", locale);
  document.cookie = `packora-locale=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LocaleProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const [locale, setLocale] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      t: copy[locale],
      dir: locale === "ar" ? "rtl" : "ltr",
      toggleLocale: () =>
        setLocale((current) => {
          const next = current === "ar" ? "en" : "ar";
          persistLocale(next);
          return next;
        }),
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
