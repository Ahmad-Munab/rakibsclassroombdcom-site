"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Globe,
  Headphones,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";
import {
  AFFILIATE_CODE,
  EX_STUDENT_DISCOUNT,
  HOME_REF_LINK,
  getStackedPriceBreakdown,
} from "@/lib/affiliate-config";
import type { Course, SiteSettings } from "@/db/schema";
import type { CategoryWithCourses } from "@/lib/data";

interface HeroSectionProps {
  settings: SiteSettings;
  featuredCourses: Course[];
  totalCourses: number;
}

export function HeroSection({
  featuredCourses,
  totalCourses,
}: HeroSectionProps) {
  const router = useRouter();
  const slides = featuredCourses.length > 0 ? featuredCourses.slice(0, 6) : [];

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [query, setQuery] = useState("");
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  const prevSlide = () =>
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setActiveIdx((prev) => (prev + 1) % slides.length);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(AFFILIATE_CODE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // ignore
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : "/courses"
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const prevIndex =
    slides.length > 0 ? (activeIdx - 1 + slides.length) % slides.length : 0;
  const nextIndex = slides.length > 0 ? (activeIdx + 1) % slides.length : 0;
  const activeSlide = slides[activeIdx];
  const prevItem = slides[prevIndex];
  const nextItem = slides[nextIndex];
  const slidePricing = activeSlide
    ? getStackedPriceBreakdown(activeSlide)
    : null;

  return (
    <section className="pt-20 md:pt-24 pb-8 px-2 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px] space-y-5">
        {/* Ultra-Premium Pastel Aurora / Dark Obsidian Rounded Hero Stage */}
        <div
          className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] border border-[var(--border-subtle)] bg-gradient-to-br from-[#fdf2f8] via-[#ffffff] to-[#e0f2fe] py-5 sm:py-10 shadow-[0_24px_70px_rgba(15,23,42,0.08)] [html[data-theme='dark']_&]:from-[#0c0e14] [html[data-theme='dark']_&]:via-[#0a0a0a] [html[data-theme='dark']_&]:to-[#091526] [html[data-theme='dark']_&]:border-white/[0.09] [html[data-theme='dark']_&]:shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Floating Elevated White Pill at Top Center with Rotating Light Beam */}
          <div className="relative z-10 flex justify-center px-3 mb-4 sm:mb-8">
            <div className="rc-beam-wrap rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-0.5">
              <button
                type="button"
                onClick={handleCopyCode}
                className="relative z-10 group inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-white px-4 sm:px-5 py-2 sm:py-2.5 text-[#0f172a] cursor-pointer"
              >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#1d4ed8] to-[#10b981] text-white shadow-sm">
                {copiedCode ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
              </span>
              <span className="flex flex-col leading-none text-left">
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                  OFFICIAL PARTNER · {totalCourses} COURSES
                </span>
                <span className="mt-1 text-xs sm:text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                  {copiedCode ? (
                    <span className="text-emerald-600">
                      কোড কপি হয়েছে: {AFFILIATE_CODE}
                    </span>
                  ) : (
                    <>
                      <span>
                        প্রোমো কোড:{" "}
                        <span className="font-mono text-[#1d4ed8]">
                          {AFFILIATE_CODE}
                        </span>
                      </span>
                      <Copy className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#1d4ed8] transition-colors" />
                    </>
                  )}
                </span>
              </span>
              </button>
            </div>
          </div>

          {/* Clean 3D Coverflow Peek Slider (Zero text clutter over course banners!) */}
          {slides.length > 0 && activeSlide && (
            <div
              className="relative z-10"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex items-center justify-center gap-3 sm:gap-5 px-3 sm:px-6">
                {/* Left Flanking Peek Slide (Desktop/Tablet only so mobile banner is full-width HUGE) */}
                {slides.length > 2 && prevItem && (
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label={prevItem.title}
                    className="hidden sm:block relative sm:w-[17%] shrink-0 aspect-video rounded-2xl overflow-hidden border border-black/10 [html[data-theme='dark']_&]:border-white/10 opacity-45 scale-[0.88] transition-all duration-500 hover:opacity-75 hover:scale-[0.91] shadow-md cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={prevItem.thumbnailUrl}
                      alt={prevItem.title}
                      className="block h-full w-full object-cover"
                    />
                  </button>
                )}

                {/* Center Clean Hero Banner with Smooth Slow Horizontal Slide Track */}
                <div className="relative w-full sm:w-[62%] shrink-0">
                  <div className="relative aspect-video rounded-[1.25rem] sm:rounded-[1.75rem] overflow-hidden border border-black/10 [html[data-theme='dark']_&]:border-white/20 shadow-[0_20px_50px_rgba(15,23,42,0.2)] [html[data-theme='dark']_&]:shadow-[0_28px_70px_rgba(0,0,0,0.75)]">
                    <div
                      className="flex h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        transform: `translateX(-${activeIdx * 100}%)`,
                      }}
                    >
                      {slides.map((slide) => (
                        <Link
                          key={slide.id}
                          href={`/courses/${slide.slug}`}
                          className="group relative block h-full w-full shrink-0"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={slide.thumbnailUrl}
                            alt={slide.title}
                            className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Left Circular Edge Arrow */}
                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous slide"
                      className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 h-8 w-8 sm:h-11 sm:w-11 rounded-full bg-[#1e293b]/70 sm:bg-[#1e293b]/85 text-white border border-white/25 shadow-lg backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-[#0f172a] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  )}

                  {/* Right Circular Edge Arrow */}
                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next slide"
                      className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 h-8 w-8 sm:h-11 sm:w-11 rounded-full bg-[#1e293b]/70 sm:bg-[#1e293b]/85 text-white border border-white/25 shadow-lg backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-[#0f172a] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  )}
                </div>

                {/* Right Flanking Peek Slide (Desktop/Tablet only) */}
                {slides.length > 2 && nextItem && (
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label={nextItem.title}
                    className="hidden sm:block relative sm:w-[17%] shrink-0 aspect-video rounded-2xl overflow-hidden border border-black/10 [html[data-theme='dark']_&]:border-white/10 opacity-45 scale-[0.88] transition-all duration-500 hover:opacity-75 hover:scale-[0.91] shadow-md cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={nextItem.thumbnailUrl}
                      alt={nextItem.title}
                      className="block h-full w-full object-cover"
                    />
                  </button>
                )}
              </div>

              {/* Smooth Elongated Pill Indicators */}
              {slides.length > 1 && (
                <div className="mt-5 flex items-center justify-center gap-2">
                  {slides.map((s, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "w-9 bg-[#0284c7] shadow-[0_0_12px_rgba(2,132,199,0.5)]"
                            : "w-2 bg-slate-300 hover:bg-slate-400 [html[data-theme='dark']_&]:bg-white/25 [html[data-theme='dark']_&]:hover:bg-white/50"
                        }`}
                      />
                    );
                  })}
                </div>
              )}

              {/* Premium Action & Search Capsule Below Slider (Zero clutter on banner!) */}
              <div className="mt-6 px-4 sm:px-8">
                <div className="mx-auto max-w-4xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 backdrop-blur-xl p-3 sm:p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0 w-full md:w-auto">
                    {slidePricing && slidePricing.totalExtraSavings > 0 && (
                      <span className="shrink-0 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3.5 py-2 text-xs sm:text-sm font-black text-white shadow-md shadow-emerald-600/25 tracking-tight">
                        🔥 ৳{slidePricing.totalExtraSavings.toLocaleString("en-US")}{" "}
                        পর্যন্ত ছাড়!
                      </span>
                    )}
                    <div className="min-w-0">
                      <h1 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] truncate">
                        {activeSlide.title}
                      </h1>
                      <p className="text-[11px] text-[var(--text-muted)] truncate">
                        অ্যাপে নয়, ব্রাউজারে {AFFILIATE_CODE} কোড দিয়ে সর্বোচ্চ ছাড়ে ভর্তি হোন
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                    <form
                      onSubmit={handleSearch}
                      className="relative flex-1 md:w-52"
                    >
                      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-muted)]" />
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="কোর্স খুঁজুন..."
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] py-2 pl-8 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--rc-blue)] focus:outline-none"
                      />
                    </form>
                    <Link
                      href={`/courses/${activeSlide.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 shrink-0"
                    >
                      <span>অফার দেখুন</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sleek Classy Rounded Quick-Access Bento Strip */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            {
              title: "ক্লাস ৬ – ৮",
              sub: "ফুল ইয়ার কোর্স",
              href: "/courses?category=class-6-8",
              accent: "from-sky-500/20 to-transparent",
            },
            {
              title: "ক্লাস ৯ ও ১০",
              sub: "সায়েন্স · আর্টস · কমার্স",
              href: "/courses?category=class-9",
              accent: "from-indigo-500/20 to-transparent",
            },
            {
              title: "SSC 27 মাস্টার",
              sub: "১২০+ ক্লাস + বই",
              href: "/courses/smc27",
              accent: "from-emerald-500/20 to-transparent",
            },
            {
              title: "HSC 28 একাডেমিক",
              sub: "PCMB + EBI বান্ডেল",
              href: "/courses?category=hsc-28",
              accent: "from-amber-500/20 to-transparent",
            },
            {
              title: "বুক স্টোর",
              sub: "১৪+ কম্প্যাক্ট বান্ডেল",
              href: "/books",
              accent: "from-rose-500/20 to-transparent",
            },
          ].map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition hover:-translate-y-0.5 hover:border-[var(--border-strong)] ${
                idx === 4 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-60`}
              />
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {item.sub}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)] shrink-0" />
              </div>
            </Link>
          ))}
        </div>
        {/* BOLD Dedicated Installment Highlight Strip with Thin Rotating Light Border */}
        <div className="rc-beam-wrap rounded-[1.6rem] shadow-lg shadow-blue-600/10">
          <div className="relative z-10 rounded-[calc(1.6rem-2px)] bg-gradient-to-r from-[#eff6ff] via-[#ffffff] to-[#ecfdf5] p-4 sm:p-5 [html[data-theme='dark']_&]:from-[#0f172a] [html[data-theme='dark']_&]:via-[#111827] [html[data-theme='dark']_&]:to-[#064e3b]/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1d4ed8] to-[#0ea5e9] text-white font-black text-base shadow-md shadow-blue-600/30">
                ৫০%
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#1d4ed8] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                    Installment Available
                  </span>
                  <h2 className="text-sm sm:text-base font-black text-[var(--text-primary)]">
                    একসাথে পুরো টাকা নেই? সহজ কিস্তিতে ভর্তি হওয়ার সুবর্ণ সুযোগ!
                  </h2>
                </div>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                  এখন মাত্র <strong className="text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-400">৫০% টাকা</strong> দিয়েই ক্লাস শুরু করুন — বাকি{" "}
                  <strong className="text-emerald-600 [html[data-theme='dark']_&]:text-emerald-400">৫০% পরবর্তী ৩০ দিনের মধ্যে</strong> পরিশোধ করুন!
                </p>
              </div>
            </div>

            <Link
              href="/how-to-enroll"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1d4ed8] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-blue-600/20 transition hover:bg-[#1e40af] shrink-0"
            >
              <span>কিস্তির নিয়ম জানুন</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PremiumShowcaseSectionProps {
  categories: CategoryWithCourses[];
}

type CourseTier = "full" | "combo" | "single";

function classifyCourseTier(course: Course): CourseTier {
  const hay = `${course.slug} ${course.title} ${course.badge || ""}`.toLowerCase();
  if (
    hay.includes("full") ||
    hay.includes("pcmb-ebi") ||
    hay.includes("pcmb-full") ||
    hay.includes("all-cycles") ||
    hay.includes("smc27") ||
    hay.includes("master") ||
    hay.includes("মাস্টার") ||
    hay.includes("class6") ||
    hay.includes("class-6") ||
    hay.includes("class7") ||
    hay.includes("class-7") ||
    hay.includes("class8") ||
    hay.includes("class-8") ||
    hay.includes("৬ষ্ঠ") ||
    hay.includes("৭ম") ||
    hay.includes("৮ম")
  ) {
    return "full";
  }
  if (
    hay.includes("combo") ||
    hay.includes("bundle") ||
    hay.includes("বান্ডেল") ||
    hay.includes("pcmmb") ||
    hay.includes("compulsory") ||
    hay.includes("1st-year") ||
    hay.includes("2nd-year") ||
    hay.includes("group") ||
    hay.includes("গ্রুপ") ||
    hay.includes("paper") ||
    hay.includes("cycle") ||
    hay.includes("সাইকেল")
  ) {
    return "combo";
  }
  return "single";
}

function sortCoursesBundleFirst(courses: Course[]): Course[] {
  const rank: Record<CourseTier, number> = { full: 0, combo: 1, single: 2 };
  return [...courses].sort((a, b) => {
    const ta = rank[classifyCourseTier(a)];
    const tb = rank[classifyCourseTier(b)];
    if (ta !== tb) return ta - tb;
    return (b.discountedPrice || 0) - (a.discountedPrice || 0);
  });
}

function CourseSliderCard({
  course,
  fluid = false,
}: {
  course: Course;
  fluid?: boolean;
}) {
  const isFree = course.discountedPrice <= 0;
  const pricing = getStackedPriceBreakdown(course);
  const tier = classifyCourseTier(course);
  const badgeLabel =
    course.badge ||
    (tier === "full" ? "★ FULL BUNDLE" : tier === "combo" ? "COMBO / CYCLE" : "SUBJECT");

  return (
    <article
      className={`rc-course-card group rounded-[1.35rem] overflow-hidden flex flex-col select-none ${
        fluid ? "w-full" : "w-full sm:w-[278px] sm:shrink-0"
      }`}
    >
      <Link
        href={`/courses/${course.slug}`}
        draggable={false}
        className="relative aspect-video bg-[var(--bg-soft)] overflow-hidden block"
      >
        {course.thumbnailUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
        <span
          className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm backdrop-blur-md ${
            tier === "full"
              ? "bg-amber-400 text-slate-950"
              : tier === "combo"
                ? "bg-slate-950/80 text-sky-300 border border-sky-400/30"
                : "bg-slate-950/75 text-white/90 border border-white/15"
          }`}
        >
          {badgeLabel}
        </span>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link
          href={`/courses/${course.slug}`}
          draggable={false}
          className="text-[15px] sm:text-sm font-extrabold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--rc-blue)] transition-colors leading-snug"
        >
          {course.title}
        </Link>
        {course.shortDescription && (
          <p className="mt-1 text-xs sm:text-[11px] text-[var(--text-muted)] line-clamp-1">
            {course.shortDescription}
          </p>
        )}

        <div className="mt-auto pt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]/70">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="text-base sm:text-sm font-black text-[var(--text-primary)] tabular-nums">
              {isFree ? "Free" : formatBDT(pricing.lowestEffectivePrice)}
            </span>
            {!isFree && pricing.officialPrice > pricing.lowestEffectivePrice && (
              <span className="text-xs sm:text-[11px] text-[var(--text-muted)] line-through tabular-nums">
                {formatBDT(pricing.officialPrice)}
              </span>
            )}
            {!isFree && pricing.totalExtraSavings > 0 && (
              <span className="rounded-md bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-black text-emerald-700 [html[data-theme='dark']_&]:text-emerald-400">
                -৳{pricing.totalExtraSavings.toLocaleString("en-US")}
              </span>
            )}
          </div>

          <Link
            href={`/courses/${course.slug}`}
            draggable={false}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-700 transition shrink-0 shadow-sm shadow-emerald-600/20"
          >
            <span>বিস্তারিত</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function ClassSliderPanel({
  sectionNumber,
  title,
  subtitle,
  courses,
  viewAllHref,
  accentClass = "from-blue-500/10 via-transparent to-emerald-500/10",
  badgeTone = "bg-amber-400/20 text-amber-700 [html[data-theme='dark']_&]:text-amber-300",
  extraControls,
  showTierTabs = false,
}: {
  sectionNumber: string;
  title: string;
  subtitle: string;
  courses: Course[];
  viewAllHref: string;
  accentClass?: string;
  badgeTone?: string;
  extraControls?: React.ReactNode;
  showTierTabs?: boolean;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [tierTab, setTierTab] = useState<"all" | CourseTier>("all");
  const [mobileShowAll, setMobileShowAll] = useState(false);

  const sortedCourses = sortCoursesBundleFirst(courses);
  const fullCount = sortedCourses.filter((c) => classifyCourseTier(c) === "full").length;
  const comboCount = sortedCourses.filter((c) => classifyCourseTier(c) === "combo").length;
  const singleCount = sortedCourses.filter((c) => classifyCourseTier(c) === "single").length;

  const visibleCourses =
    tierTab === "all"
      ? sortedCourses
      : sortedCourses.filter((c) => classifyCourseTier(c) === tierTab);

  // Only run seamless infinite train-loop when 5+ cards exist (prevents Class 6-8 / SSC 27 duplication!)
  const shouldLoop = visibleCourses.length >= 5;
  const displayCourses = shouldLoop
    ? [...visibleCourses, ...visibleCourses]
    : visibleCourses;

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollLeft = 0;
  }, [tierTab, courses.length]);

  useEffect(() => {
    if (!shouldLoop) return;
    let rafId = 0;
    let carry = 0;
    const speedPxPerFrame = 0.55; // Silky slow train-like continuous glide

    const step = () => {
      const el = scrollerRef.current;
      if (el && !pausedRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > el.clientWidth) {
          carry += speedPxPerFrame;
          if (carry >= 1) {
            const move = Math.floor(carry);
            carry -= move;
            el.scrollLeft += move;
            if (el.scrollLeft >= halfWidth) {
              el.scrollLeft -= halfWidth;
            }
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [shouldLoop, tierTab, visibleCourses.length]);

  const pauseTemporarily = (ms = 2600) => {
    pausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, ms);
  };

  const slide = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    pauseTemporarily(3200);
    const step = el.clientWidth < 640 ? 270 : 560;
    const halfWidth = shouldLoop ? el.scrollWidth / 2 : el.scrollWidth;
    if (dir === -1 && el.scrollLeft <= 12 && shouldLoop) {
      el.scrollLeft = halfWidth - step;
    } else {
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  };

  if (courses.length === 0) return null;

  return (
    <div
      className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.85rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 sm:p-6 shadow-[0_8px_32px_-12px_rgba(15,23,42,0.08)] flex flex-col"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onTouchStart={() => {
        pausedRef.current = true;
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      }}
      onTouchEnd={() => pauseTemporarily(2800)}
    >
      {/* Subtle top-edge ambient tint */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-r ${accentClass} opacity-75`}
      />

      {/* Header Row */}
      <div className="relative z-10 flex flex-wrap items-start sm:items-center justify-between gap-2.5 mb-3.5">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-6 min-w-7 items-center justify-center rounded-lg px-1.5 text-[11px] font-black ${badgeTone}`}
            >
              {sectionNumber}
            </span>
            <h3 className="text-base sm:text-xl font-black text-[var(--text-primary)] tracking-tight truncate">
              {title}
            </h3>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--bg-soft)] border border-[var(--border-subtle)] px-2 text-[10px] font-extrabold text-[var(--text-primary)]">
              {visibleCourses.length}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>{subtitle}</span>
            <Link
              href={viewAllHref}
              className="rounded-full bg-[var(--pr-price-bg)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--pr-price-text)] hover:opacity-80 transition"
            >
              সব দেখো →
            </Link>
          </div>
        </div>

        {/* Manual Prev / Next Arrows */}
        {visibleCourses.length > 2 && (
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => slide(-1)}
              aria-label={`Previous ${title}`}
              className="h-8 w-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 flex items-center justify-center text-[var(--text-primary)] shadow-sm transition hover:border-[var(--rc-blue)] hover:text-[var(--rc-blue)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              aria-label={`Next ${title}`}
              className="h-8 w-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 flex items-center justify-center text-[var(--text-primary)] shadow-sm transition hover:border-[var(--rc-blue)] hover:text-[var(--rc-blue)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Optional Integrated Sub-Controls (Clean flex-wrap so NOTHING clips on 360px phones) */}
      {(extraControls || (showTierTabs && (fullCount > 0 || comboCount > 0) && singleCount + comboCount > 0)) && (
        <div className="relative z-10 flex flex-wrap items-center gap-1.5 sm:gap-2 pb-3 mb-1">
          {extraControls}
          {showTierTabs && (
            <div className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-soft)] p-0.5">
              {(
                [
                  { id: "all", label: "All", count: sortedCourses.length },
                  { id: "full", label: "Bundles", count: fullCount },
                  { id: "combo", label: "Cycles", count: comboCount },
                  { id: "single", label: "Single", count: singleCount },
                ] as const
              )
                .filter((t) => t.id === "all" || t.count > 0)
                .map((tab) => {
                  const active = tierTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setTierTab(tab.id);
                        setMobileShowAll(false);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                        active
                          ? "bg-[#1d4ed8] text-white shadow-sm"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
            </div>
          )}
        </div>
      )}

      {/* Mobile: Spacious Full-Width Vertical Cards (just like rakibsclassroom.com!) */}
      <div className="relative z-10 sm:hidden space-y-3.5">
        {(mobileShowAll ? visibleCourses : visibleCourses.slice(0, 4)).map((course) => (
          <CourseSliderCard key={course.id} course={course} fluid />
        ))}
        {visibleCourses.length > 4 && (
          <button
            type="button"
            onClick={() => setMobileShowAll((prev) => !prev)}
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-soft)] py-2.5 text-xs font-extrabold text-[var(--text-primary)] hover:border-[#1d4ed8] transition cursor-pointer"
          >
            {mobileShowAll
              ? "কম দেখুন ↑"
              : `আরও ${visibleCourses.length - 4}টি কোর্স দেখুন ↓`}
          </button>
        )}
      </div>

      {/* Desktop/Tablet: Clean Grid for <=4 cards OR Smooth Continuous Train Track for 5+ cards */}
      <div className="hidden sm:block">
        {shouldLoop ? (
          <div className="relative z-10 -mx-1 px-1">
            <div className="pointer-events-none absolute left-0 top-0 bottom-2 w-8 z-20 bg-gradient-to-r from-[var(--bg-card)] to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-2 w-10 z-20 bg-gradient-to-l from-[var(--bg-card)] to-transparent" />
            <div
              ref={scrollerRef}
              className="flex gap-4 overflow-x-auto pb-2 rc-no-scrollbar"
            >
              {displayCourses.map((course, idx) => (
                <CourseSliderCard
                  key={`${course.id}-${idx}`}
                  course={course}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`relative z-10 grid sm:grid-cols-2 gap-4 ${
              visibleCourses.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2 max-w-3xl"
            }`}
          >
            {visibleCourses.map((course) => (
              <CourseSliderCard key={course.id} course={course} fluid />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const HOME_SUBJECT_FILTERS = [
  { id: "all", label: "All Subjects" },
  { id: "bundle", label: "Full Bundles" },
  { id: "physics", label: "Physics" },
  { id: "chemistry", label: "Chemistry" },
  { id: "math", label: "Math" },
  { id: "biology", label: "Biology" },
  { id: "ebi", label: "Bangla · Eng · ICT" },
  { id: "arts", label: "Arts" },
  { id: "commerce", label: "Commerce" },
] as const;

function matchesHomeSubject(course: Course, subject: string): boolean {
  if (subject === "all") return true;
  const hay = `${course.title} ${course.slug} ${course.badge} ${course.shortDescription}`.toLowerCase();
  const isClass68 =
    hay.includes("class-6") ||
    hay.includes("class6") ||
    hay.includes("class-7") ||
    hay.includes("class7") ||
    hay.includes("class-8") ||
    hay.includes("class8") ||
    hay.includes("৬ষ্ঠ") ||
    hay.includes("৭ম") ||
    hay.includes("৮ম");
  const isScienceFull =
    hay.includes("science-full") ||
    hay.includes("science একাডেমিক") ||
    hay.includes("pcmmb") ||
    hay.includes("pcmb") ||
    (hay.includes("smc27") && !hay.includes("arts"));
  const isAllSubjects = isClass68 || isScienceFull;

  if (subject === "bundle") {
    return (
      hay.includes("full") ||
      hay.includes("combo") ||
      hay.includes("bundle") ||
      hay.includes("বান্ডেল") ||
      hay.includes("মাস্টার") ||
      hay.includes("master") ||
      isClass68
    );
  }
  if (subject === "physics") {
    return (
      isAllSubjects ||
      hay.includes("physics") ||
      hay.includes("physic") ||
      hay.includes("phy") ||
      hay.includes("পদার্থ")
    );
  }
  if (subject === "chemistry") {
    return (
      isAllSubjects ||
      hay.includes("chem") ||
      hay.includes("রসায়ন") ||
      hay.includes("রসায়ন")
    );
  }
  if (subject === "math") {
    return (
      isAllSubjects ||
      hay.includes("math") ||
      hay.includes("গণিত") ||
      hay.includes("compulsory")
    );
  }
  if (subject === "biology") {
    return (
      isAllSubjects ||
      hay.includes("bio") ||
      hay.includes("জীববিজ্ঞান") ||
      hay.includes("botany") ||
      hay.includes("zoology")
    );
  }
  if (subject === "ebi") {
    return (
      isClass68 ||
      hay.includes("ebi") ||
      hay.includes("science-full") ||
      hay.includes("arts-full") ||
      hay.includes("commerce-full") ||
      hay.includes("compulsory") ||
      hay.includes("smc27") ||
      hay.includes("bangla") ||
      hay.includes("english") ||
      hay.includes("ict") ||
      hay.includes("বাংলা") ||
      hay.includes("ইংরেজি")
    );
  }
  if (subject === "arts") {
    return (
      hay.includes("arts") ||
      hay.includes("মানবিক") ||
      hay.includes("arts-commerce")
    );
  }
  if (subject === "commerce") {
    return (
      hay.includes("commerce") ||
      hay.includes("ব্যবসায়") ||
      hay.includes("ব্যবসায়") ||
      hay.includes("arts-commerce")
    );
  }
  return true;
}

export function PremiumShowcaseSection({
  categories,
}: PremiumShowcaseSectionProps) {
  const [classFilter, setClassFilter] = useState<
    "all" | "class-6-8" | "class-9-10" | "ssc-27" | "hsc-28"
  >("all");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const q = searchQuery.trim().toLowerCase();

  const filterList = (list: Course[], subject = subjectFilter) =>
    list.filter((c) => {
      if (!matchesHomeSubject(c, subject)) return false;
      if (!q) return true;
      const hay =
        `${c.title} ${c.slug} ${c.shortDescription} ${c.badge} ${c.instructorName}`.toLowerCase();
      return hay.includes(q);
    });

  const raw68 = categories.find((c) => c.slug === "class-6-8")?.courses ?? [];
  const raw9 = categories.find((c) => c.slug === "class-9")?.courses ?? [];
  const raw10 = categories.find((c) => c.slug === "class-10")?.courses ?? [];
  const rawSsc = categories.find((c) => c.slug === "ssc-27")?.courses ?? [];
  const rawHsc = categories.find((c) => c.slug === "hsc-28")?.courses ?? [];
  const rawFree = categories.find((c) => c.slug === "free-courses")?.courses ?? [];

  const class68 = filterList(raw68);
  const class9 = filterList(raw9);
  const class10 = filterList(raw10);
  const ssc27 = filterList(rawSsc);
  const hsc28 = filterList(rawHsc);
  const freeCourses = filterList(rawFree);

  const [class910Filter, setClass910Filter] = useState<"all" | "9" | "10">("all");
  const class910Courses =
    class910Filter === "9"
      ? class9
      : class910Filter === "10"
        ? class10
        : [...class10, ...class9];

  // Pool of courses inside currently selected class (for live subject counts!)
  const activeClassPool =
    classFilter === "class-6-8"
      ? raw68
      : classFilter === "class-9-10"
        ? [...raw10, ...raw9]
        : classFilter === "ssc-27"
          ? rawSsc
          : classFilter === "hsc-28"
            ? rawHsc
            : [...raw68, ...raw9, ...raw10, ...rawSsc, ...rawHsc];

  const show68 = classFilter === "all" || classFilter === "class-6-8";
  const show910 = classFilter === "all" || classFilter === "class-9-10";
  const showSsc = classFilter === "all" || classFilter === "ssc-27";
  const showHsc = classFilter === "all" || classFilter === "hsc-28";

  const totalMatched =
    (show68 ? class68.length : 0) +
    (show910 ? class910Courses.length : 0) +
    (showSsc ? ssc27.length : 0) +
    (showHsc ? hsc28.length : 0);

  const hasActiveFilter =
    classFilter !== "all" || subjectFilter !== "all" || q.length > 0;

  const resetFilters = () => {
    setClassFilter("all");
    setSubjectFilter("all");
    setSearchQuery("");
  };

  return (
    <section id="premium-courses" className="py-8 sm:py-10 px-2.5 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px] space-y-5">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 px-1">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-600 [html[data-theme='dark']_&]:text-amber-300 mb-2">
              <Sparkles className="h-3 w-3" />
              প্রিমিয়াম কোর্সসমূহ
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-[var(--text-primary)] tracking-tight">
              ক্লাস ও বিষয় অনুযায়ী স্মার্ট কোর্স ফিল্টার
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--rc-blue)] hover:underline"
          >
            <span>সকল ৯৬টি কোর্স দেখুন</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Ultra-Clean Minimal Filter Bar (Zero Congestion — 100% Android Chrome Ready!) */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 backdrop-blur-md p-2.5 sm:p-3.5 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] space-y-2.5">
          {/* Row 1: Compact 5-Class Segmented Bar (Always fits in 1 neat row on 360px phones!) */}
          <div className="grid grid-cols-5 gap-1 rounded-xl bg-[var(--bg-soft)] p-1">
            {(
              [
                { id: "all", label: "All", fullLabel: "All Classes" },
                { id: "class-6-8", label: "6–8", fullLabel: "Class 6–8" },
                { id: "class-9-10", label: "9–10", fullLabel: "Class 9–10" },
                { id: "ssc-27", label: "SSC 27", fullLabel: "SSC 27" },
                { id: "hsc-28", label: "HSC 28", fullLabel: "HSC 28" },
              ] as const
            ).map((cls) => {
              const active = classFilter === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => setClassFilter(cls.id)}
                  className={`rounded-lg py-1.5 sm:py-2 px-1 text-center text-[11px] sm:text-xs font-extrabold transition cursor-pointer truncate ${
                    active
                      ? "bg-[var(--text-primary)] text-[var(--bg-page)] shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="sm:hidden">{cls.label}</span>
                  <span className="hidden sm:inline">{cls.fullLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Compact Subject Dropdown + Live Search + Optional Reset */}
          <div className="flex items-center gap-2">
            <select
              aria-label="Filter by subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-[46%] sm:w-56 shrink-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs font-extrabold text-[var(--text-primary)] focus:border-[#1d4ed8] focus:bg-[var(--bg-card)] focus:outline-none cursor-pointer"
            >
              {HOME_SUBJECT_FILTERS.map((sub) => {
                const count = filterList(activeClassPool, sub.id).length;
                if (sub.id !== "all" && count === 0 && subjectFilter !== sub.id) {
                  return null;
                }
                return (
                  <option key={sub.id} value={sub.id}>
                    {sub.label} ({count})
                  </option>
                );
              })}
            </select>

            <div className="relative flex-1 min-w-0">
              <Search className="pointer-events-none absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="কোর্স খুঁজুন..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] py-2 pl-8 sm:pl-9 pr-2.5 text-[11px] sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1d4ed8] focus:bg-[var(--bg-card)] focus:outline-none transition"
              />
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="shrink-0 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-2 text-[11px] font-extrabold text-rose-600 [html[data-theme='dark']_&]:text-rose-400 hover:bg-rose-500/20 transition cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Empty State if Search/Filter returns 0 courses */}
        {totalMatched === 0 && (
          <div className="rounded-[1.5rem] border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-8 text-center space-y-3">
            <p className="text-base font-extrabold text-[var(--text-primary)]">
              এই ফিল্টারে কোনো কোর্স পাওয়া যায়নি
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              অন্য ক্লাস বা বিষয় সিলেক্ট করুন অথবা ফিল্টার রিসেট করে সব কোর্স দেখুন।
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1d4ed8] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#1e40af] transition cursor-pointer"
            >
              সব কোর্স দেখুন
            </button>
          </div>
        )}

        {/* 01 Class 6 - 8 Panel (Clean 3-card Grid, Zero Duplication!) */}
        {show68 && (
          <ClassSliderPanel
            sectionNumber="01"
            title="Class 6 – Class 8"
            subtitle="Full Year Academic Courses 2027"
            courses={class68}
            viewAllHref="/courses?category=class-6-8"
            accentClass="from-sky-500/10 via-transparent to-indigo-500/10"
            badgeTone="bg-sky-500/15 text-sky-700 [html[data-theme='dark']_&]:text-sky-300"
          />
        )}

        {/* 02 Class 9 - 10 Slider Panel with integrated Class 9/10 & Tier tabs */}
        {show910 && (
          <ClassSliderPanel
            sectionNumber="02"
            title="Class 9 – Class 10"
            subtitle="Full Bundles first · then Combos & Individual Subjects"
            courses={class910Courses}
            viewAllHref={
              class910Filter === "10"
                ? "/courses?category=class-10"
                : "/courses?category=class-9"
            }
            accentClass="from-indigo-500/10 via-transparent to-emerald-500/10"
            badgeTone="bg-indigo-500/15 text-indigo-700 [html[data-theme='dark']_&]:text-indigo-300"
            showTierTabs
            extraControls={
              <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-soft)] p-0.5">
                {(
                  [
                    { id: "all", label: "Class 9–10" },
                    { id: "10", label: `Class 10 (${class10.length})` },
                    { id: "9", label: `Class 9 (${class9.length})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setClass910Filter(tab.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                      class910Filter === tab.id
                        ? "bg-[var(--text-primary)] text-[var(--bg-page)] shadow-sm"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            }
          />
        )}

        {/* 03 SSC 27 Full-Width Separate Panel */}
        {showSsc && (
          <ClassSliderPanel
            sectionNumber="03"
            title="SSC 27 Master Course"
            subtitle="Science, Arts & Commerce Full Syllabus"
            courses={ssc27}
            viewAllHref="/courses?category=ssc-27"
            accentClass="from-emerald-500/12 via-transparent to-teal-500/10"
            badgeTone="bg-emerald-500/15 text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300"
          />
        )}

        {/* 04 HSC 28 Full-Width Separate Panel with Bundle / Cycle / Single Subject Tabs */}
        {showHsc && (
          <ClassSliderPanel
            sectionNumber="04"
            title="HSC 28 Academic"
            subtitle="PCMB + EBI Full Bundles first · then Cycles & Single Subjects"
            courses={hsc28}
            viewAllHref="/courses?category=hsc-28"
            accentClass="from-amber-500/12 via-transparent to-rose-500/10"
            badgeTone="bg-amber-500/20 text-amber-700 [html[data-theme='dark']_&]:text-amber-300"
            showTierTabs
          />
        )}

        {/* 05 Free Basic-to-Advance Lead-Magnet Panel (৳0 — High-Conversion Organic Traffic Funnel!) */}
        {classFilter === "all" && freeCourses.length > 0 && (
          <ClassSliderPanel
            sectionNumber="05"
            title="Free Courses (৳0 · Demo & Basic)"
            subtitle="১০০% ফ্রি ক্লাস ও ডেমো কোর্স দিয়ে শুরু করো"
            courses={freeCourses}
            viewAllHref="/courses?category=free-courses"
            accentClass="from-teal-500/12 via-transparent to-emerald-500/10"
            badgeTone="bg-teal-500/15 text-teal-700 [html[data-theme='dark']_&]:text-teal-300"
          />
        )}
      </div>
    </section>
  );
}

interface TrustGridSectionProps {
  settings: SiteSettings;
  totalCourses: number;
}

export function TrustGridSection({ totalCourses }: TrustGridSectionProps) {
  const pillars = [
    {
      title: "১০০% স্বচ্ছ প্রাইস ও অফিশিয়াল ছাড়",
      desc: `কোনো ফেক ক্লিকবেইট প্রাইস নয়—অফিশিয়াল প্রাইস, ${AFFILIATE_CODE} ছাড় ও Ex-ACS ৳${EX_STUDENT_DISCOUNT} ডিসকাউন্টের আসল হিসাব।`,
      icon: ShieldCheck,
    },
    {
      title: "কিস্তিতে ভর্তির সুবিধা (৫০% + ৫০%)",
      desc: "একসাথে পুরো টাকা দিতে সমস্যা? বড় একাডেমিক কোর্সে প্রথমে ৫০% এবং বাকি ৫০% ৩০ দিনের মধ্যে পরিশোধ করেই ভর্তি হতে পারবেন।",
      icon: Headphones,
    },
    {
      title: "সঠিক ব্রাউজার চেকআউট গাইডলাইন",
      desc: "অ্যাপে কিনে ডিসকাউন্ট মিস করবেন না—আমাদের ধাপে ধাপে গাইড ফলো করলে শতভাগ ছাড় নিশ্চিত।",
      icon: Globe,
    },
    {
      title: `${totalCourses}+ কোর্স ও ১৪+ বুক বান্ডেল`,
      desc: "ক্লাস ৬–১০, SSC 27, HSC 28 এবং প্রিন্টেড কম্প্যাক্ট সিরিজ বই—সব এক পোর্টালে।",
      icon: BookOpen,
    },
  ];

  return (
    <section className="py-10 px-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 [html[data-theme='light']_&]:text-emerald-700">
            কেন আমাদের পার্টনার পোর্টাল থেকে ভর্তি হবেন?
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            বাংলাদেশের সবচেয়ে বেশি শিক্ষার্থীর আস্থার পার্টনার হাব
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition hover:border-[var(--border-strong)]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--bg-soft)] text-[var(--rc-blue)] border border-[var(--border-subtle)] mb-4">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ settings }: { settings: SiteSettings }) {
  const [copied, setCopied] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্সে ভর্তি ও ${AFFILIATE_CODE} ডিসকাউন্ট নিয়ে কথা বলতে চাই।`
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(HOME_REF_LINK);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <section id="contact" className="py-10 px-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px] rounded-[1.75rem] md:rounded-[2.25rem] border border-white/[0.09] bg-[#0a0c10] p-7 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[100px] opacity-25"
          style={{ background: "radial-gradient(circle, #25D366, transparent 70%)" }}
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300 mb-3">
              <MessageCircle className="h-3.5 w-3.5" />
              সরাসরি অ্যাডমিশন হেল্পলাইন
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              কোন কোর্স নেবে বা কীভাবে ভর্তি হবে বুঝতে পারছো না?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
              আমাদের WhatsApp-এ তোমার ক্লাস ও বিভাগের নাম লিখে মেসেজ দাও—আমরা সঠিক
              কোর্স, এক্সক্লুসিভ লিংক ও সর্বোচ্চ ডিসকাউন্ট গাইড করে দেব।
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#052e16] shadow-lg transition hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4 fill-current" />
              WhatsApp: {settings.whatsappDisplay}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white transition hover:bg-white/15 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-300" />
                  <span>অফিশিয়াল পার্টনার লিংক কপি হয়েছে!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>অফিশিয়াল পার্টনার লিংক কপি করো</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
