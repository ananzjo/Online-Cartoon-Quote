"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { FlexibleStudio } from "@/components/marketing/FlexibleStudio";
import { ProductArt } from "@/components/marketing/ProductArt";
import { useLocale } from "@/components/providers/LocaleProvider";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { articles } from "@/lib/blog";
import { site, whatsappUrl } from "@/lib/site";

export function ProductsPage() {
  const { t } = useLocale();
  return (
    <PageFrame kicker={t.nav.products} title={t.productsPageTitle} body={t.productsPageBody}>
      <p className="mb-6 text-sm text-[var(--muted)]">{t.galleryBody}</p>
      <div className="grid gap-5 md:grid-cols-3">
        <ProductCard kind="rsc" href="/designer?kind=rsc" title={t.products.rsc.title} body={t.products.rsc.body} cta={t.products.rsc.cta} />
        <ProductCard kind="mailer" href="/designer?kind=mailer" title={t.products.mailer.title} body={t.products.mailer.body} cta={t.products.mailer.cta} />
        <ProductCard kind="tray" href="/designer?kind=tray" title={t.products.tray.title} body={t.products.tray.body} cta={t.products.tray.cta} />
        <ProductCard kind="pizza" href="/designer?kind=pizza" title={t.products.pizza.title} body={t.products.pizza.body} cta={t.products.pizza.cta} />
        <ProductCard kind="display" href="/designer?kind=display" title={t.products.display.title} body={t.products.display.body} cta={t.products.display.cta} />
        <ProductCard kind="flex" href="/flexible" title={t.products.flex.title} body={t.products.flex.body} cta={t.products.flex.cta} />
      </div>
    </PageFrame>
  );
}

export function FlexiblePage() {
  const { t } = useLocale();
  return (
    <PageFrame kicker={t.nav.flexible} title={t.flexibleTitle} body={t.flexibleBody}>
      <div className="mb-8 grid gap-3 md:grid-cols-2">
        {t.flexUses.map((item) => (
          <p key={item} className="card p-4 font-semibold">
            {item}
          </p>
        ))}
      </div>
      <FlexibleStudio />
    </PageFrame>
  );
}

export function AboutPage() {
  const { t } = useLocale();
  return (
    <PageFrame kicker={t.nav.about} title={t.aboutTitle} body={t.aboutBody}>
      <div className="grid gap-4">
        {t.aboutPoints.map((point) => (
          <p key={point} className="card p-5 leading-7">
            {point}
          </p>
        ))}
      </div>
    </PageFrame>
  );
}

export function HowPage() {
  const { t } = useLocale();
  return (
    <PageFrame kicker={t.nav.how} title={t.howTitle} body={t.howBody}>
      <div className="grid gap-4 md:grid-cols-3">
        {t.steps.map((step, index) => (
          <article key={step.title} className="card p-5">
            <p className="font-black text-[var(--copper)]">0{index + 1}</p>
            <h2 className="mt-2 text-xl font-black">{step.title}</h2>
            <p className="mt-3 leading-7 text-[var(--muted)]">{step.body}</p>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}

export function FaqPage() {
  const { t } = useLocale();
  return (
    <PageFrame kicker={t.nav.faq} title={t.faqTitle} body={t.ctaBody}>
      <div className="grid gap-3">
        {t.faqs.map((item) => (
          <details key={item.q} className="card p-5">
            <summary className="cursor-pointer font-black">{item.q}</summary>
            <p className="mt-3 leading-7 text-[var(--muted)]">{item.a}</p>
          </details>
        ))}
      </div>
    </PageFrame>
  );
}

export function ContactPage() {
  const { t, locale } = useLocale();
  return (
    <PageFrame kicker={t.nav.contact} title={t.contactTitle} body={t.contactBody}>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="card grid gap-3 p-5">
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{locale === "ar" ? site.cityAr : site.cityEn}</p>
          <a className="btn btn-primary" href={whatsappUrl(locale === "ar" ? `مرحبا، بدي عرض سعر من ${site.nameAr}` : `Hello, I need a quote from ${site.name}`)}>
            WhatsApp
          </a>
        </aside>
        <QuoteForm />
      </div>
    </PageFrame>
  );
}

export function BlogPage() {
  const { t, locale } = useLocale();
  return (
    <PageFrame kicker={t.nav.blog} title={t.blogTitle} body={t.blogBody}>
      <div className="grid gap-5 md:grid-cols-3">
        {articles.map((article) => (
          <article key={article.slug} className="card flex flex-col p-5">
            <h2 className="text-xl font-black">{article.title[locale]}</h2>
            <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">{article.excerpt[locale]}</p>
            <Link href={`/blog/${article.slug}`} className="btn btn-ghost mt-5">
              {t.readMore}
            </Link>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}

export function ArticlePage({ slug }: { slug: string }) {
  const { locale } = useLocale();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return null;
  return (
    <PageFrame kicker={locale === "ar" ? "المدونة" : "Journal"} title={article.title[locale]} body={article.excerpt[locale]}>
      <div className="card grid gap-4 p-6 leading-8">
        {article.body[locale].map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </PageFrame>
  );
}

function PageFrame({
  kicker,
  title,
  body,
  children,
}: {
  kicker: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className="container-shell py-12">
      <p className="kicker">{kicker}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-black">{title}</h1>
      <p className="mt-4 max-w-3xl leading-8 text-[var(--muted)]">{body}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function ProductCard({
  kind,
  href,
  title,
  body,
  cta,
}: {
  kind: "rsc" | "mailer" | "tray" | "pizza" | "display" | "flex";
  href: string;
  title: string;
  body: string;
  cta: string;
}) {
  return (
    <article className="card flex flex-col p-6">
      <ProductArt kind={kind} />
      <h2 className="text-2xl font-black">{title}</h2>
      <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">{body}</p>
      <Link href={href} className="btn btn-ghost mt-6">
        {cta}
      </Link>
    </article>
  );
}
