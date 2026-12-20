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

    const coursesByCat = new Map<number, Course[]>();
    for (const course of courseRows) {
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
      allCourses: courseRows,
      featuredCourses: courseRows.filter((c) => c.isFeatured),
      settings: normalizedSettings,
      dbConnected: true,
    };
  } catch {
    return buildFallbackStorefront(false);
  }
}
