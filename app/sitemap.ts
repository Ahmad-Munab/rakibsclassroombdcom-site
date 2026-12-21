import type { MetadataRoute } from "next";
import { getStorefrontData } from "@/lib/data";
import { SITE_URL } from "@/lib/affiliate-config";
import { BLOG_POSTS } from "@/lib/blog-data";
import { BOOK_BUNDLES } from "@/lib/books-data";

export const dynamic = "force-dynamic";

function validImageUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) {
    return `${SITE_URL}${trimmed}`;
  }
  return null;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getStorefrontData();
  const now = new Date();

  const heroImages = data.featuredCourses
    .map((c) => validImageUrl(c.thumbnailUrl))
    .filter((u): u is string => Boolean(u))
    .slice(0, 8);

  const bookImages = BOOK_BUNDLES.map((b) => validImageUrl(b.imageUrl)).filter(
    (u): u is string => Boolean(u)
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
      images: heroImages,
    },
    {
      url: `${SITE_URL}/promo-code`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
      images: heroImages.slice(0, 4),
    },
    {
      url: `${SITE_URL}/courses`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
      images: heroImages.slice(0, 6),
    },
    {
      url: `${SITE_URL}/books`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      images: bookImages,
    },
    {
      url: `${SITE_URL}/how-to-enroll`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      images: heroImages.slice(0, 2),
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      images: heroImages.slice(0, 3),
    },
  ];

  const courseRoutes: MetadataRoute.Sitemap = data.allCourses.map((course) => {
    const img = validImageUrl(course.thumbnailUrl);
    return {
      url: `${SITE_URL}/courses/${course.slug}`,
      lastModified: course.updatedAt ? new Date(course.updatedAt) : now,
      changeFrequency: "weekly",
      priority: course.isFeatured ? 0.85 : 0.75,
      ...(img ? { images: [img] } : {}),
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const coverImg =
      validImageUrl(
        data.allCourses.find((c) => c.slug === post.coverSlug)?.thumbnailUrl
      ) || heroImages[0];
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
      ...(coverImg ? { images: [coverImg] } : {}),
    };
  });

  return [...staticRoutes, ...courseRoutes, ...blogRoutes];
}
