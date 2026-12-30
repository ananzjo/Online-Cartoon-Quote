"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { site } from "@/lib/site";

const links = [
  ["/", "home"],
  ["/designer", "designer"],
  ["/products", "products"],
  ["/flexible", "flexible"],
  ["/about", "about"],
  ["/how-it-works", "how"],
  ["/faq", "faq"],
  ["/blog", "blog"],
  ["/contact", "contact"],
  ["/requests", "requests"],
] as const;

const desktopLinks = links.filter(([href]) =>
  ["/", "/designer", "/products", "/flexible", "/how-it-works", "/contact"].includes(href),
);

export function Header() {
  const pathname = usePathname();
  const { t, locale, toggleLocale } = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(251,247,241,0.92)] backdrop-blur">
      <a className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3" href="#content">
        {t.skip}
      </a>
      <div className="container-shell flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3 font-black">
          <LogoMark />
          <span className="leading-tight">
            <span className="block text-lg">{locale === "ar" ? site.nameAr : site.name}</span>
            <span className="block text-xs font-semibold text-[var(--muted)]">
              {locale === "ar" ? site.taglineAr : site.taglineEn}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-semibold lg:flex">
          {desktopLinks.map(([href, key]) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? "text-[var(--copper)]" : "text-[var(--navy)]"}
            >
              {t.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button className="btn btn-ghost min-h-10 px-3 text-sm" type="button" onClick={toggleLocale}>
            {t.lang}
          </button>
          <Link
            href="/designer"
            className="btn btn-primary min-h-10 whitespace-nowrap px-4 text-sm max-sm:hidden"
          >
            {t.nav.quote}
          </Link>
          <button
            className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] bg-white px-3 font-bold lg:hidden"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {locale === "ar" ? "القائمة" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="container-shell grid gap-2 pb-4 lg:hidden">
          {links.map(([href, key]) => (
            <Link
              key={href}
              href={href}
              className="rounded-2xl bg-white px-4 py-3 font-semibold"
              onClick={() => setOpen(false)}
            >
              {t.nav[key]}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function LogoMark() {
  return (
    <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#17324D" />
      <path d="M14 24.5 32 15l18 9.5v20L32 54 14 44.5v-20Z" fill="#D06A32" />
      <path d="M32 15v39" stroke="#F3EADC" strokeWidth="2.2" />
      <path d="M14 24.5 32 34l18-9.5" stroke="#F3EADC" strokeWidth="2.2" />
      <path d="M23 20.2 41 29.4" stroke="#17324D" strokeWidth="2" />
    </svg>
  );
}
