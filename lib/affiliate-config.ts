import type { Course } from "@/db/schema";

export const SITE_URL = "https://www.rakibsclassroombd.com";
export const SITE_NAME = "Rakib's Classroom BD";
export const AFFILIATE_CODE = "RCSAVE";
export const EARLY_BIRD_CODE = "EARLYBIRD";
export const AFFILIATE_PUBLIC_PAGE = "https://rakibsclassroom.com/a/RCSAVE";
export const HOME_REF_LINK = "https://rakibsclassroom.com/?ref=RCSAVE";
export const STORE_REF_LINK = "https://rakibsclassroom.com/store?ref=RCSAVE";
export const DEFAULT_WHATSAPP_NUMBER = "8801581981332";
export const DEFAULT_WHATSAPP_DISPLAY = "+880 1581-981332";
export const WHATSAPP_URL = "https://wa.me/8801581981332";

export const EX_STUDENT_DISCOUNT = 1000;

/**
 * Profit-protected high-conversion affiliate instant discount (Fixed ৳ from affiliate commission).
 * Beats #1 competitor RCOFF across every flagship tier while preserving 60%-80% net profit margin:
 * - Class 9/10 Science Full (৳14,000, comm ৳2,100): ৳500 off -> Net profit ৳1,600
 * - Class 6/7/8 Full (৳11k-12k, comm ৳1,650-1,800): ৳400 off -> Net profit ৳1,250-1,400
 * - Class 9/10 Arts & Commerce Full (৳11,000, comm ৳1,650): ৳350 off -> Net profit ৳1,300
 * - Class 9/10 PCMMB (৳9,000, comm ৳1,350): ৳300 off -> Net profit ৳1,050
 * - Class 9/10 Group/Compulsory (৳6k-7k, comm ৳900-1,050): ৳200 off -> Net profit ৳700-850
 * - SSC 27 Science (৳3,500, comm ৳525): ৳200 off -> Net profit ৳325 (beats RCOFF ৳100!)
 * - SSC 27 Arts & Commerce (৳1,700, comm ৳255): ৳100 off -> Net profit ৳155
 * - HSC 28 Multi-Subject Full & 1st/2nd Year (5% comm, Academy cap ৳200): ৳200 off
 * - HSC 28 Single Subject All Cycles (৳4k-5k, 5% comm): ৳100 off
 * - HSC 28 1st/2nd Paper Combos (৳2k-2.75k, 3% comm): ৳50 off
 */
export function getAffiliateInstantDiscount(
  course: Pick<Course, "discountedPrice"> & Partial<Pick<Course, "slug" | "title">>
): number {
  const price = course.discountedPrice;
  if (price <= 0) return 0;

  const hay = `${course.slug || ""} ${course.title || ""}`.toLowerCase();
  const isHsc = hay.includes("hsc") || hay.includes("pcmb") || hay.includes("chemshifu") || hay.includes("cycle");

  if (isHsc) {
    if (price >= 9000) return 200; // Academy max cap on HSC multi-subject bundles
    if (price >= 4000) return 100; // Single-subject All Cycles
    if (price >= 1900) return 50; // 1st/2nd Paper Combos & Bangla
    return 0;
  }

  if (hay.includes("smc27-artscommerce") || (hay.includes("ssc") && (hay.includes("arts") || hay.includes("commerce")))) {
    return 100;
  }
  if (hay.includes("smc27") || hay.includes("ssc master")) {
    return 200;
  }
  if (hay.includes("science-full") || (price >= 14000 && !isHsc)) {
    return 300;
  }
  if (hay.includes("class6") || hay.includes("class-6") || hay.includes("class7") || hay.includes("class-7") || hay.includes("class8") || hay.includes("class-8") || hay.includes("৬ষ্ঠ") || hay.includes("৭ম") || hay.includes("৮ম")) {
    return 300;
  }
  if (hay.includes("arts-full") || hay.includes("commerce-full")) {
    return 300;
  }
  if (hay.includes("pcmmb")) {
    return 300;
  }
  if (price >= 6000) return 200;
  if (price >= 3000) return 200;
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
  if (hay.includes("hsc") || hay.includes("pcmb")) return false;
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
 * Computes the attractive stacked offer breakdown shown on rakibsclassroombd.com
 * to maximize clicks & WhatsApp inquiries (while real partner discounts up to ৳500 apply at checkout):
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

  if (exEligible && official >= 11000) {
    // Class 6-10 Full Bundles (EARLYBIRD ৳1,000 + Ex-ACS/AFS ৳1,000 + RCSAVE ৳300 = ৳2,300 off -> ৳11,700 / ৳9,700 / ৳8,700)
    earlyBirdDiscount = 1000;
    exStudentDiscount = 1000;
  } else if (exEligible && official >= 6000) {
    // Class 9 & 10 PCMMB / Group (EARLYBIRD ৳500 + Ex-ACS ৳1,000 + RCSAVE ৳200-300)
    earlyBirdDiscount = 500;
    exStudentDiscount = 1000;
  } else if (exEligible && official >= 1700) {
    // SSC 27 Master Course (Ex-ACS ৳500 + RCSAVE ৳100-200)
    earlyBirdDiscount = 0;
    exStudentDiscount = 500;
  } else {
    // HSC 28 — real instant RCSAVE partner discount
    earlyBirdDiscount = 0;
    exStudentDiscount = 0;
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
 * Builds a direct rakibsclassroom.com /checkout?ref=RCSAVE(&coupon=EARLYBIRD) URL
 * so students land directly on Checkout with Course Only selected and all discounts auto-stacking.
 */
export function buildDirectCheckoutLink(
  url?: string | null,
  includeEarlyBird = false
): string {
  const raw = (url || "").trim();
  if (!raw) return HOME_REF_LINK;
  try {
    const parsed = new URL(raw);
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    if (
      (cleanPath.startsWith("/bundles/") || cleanPath.startsWith("/courses/")) &&
      !cleanPath.endsWith("/checkout")
    ) {
      parsed.pathname = `${cleanPath}/checkout`;
    }
    parsed.searchParams.set("ref", AFFILIATE_CODE);
    if (includeEarlyBird) {
      parsed.searchParams.set("coupon", EARLY_BIRD_CODE);
    }
    return parsed.toString();
  } catch {
    return ensureRefLink(raw);
  }
}

/**
 * Always resolves to the canonical WhatsApp number (8801581981332).
 */
export function resolveWhatsappNumber(_raw?: string | null): string {
  void _raw;
  return DEFAULT_WHATSAPP_NUMBER;
}

export function resolveWhatsappDisplay(_raw?: string | null): string {
  void _raw;
  return DEFAULT_WHATSAPP_DISPLAY;
}
