"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/providers/LocaleProvider";
import { site } from "@/lib/site";
import designerLogo from "../../../public/aztechjo-logo.png";

export function Footer() {
  const { t, locale } = useLocale();

  return (
    <footer className="mt-auto bg-[var(--navy-deep)] text-[var(--sand)]">
      <div className="container-shell grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-black">{locale === "ar" ? site.nameAr : site.name}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-[#d7cbb8]">{t.footerNote}</p>
          <p className="mt-3 text-sm text-[#d7cbb8]">{t.demoNotice}</p>
        </div>
        <div className="grid gap-2 text-sm">
          <Link href="/designer">{t.nav.designer}</Link>
          <Link href="/flexible">{t.nav.flexible}</Link>
          <Link href="/products">{t.nav.products}</Link>
          <Link href="/blog">{t.nav.blog}</Link>
          <Link href="/requests">{t.nav.requests}</Link>
        </div>
        <div className="grid gap-2 text-sm">
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{locale === "ar" ? site.cityAr : site.cityEn}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-[#d7cbb8]">
        © 2026 {locale === "ar" ? site.nameAr : site.name} — {t.rights}
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-shell flex flex-wrap items-center justify-center gap-4 text-sm">
          <Image
            src={designerLogo}
            alt="AZTECHjo"
            width={64}
            height={64}
            unoptimized
            className="rounded-xl bg-white"
          />
          <div className="grid gap-1">
            <p className="font-bold">{locale === "ar" ? "تصميم الموقع" : "Website design"}</p>
            <p>Anan Zitawi</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#d7cbb8]">
              <a href="tel:+962796397255" dir="ltr">+962 79 639 7255</a>
              <a href="mailto:ananzjo@aztechjo.com" dir="ltr">ananzjo@aztechjo.com</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
