"use client";

import { FormEvent, useMemo, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { designSummary, type DesignState } from "@/lib/carton";
import { DELIVERY_CITIES, isLocalPhone } from "@/lib/phone";
import { saveQuote } from "@/lib/quotes";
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
  const [orderId, setOrderId] = useState("");

  const summary = useMemo(() => {
    const lines = [
      locale === "ar" ? `طلب عرض سعر من ${site.nameAr}` : `${site.name} quote request`,
      orderId ? `${t.orderId}: ${orderId}` : "",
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
  }, [city, company, design, email, extraLines, locale, name, notes, orderId, phone, qty, qtyLabel, sample, t]);

  const validate = () => {
    if (!name.trim()) return t.requiredName;
    if (!phone.trim()) return t.requiredPhone;
    if (!isLocalPhone(phone)) return t.invalidPhone;
    if (!qty.trim() || Number(qty) < minQty) return t.invalidQty;
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return t.invalidEmail;
    return "";
  };

  const prepare = () => {
    const message = validate();
    if (message) {
      setError(message);
      return null;
    }
    setError("");
    const saved = saveQuote(summary);
    const withId = `${t.orderId}: ${saved.id}\n${summary}`;
    setOrderId(saved.id);
    setReady(withId);
    return { withId, id: saved.id };
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const prepared = prepare();
    if (!prepared) return;
    window.open(whatsappUrl(prepared.withId), "_blank", "noopener,noreferrer");
  };

  const sendEmail = () => {
    const prepared = prepare();
    if (!prepared) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${t.orderId} ${prepared.id}`)}&body=${encodeURIComponent(prepared.withId)}`;
  };

  return (
    <form className="card grid gap-4 p-5" onSubmit={onSubmit}>
      <h2 className="text-2xl font-black">{t.quoteTitle}</h2>
      <label className="field">
        <span>{qtyLabel ?? t.qty}</span>
        <input value={qty} onChange={(event) => setQty(event.target.value)} inputMode="decimal" />
        <small className="text-[var(--muted)]">{qtyHint ?? t.qtyHint}</small>
      </label>
      <label className="field">
        <span>{t.city}</span>
        <input list="packora-cities" value={city} onChange={(event) => setCity(event.target.value)} />
        <datalist id="packora-cities">
          {DELIVERY_CITIES.map((item) => (
            <option key={item.en} value={locale === "ar" ? item.ar : item.en} />
          ))}
        </datalist>
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field">
          <span>{t.name}</span>
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="field">
          <span>{t.company}</span>
          <input value={company} onChange={(event) => setCompany(event.target.value)} />
        </label>
        <label className="field">
          <span>{t.phone}</span>
          <input value={phone} onChange={(event) => setPhone(event.target.value)} />
          <small className="text-[var(--muted)]">{t.phoneHint}</small>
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
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" type="submit">
          {t.sendQuote}
        </button>
        <button className="btn btn-ghost" type="button" onClick={sendEmail}>
          {t.sendEmail}
        </button>
      </div>
      {ready ? (
        <div className="rounded-2xl bg-[var(--sand)] p-4 text-sm leading-7">
          <p className="font-bold">{t.quoteReady}</p>
          <p className="mt-2">{t.quoteFollowup}</p>
          {orderId ? (
            <p className="mt-2 font-black">
              {t.orderId}: {orderId}
            </p>
          ) : null}
          <pre className="mt-3 whitespace-pre-wrap font-sans">{ready}</pre>
        </div>
      ) : null}
    </form>
  );
}
