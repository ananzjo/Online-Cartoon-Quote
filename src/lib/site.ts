export const site = {
  name: "Packora",
  nameAr: "باكورا",
  taglineAr: "علب كرتون على مقاس منتجك",
  taglineEn: "Custom cartons, sized to your product",
  phoneDisplay: "0100 000 0000",
  phoneTel: "+201000000000",
  whatsapp: "201000000000",
  email: "quotes@packora.example",
  cityAr: "القاهرة، مصر",
  cityEn: "Cairo, Egypt",
  minBoxQty: 300,
  minFlexKg: 25,
} as const;

export function whatsappUrl(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
