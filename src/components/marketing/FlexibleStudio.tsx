"use client";

import { useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { FLUTES, type BoardId, type FluteId } from "@/lib/carton";
import { site } from "@/lib/site";

const FLEX_FLUTES: FluteId[] = ["A", "C", "B"];

export function FlexibleStudio() {
  const { t, locale } = useLocale();
  const [flute, setFlute] = useState<FluteId>("C");
  const [board, setBoard] = useState<BoardId>("kraft");
  const [rollWidth, setRollWidth] = useState("");

  const extraLines =
    locale === "ar"
      ? [
          "النوع: كرتون مرن",
          `الفلوت: ${flute}`,
          `الخامة: ${t.boards[board]}`,
          rollWidth ? `عرض الرول: ${rollWidth} سم` : "",
        ]
      : [
          "Type: Flexible board",
          `Flute: ${flute}`,
          `Board: ${t.boards[board]}`,
          rollWidth ? `Roll width: ${rollWidth} cm` : "",
        ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="card grid gap-4 p-5">
        <h2 className="text-2xl font-black">{t.flexFormTitle}</h2>
        <div className="grid gap-2">
          {FLEX_FLUTES.map((id) => (
            <button
              key={id}
              type="button"
              className={`rounded-2xl border px-4 py-3 text-start ${
                flute === id ? "border-[var(--copper)] bg-[var(--sand)]" : "border-[var(--line)]"
              }`}
              onClick={() => setFlute(id)}
            >
              <strong>
                {id} · {FLUTES[id].heightMm} mm
              </strong>
              <span className="mt-1 block text-sm text-[var(--muted)]">{t.fluteHelp[id]}</span>
            </button>
          ))}
        </div>
        <div className="grid gap-2">
          {(["kraft", "white", "test"] as BoardId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`rounded-2xl border px-4 py-3 text-start font-semibold ${
                board === id ? "border-[var(--copper)] bg-[var(--sand)]" : "border-[var(--line)]"
              }`}
              onClick={() => setBoard(id)}
            >
              {t.boards[id]}
            </button>
          ))}
        </div>
        <label className="field">
          <span>{t.rollWidth}</span>
          <input value={rollWidth} onChange={(event) => setRollWidth(event.target.value)} />
        </label>
      </section>
      <QuoteForm extraLines={extraLines.filter(Boolean)} minQty={site.minFlexKg} qtyLabel={t.kg} qtyHint={t.kgHint} />
    </div>
  );
}
