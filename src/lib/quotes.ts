export type SavedQuote = {
  id: string;
  createdAt: string;
  summary: string;
  status: "new" | "reviewed";
};

const STORAGE_KEY = "packora-quotes";

export function createQuoteId() {
  const stamp = new Date();
  const day = stamp.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `PK-${day}-${rand}`;
}

export function readQuotes(): SavedQuote[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as SavedQuote[]) : [];
  } catch {
    return [];
  }
}

export function saveQuote(summary: string) {
  const quote: SavedQuote = {
    id: createQuoteId(),
    createdAt: new Date().toISOString(),
    summary,
    status: "new",
  };
  const next = [quote, ...readQuotes()].slice(0, 40);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return quote;
}

export function updateQuoteStatus(id: string, status: SavedQuote["status"]) {
  const next = readQuotes().map((quote) => (quote.id === id ? { ...quote, status } : quote));
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
