import type { Locale } from "./carton";

export type Article = {
  slug: string;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  body: Record<Locale, string[]>;
};

export const articles: Article[] = [
  {
    slug: "measure-product",
    title: {
      ar: "إزاي تقيس المنتج قبل ما تطلب الكرتونة",
      en: "How to measure a product before ordering a carton",
    },
    excerpt: {
      ar: "القياس الغلط بيطلع علبة واسعة أو ضيقة. ابدأ من أطول ضلع وسيب مساحة للحشو.",
      en: "A wrong measurement makes a box too loose or too tight. Start from the longest side and leave room for padding.",
    },
    body: {
      ar: [
        "حط المنتج على سطح مستوي وقس الطول والعرض والارتفاع بعد التغليف الداخلي، مش المنتج العاري لو هيتحط فوم أو ورق.",
        "لو القطع أكتر من واحدة، قيس الرصّة كاملة. الكرتونة بتحمي المجموعة، مش القطعة الواحدة بس.",
        "اكتب في الملاحظات إذا كان المقاس داخلي ولا خارجي. الفرق ده مهم لما الفلوت يبقى سميك.",
      ],
      en: [
        "Place the product on a flat surface and measure length, width, and height after any inner wrap, not the bare item if foam or paper will be added.",
        "If several pieces ship together, measure the full stack. The carton protects the group, not only one unit.",
        "Say whether the size is internal or external. That difference matters once the flute gets thicker.",
      ],
    },
  },
  {
    slug: "choose-flute",
    title: {
      ar: "اختيار الفلوت حسب الوزن وطريقة الشحن",
      en: "Choosing flute by weight and shipping method",
    },
    excerpt: {
      ar: "الموجة الرفيعة بتدي سطح أنعم، والموجة الأعلى بتدي توسيد أكبر. الوزن والتكديس هما اللي بيحسموا.",
      en: "A fine flute gives a smoother face; a taller flute gives more cushion. Weight and stacking usually decide.",
    },
    body: {
      ar: [
        "للمنتجات الخفيفة اللي محتاجة شكل أنضف، الفلوت الرفيع زي E أو B غالبًا بيكفي.",
        "كراتين الشحن اليومية بتستخدم غالبًا موجة متوسطة زي C، لأنها بتوازن بين الحماية وسهولة التخزين.",
        "لو الكراتين هتتراص عالي أو المنتج تقيل، الطبقتان زي BC بتستاهل المراجعة مع المبيعات.",
      ],
      en: [
        "Light products that need a cleaner face often work with a fine flute such as E or B.",
        "Everyday shipping cartons often use a mid flute such as C, which balances protection and storage.",
        "If cartons will stack high or the product is heavy, a double wall such as BC is worth reviewing with sales.",
      ],
    },
  },
  {
    slug: "rsc-or-mailer",
    title: {
      ar: "صندوق الشحن ولا العلبة ذات القفل؟",
      en: "Shipping box or tuck-lock mailer?",
    },
    excerpt: {
      ar: "الاختيار بيعتمد على طريقة الفتح، مش على الشكل بس. الشحن اليومي غير علبة الطلب اللي العميل هيفتحها.",
      en: "The choice depends on how the pack opens, not only on looks. Daily freight is different from a pack the customer will open.",
    },
    body: {
      ar: [
        "صندوق RSC مناسب لما الكرتونة هتتقفل بشريط وتتفتح مرة واحدة في المخزن أو عند العميل.",
        "العلبة ذات القفل أنسب لو محتاج غطاء يتقفل من غير أدوات، زي طلبات المتاجر أو العينات.",
        "لو المنتج بيتلف بدل ما يتحط في علبة، الكرتون المرن بالكيلو هو المسار الأوضح.",
      ],
      en: [
        "An RSC box fits when the carton will be taped and opened once, in a warehouse or by the customer.",
        "A tuck-lock mailer is better when the lid should close without tools, such as shop orders or samples.",
        "If the product is wrapped rather than boxed, flexible board by the kilogram is the clearer path.",
      ],
    },
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
