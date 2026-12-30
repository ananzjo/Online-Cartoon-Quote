import type { BoxKind } from "@/lib/carton";

export function ProductArt({ kind }: { kind: BoxKind | "flex" }) {
  return (
    <svg viewBox="0 0 160 110" className="mb-4 h-28 w-full" aria-hidden="true">
      <rect width="160" height="110" rx="18" fill="#f3eadc" />
      {kind === "flex" ? (
        <path d="M24 72c22-28 40-8 58-30 16-20 30-8 54 10" fill="none" stroke="#c4a06a" strokeWidth="14" />
      ) : kind === "tray" ? (
        <>
          <path d="M38 62 80 44l42 18-42 20Z" fill="#c4a06a" />
          <path d="M38 62v16l42 18V76" fill="#b08958" />
          <path d="M122 62v16L80 96V76" fill="#a67c4e" />
        </>
      ) : kind === "display" ? (
        <>
          <path d="M46 34h68v52H46Z" fill="#c4a06a" />
          <path d="M58 46h44v28H58Z" fill="#fbf7f1" />
        </>
      ) : kind === "pizza" ? (
        <>
          <path d="M34 58 80 38l46 20-46 22Z" fill="#e7d3b0" />
          <path d="M34 58v14l46 20V80" fill="#c4a06a" />
          <path d="M126 58v14L80 92V80" fill="#b08958" />
        </>
      ) : kind === "mailer" ? (
        <>
          <path d="M42 50 80 32l38 18-38 18Z" fill="#d7b98a" />
          <path d="M42 50v24l38 18V68" fill="#c4a06a" />
          <path d="M118 50v24L80 92V68" fill="#b08958" />
        </>
      ) : (
        <>
          <path d="M40 46 80 28l40 18-40 18Z" fill="#d7b98a" />
          <path d="M40 46v28l40 18V64" fill="#c4a06a" />
          <path d="M120 46v28L80 92V64" fill="#b08958" />
        </>
      )}
    </svg>
  );
}
