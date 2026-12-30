export function normalizePhone(value: string) {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[^\d+]/g, "");
}

export function isLocalPhone(value: string) {
  const phone = normalizePhone(value);
  return /^(?:\+?962|00962|0)?7\d{8}$/.test(phone) || /^(?:\+?970|00970|0)?5\d{8}$/.test(phone);
}

export const DELIVERY_CITIES = [
  { ar: "عمّان", en: "Amman" },
  { ar: "الزرقاء", en: "Zarqa" },
  { ar: "إربد", en: "Irbid" },
  { ar: "العقبة", en: "Aqaba" },
  { ar: "السلط", en: "Salt" },
  { ar: "مادبا", en: "Madaba" },
  { ar: "رام الله", en: "Ramallah" },
  { ar: "نابلس", en: "Nablus" },
  { ar: "الخليل", en: "Hebron" },
  { ar: "بيت لحم", en: "Bethlehem" },
  { ar: "جنين", en: "Jenin" },
  { ar: "غزة", en: "Gaza" },
  { ar: "القدس", en: "Jerusalem" },
] as const;
