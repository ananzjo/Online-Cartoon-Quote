export const site = {
  name: "MSP | Modern Style Pack",
  nameAr: "الطراز الحديث للتعبئة و التغليف",
  taglineAr: "علب كرتون على مقاس منتجك",
  taglineEn: "Custom cartons, sized to your product",
  phoneDisplay: "079 000 0000",
  phoneTel: "+962790000000",
  whatsapp: "962790000000",
  email: "quotes@msp.example",
  cityAr: "الأردن وفلسطين",
  cityEn: "Jordan and Palestine",
  minBoxQty: 300,
  minFlexKg: 25,
} as const;

export function whatsappUrl(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
