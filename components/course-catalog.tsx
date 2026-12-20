"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Search } from "lucide-react";
import { CourseCard } from "./course-card";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { CategoryWithCourses } from "@/lib/data";

interface CourseCatalogProps {
  categories: CategoryWithCourses[];
  whatsappNumber: string;
  initialCategorySlug?: string;
  initialQuery?: string;
}

type KindFilter = "all" | "bundle" | "course";

export function CourseCatalog({
  categories,
  whatsappNumber,
  initialCategorySlug = "all",
  initialQuery = "",
}: CourseCatalogProps) {
  const [activeSlug, setActiveSlug] = useState<string>(initialCategorySlug);
  const [kindFilter, setKindFilter] = useState<KindFilter>("all");
  const [query, setQuery] = useState<string>(initialQuery);

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((cat) => activeSlug === "all" || cat.slug === activeSlug)
      .map((cat) => ({
        ...cat,
        courses: cat.courses.filter((course) => {
          const isBundleItem =
            course.affiliateLink.includes("/bundles/") ||
            /bundle|combo/i.test(course.badge);

          if (kindFilter === "bundle" && !isBundleItem) return false;
          if (kindFilter === "course" && isBundleItem) return false;

          if (!q) return true;
          return (
            course.title.toLowerCase().includes(q) ||
            course.shortDescription.toLowerCase().includes(q) ||
            course.instructorName.toLowerCase().includes(q) ||
            course.badge.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((cat) => cat.courses.length > 0 || activeSlug === cat.slug);
  }, [categories, activeSlug, kindFilter, query]);

  const totalMatchingCourses = filteredCategories.reduce(
    (sum, cat) => sum + cat.courses.length,
    0
  );

  const generalWaHref = buildWhatsAppUrl(
    whatsappNumber,
    "আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্স সম্পর্কে জানতে ও ডিসকাউন্টে ভর্তি হতে চাই।"
  );

  return (
    <div className="space-y-8">
      {/* Top Subheader matching rakibsclassroom.com/courses */}
      <div className="border-b border-[var(--border-subtle)] pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)] leading-none mb-1">
                সকল কোর্স · RCSAVE
              </p>
              <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] tracking-tight leading-none truncate">
                কোর্সসমূহ
              </h1>
            </div>
            <span className="hidden sm:block text-[var(--border-strong)]">|</span>
            <p className="hidden sm:block text-sm text-[var(--text-muted)] whitespace-nowrap">
              তোমার জন্য সেরা কোর্সটি বেছে নাও ({totalMatchingCourses}টি)
            </p>
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="কোর্স খুঁজুন..."
              className="w-full pl-9 pr-4 py-2 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--text-primary)] transition-colors"
            />
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Centered Pill Tabs matching rakibsclassroom.com/courses */}
      <div className="space-y-3">
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            aria-pressed={activeSlug === "all"}
            onClick={() => setActiveSlug("all")}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border cursor-pointer ${
              activeSlug === "all"
                ? "bg-[var(--text-primary)] text-[var(--bg-page)] border-[var(--text-primary)]"
                : "bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            }`}
          >
            সকল
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeSlug === cat.slug}
              onClick={() => setActiveSlug(cat.slug)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border cursor-pointer ${
                activeSlug === cat.slug
                  ? "bg-[var(--text-primary)] text-[var(--bg-page)] border-[var(--text-primary)]"
                  : "bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat.nameBn}
              {cat.courses.length > 0 && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({cat.courses.length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Sub-filter: All vs Bundles/Combos vs Single Courses */}
        <div className="flex justify-center gap-2">
          {(
            [
              { key: "all", label: "সব ধরন" },
              { key: "bundle", label: "বান্ডেল ও কম্বো" },
              { key: "course", label: "একক কোর্স / সাইকেল" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setKindFilter(tab.key)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                kindFilter === tab.key
                  ? "bg-[var(--rc-blue)]/15 text-[var(--rc-blue)] border border-[var(--rc-blue)]/30"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-12">
        {filteredCategories.map((cat) => (
          <section key={cat.id}>
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
              <div>
                <h2 className="text-xl font-black leading-none tracking-tight text-[var(--text-primary)] md:text-2xl">
                  {cat.nameBn}
                </h2>
                {cat.subtitle && (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {cat.subtitle}
                  </p>
                )}
              </div>
              <span className="shrink-0 text-sm font-semibold text-[var(--text-muted)] tabular-nums">
                {cat.courses.length}টি
              </span>
            </div>

            {cat.courses.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cat.courses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    whatsappNumber={whatsappNumber}
                    categoryName={cat.nameBn}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-6 text-center space-y-2">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  এই ফিল্টারে কোনো কোর্স পাওয়া যায়নি
                </p>
                <a
                  href={generalWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-4 py-2 text-xs font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp-এ জিজ্ঞাসা করো
                </a>
              </div>
            )}
          </section>
        ))}

        {totalMatchingCourses === 0 && (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center space-y-3">
            <p className="text-base font-bold text-[var(--text-primary)]">
              কোনো কোর্স পাওয়া যায়নি
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              অন্য ক্যাটাগরি বা সার্চ কীওয়ার্ড চেষ্টা করো, অথবা সরাসরি WhatsApp-এ মেসেজ করো!
            </p>
            <a
              href={generalWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp-এ মেসেজ করো
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
