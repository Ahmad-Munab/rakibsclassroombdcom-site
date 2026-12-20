import { count } from "drizzle-orm";
import { getDb } from "./index";
import {
  categories,
  courses,
  siteSettings,
  type Category,
  type Course,
  type SiteSettings,
} from "./schema";
import { DEFAULT_COURSES } from "./catalog-data";

export const DEFAULT_CATEGORIES: Array<Omit<Category, "id" | "createdAt">> = [
  {
    sectionNumber: "01",
    slug: "class-6-8",
    nameBn: "ক্লাস ৬ - ক্লাস ৮",
    nameEn: "Class 6 - Class 8",
    subtitle: "ফুল ইয়ার একাডেমিক কোর্স",
    badge: "Class 6–8",
    isFreeSection: false,
    isActive: true,
    sortOrder: 1,
  },
  {
    sectionNumber: "02",
    slug: "class-9",
    nameBn: "ক্লাস ৯",
    nameEn: "Class 9",
    subtitle: "পুরো বছরের প্রস্তুতি এক কোর্সে",
    badge: "Class 9",
    isFreeSection: false,
    isActive: true,
    sortOrder: 2,
  },
  {
    sectionNumber: "03",
    slug: "class-10",
    nameBn: "ক্লাস ১০",
    nameEn: "Class 10",
    subtitle: "পুরো বছরের প্রস্তুতি এক কোর্সে",
    badge: "Class 10",
    isFreeSection: false,
    isActive: true,
    sortOrder: 3,
  },
  {
    sectionNumber: "04",
    slug: "ssc-27",
    nameBn: "এসএসসি প্রিমিয়াম কোর্স",
    nameEn: "SSC 27",
    subtitle: "এসএসসি ২৭",
    badge: "SSC 27",
    isFreeSection: false,
    isActive: true,
    sortOrder: 4,
  },
  {
    sectionNumber: "05",
    slug: "hsc-28",
    nameBn: "এইচ এস সি প্রিমিয়াম কোর্স",
    nameEn: "HSC",
    subtitle: "এইচ এস সি ২৮",
    badge: "HSC 28",
    isFreeSection: false,
    isActive: true,
    sortOrder: 5,
  },
  {
    sectionNumber: "06",
    slug: "free-courses",
    nameBn: "ফ্রি কোর্সসমূহ",
    nameEn: "Free Courses",
    subtitle: "বিনামূল্যে শিখো",
    badge: "Free",
    isFreeSection: true,
    isActive: true,
    sortOrder: 6,
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "Rakib's Classroom",
  brandTagline:
    "অফিশিয়াল অ্যাফিলিয়েট পার্টনার (Code: RCSAVE) — এক্সক্লুসিভ সাপোর্ট ও গাইডলাইন",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801746508695",
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+880 1746-508695",
  defaultDiscountPercent: 5,
  announcementText:
    "অফিশিয়াল অ্যাফিলিয়েট পার্টনার (RCSAVE) • সরাসরি ডিসকাউন্ট লিংক ও WhatsApp গাইডলাইন",
  facebookUrl: "https://www.facebook.com/share/14fBmbyxK6K/?mibextid=wwXIfr",
  youtubeUrl: "https://www.youtube.com/@Rakibs_SSC",
  supportEmail: "",
  updatedAt: new Date(),
};

export function getFallbackCategories(): Category[] {
  return DEFAULT_CATEGORIES.map((c, idx) => ({
    ...c,
    id: idx + 1,
    createdAt: new Date(),
  }));
}

export function getFallbackCourses(): Course[] {
  const catIdBySlug = new Map(
    DEFAULT_CATEGORIES.map((cat, idx) => [cat.slug, idx + 1])
  );
  const now = new Date();
  return DEFAULT_COURSES.map((item, idx) => ({
    id: idx + 1,
    categoryId: catIdBySlug.get(item.categorySlug) ?? 1,
    title: item.title,
    slug: item.slug,
    shortDescription: item.shortDescription,
    highlights: item.highlights,
    thumbnailUrl: item.thumbnailUrl,
    instructorName: item.instructorName,
    badge: item.badge,
    originalPrice: item.originalPrice,
    discountPercent: item.discountPercent,
    discountedPrice: item.discountedPrice,
    affiliateLink: item.affiliateLink,
    whatsappMessage: item.whatsappMessage,
    isFeatured: item.isFeatured,
    isPublished: item.isPublished,
    sortOrder: item.sortOrder,
    createdAt: now,
    updatedAt: now,
  }));
}

let seededOnce = false;

export async function ensureSeeded(): Promise<void> {
  if (seededOnce) return;
  const db = getDb();
  if (!db) return;

  try {
    const [{ value: catCount }] = await db
      .select({ value: count() })
      .from(categories);

    if (Number(catCount) === 0) {
      await db
        .insert(categories)
        .values(DEFAULT_CATEGORIES)
        .onConflictDoNothing();
    }

    const [{ value: courseCount }] = await db
      .select({ value: count() })
      .from(courses);

    if (Number(courseCount) === 0) {
      const catRows = await db.select().from(categories);
      const catIdBySlug = new Map(catRows.map((c) => [c.slug, c.id]));
      const fallbackCatId = catRows[0]?.id;

      if (fallbackCatId) {
        const rows = DEFAULT_COURSES.map((item) => ({
          categoryId: catIdBySlug.get(item.categorySlug) ?? fallbackCatId,
          title: item.title,
          slug: item.slug,
          shortDescription: item.shortDescription,
          highlights: item.highlights,
          thumbnailUrl: item.thumbnailUrl,
          instructorName: item.instructorName,
          badge: item.badge,
          originalPrice: item.originalPrice,
          discountPercent: item.discountPercent,
          discountedPrice: item.discountedPrice,
          affiliateLink: item.affiliateLink,
          whatsappMessage: item.whatsappMessage,
          isFeatured: item.isFeatured,
          isPublished: item.isPublished,
          sortOrder: item.sortOrder,
        }));

        for (let i = 0; i < rows.length; i += 25) {
          await db
            .insert(courses)
            .values(rows.slice(i, i + 25))
            .onConflictDoNothing();
        }
      }
    }

    const [{ value: settingsCount }] = await db
      .select({ value: count() })
      .from(siteSettings);

    if (Number(settingsCount) === 0) {
      await db
        .insert(siteSettings)
        .values({
          id: 1,
          brandName: DEFAULT_SITE_SETTINGS.brandName,
          brandTagline: DEFAULT_SITE_SETTINGS.brandTagline,
          whatsappNumber: DEFAULT_SITE_SETTINGS.whatsappNumber,
          whatsappDisplay: DEFAULT_SITE_SETTINGS.whatsappDisplay,
          defaultDiscountPercent: DEFAULT_SITE_SETTINGS.defaultDiscountPercent,
          announcementText: DEFAULT_SITE_SETTINGS.announcementText,
          facebookUrl: DEFAULT_SITE_SETTINGS.facebookUrl,
          youtubeUrl: DEFAULT_SITE_SETTINGS.youtubeUrl,
          supportEmail: DEFAULT_SITE_SETTINGS.supportEmail,
        })
        .onConflictDoNothing();
    }

    seededOnce = true;
  } catch {
    // Tables might not be pushed yet; fail gracefully so build/preview doesn't crash
  }
}
