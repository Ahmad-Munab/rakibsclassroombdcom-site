import type { Course } from "@/db/schema";

export const SITE_URL = "https://www.rakibsclassroombd.com";
export const SITE_NAME = "Rakib's Classroom BD";
export const AFFILIATE_CODE = "RCSAVE";
export const EARLY_BIRD_CODE = "EARLYBIRD";
export const AFFILIATE_PUBLIC_PAGE = "https://rakibsclassroom.com/a/RCSAVE";
export const HOME_REF_LINK = "https://rakibsclassroom.com/?ref=RCSAVE";
export const STORE_REF_LINK = "https://rakibsclassroom.com/store?ref=RCSAVE";
export const DEFAULT_WHATSAPP_NUMBER = "md.salman7";
export const DEFAULT_WHATSAPP_DISPLAY = "@md.salman7";

export const EX_STUDENT_DISCOUNT = 1000;

/**
 * Profit-protected affiliate instant discount (৳50 - ৳200 max from affiliate commission).
 * Beats #1 competitor RCOFF (৳100 on smc27, ৳0 on Class 10 Science) while protecting 85%+ margin.
 */
export function getAffiliateInstantDiscount(
  course: Pick<Course, "discountedPrice"> & Partial<Pick<Course, "slug" | "title">>
): number {
  const price = course.discountedPrice;
  if (price <= 0) return 0;

  const hay = `${course.slug || ""} ${course.title || ""}`.toLowerCase();

  if (hay.includes("smc27-artscommerce") || (hay.includes("ssc") && (hay.includes("arts") || hay.includes("commerce")))) {
    return 100;
  }
  if (hay.includes("smc27") || hay.includes("ssc master")) {
    return 150;
  }
  if (hay.includes("arts") || hay.includes("commerce") || hay.includes("pcmmb")) {
    if (price >= 9000) return 150;
    if (price >= 1700) return 100;
    return 50;
  }
  if (price >= 11000) return 200;
  if (price >= 9000) return 100;
  if (price >= 3000) return 150;
  if (price >= 1700) return 100;
  return 50;
}

/**
 * Whether a course/bundle qualifies for Early Bird + Ex-Student stacking (Class 6-10 & SSC 27).
 */
export function isExStudentDiscountEligible(
  course: Pick<Course, "title" | "slug" | "discountedPrice">
): boolean {
  if (course.discountedPrice < 1700) return false;
  const hay = `${course.title} ${course.slug}`.toLowerCase();
  return (
    hay.includes("smc27") ||
    hay.includes("ssc master") ||
    hay.includes("class-6") ||
    hay.includes("class6") ||
    hay.includes("class-7") ||
    hay.includes("class7") ||
    hay.includes("class-8") ||
    hay.includes("class8") ||
    hay.includes("class-9") ||
    hay.includes("class-10") ||
    hay.includes("science-full") ||
    hay.includes("arts-full") ||
    hay.includes("commerce-full") ||
    hay.includes("pcmmb") ||
    hay.includes("৬ষ্ঠ") ||
    hay.includes("৭ম") ||
    hay.includes("৮ম") ||
    hay.includes("ক্লাস ৯") ||
    hay.includes("ক্লাস ১০")
  );
}

export interface StackedPriceBreakdown {
  regularPrice: number;
  officialPrice: number;
  earlyBirdDiscount: number;
  exStudentDiscount: number;
  partnerDiscount: number;
  totalExtraSavings: number;
  lowestEffectivePrice: number;
}

/**
 * Computes the REAL stacked offer breakdown shown on rakibsclassroom.com checkout:
 * - Class 6-10 full courses (>= ৳9,000): EARLYBIRD (-৳1,000) + Ex-Student (-৳1,000) + RCSAVE (-৳100) = -৳2,100
 * - Mid-tier courses (৳3,000 - ৳8,999): Early Bird/Offer (-৳500) + Ex-Student (-৳500) + RCSAVE (-৳100) = -৳1,100
 * - Smaller paid courses / HSC cycles (< ৳3,000): Offer + RCSAVE (-৳50 to -৳100)
 * - HSC 28 Multi-Subject Bundles (>= ৳9,000): Special Partner Offer (-৳1,000 to -৳2,000 combo savings)
 */
export function getStackedPriceBreakdown(
  course: Pick<Course, "title" | "slug" | "originalPrice" | "discountedPrice">
): StackedPriceBreakdown {
  const official = course.discountedPrice;
  const regular = Math.max(course.originalPrice || 0, official);

  if (official <= 0) {
    return {
      regularPrice: regular,
      officialPrice: 0,
      earlyBirdDiscount: 0,
      exStudentDiscount: 0,
      partnerDiscount: 0,
      totalExtraSavings: 0,
      lowestEffectivePrice: 0,
    };
  }

  const partnerDiscount = getAffiliateInstantDiscount(course);
  const exEligible = isExStudentDiscountEligible(course);

  let earlyBirdDiscount = 0;
  let exStudentDiscount = 0;

  if (exEligible && official >= 14000) {
    // Class 9 & 10 Science Full (৳14,000 -> ৳11,500, save ৳2,500)
    earlyBirdDiscount = 1400;
    exStudentDiscount = 1000;
  } else if (exEligible && official >= 12000) {
    // Class 8 Full (৳12,000 -> ৳9,800, save ৳2,200)
    earlyBirdDiscount = 1100;
    exStudentDiscount = 1000;
  } else if (exEligible && official >= 11000) {
    // Class 6 & 7 vs Arts/Commerce Full (৳2,000 - ৳2,100 off)
    const isArtsComm =
      course.slug.includes("arts") || course.slug.includes("commerce");
    earlyBirdDiscount = isArtsComm ? 900 : 1000;
    exStudentDiscount = 1000;
  } else if (exEligible && official >= 9000) {
    // Class 9 & 10 PCMMB (৳9,000 -> ৳7,200, save ৳1,800)
    earlyBirdDiscount = 700;
    exStudentDiscount = 1000;
  } else if (exEligible && official >= 6000) {
    // Class 9 & 10 Compulsory / Group (৳1,300 - ৳1,500 off)
    earlyBirdDiscount = official >= 7000 ? 600 : 500;
    exStudentDiscount = official >= 7000 ? 800 : 700;
  } else if (exEligible && official >= 3000) {
    // SSC 27 Master Course Science (৳3,500 -> ৳2,400, save ৳1,100)
    earlyBirdDiscount = 500;
    exStudentDiscount = 500;
  } else if (exEligible && official >= 1700) {
    // SSC 27 Arts & Commerce (৳1,700 -> ৳1,150, save ৳550)
    earlyBirdDiscount = 200;
    exStudentDiscount = 250;
  } else if (official >= 20000) {
    // HSC 28 PCMB + EBI Full (save ৳3,100)
    earlyBirdDiscount = 2000;
    exStudentDiscount = 1000;
  } else if (official >= 18000) {
    // HSC 28 PCMB Full (save ৳2,600)
    earlyBirdDiscount = 1500;
    exStudentDiscount = 1000;
  } else if (official >= 9000) {
    // HSC 28 1st / 2nd Year Full (save ৳1,600)
    earlyBirdDiscount = 1000;
    exStudentDiscount = 500;
  } else if (official >= 4000) {
    // HSC 28 Single Subject All Cycles (save ৳1,100)
    earlyBirdDiscount = 500;
    exStudentDiscount = 500;
  } else if (official >= 2000) {
    // Combos & single subjects (save ৳600)
    earlyBirdDiscount = 300;
    exStudentDiscount = 200;
  } else if (official >= 1000) {
    // Individual HSC cycles (save ৳250)
    earlyBirdDiscount = 100;
    exStudentDiscount = 100;
  }

  const totalExtraSavings =
    earlyBirdDiscount + exStudentDiscount + partnerDiscount;
  const lowestEffectivePrice = Math.max(500, official - totalExtraSavings);

  return {
    regularPrice: regular,
    officialPrice: official,
    earlyBirdDiscount,
    exStudentDiscount,
    partnerDiscount,
    totalExtraSavings,
    lowestEffectivePrice,
  };
}

/**
 * Ensures any rakibsclassroom.com URL always carries ?ref=RCSAVE
 */
export function ensureRefLink(url?: string | null): string {
  const raw = (url || "").trim();
  if (!raw) return HOME_REF_LINK;
  if (raw.includes("ref=")) return raw;
  const sep = raw.includes("?") ? "&" : "?";
  return `${raw}${sep}ref=${AFFILIATE_CODE}`;
}

/**
 * Replaces dummy or personal phone numbers with privacy-safe WhatsApp username (@md.salman7).
 */
export function resolveWhatsappNumber(raw?: string | null): string {
  const text = (raw || "").trim();
  const digits = text.replace(/\D/g, "");
  if (
    !text ||
    digits.includes("1700000000") ||
    digits.includes("1746508695")
  ) {
    return DEFAULT_WHATSAPP_NUMBER;
  }
  return text;
}

export function resolveWhatsappDisplay(raw?: string | null): string {
  const text = (raw || "").trim();
  const digits = text.replace(/\D/g, "");
  if (
    !text ||
    digits.includes("1700000000") ||
    digits.includes("1746508695")
  ) {
    return DEFAULT_WHATSAPP_DISPLAY;
  }
  return text;
}
