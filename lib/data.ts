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
  DEFAULT_CATEGORIES,
  DEFAULT_SITE_SETTINGS,
  ensureSeeded,
} from "@/db/seed";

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

function getFallbackCategories(): Category[] {
  return DEFAULT_CATEGORIES.map((c, idx) => ({
    ...c,
    id: idx + 1,
    createdAt: new Date(),
  }));
}

export async function getStorefrontData(options?: {
  includeUnpublished?: boolean;
}): Promise<StorefrontData> {
  const includeUnpublished = options?.includeUnpublished ?? false;

  if (!isDatabaseConfigured()) {
    const fallbackCats = getFallbackCategories().map((c) => ({
      ...c,
      courses: [],
    }));
    return {
      categories: fallbackCats,
      allCourses: [],
      featuredCourses: [],
      settings: DEFAULT_SITE_SETTINGS,
      dbConnected: false,
    };
  }

  const db = getDb();
  if (!db) {
    const fallbackCats = getFallbackCategories().map((c) => ({
      ...c,
      courses: [],
    }));
    return {
      categories: fallbackCats,
      allCourses: [],
      featuredCourses: [],
      settings: DEFAULT_SITE_SETTINGS,
      dbConnected: false,
    };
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

    return {
      categories: categoriesWithCourses,
      allCourses: courseRows,
      featuredCourses: courseRows.filter((c) => c.isFeatured),
      settings: settingsRows[0] ?? DEFAULT_SITE_SETTINGS,
      dbConnected: true,
    };
  } catch {
    const fallbackCats = getFallbackCategories().map((c) => ({
      ...c,
      courses: [],
    }));
    return {
      categories: fallbackCats,
      allCourses: [],
      featuredCourses: [],
      settings: DEFAULT_SITE_SETTINGS,
      dbConnected: false,
    };
  }
}
