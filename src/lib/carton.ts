export type BoxKind = "rsc" | "mailer" | "tray" | "pizza" | "display";
export type FluteId = "E" | "B" | "C" | "A" | "EB" | "BC";
export type BoardId = "kraft" | "white" | "test";
export type PrintId = "plain" | "one" | "full";
export type Locale = "ar" | "en";
export type SizeMode = "internal" | "external";
export type StackingId = "none" | "light" | "high";
export type PrintFace = "front" | "back" | "left" | "right" | "top";

export type DesignState = {
  kind: BoxKind;
  length: number;
  width: number;
  height: number;
  flute: FluteId;
  board: BoardId;
  print: PrintId;
  logoDataUrl: string | null;
  sizeMode: SizeMode;
  productWeightKg: number | null;
  stacking: StackingId;
  printFace: PrintFace;
  logoScale: number;
  logoX: number;
  logoY: number;
};

export const BOX_KINDS: BoxKind[] = ["rsc", "mailer", "tray", "pizza", "display"];
export const PRINT_FACES: PrintFace[] = ["front", "back", "left", "right", "top"];

export const DEFAULT_DESIGN: DesignState = {
  kind: "rsc",
  length: 32,
  width: 24,
  height: 18,
  flute: "C",
  board: "kraft",
  print: "plain",
  logoDataUrl: null,
  sizeMode: "internal",
  productWeightKg: null,
  stacking: "light",
  printFace: "front",
  logoScale: 0.55,
  logoX: 0,
  logoY: 0,
};

export const SIZE_LIMITS = {
  min: 4,
  max: 200,
};

export const PRESET_SIZES = [
  { length: 20, width: 15, height: 10 },
  { length: 32, width: 24, height: 18 },
  { length: 40, width: 30, height: 25 },
  { length: 50, width: 40, height: 30 },
  { length: 60, width: 40, height: 40 },
  { length: 80, width: 60, height: 50 },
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
  const rounded = Math.round(value * 10) / 10;
  return Math.min(SIZE_LIMITS.max, Math.max(SIZE_LIMITS.min, rounded));
}

export function boardAllowanceCm(flute: FluteId) {
  return Math.round((FLUTES[flute].heightMm / 10) * 2 * 10) / 10;
}

export function resolvedSizes(design: DesignState) {
  const allowance = boardAllowanceCm(design.flute);
  if (design.sizeMode === "internal") {
    return {
      internal: { length: design.length, width: design.width, height: design.height },
      external: {
        length: roundSize(design.length + allowance),
        width: roundSize(design.width + allowance),
        height: roundSize(design.height + allowance),
      },
    };
  }
  return {
    external: { length: design.length, width: design.width, height: design.height },
    internal: {
      length: roundSize(Math.max(SIZE_LIMITS.min, design.length - allowance)),
      width: roundSize(Math.max(SIZE_LIMITS.min, design.width - allowance)),
      height: roundSize(Math.max(SIZE_LIMITS.min, design.height - allowance)),
    },
  };
}

export function previewSize(design: DesignState) {
  return resolvedSizes(design).external;
}

function roundSize(value: number) {
  return Math.round(value * 10) / 10;
}

const KIND_LABELS: Record<BoxKind, Record<Locale, string>> = {
  rsc: { ar: "صندوق شحن RSC", en: "RSC shipping box" },
  mailer: { ar: "علبة بقفل ذاتي", en: "Tuck-lock mailer" },
  tray: { ar: "صينية كرتون", en: "Carton tray" },
  pizza: { ar: "علبة بيتزا", en: "Pizza box" },
  display: { ar: "علبة عرض", en: "Display box" },
};

export function kindLabel(kind: BoxKind, locale: Locale) {
  return KIND_LABELS[kind][locale];
}

export function designSummary(design: DesignState, locale: Locale) {
  const sizes = resolvedSizes(design);
  const board =
    locale === "ar"
      ? { kraft: "كرافت", white: "أبيض", test: "تست" }[design.board]
      : { kraft: "Kraft", white: "White", test: "Test liner" }[design.board];
  const print =
    locale === "ar"
      ? { plain: "سادة", one: "طباعة لون واحد", full: "طباعة كاملة" }[design.print]
      : { plain: "Plain", one: "One-color print", full: "Full print" }[design.print];
  const sizeMode =
    locale === "ar"
      ? design.sizeMode === "internal"
        ? "داخلي"
        : "خارجي"
      : design.sizeMode === "internal"
        ? "Internal"
        : "External";
  const stacking =
    locale === "ar"
      ? { none: "بدون تكديس", light: "تكديس خفيف", high: "تكديس عالي" }[design.stacking]
      : { none: "No stacking", light: "Light stacking", high: "High stacking" }[design.stacking];
  const face =
    locale === "ar"
      ? { front: "أمام", back: "خلف", left: "يسار", right: "يمين", top: "فوق" }[design.printFace]
      : { front: "Front", back: "Back", left: "Left", right: "Right", top: "Top" }[design.printFace];

  if (locale === "ar") {
    return [
      `النوع: ${kindLabel(design.kind, locale)}`,
      `المقاس المدخل (${sizeMode}): ${design.length} × ${design.width} × ${design.height} سم`,
      `المقاس الداخلي التقريبي: ${sizes.internal.length} × ${sizes.internal.width} × ${sizes.internal.height} سم`,
      `المقاس الخارجي التقريبي: ${sizes.external.length} × ${sizes.external.width} × ${sizes.external.height} سم`,
      `الفلوت: ${design.flute}`,
      `الخامة: ${board}`,
      `الطباعة: ${print}`,
      design.print !== "plain" ? `وجه الطباعة: ${face}` : "",
      design.productWeightKg ? `وزن المنتج: ${design.productWeightKg} كغم` : "",
      `التخزين: ${stacking}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `Type: ${kindLabel(design.kind, locale)}`,
    `Entered size (${sizeMode}): ${design.length} × ${design.width} × ${design.height} cm`,
    `Approx. internal: ${sizes.internal.length} × ${sizes.internal.width} × ${sizes.internal.height} cm`,
    `Approx. external: ${sizes.external.length} × ${sizes.external.width} × ${sizes.external.height} cm`,
    `Flute: ${design.flute}`,
    `Board: ${board}`,
    `Print: ${print}`,
    design.print !== "plain" ? `Print face: ${face}` : "",
    design.productWeightKg ? `Product weight: ${design.productWeightKg} kg` : "",
    `Storage: ${stacking}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function parseDesignParams(params: URLSearchParams): Partial<DesignState> {
  const next: Partial<DesignState> = {};
  const kind = params.get("kind");
  if (kind && BOX_KINDS.includes(kind as BoxKind)) next.kind = kind as BoxKind;
  const flute = params.get("flute");
  if (flute && flute in FLUTES) next.flute = flute as FluteId;
  const board = params.get("board");
  if (board === "kraft" || board === "white" || board === "test") next.board = board;
  const print = params.get("print");
  if (print === "plain" || print === "one" || print === "full") next.print = print;
  const sizeMode = params.get("sizeMode");
  if (sizeMode === "internal" || sizeMode === "external") next.sizeMode = sizeMode;
  const stacking = params.get("stacking");
  if (stacking === "none" || stacking === "light" || stacking === "high") next.stacking = stacking;
  const printFace = params.get("printFace");
  if (printFace && PRINT_FACES.includes(printFace as PrintFace)) next.printFace = printFace as PrintFace;
  for (const key of ["length", "width", "height"] as const) {
    const raw = params.get(key);
    if (raw) next[key] = clampSize(Number(raw));
  }
  const weight = params.get("weight");
  if (weight) next.productWeightKg = Math.max(0.1, Number(weight));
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
    sizeMode: design.sizeMode,
    stacking: design.stacking,
    printFace: design.printFace,
  });
  if (design.productWeightKg) params.set("weight", String(design.productWeightKg));
  return params.toString();
}

export function mergeDesign(base: DesignState, patch: Partial<DesignState>): DesignState {
  return { ...base, ...patch };
}
