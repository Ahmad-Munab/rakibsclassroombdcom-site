"use client";

import { useMemo, useState } from "react";
import { BookOpen, MessageCircle, Search } from "lucide-react";
import { CourseCard } from "./course-card";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { CategoryWithCourses } from "@/lib/data";

interface CourseCatalogProps {
  categories: CategoryWithCourses[];
  whatsappNumber: string;
  initialCategorySlug?: string;
}

export function CourseCatalog({
  categories,
  whatsappNumber,
  initialCategorySlug = "all",
}: CourseCatalogProps) {
  const [activeSlug, setActiveSlug] = useState<string>(initialCategorySlug);
  const [query, setQuery] = useState<string>("");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((cat) => activeSlug === "all" || cat.slug === activeSlug)
      .map((cat) => ({
        ...cat,
        courses: cat.courses.filter((course) => {
          if (!q) return true;
          return (
            course.title.toLowerCase().includes(q) ||
            course.shortDescription.toLowerCase().includes(q) ||
            course.instructorName.toLowerCase().includes(q)
          );
        }),
      }));
  }, [categories, activeSlug, query]);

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
      {/* Filter Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveSlug("all")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
              activeSlug === "all"
                ? "bg-[#0097fe] text-white shadow-md shadow-[#0097fe]/25"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#0097fe]/40"
            }`}
          >
            সকল
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveSlug(cat.slug)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                activeSlug === cat.slug
                  ? "bg-[#0097fe] text-white shadow-md shadow-[#0097fe]/25"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#0097fe]/40"
              }`}
            >
              {cat.nameBn}
              {cat.courses.length > 0 && (
                <span className="ml-1.5 opacity-75">({cat.courses.length})</span>
              )}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="কোর্স খুঁজুন..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#0097fe] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Sections */}
      <div className="space-y-10">
        {filteredCategories.map((cat) => (
          <section key={cat.id} className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0097fe]/15 text-sm font-extrabold text-[#0097fe] border border-[#0097fe]/25">
                  {cat.sectionNumber}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {cat.nameBn}
                  </h2>
                  {cat.subtitle && (
                    <p className="text-xs text-[var(--text-muted)] sm:text-sm">
                      {cat.subtitle}
                    </p>
                  )}
                </div>
              </div>
              {cat.badge && (
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                  {cat.badge}
                </span>
              )}
            </div>

            {cat.courses.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
              <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)]/60 p-6 text-center sm:flex-row sm:text-left">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0097fe]/10 text-[#0097fe]">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {cat.nameBn} সেকশনে নতুন কোর্স শীঘ্রই যুক্ত হচ্ছে
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      এই ক্লাসের কোনো কোর্স ডিসকাউন্টে নিতে চাইলে এখনই আমাদের WhatsApp-এ মেসেজ করো!
                    </p>
                  </div>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    whatsappNumber,
                    `আসসালামু আলাইকুম! আমি "${cat.nameBn}"-এর কোর্স ডিসকাউন্টে নিতে চাই।`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-[#052e16] transition hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4 fill-current" />
                  WhatsApp-এ জিজ্ঞাসা করো
                </a>
              </div>
            )}
          </section>
        ))}

        {totalMatchingCourses === 0 && query.trim() !== "" && (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center space-y-3">
            <p className="text-base font-bold text-[var(--text-primary)]">
              &ldquo;{query}&rdquo; নামে কোনো কোর্স পাওয়া যায়নি
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              চিন্তার কিছু নেই — সরাসরি WhatsApp-এ মেসেজ করলে আমরা তোমাকে সঠিক কোর্স খুঁজে দেব!
            </p>
            <a
              href={generalWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#052e16]"
            >
              <MessageCircle className="h-4 w-4 fill-current" />
              WhatsApp-এ মেসেজ করো
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
