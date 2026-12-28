"use client";

import { FormEvent, useMemo, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { designSummary, type DesignState } from "@/lib/carton";
import { site, whatsappUrl } from "@/lib/site";

type QuoteFormProps = {
  design?: DesignState;
  extraLines?: string[];
  minQty?: number;
  qtyLabel?: string;
  qtyHint?: string;
};

export function QuoteForm({
  design,
  extraLines = [],
  minQty = site.minBoxQty,
  qtyLabel,
  qtyHint,
}: QuoteFormProps) {
  const { t, locale } = useLocale();
  const [qty, setQty] = useState(String(minQty));
  const [city, setCity] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [sample, setSample] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState("");

  const summary = useMemo(() => {
    const lines = [
      locale === "ar" ? "طلب عرض سعر من باكورا" : "Packora quote request",
      design ? designSummary(design, locale) : "",
      ...extraLines,
      `${qtyLabel ?? t.qty}: ${qty}`,
      `${t.city}: ${city || "-"}`,
      `${t.name}: ${name}`,
      company ? `${t.company}: ${company}` : "",
      `${t.phone}: ${phone}`,
      email ? `${t.email}: ${email}` : "",
      notes ? `${t.notes}: ${notes}` : "",
      sample ? t.sample : "",
    ];
    return lines.filter(Boolean).join("\n");
  }, [city, company, design, email, extraLines, locale, name, notes, phone, qty, qtyLabel, sample, t]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || Number(qty) < minQty) {
      setError(t.required);
      return;
    }
    setError("");
    setReady(summary);
    window.open(whatsappUrl(summary), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="card grid gap-4 p-5" onSubmit={onSubmit}>
      <h2 className="text-2xl font-black">{t.quoteTitle}</h2>
      <label className="field">
        <span>{qtyLabel ?? t.qty}</span>
        <input value={qty} onChange={(event) => setQty(event.target.value)} inputMode="numeric" required />
        <small className="text-[var(--muted)]">{qtyHint ?? t.qtyHint}</small>
      </label>
      <label className="field">
        <span>{t.city}</span>
        <input value={city} onChange={(event) => setCity(event.target.value)} />
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field">
          <span>{t.name}</span>
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label className="field">
          <span>{t.company}</span>
          <input value={company} onChange={(event) => setCompany(event.target.value)} />
        </label>
        <label className="field">
          <span>{t.phone}</span>
          <input value={phone} onChange={(event) => setPhone(event.target.value)} required />
        </label>
        <label className="field">
          <span>{t.email}</span>
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
      </div>
      <label className="field">
        <span>{t.notes}</span>
        <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={sample} onChange={(event) => setSample(event.target.checked)} />
        {t.sample}
      </label>
      {error ? <p className="text-sm font-semibold text-[var(--copper-dark)]">{error}</p> : null}
      <button className="btn btn-primary" type="submit">
        {t.sendQuote}
      </button>
      {ready ? (
        <div className="rounded-2xl bg-[var(--sand)] p-4 text-sm leading-7">
          <p className="font-bold">{t.quoteReady}</p>
          <pre className="mt-3 whitespace-pre-wrap font-sans">{ready}</pre>
        </div>
      ) : null}
    </form>
  );
}
