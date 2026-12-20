import type { Course } from "@/db/schema";

export const SITE_URL = "https://www.rakibsclassroombd.com";
export const SITE_NAME = "Rakib's Classroom BD";
export const AFFILIATE_CODE = "RCSAVE";
export const EARLY_BIRD_CODE = "EARLYBIRD";
export const AFFILIATE_PUBLIC_PAGE = "https://rakibsclassroom.com/a/RCSAVE";
export const HOME_REF_LINK = "https://rakibsclassroom.com/?ref=RCSAVE";
export const STORE_REF_LINK = "https://rakibsclassroom.com/store?ref=RCSAVE";
export const DEFAULT_WHATSAPP_NUMBER = "8801746508695";
export const DEFAULT_WHATSAPP_DISPLAY = "+880 1746-508695";

export const EX_STUDENT_DISCOUNT = 1000;

/**
 * Profit-protected affiliate instant discount (৳50 - ৳100 from affiliate commission).
 */
export function getAffiliateInstantDiscount(
  course: Pick<Course, "discountedPrice">
): number {
  if (course.discountedPrice <= 0) return 0;
  if (course.discountedPrice >= 1700) return 100;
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

  if (exEligible && official >= 9000) {
    earlyBirdDiscount = 1000;
    exStudentDiscount = 1000;
  } else if (exEligible && official >= 3000) {
    earlyBirdDiscount = 500;
    exStudentDiscount = 500;
  } else if (exEligible && official >= 1700) {
    earlyBirdDiscount = 200;
    exStudentDiscount = 300;
  } else if (official >= 9000) {
    // High-ticket HSC 28 multi-subject bundles
    earlyBirdDiscount = 1000;
    exStudentDiscount = 500;
  } else if (official >= 4000) {
    earlyBirdDiscount = 500;
    exStudentDiscount = 500;
  } else if (official >= 2000) {
    earlyBirdDiscount = 300;
    exStudentDiscount = 200;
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
 * Replaces the old dummy placeholder number (01700000000) if it's still stored in DB.
 */
export function resolveWhatsappNumber(raw?: string | null): string {
  const digits = (raw || "").replace(/\D/g, "");
  if (!digits || digits.includes("1700000000")) {
    return DEFAULT_WHATSAPP_NUMBER;
  }
  return raw!;
}

export function resolveWhatsappDisplay(raw?: string | null): string {
  const text = (raw || "").trim();
  if (!text || text.includes("1700-000000") || text.includes("1700000000")) {
    return DEFAULT_WHATSAPP_DISPLAY;
  }
  return text;
}
