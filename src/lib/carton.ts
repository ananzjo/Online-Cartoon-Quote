export type BoxKind = "rsc" | "mailer";
export type FluteId = "E" | "B" | "C" | "A" | "EB" | "BC";
export type BoardId = "kraft" | "white" | "test";
export type PrintId = "plain" | "one" | "full";
export type Locale = "ar" | "en";

export type DesignState = {
  kind: BoxKind;
  length: number;
  width: number;
  height: number;
  flute: FluteId;
  board: BoardId;
  print: PrintId;
  logoDataUrl: string | null;
};

export const DEFAULT_DESIGN: DesignState = {
  kind: "rsc",
  length: 32,
  width: 24,
  height: 18,
  flute: "C",
  board: "kraft",
  print: "plain",
  logoDataUrl: null,
};

export const SIZE_LIMITS = {
  min: 8,
  max: 120,
};

export const PRESET_SIZES = [
  { length: 20, width: 15, height: 10 },
  { length: 32, width: 24, height: 18 },
  { length: 40, width: 30, height: 25 },
  { length: 50, width: 40, height: 30 },
  { length: 60, width: 40, height: 40 },
];

export const FLUTES: Record<
  FluteId,
  { heightMm: number; walls: 1 | 2; label: string }
> = {
  E: { heightMm: 1.5, walls: 1, label: "E" },
  B: { heightMm: 3.0, walls: 1, label: "B" },
  C: { heightMm: 4.0, walls: 1, label: "C" },
  A: { heightMm: 5.0, walls: 1, label: "A" },
  EB: { heightMm: 4.5, walls: 2, label: "EB" },
  BC: { heightMm: 7.0, walls: 2, label: "BC" },
};

export const BOARD_COLORS: Record<BoardId, string> = {
  kraft: "#c4a06a",
  white: "#f3efe6",
  test: "#d9c7a4",
};

export function clampSize(value: number) {
  if (Number.isNaN(value)) return SIZE_LIMITS.min;
  return Math.min(SIZE_LIMITS.max, Math.max(SIZE_LIMITS.min, Math.round(value)));
}

export function designSummary(design: DesignState, locale: Locale) {
  const kind =
    design.kind === "rsc"
      ? locale === "ar"
        ? "صندوق شحن RSC"
        : "RSC shipping box"
      : locale === "ar"
        ? "علبة بقفل ذاتي"
        : "Tuck-lock mailer";
  const board =
    locale === "ar"
      ? { kraft: "كرافت", white: "أبيض", test: "تست" }[design.board]
      : { kraft: "Kraft", white: "White", test: "Test liner" }[design.board];
  const print =
    locale === "ar"
      ? { plain: "سادة", one: "طباعة لون واحد", full: "طباعة كاملة" }[design.print]
      : { plain: "Plain", one: "One-color print", full: "Full print" }[design.print];

  if (locale === "ar") {
    return [
      `النوع: ${kind}`,
      `المقاس: ${design.length} × ${design.width} × ${design.height} سم`,
      `الفلوت: ${design.flute}`,
      `الخامة: ${board}`,
      `الطباعة: ${print}`,
    ].join("\n");
  }

  return [
    `Type: ${kind}`,
    `Size: ${lengthWidthHeight(design)} cm`,
    `Flute: ${design.flute}`,
    `Board: ${board}`,
    `Print: ${print}`,
  ].join("\n");
}

function lengthWidthHeight(design: DesignState) {
  return `${design.length} × ${design.width} × ${design.height}`;
}

export function parseDesignParams(params: URLSearchParams): Partial<DesignState> {
  const next: Partial<DesignState> = {};
  const kind = params.get("kind");
  if (kind === "rsc" || kind === "mailer") next.kind = kind;
  const flute = params.get("flute");
  if (flute && flute in FLUTES) next.flute = flute as FluteId;
  const board = params.get("board");
  if (board === "kraft" || board === "white" || board === "test") next.board = board;
  const print = params.get("print");
  if (print === "plain" || print === "one" || print === "full") next.print = print;
  for (const key of ["length", "width", "height"] as const) {
    const raw = params.get(key);
    if (raw) next[key] = clampSize(Number(raw));
  }
  return next;
}

export function designToQuery(design: DesignState) {
  const params = new URLSearchParams({
    kind: design.kind,
    length: String(design.length),
    width: String(design.width),
    height: String(design.height),
    flute: design.flute,
    board: design.board,
    print: design.print,
  });
  return params.toString();
}
