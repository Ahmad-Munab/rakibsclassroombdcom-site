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
  const slides =
    featuredCourses.length > 0 ? featuredCourses.slice(0, 5) : [];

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
    <section className="pt-20 md:pt-24 pb-8 px-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px] space-y-5">
        {/* Ultra-Premium Pastel Aurora / Dark Obsidian Rounded Hero Stage */}
        <div
          className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] border border-[var(--border-subtle)] bg-gradient-to-br from-[#fdf2f8] via-[#ffffff] to-[#e0f2fe] py-7 sm:py-10 shadow-[0_24px_70px_rgba(15,23,42,0.08)] [html[data-theme='dark']_&]:from-[#0c0e14] [html[data-theme='dark']_&]:via-[#0a0a0a] [html[data-theme='dark']_&]:to-[#091526] [html[data-theme='dark']_&]:border-white/[0.09] [html[data-theme='dark']_&]:shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Floating Elevated White Pill at Top Center */}
          <div className="relative z-10 flex justify-center px-4 mb-6 sm:mb-8">
            <button
              type="button"
              onClick={handleCopyCode}
              className="group inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-[#0f172a] shadow-[0_10px_30px_rgba(15,23,42,0.09)] border border-slate-200/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(29,78,216,0.16)] cursor-pointer"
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

                {/* Center Clean Hero Banner (Full-width HUGE on mobile, 62% Coverflow on desktop) */}
                <div className="relative w-full sm:w-[62%] shrink-0">
                  <Link
                    href={`/courses/${activeSlide.slug}`}
                    className="group block relative aspect-video rounded-[1.5rem] sm:rounded-[1.75rem] overflow-hidden border border-black/10 [html[data-theme='dark']_&]:border-white/20 shadow-[0_24px_60px_rgba(15,23,42,0.22)] [html[data-theme='dark']_&]:shadow-[0_28px_70px_rgba(0,0,0,0.75)] transition-all duration-500 hover:scale-[1.01]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeSlide.thumbnailUrl}
                      alt={activeSlide.title}
                      className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </Link>

                  {/* Left Circular Edge Arrow */}
                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous slide"
                      className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-[#1e293b]/85 text-white border border-white/20 shadow-xl backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-[#0f172a] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                  )}

                  {/* Right Circular Edge Arrow */}
                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next slide"
                      className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-[#1e293b]/85 text-white border border-white/20 shadow-xl backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-[#0f172a] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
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
                      <span className="shrink-0 rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-1.5 text-xs font-extrabold text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
                        ৳{slidePricing.totalExtraSavings.toLocaleString("en-US")}{" "}
                        পর্যন্ত ছাড়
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
        {/* BOLD Dedicated Installment Highlight Strip (50% Now + 50% in 30 Days) */}
        <div className="rounded-[1.5rem] border-2 border-blue-500/35 bg-gradient-to-r from-[#eff6ff] via-[#ffffff] to-[#ecfdf5] p-4 sm:p-5 shadow-md [html[data-theme='dark']_&]:from-[#0f172a] [html[data-theme='dark']_&]:via-[#111827] [html[data-theme='dark']_&]:to-[#064e3b]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1d4ed8] text-white font-black text-sm shadow-md shadow-blue-600/25">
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
    </section>
  );
}

interface PremiumShowcaseSectionProps {
  categories: CategoryWithCourses[];
}

function CourseSliderCard({ course }: { course: Course }) {
  const isFree = course.discountedPrice <= 0;
  const pricing = getStackedPriceBreakdown(course);

  return (
    <article className="rc-course-card group w-[78vw] max-w-[280px] sm:w-[285px] shrink-0 snap-start rounded-[1.35rem] overflow-hidden flex flex-col">
      <Link
        href={`/courses/${course.slug}`}
        className="relative aspect-video bg-[var(--bg-soft)] overflow-hidden block"
      >
        {course.thumbnailUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
        {course.badge && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-black shadow">
            {course.badge}
          </span>
        )}
        {!isFree && pricing.totalExtraSavings > 0 && (
          <span className="absolute bottom-2 left-2 rounded-lg bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow backdrop-blur-sm">
            ৳{pricing.totalExtraSavings.toLocaleString("en-US")} পর্যন্ত ছাড়
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link
          href={`/courses/${course.slug}`}
          className="text-sm font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--rc-blue)] transition-colors leading-snug"
        >
          {course.title}
        </Link>
        {course.shortDescription && (
          <p className="mt-1 text-[11px] text-[var(--text-muted)] line-clamp-1">
            {course.shortDescription}
          </p>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center rounded-xl bg-[var(--pr-price-bg)] px-3 py-1 text-sm font-black text-[var(--pr-price-text)] tabular-nums">
              {isFree ? "ফ্রি" : formatBDT(pricing.lowestEffectivePrice)}
            </span>
            {!isFree && pricing.officialPrice > pricing.lowestEffectivePrice && (
              <span className="ml-1.5 text-[11px] text-[var(--text-muted)] line-through tabular-nums">
                {formatBDT(pricing.officialPrice)}
              </span>
            )}
          </div>

          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700 transition"
          >
            <span>অফার দেখুন</span>
            <ArrowRight className="h-3 w-3" />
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
  compact = false,
}: {
  sectionNumber: string;
  title: string;
  subtitle: string;
  courses: Course[];
  viewAllHref: string;
  compact?: boolean;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const slide = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = el.clientWidth < 640 ? 280 : compact ? 310 : 600;
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 24) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir === -1 && el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (paused || courses.length <= 2) return;
    const timer = setInterval(() => {
      const el = scrollerRef.current;
      if (!el) return;
      if (el.scrollWidth <= el.clientWidth + 16) return;
      const step = el.clientWidth < 640 ? 280 : 305;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 24) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3600);
    return () => clearInterval(timer);
  }, [paused, courses.length]);

  if (courses.length === 0) return null;

  return (
    <div
      className="rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-6 shadow-sm flex flex-col transition-shadow hover:shadow-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 4000)}
    >
      {/* Header Row matching rakibsclassroom.com classwise panel */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-lg bg-amber-400/20 px-1.5 text-[11px] font-black text-amber-600 [html[data-theme='dark']_&]:text-amber-300">
              {sectionNumber}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>{subtitle}</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--bg-soft)] px-1.5 text-[10px] font-bold text-[var(--text-primary)]">
              {courses.length}
            </span>
            <Link
              href={viewAllHref}
              className="rounded-full bg-[var(--pr-price-bg)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--pr-price-text)] hover:opacity-80 transition"
            >
              সব দেখো →
            </Link>
          </div>
        </div>

        {/* Horizontal Slider Prev / Next Arrows */}
        {courses.length > (compact ? 2 : 3) && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => slide(-1)}
              aria-label={`Previous ${title}`}
              className="h-8 w-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-soft)] flex items-center justify-center text-[var(--text-primary)] transition hover:border-[var(--rc-blue)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              aria-label={`Next ${title}`}
              className="h-8 w-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-soft)] flex items-center justify-center text-[var(--text-primary)] transition hover:border-[var(--rc-blue)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Horizontal Snap Slider */}
      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {courses.map((course) => (
          <CourseSliderCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

export function PremiumShowcaseSection({
  categories,
}: PremiumShowcaseSectionProps) {
  const catBySlug = (slug: string) =>
    categories.find((c) => c.slug === slug)?.courses ?? [];

  const class68 = catBySlug("class-6-8");
  const class9 = catBySlug("class-9");
  const class10 = catBySlug("class-10");
  const ssc27 = catBySlug("ssc-27");
  const hsc28 = catBySlug("hsc-28");

  const [class910Filter, setClass910Filter] = useState<"all" | "9" | "10">("all");
  const class910Courses =
    class910Filter === "9"
      ? class9
      : class910Filter === "10"
        ? class10
        : [...class9.slice(0, 8), ...class10.slice(0, 8)];

  return (
    <section id="premium-courses" className="py-10 px-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px] space-y-5">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-600 [html[data-theme='dark']_&]:text-amber-300 mb-2">
              <Sparkles className="h-3 w-3" />
              প্রিমিয়াম কোর্সসমূহ
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              ক্লাস অনুযায়ী আলাদা কোর্স ও বান্ডেল স্লাইডার
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--rc-blue)] hover:underline"
          >
            <span>সকল ৯৬টি কোর্স দেখুন</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 01 Class 6 - 8 Slider Panel */}
        <ClassSliderPanel
          sectionNumber="01"
          title="ক্লাস ৬ - ক্লাস ৮"
          subtitle="ফুল ইয়ার একাডেমিক কোর্স ২০২৭"
          courses={class68}
          viewAllHref="/courses?category=class-6-8"
        />

        {/* 02 Class 9 - 10 Slider Panel with quick Class 9 / Class 10 toggle */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 px-1">
            {(
              [
                { id: "all", label: "ক্লাস ৯ ও ১০ (সব)" },
                { id: "9", label: `শুধু ক্লাস ৯ (${class9.length})` },
                { id: "10", label: `শুধু ক্লাস ১০ (${class10.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setClass910Filter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  class910Filter === tab.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <ClassSliderPanel
            sectionNumber="02"
            title="ক্লাস ৯ - ক্লাস ১০"
            subtitle="পুরো বছরের প্রস্তুতি এক কোর্সে"
            courses={class910Courses}
            viewAllHref={
              class910Filter === "10"
                ? "/courses?category=class-10"
                : "/courses?category=class-9"
            }
          />
        </div>

        {/* 03 SSC 27 Full-Width Separate Panel */}
        <ClassSliderPanel
          sectionNumber="03"
          title="এসএসসি প্রিমিয়াম কোর্স (SSC 27)"
          subtitle="এসএসসি ২৭ · সায়েন্স, আর্টস ও কমার্স"
          courses={ssc27}
          viewAllHref="/courses?category=ssc-27"
        />

        {/* 04 HSC 28 Full-Width Separate Panel */}
        <ClassSliderPanel
          sectionNumber="04"
          title="এইচ এস সি প্রিমিয়াম কোর্স (HSC 28)"
          subtitle="এইচ এস সি ২৮ · PCMB + EBI বান্ডেল ও সাইকেলসমূহ"
          courses={hsc28}
          viewAllHref="/courses?category=hsc-28"
        />
        {/* BOLD Dedicated Installment Highlight Strip (50% Now + 50% in 30 Days) */}
        <div className="rounded-[1.5rem] border-2 border-blue-500/35 bg-gradient-to-r from-[#eff6ff] via-[#ffffff] to-[#ecfdf5] p-4 sm:p-5 shadow-md [html[data-theme='dark']_&]:from-[#0f172a] [html[data-theme='dark']_&]:via-[#111827] [html[data-theme='dark']_&]:to-[#064e3b]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1d4ed8] text-white font-black text-sm shadow-md shadow-blue-600/25">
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
        {/* BOLD Dedicated Installment Highlight Strip (50% Now + 50% in 30 Days) */}
        <div className="rounded-[1.5rem] border-2 border-blue-500/35 bg-gradient-to-r from-[#eff6ff] via-[#ffffff] to-[#ecfdf5] p-4 sm:p-5 shadow-md [html[data-theme='dark']_&]:from-[#0f172a] [html[data-theme='dark']_&]:via-[#111827] [html[data-theme='dark']_&]:to-[#064e3b]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1d4ed8] text-white font-black text-sm shadow-md shadow-blue-600/25">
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
        {/* BOLD Dedicated Installment Highlight Strip (50% Now + 50% in 30 Days) */}
        <div className="rounded-[1.5rem] border-2 border-blue-500/35 bg-gradient-to-r from-[#eff6ff] via-[#ffffff] to-[#ecfdf5] p-4 sm:p-5 shadow-md [html[data-theme='dark']_&]:from-[#0f172a] [html[data-theme='dark']_&]:via-[#111827] [html[data-theme='dark']_&]:to-[#064e3b]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1d4ed8] text-white font-black text-sm shadow-md shadow-blue-600/25">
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
    </section>
  );
}
