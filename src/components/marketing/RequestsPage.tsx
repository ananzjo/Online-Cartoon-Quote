"use client";

import { useSyncExternalStore } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { readQuotes, updateQuoteStatus, type SavedQuote } from "@/lib/quotes";

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot() {
  return JSON.stringify(readQuotes());
}

function getServerSnapshot() {
  return "[]";
}

export function RequestsPage() {
  const { t, locale } = useLocale();
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const quotes = JSON.parse(raw) as SavedQuote[];

  return (
    <div className="container-shell py-12">
      <p className="kicker">{t.nav.requests}</p>
      <h1 className="mt-3 text-4xl font-black">{t.requestsTitle}</h1>
      <p className="mt-4 max-w-3xl leading-8 text-[var(--muted)]">{t.requestsBody}</p>
      <div className="mt-8 grid gap-4">
        {quotes.length === 0 ? <p className="card p-5">{t.requestsEmpty}</p> : null}
        {quotes.map((quote) => (
          <article key={quote.id} className="card grid gap-3 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-black">{quote.id}</p>
              <p className="text-sm font-bold text-[var(--teal)]">
                {quote.status === "reviewed" ? t.reviewed : t.isNew}
              </p>
            </div>
            <p className="text-sm text-[var(--muted)]">
              {new Date(quote.createdAt).toLocaleString(locale === "ar" ? "ar-JO" : "en-GB")}
            </p>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-7">{quote.summary}</pre>
            {quote.status === "new" ? (
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() => {
                  updateQuoteStatus(quote.id, "reviewed");
                  emit();
                }}
              >
                {t.markReviewed}
              </button>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
