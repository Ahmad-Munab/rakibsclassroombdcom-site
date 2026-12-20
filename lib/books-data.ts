import { AFFILIATE_CODE } from "./affiliate-config";

export interface BookBundleItem {
  id: string;
  title: string;
  category: "HSC 28" | "SSC 27" | "HSC 27";
  badge: string;
  originalPrice: number;
  discountedPrice: number;
  description: string;
  imageUrl: string;
  affiliateLink: string;
  isFeatured?: boolean;
}

/**
 * Verified paying Book Bundles from Md. Salman's Affiliate Dashboard (3% commission)
 * with official cover thumbnails from rakibsclassroom.com/store.
 */
export const BOOK_BUNDLES: BookBundleItem[] = [
  {
    id: "hsc-28-pcmb-1st-paper-combo",
    title: "HSC 28 — Physics + Chemistry + Math + Biology 1st Paper Book Combo",
    category: "HSC 28",
    badge: "Best Seller Combo",
    originalPrice: 4400,
    discountedPrice: 3850,
    description:
      "চার বিষয়ের ১ম পত্র — ১২টি বই একসাথে! HSC 28 বিজ্ঞান বিভাগের পূর্ণাঙ্গ প্রিন্টেড বুক কম্বো।",
    imageUrl:
      "https://assets.codervai.com/books/1797765283066-a4c052-hsc-28-physics-cycle-01-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-physics-chemistry-math-biology-1st-paper-book-combo?ref=${AFFILIATE_CODE}`,
    isFeatured: true,
  },
  {
    id: "ssc-2027-compact-series",
    title: "SSC 2027 কম্প্যাক্ট সিরিজ সম্পূর্ণ বান্ডেল",
    category: "SSC 27",
    badge: "SSC 27 Top Pick",
    originalPrice: 3200,
    discountedPrice: 2250,
    description:
      "SSC 27 পরীক্ষার্থীদের জন্য পদার্থ, রসায়ন, গণিত, উচ্চতর গণিত, জীববিজ্ঞান ও ICT-এর সম্পূর্ণ কম্প্যাক্ট সিরিজ।",
    imageUrl:
      "https://assets.codervai.com/books/1794697411148-Math_1.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/ssc-2027-compact-series?ref=${AFFILIATE_CODE}`,
    isFeatured: true,
  },
  {
    id: "hsc-2027-compact-series-full",
    title: "এইচএসসি ২৭ কম্প্যাক্ট সিরিজ সম্পূর্ণ বান্ডেল",
    category: "HSC 27",
    badge: "Full Series",
    originalPrice: 4000,
    discountedPrice: 3200,
    description:
      "HSC 27 ব্যাচের সম্পূর্ণ রিভিশন ও বোর্ড প্রস্তুতির জন্য সব বিষয়ের কম্প্যাক্ট সিরিজ বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1796121433809-f3sdnk-cropped-image.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-2027-compact-series-full-bundle?ref=${AFFILIATE_CODE}`,
    isFeatured: true,
  },
  {
    id: "hsc-28-physics-full",
    title: "এইচএসসি ২৮ পদার্থবিজ্ঞান মাস্টার বান্ডেল",
    category: "HSC 28",
    badge: "1st + 2nd Paper",
    originalPrice: 2400,
    discountedPrice: 2000,
    description:
      "HSC 28 পদার্থবিজ্ঞান ১ম ও ২য় পত্রের সম্পূর্ণ প্রিন্টেড লেকচার বুক ও প্র্যাকটিস শিট বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765437745-o3896h-hsc-28-physics-full-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-physics-full-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-higher-math-full",
    title: "এইচএসসি ২৮ উচ্চতর গণিত মাস্টার বান্ডেল",
    category: "HSC 28",
    badge: "1st + 2nd Paper",
    originalPrice: 2400,
    discountedPrice: 2000,
    description:
      "উচ্চতর গণিত ১ম ও ২য় পত্রের সব অধ্যায়ের ফর্মুলা, টাইপভিত্তিক ম্যাথ ও বোর্ড প্রশ্নের পূর্ণাঙ্গ বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765439389-9oicjb-hsc-28-higher-math-full-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-higher-math-full-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-biology-full",
    title: "এইচএসসি ২৮ জীববিজ্ঞান মাস্টার বান্ডেল",
    category: "HSC 28",
    badge: "Botany + Zoology",
    originalPrice: 2100,
    discountedPrice: 1700,
    description:
      "জীববিজ্ঞান ১ম পত্র (উদ্ভিদবিজ্ঞান) ও ২য় পত্রের (প্রাণিবিজ্ঞান) কালারফুল ডায়াগ্রামসহ সম্পূর্ণ মাস্টার বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765437012-459465-hsc-28-biology-full-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-biology-full-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-chemistry-1st-paper",
    title: "এইচএসসি ২৮ রসায়ন ১ম পত্র বান্ডেল",
    category: "HSC 28",
    badge: "1st Paper",
    originalPrice: 1200,
    discountedPrice: 1000,
    description:
      "HSC 28 রসায়ন ১ম পত্রের সম্পূর্ণ অধ্যায়ভিত্তিক নোট ও বোর্ড-অ্যাডমিশন প্র্যাকটিস বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765431104-45tyge-hsc28-chemistry-1st-paper-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc28-chemistry-1st-paper?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-physics-1st-paper",
    title: "এইচএসসি ২৮ পদার্থবিজ্ঞান ১ম পত্র বান্ডেল",
    category: "HSC 28",
    badge: "1st Paper",
    originalPrice: 1200,
    discountedPrice: 1000,
    description: "পদার্থবিজ্ঞান ১ম পত্রের সব সাইকেলের প্রিন্টেড বইয়ের বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765397655-4lf8ak-hsc-28-physics-1st-paper-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-physics-1st-paper-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-physics-2nd-paper",
    title: "এইচএসসি ২৮ পদার্থবিজ্ঞান ২য় পত্র বান্ডেল",
    category: "HSC 28",
    badge: "2nd Paper",
    originalPrice: 1200,
    discountedPrice: 1000,
    description: "পদার্থবিজ্ঞান ২য় পত্রের সব সাইকেলের প্রিন্টেড বইয়ের বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765435367-nrrifk-hsc-28-physics-2nd-paper-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-physics-2nd-paper-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-higher-math-1st-paper",
    title: "এইচএসসি ২৮ উচ্চতর গণিত ১ম পত্র বান্ডেল",
    category: "HSC 28",
    badge: "1st Paper",
    originalPrice: 1200,
    discountedPrice: 1000,
    description: "উচ্চতর গণিত ১ম পত্রের সম্পূর্ণ প্র্যাকটিস ও কনসেপ্ট বুক বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765430234-t3k754-hsc-28-higher-math-1st-paper-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-higher-math-1st-paper-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-higher-math-2nd-paper",
    title: "এইচএসসি ২৮ উচ্চতর গণিত ২য় পত্র বান্ডেল",
    category: "HSC 28",
    badge: "2nd Paper",
    originalPrice: 1200,
    discountedPrice: 1000,
    description: "উচ্চতর গণিত ২য় পত্রের সম্পূর্ণ প্র্যাকটিস ও কনসেপ্ট বুক বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765432593-m06czp-hsc-28-higher-math-2nd-paper-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-higher-math-2nd-paper-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-biology-1st-paper",
    title: "এইচএসসি ২৮ জীববিজ্ঞান ১ম পত্র বান্ডেল",
    category: "HSC 28",
    badge: "Botany",
    originalPrice: 1050,
    discountedPrice: 850,
    description: "জীববিজ্ঞান ১ম পত্র (বোটানি) অধ্যায়ভিত্তিক বই বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765433350-kefuz4-hsc-28-biology-1st-paper-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-biology-1st-paper-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-biology-2nd-paper",
    title: "এইচএসসি ২৮ জীববিজ্ঞান ২য় পত্র বান্ডেল",
    category: "HSC 28",
    badge: "Zoology",
    originalPrice: 1050,
    discountedPrice: 850,
    description: "জীববিজ্ঞান ২য় পত্র (জুলজি) অধ্যায়ভিত্তিক বই বান্ডেল।",
    imageUrl:
      "https://assets.codervai.com/book-bundles/1797765434354-459br9-hsc-28-biology-2nd-paper-book-combo-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-biology-2nd-paper-book-combo?ref=${AFFILIATE_CODE}`,
  },
  {
    id: "hsc-28-biology-1st-botany-c136",
    title: "HSC 28 — Biology 1st Paper (Botany) Book Combo · Cycle 1, 3, 6",
    category: "HSC 28",
    badge: "Cycle 1, 3, 6",
    originalPrice: 1050,
    discountedPrice: 850,
    description: "বোটানি সাইকেল ১, ৩ ও ৬-এর নির্দিষ্ট প্রিন্টেড বুক কম্বো।",
    imageUrl:
      "https://assets.codervai.com/books/1797765337237-ma35dt-hsc-28-biology-cycle-01-cover.webp",
    affiliateLink: `https://rakibsclassroom.com/book-bundles/hsc-28-biology-1st-paper-botany-book-combo-cycle-1-3-6?ref=${AFFILIATE_CODE}`,
  },
];
