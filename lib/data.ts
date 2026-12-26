import { asc, eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import {
  categories,
  courses,
  siteSettings,
  type Category,
  type Course,
  type SiteSettings,
} from "@/db/schema";
import {
  DEFAULT_SITE_SETTINGS,
  ensureSeeded,
  getFallbackCategories,
  getFallbackCourses,
} from "@/db/seed";
import {
  resolveWhatsappDisplay,
  resolveWhatsappNumber,
} from "@/lib/affiliate-config";

export interface CategoryWithCourses extends Category {
  courses: Course[];
}

export interface StorefrontData {
  categories: CategoryWithCourses[];
  allCourses: Course[];
  featuredCourses: Course[];
  settings: SiteSettings;
  dbConnected: boolean;
}

function buildFallbackStorefront(dbConnected: boolean): StorefrontData {
  const fallbackCats = getFallbackCategories();
  const fallbackCourses = getFallbackCourses();

  const coursesByCat = new Map<number, Course[]>();
  for (const course of fallbackCourses) {
    const list = coursesByCat.get(course.categoryId) ?? [];
    list.push(course);
    coursesByCat.set(course.categoryId, list);
  }

  return {
    categories: fallbackCats.map((c) => ({
      ...c,
      courses: coursesByCat.get(c.id) ?? [],
    })),
    allCourses: fallbackCourses,
    featuredCourses: fallbackCourses.filter((c) => c.isFeatured),
    settings: DEFAULT_SITE_SETTINGS,
    dbConnected,
  };
}

export async function getStorefrontData(options?: {
  includeUnpublished?: boolean;
}): Promise<StorefrontData> {
  const includeUnpublished = options?.includeUnpublished ?? false;

  if (!isDatabaseConfigured()) {
    return buildFallbackStorefront(false);
  }

  const db = getDb();
  if (!db) {
    return buildFallbackStorefront(false);
  }

  try {
    await ensureSeeded();

    const [catRows, courseRows, settingsRows] = await Promise.all([
      db
        .select()
        .from(categories)
        .orderBy(asc(categories.sortOrder), asc(categories.id)),
      includeUnpublished
        ? db
            .select()
            .from(courses)
            .orderBy(asc(courses.sortOrder), asc(courses.id))
        : db
            .select()
            .from(courses)
            .where(eq(courses.isPublished, true))
            .orderBy(asc(courses.sortOrder), asc(courses.id)),
      db.select().from(siteSettings).where(eq(siteSettings.id, 1)),
    ]);

    if (catRows.length === 0) {
      return buildFallbackStorefront(true);
    }

    const activeCats = includeUnpublished
      ? catRows
      : catRows.filter((c) => c.isActive);

    const THUMBNAIL_OVERRIDES: Record<string, string> = {
      "acs-class-9-physics":
        "https://assets.codervai.com/courses/1798106562715-qb7jtz-Class_9.webp",
      "acs-class-10-physics":
        "https://assets.codervai.com/courses/1798106502236-a3mdl5-Class_10.webp",
    };

    const normalizedCourses: Course[] = courseRows.map((c) => {
      const fixedThumb = THUMBNAIL_OVERRIDES[c.slug];
      if (fixedThumb && (!c.thumbnailUrl || c.thumbnailUrl.includes("1795375743482") || c.thumbnailUrl.includes("1795378621805"))) {
        return { ...c, thumbnailUrl: fixedThumb };
      }
      return c;
    });

    const coursesByCat = new Map<number, Course[]>();
    for (const course of normalizedCourses) {
      const list = coursesByCat.get(course.categoryId) ?? [];
      list.push(course);
      coursesByCat.set(course.categoryId, list);
    }

    const categoriesWithCourses: CategoryWithCourses[] = activeCats.map((cat) => ({
      ...cat,
      courses: coursesByCat.get(cat.id) ?? [],
    }));

    const rawSettings = settingsRows[0] ?? DEFAULT_SITE_SETTINGS;
    const normalizedSettings: SiteSettings = {
      ...rawSettings,
      whatsappNumber: resolveWhatsappNumber(rawSettings.whatsappNumber),
      whatsappDisplay: resolveWhatsappDisplay(rawSettings.whatsappDisplay),
    };

    return {
      categories: categoriesWithCourses,
      allCourses: normalizedCourses,
      featuredCourses: normalizedCourses.filter((c) => c.isFeatured),
      settings: normalizedSettings,
      dbConnected: true,
    };
  } catch {
    return buildFallbackStorefront(false);
  }
}
