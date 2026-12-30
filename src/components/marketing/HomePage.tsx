"use client";

import Link from "next/link";
import { HomeHeroPreview } from "@/components/marketing/HomeHeroPreview";
import { useLocale } from "@/components/providers/LocaleProvider";
import { FLUTES } from "@/lib/carton";

export function HomePage() {
  const { t } = useLocale();

  return (
    <>
      <section className="bg-[var(--navy-deep)] text-white">
        <div className="container-shell grid items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="kicker">{t.heroKicker}</p>
            <h1 className="mt-4 max-w-xl text-4xl font-black leading-tight md:text-6xl">{t.heroTitle}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#d7cbb8]">{t.heroBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/designer" className="btn btn-primary">
                {t.heroPrimary}
              </Link>
              <Link href="/products" className="btn btn-secondary">
                {t.heroSecondary}
              </Link>
            </div>
          </div>
          <HomeHeroPreview />
        </div>
      </section>

      <section className="container-shell grid gap-4 py-10 md:grid-cols-3">
        {t.stats.map((stat) => (
          <article key={stat.label} className="card p-5">
            <p className="text-3xl font-black text-[var(--copper)]">{stat.value}</p>
            <p className="mt-2 text-[var(--muted)]">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="container-shell py-8">
        <h2 className="text-3xl font-black">{t.productsTitle}</h2>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">{t.productsBody}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {(
            [
              ["/designer?kind=rsc", t.products.rsc],
              ["/designer?kind=mailer", t.products.mailer],
              ["/designer?kind=tray", t.products.tray],
              ["/designer?kind=pizza", t.products.pizza],
              ["/designer?kind=display", t.products.display],
              ["/flexible", t.products.flex],
            ] as const
          ).map(([href, product]) => (
            <article key={product.title} className="card flex flex-col p-6">
              <h3 className="text-2xl font-black">{product.title}</h3>
              <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">{product.body}</p>
              <Link href={href} className="btn btn-ghost mt-6">
                {product.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell grid gap-8 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-3xl font-black">{t.fluteTitle}</h2>
          <p className="mt-4 leading-8 text-[var(--muted)]">{t.fluteBody}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["E", "B", "C", "A"] as const).map((flute) => (
            <article key={flute} className="card p-5">
              <p className="text-xl font-black">{flute}</p>
              <p className="mt-1 text-sm text-[var(--copper)]">{FLUTES[flute].heightMm} mm</p>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{t.fluteHelp[flute]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-shell">
          <h2 className="text-3xl font-black">{t.processTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {t.steps.map((step, index) => (
              <article key={step.title} className="rounded-[24px] bg-[var(--sand)] p-6">
                <p className="text-sm font-black text-[var(--copper)]">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-black">{step.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-14">
        <div className="rounded-[32px] bg-[var(--navy)] px-6 py-10 text-white md:px-10">
          <h2 className="text-3xl font-black">{t.ctaTitle}</h2>
          <p className="mt-3 max-w-2xl text-[#d7cbb8]">{t.ctaBody}</p>
          <Link href="/designer" className="btn btn-primary mt-6">
            {t.heroPrimary}
          </Link>
        </div>
      </section>
    </>
  );
}
