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
type DeptFilter = "all" | "science" | "commerce" | "arts";
type SubjectFilter = "all" | "physics" | "chemistry" | "math" | "biology" | "ebi";
type SortOption = "recommended" | "price-asc" | "price-desc";

const SUBJECT_PILLS: Array<{ id: SubjectFilter; label: string }> = [
  { id: "all", label: "All Subjects" },
  { id: "physics", label: "Physics" },
  { id: "chemistry", label: "Chemistry" },
  { id: "math", label: "Math" },
  { id: "biology", label: "Biology" },
  { id: "ebi", label: "Bangla · Eng · ICT" },
];

function matchesSubject(
  course: { title: string; slug: string; shortDescription: string },
  subject: SubjectFilter
): boolean {
  if (subject === "all") return true;
  const hay = `${course.title} ${course.slug} ${course.shortDescription}`.toLowerCase();
  const isAllSub =
    hay.includes("science-full") ||
    hay.includes("pcmb") ||
    hay.includes("pcmmb") ||
    (hay.includes("smc27") && !hay.includes("arts"));
  if (subject === "physics") {
    return isAllSub || hay.includes("phy") || hay.includes("পদার্থ");
  }
  if (subject === "chemistry") {
    return isAllSub || hay.includes("chem") || hay.includes("রসায়ন") || hay.includes("রসায়ন");
  }
  if (subject === "math") {
    return isAllSub || hay.includes("math") || hay.includes("গণিত");
  }
  if (subject === "biology") {
    return isAllSub || hay.includes("bio") || hay.includes("জীববিজ্ঞান");
  }
  if (subject === "ebi") {
    return (
      hay.includes("ebi") ||
      hay.includes("bangla") ||
      hay.includes("english") ||
      hay.includes("ict") ||
      hay.includes("বাংলা") ||
      hay.includes("ইংরেজি") ||
      hay.includes("compulsory")
    );
  }
  return true;
}

const CATEGORY_ENGLISH_LABELS: Record<string, string> = {
  "class-6-8": "Class 6–8",
  "class-9": "Class 9",
  "class-10": "Class 10",
  "ssc-27": "SSC 27",
  "hsc-28": "HSC 28",
  "free-courses": "Free",
};

function isBundleCourse(course: { affiliateLink: string; badge: string; slug: string; title: string }): boolean {
  const hay = `${course.affiliateLink} ${course.badge} ${course.slug} ${course.title}`.toLowerCase();
  return (
    hay.includes("/bundles/") ||
    hay.includes("bundle") ||
    hay.includes("combo") ||
    hay.includes("full") ||
    hay.includes("বান্ডেল") ||
    hay.includes("all-cycles")
  );
}

function matchesDept(course: { title: string; slug: string; shortDescription: string }, dept: DeptFilter): boolean {
  if (dept === "all") return true;
  const hay = `${course.title} ${course.slug} ${course.shortDescription}`.toLowerCase();
  if (dept === "science") {
    return (
      hay.includes("science") ||
      hay.includes("বিজ্ঞান") ||
      hay.includes("pcm") ||
      hay.includes("phy") ||
      hay.includes("chem") ||
      hay.includes("bio") ||
      hay.includes("math") ||
      (hay.includes("smc27") && !hay.includes("arts"))
    );
  }
  if (dept === "commerce") {
    return hay.includes("commerce") || hay.includes("ব্যবসায়") || hay.includes("ব্যবসায়") || hay.includes("artscommerce");
  }
  if (dept === "arts") {
    return hay.includes("arts") || hay.includes("মানবিক") || hay.includes("artscommerce");
  }
  return true;
}

export function CourseCatalog({
  categories,
  whatsappNumber,
  initialCategorySlug = "all",
  initialQuery = "",
}: CourseCatalogProps) {
  const [activeSlug, setActiveSlug] = useState<string>(initialCategorySlug);
  const [deptFilter, setDeptFilter] = useState<DeptFilter>("all");
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>("all");
  const [kindFilter, setKindFilter] = useState<KindFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [query, setQuery] = useState<string>(initialQuery);

  const hasAnyFilter =
    activeSlug !== "all" ||
    deptFilter !== "all" ||
    subjectFilter !== "all" ||
    kindFilter !== "all" ||
    sortBy !== "recommended" ||
    query.trim().length > 0;

  const resetAll = () => {
    setActiveSlug("all");
    setDeptFilter("all");
    setSubjectFilter("all");
    setKindFilter("all");
    setSortBy("recommended");
    setQuery("");
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((cat) => activeSlug === "all" || cat.slug === activeSlug)
      .map((cat) => {
        const matched = cat.courses
          .filter((course) => {
            const isBundle = isBundleCourse(course);
            if (kindFilter === "bundle" && !isBundle) return false;
            if (kindFilter === "course" && isBundle) return false;
            if (!matchesDept(course, deptFilter)) return false;
            if (!matchesSubject(course, subjectFilter)) return false;

            if (!q) return true;
            return (
              course.title.toLowerCase().includes(q) ||
              course.shortDescription.toLowerCase().includes(q) ||
              course.instructorName.toLowerCase().includes(q) ||
              course.badge.toLowerCase().includes(q)
            );
          })
          .sort((a, b) => {
            if (sortBy === "price-asc") {
              return (a.discountedPrice || 0) - (b.discountedPrice || 0);
            }
            if (sortBy === "price-desc") {
              return (b.discountedPrice || 0) - (a.discountedPrice || 0);
            }
            const ba = isBundleCourse(a) ? 0 : 1;
            const bb = isBundleCourse(b) ? 0 : 1;
            if (ba !== bb) return ba - bb;
            return (b.discountedPrice || 0) - (a.discountedPrice || 0);
          });

        return {
          ...cat,
          courses: matched,
          bundles: matched.filter((c) => isBundleCourse(c)),
          singles: matched.filter((c) => !isBundleCourse(c)),
        };
      })
      .filter((cat) => cat.courses.length > 0 || activeSlug === cat.slug);
  }, [categories, activeSlug, deptFilter, subjectFilter, kindFilter, sortBy, query]);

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
                ALL COURSES · RCSAVE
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

      {/* Centered Clean English Batch Pills + Department Segmented Bar */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-pressed={activeSlug === "all"}
            onClick={() => setActiveSlug("all")}
            className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all border cursor-pointer ${
              activeSlug === "all"
                ? "bg-[#1d4ed8]/12 text-[#1d4ed8] border-[#1d4ed8]/40 [html[data-theme='dark']_&]:text-sky-300"
                : "bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeSlug === cat.slug}
              onClick={() => setActiveSlug(cat.slug)}
              className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all border cursor-pointer ${
                activeSlug === cat.slug
                  ? "bg-[#1d4ed8]/12 text-[#1d4ed8] border-[#1d4ed8]/40 [html[data-theme='dark']_&]:text-sky-300"
                  : "bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {CATEGORY_ENGLISH_LABELS[cat.slug] || cat.nameBn}
              {cat.courses.length > 0 && (
                <span className="ml-1 text-[11px] opacity-65">
                  ({cat.courses.length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Department Segmented Pill Bar (Science / Commerce / Arts) like rakibsclassroom.com */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 shadow-sm">
            {(
              [
                { key: "all", label: "All Groups" },
                { key: "science", label: "Science (বিজ্ঞান)" },
                { key: "commerce", label: "Commerce" },
                { key: "arts", label: "Arts (মানবিক)" },
              ] as const
            ).map((dept) => (
              <button
                key={dept.key}
                type="button"
                onClick={() => setDeptFilter(dept.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  deptFilter === dept.key
                    ? "bg-[var(--text-primary)] text-[var(--bg-page)] shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {dept.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-soft)] p-1">
            {(
              [
                { key: "all", label: "All Types" },
                { key: "bundle", label: "Bundles" },
                { key: "course", label: "Courses & Cycles" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setKindFilter(tab.key)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  kindFilter === tab.key
                    ? "bg-[#1d4ed8] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Sort courses"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] focus:border-[#1d4ed8] focus:outline-none cursor-pointer"
          >
            <option value="recommended">Sort: Bundles First</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>

        {/* Subject Quick-Filter Pills + Clear All */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {SUBJECT_PILLS.map((sub) => {
            const active = subjectFilter === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSubjectFilter(sub.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-emerald-600"
                }`}
              >
                {sub.label}
              </button>
            );
          })}
          {hasAnyFilter && (
            <button
              type="button"
              onClick={resetAll}
              className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[11px] font-extrabold text-rose-600 [html[data-theme='dark']_&]:text-rose-400 hover:bg-rose-500/20 transition cursor-pointer"
            >
              Reset All ×
            </button>
          )}
        </div>
      </div>

      {/* Sections: Bundles FIRST, then Courses/Cycles cleanly separated */}
      <div className="space-y-12">
        {filteredCategories.map((cat) => (
          <section key={cat.id} className="space-y-6">
            <div className="flex items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
              <div>
                <h2 className="text-xl font-black leading-none tracking-tight text-[var(--text-primary)] md:text-2xl">
                  {CATEGORY_ENGLISH_LABELS[cat.slug] || cat.nameBn}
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
              <div className="space-y-8">
                {cat.bundles.length > 0 && (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm sm:text-base font-black text-[var(--text-primary)]">
                        বান্ডেল ও কম্বো (Bundles)
                      </h3>
                      <span className="text-xs font-bold text-[var(--text-muted)]">
                        {cat.bundles.length}টি
                      </span>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {cat.bundles.map((course) => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          whatsappNumber={whatsappNumber}
                          categoryName={CATEGORY_ENGLISH_LABELS[cat.slug] || cat.nameBn}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {cat.singles.length > 0 && (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm sm:text-base font-black text-[var(--text-primary)]">
                        একক কোর্স ও সাইকেল (Courses &amp; Cycles)
                      </h3>
                      <span className="text-xs font-bold text-[var(--text-muted)]">
                        {cat.singles.length}টি
                      </span>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {cat.singles.map((course) => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          whatsappNumber={whatsappNumber}
                          categoryName={CATEGORY_ENGLISH_LABELS[cat.slug] || cat.nameBn}
                        />
                      ))}
                    </div>
                  </div>
                )}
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
