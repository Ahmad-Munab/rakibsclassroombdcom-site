"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Gift,
  Layers,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";
import type { Course, SiteSettings } from "@/db/schema";
import type { CategoryWithCourses } from "@/lib/data";

interface HeroSectionProps {
  settings: SiteSettings;
  featuredCourses: Course[];
  totalCourses: number;
}

const AFFILIATE_CODE = "RCSAVE";
const HOME_REF_LINK = "https://rakibsclassroom.com/?ref=RCSAVE";

export function HeroSection({
  settings,
  featuredCourses,
  totalCourses,
}: HeroSectionProps) {
  const slides =
    featuredCourses.length >= 3
      ? featuredCourses.slice(0, 5)
      : featuredCourses;

  const [activeIdx, setActiveIdx] = useState(Math.min(1, Math.max(0, slides.length - 1)));
  const [paused, setPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(AFFILIATE_CODE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্সে ডিসকাউন্ট ও গাইডলাইন পেতে চাই।"
  );

  const prevSlide = () =>
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setActiveIdx((prev) => (prev + 1) % slides.length);

  const prevIndex = slides.length > 0 ? (activeIdx - 1 + slides.length) % slides.length : 0;
  const nextIndex = slides.length > 0 ? (activeIdx + 1) % slides.length : 0;
  const activeSlide = slides[activeIdx];
  const prevItem = slides[prevIndex];
  const nextItem = slides[nextIndex];

  return (
    <section className="pt-20 md:pt-24 px-2 sm:px-4 lg:px-6">
      <div className="mx-auto max-w-[1400px] relative bg-[#0a0a0a] overflow-hidden py-8 md:py-12 rounded-[1.75rem] md:rounded-[2rem] shadow-[0_0_50px_rgba(8,17,47,0.28)] border border-white/[0.08]">
        {/* Authentic Rakib's Classroom Hero Ambient Layers */}
        <div className="rc-grain-overlay absolute inset-0 pointer-events-none opacity-30" />
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="rc-orbit-ring rc-orbit-ring-1" />
          <div className="rc-orbit-ring rc-orbit-ring-2" />
          <div className="rc-dot-grid" />
        </div>

        <div className="relative z-10 w-full mx-auto px-4 sm:px-6">
          {/* Top Pill (Matches Play Store / Official Pill on rakibsclassroom.com) */}
          <div className="flex flex-col items-center gap-3 mb-6">
            <button
              type="button"
              onClick={handleCopyCode}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[#0a0a0a] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer border border-[#0944df]/15"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0944df]/10 text-[#0944df]">
                {copiedCode ? (
                  <Check className="h-3.5 w-3.5 text-green-600" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
              </span>
              <span className="flex flex-col leading-none text-left">
                <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#5b6472]">
                  Official Partner · {totalCourses} Courses
                </span>
                <span className="mt-0.5 text-xs font-bold text-[#0a0a0a] inline-flex items-center gap-1.5">
                  {copiedCode ? (
                    <span className="text-green-700">কোড কপি হয়েছে: {AFFILIATE_CODE}</span>
                  ) : (
                    <>
                      <span>পার্টনার কোড: {AFFILIATE_CODE}</span>
                      <Copy className="h-3 w-3 opacity-60" />
                    </>
                  )}
                </span>
              </span>
            </button>
          </div>

          {/* Hero Peek Carousel (62% Center / 19% Flanking Peeks) */}
          {slides.length > 0 && activeSlide && (
            <div
              className="relative -mx-2 sm:-mx-4"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="flex items-stretch justify-center gap-2.5 sm:gap-4 px-2">
                {/* Left Peek Slide */}
                {slides.length > 2 && prevItem && (
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label={prevItem.title}
                    className="hidden sm:block relative w-[19%] shrink-0 aspect-video rounded-2xl overflow-hidden border border-white/5 opacity-45 scale-[0.88] transition-all duration-500 hover:opacity-70 cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={prevItem.thumbnailUrl}
                      alt={prevItem.title}
                      className="block w-full h-full object-cover"
                    />
                  </button>
                )}

                {/* Center Active Slide */}
                <a
                  href={activeSlide.affiliateLink || HOME_REF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-full sm:w-[62%] shrink-0 aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.7)] transition-all duration-500"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeSlide.thumbnailUrl}
                    alt={activeSlide.title}
                    className="block w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 sm:p-6 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300 border border-white/15">
                        {activeSlide.badge || "Featured Batch"}
                      </span>
                      <h2 className="mt-1.5 text-base sm:text-xl md:text-2xl font-bold text-white truncate">
                        {activeSlide.title}
                      </h2>
                    </div>
                    <div className="shrink-0 flex items-center gap-2">
                      {activeSlide.discountedPrice > 0 && (
                        <span className="hidden sm:inline-flex items-baseline gap-1.5 rounded-xl bg-black/70 border border-white/15 px-3 py-1.5 text-sm font-black text-white">
                          {formatBDT(activeSlide.discountedPrice)}
                          {activeSlide.originalPrice > activeSlide.discountedPrice && (
                            <span className="text-[11px] font-medium text-white/55 line-through">
                              {formatBDT(activeSlide.originalPrice)}
                            </span>
                          )}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-xl bg-green-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg group-hover:bg-green-500 transition-colors">
                        <span>ভর্তি হোন</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </a>

                {/* Right Peek Slide */}
                {slides.length > 2 && nextItem && (
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label={nextItem.title}
                    className="hidden sm:block relative w-[19%] shrink-0 aspect-video rounded-2xl overflow-hidden border border-white/5 opacity-45 scale-[0.88] transition-all duration-500 hover:opacity-70 cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={nextItem.thumbnailUrl}
                      alt={nextItem.title}
                      className="block w-full h-full object-cover"
                    />
                  </button>
                )}
              </div>

              {/* Carousel Navigation Dots & Arrows */}
              {slides.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="h-7 w-7 rounded-full border border-white/15 bg-white/5 text-white/70 hover:text-white hover:border-white/35 grid place-items-center transition cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.slug}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === activeIdx
                            ? "w-6 bg-white"
                            : "w-1.5 bg-white/30 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="h-7 w-7 rounded-full border border-white/15 bg-white/5 text-white/70 hover:text-white hover:border-white/35 grid place-items-center transition cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hero Copy & Primary Actions */}
          <div className="mt-7 mx-auto max-w-3xl text-center">
            <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.18]">
              Rakib&apos;s Classroom-এর সকল কোর্সে{" "}
              <span className="text-[#00f0ff]">সহজ ভর্তি ও সরাসরি গাইডলাইন</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/65 max-w-2xl mx-auto">
              ক্লাস ৬–১০, SSC ও HSC-র সকল প্রিমিয়াম কোর্স, বান্ডেল ও কম্বো সরাসরি
              অফিশিয়াল পার্টনার লিংকে ({AFFILIATE_CODE})। ভর্তি বা কোর্স বাছাইয়ে সাহায্য
              লাগলে WhatsApp-এ নক দাও।
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/courses"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0a0a0a] transition hover:bg-white/90 hover:scale-[1.02]"
              >
                <span>সকল কোর্স দেখো ({totalCourses})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp-এ কথা বলো</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Matches .premium-section on rakibsclassroom.com */
export function PremiumShowcaseSection({
  categories,
}: {
  categories: CategoryWithCourses[];
}) {
  const scrollRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const scrollRow = (catId: number, direction: -1 | 1) => {
    const el = scrollRefs.current[catId];
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section id="premium-courses" className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rc-premium-shell relative overflow-hidden rounded-[28px] sm:rounded-[36px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <div className="rc-premium-glow rc-premium-glow--blue" aria-hidden="true" />
          <div className="rc-premium-glow rc-premium-glow--gold" aria-hidden="true" />
          <div className="rc-premium-grid" aria-hidden="true" />

          <header className="relative z-10 text-center mb-10 md:mb-12">
            <span className="rc-premium-kicker">
              <Sparkles className="w-3.5 h-3.5" />
              PREMIUM &amp; ACADEMIC
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[var(--pr-text)]">
              প্রিমিয়াম কোর্সসমূহ
            </h2>
            <p className="mt-3 text-sm sm:text-base max-w-2xl mx-auto text-[var(--pr-muted)]">
              দেখে নাও আমাদের সকল একাডেমিক কোর্স, বান্ডেল ও কম্বো — সরাসরি পার্টনার লিংকসহ
            </p>
            <span className="rc-premium-rule" aria-hidden="true" />
          </header>

          <div className="relative z-10 space-y-6 lg:space-y-7">
            {categories.map((cat) => {
              if (cat.courses.length === 0) return null;
              const previewCourses = cat.courses.slice(0, 12);

              return (
                <div
                  key={cat.id}
                  className="rc-premium-panel p-4 sm:p-5 lg:p-6"
                >
                  {/* Panel Header */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="rc-premium-index">{cat.sectionNumber}</span>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-black tracking-tight text-[var(--pr-text)]">
                        {cat.nameBn}
                      </h3>
                    </div>
                    <span className="rc-premium-count">{cat.courses.length}টি</span>
                    <span className="rc-premium-panel__line hidden sm:block" aria-hidden="true" />

                    <div className="ml-auto flex items-center gap-2">
                      <Link
                        href={`/courses?category=${cat.slug}`}
                        className="rc-premium-seeall inline-flex items-center gap-1"
                      >
                        <span>সব দেখুন</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => scrollRow(cat.id, -1)}
                        aria-label="Scroll left"
                        className="rc-premium-arrow hidden sm:grid cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollRow(cat.id, 1)}
                        aria-label="Scroll right"
                        className="rc-premium-arrow hidden sm:grid cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {cat.subtitle && (
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--pr-muted)]">
                      {cat.subtitle}
                    </p>
                  )}

                  {/* Horizontal Snap Carousel */}
                  <div
                    ref={(el) => {
                      scrollRefs.current[cat.id] = el;
                    }}
                    className="snap-x snap-mandatory flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide -mx-1 px-1 pb-2"
                  >
                    {previewCourses.map((course) => {
                      const isFree = course.discountedPrice <= 0;
                      const hasStrike =
                        course.originalPrice > course.discountedPrice;
                      const tagLabel = isFree
                        ? "FREE"
                        : course.badge || "PREMIUM";

                      return (
                        <a
                          key={course.id}
                          href={course.affiliateLink || HOME_REF_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rc-premium-card group shrink-0 flex flex-col overflow-hidden snap-start w-[74%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
                        >
                          <div className="relative aspect-video overflow-hidden bg-[var(--bg-soft)]">
                            {course.thumbnailUrl && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={course.thumbnailUrl}
                                alt={course.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                              />
                            )}
                            <div
                              className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/20 via-transparent to-black/35"
                              aria-hidden="true"
                            />
                            <span className="rc-premium-tag">
                              <Sparkles className="w-2.5 h-2.5" />
                              {tagLabel}
                            </span>
                          </div>

                          <div className="p-3.5 sm:p-4 flex flex-col flex-1">
                            <h4 className="text-sm sm:text-[15px] font-bold leading-snug line-clamp-2 text-[var(--pr-text)] group-hover:text-[var(--rc-blue)] transition-colors">
                              {course.title}
                            </h4>

                            {course.highlights && (
                              <p className="mt-1 text-[11px] text-[var(--pr-muted)] line-clamp-1">
                                {course.highlights.split("\n")[0]}
                              </p>
                            )}

                            <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                              {isFree ? (
                                <span className="inline-flex items-center rounded-xl bg-green-500/15 px-2.5 py-1 text-xs font-extrabold text-green-500">
                                  সম্পূর্ণ ফ্রি
                                </span>
                              ) : (
                                <span className="rc-premium-price">
                                  {formatBDT(course.discountedPrice)}
                                </span>
                              )}
                              {hasStrike && (
                                <span className="text-xs line-through text-[var(--pr-muted)]">
                                  {formatBDT(course.originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>
                        </a>
                      );
                    })}

                    {cat.courses.length > previewCourses.length && (
                      <Link
                        href={`/courses?category=${cat.slug}`}
                        className="rc-premium-card shrink-0 snap-start w-[60%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] flex flex-col items-center justify-center p-6 text-center gap-3 hover:border-[var(--rc-blue)]"
                      >
                        <div className="h-11 w-11 rounded-full bg-[var(--pr-price-bg)] text-[var(--rc-blue)] grid place-items-center">
                          <ArrowRight className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[var(--pr-text)]">
                            আরও {cat.courses.length - previewCourses.length}টি কোর্স
                          </p>
                          <p className="text-xs text-[var(--pr-muted)] mt-0.5">
                            {cat.nameBn}-এর সব কোর্স দেখো
                          </p>
                        </div>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Matches #grid-view-section on rakibsclassroom.com */
export function TrustGridSection({
  settings,
  totalCourses,
}: {
  settings: SiteSettings;
  totalCourses: number;
}) {
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি আমার ক্লাস অনুযায়ী সঠিক কোর্স বাছাই করতে সাহায্য চাই।"
  );

  const tiles = [
    {
      href: "/courses",
      title: "সকল কোর্স",
      sub: `${totalCourses}+ কোর্স ও সাইকেল`,
      icon: BookOpen,
      external: false,
    },
    {
      href: "/courses?category=free-courses",
      title: "ফ্রি কোর্স",
      sub: "বিনামূল্যে ক্লাস ও প্রস্তুতি",
      icon: Gift,
      external: false,
    },
    {
      href: "/courses?category=hsc-28",
      title: "বান্ডেল ও কম্বো",
      sub: "PCMB, EBI ও ফুল ইয়ার",
      icon: Layers,
      external: false,
    },
    {
      href: whatsappHref,
      title: "WhatsApp সাপোর্ট",
      sub: "সরাসরি ভর্তি গাইডলাইন",
      icon: MessageCircle,
      external: true,
    },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight leading-tight">
            বাংলাদেশের সবচেয়ে বেশী শিক্ষার্থীর আস্থার প্ল্যাটফর্ম!
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-7 max-w-4xl mx-auto">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            const cardClasses =
              "aspect-square md:aspect-[4/3] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--text-primary)] rounded-3xl flex flex-col items-center justify-center text-center p-5 sm:p-6 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.14)] transition-all duration-300 group gap-3 md:gap-4";

            const inner = (
              <>
                <div className="w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-[var(--bg-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] group-hover:scale-110 group-hover:text-[var(--rc-orange)] transition-all duration-300">
                  <Icon className="w-7 h-7 md:w-10 md:h-10" />
                </div>
                <div>
                  <span className="block text-xl sm:text-3xl md:text-4xl font-black text-[var(--text-primary)] group-hover:text-[var(--rc-orange)] transition-colors leading-tight">
                    {tile.title}
                  </span>
                  <span className="mt-1 block text-xs sm:text-sm text-[var(--text-muted)]">
                    {tile.sub}
                  </span>
                </div>
              </>
            );

            return tile.external ? (
              <a
                key={tile.title}
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClasses}
              >
                {inner}
              </a>
            ) : (
              <Link key={tile.title} href={tile.href} className={cardClasses}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Matches #contact-section on rakibsclassroom.com */
export function ContactSection({ settings }: { settings: SiteSettings }) {
  const [copiedLink, setCopiedLink] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্স বাছাই ও ভর্তি সম্পর্কে জানতে চাই।"
  );

  const copyHomeLink = async () => {
    try {
      await navigator.clipboard.writeText(HOME_REF_LINK);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="rc-grain-overlay absolute inset-0 pointer-events-none opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#00f0ff]">
              Affiliate Code · {AFFILIATE_CODE}
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.05]">
              আমাদের সাথে
              <br />
              যোগাযোগ করো
            </h2>
            <p className="text-sm md:text-base text-white/60 max-w-md leading-relaxed">
              কোর্স বাছাই, পেমেন্ট বা পার্টনার লিংক নিয়ে যেকোনো প্রশ্ন থাকলে সরাসরি
              WhatsApp-এ মেসেজ করো—দ্রুত রিপ্লাই পাবে।
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 px-6 py-5 bg-white text-[#0a0a0a] rounded-2xl hover:bg-white/95 transition-all duration-200 relative overflow-hidden"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0a0a0a]/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">WhatsApp-এ মেসেজ করো</p>
                  <p className="text-xs text-[#0a0a0a]/75 mt-0.5">
                    {settings.whatsappDisplay} · তাৎক্ষণিক গাইডলাইন
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
              <span className="rc-btn-shine" />
            </a>

            <button
              type="button"
              onClick={copyHomeLink}
              className="group flex items-center justify-between gap-4 px-6 py-5 border border-white/10 rounded-2xl hover:bg-white/5 hover:border-white/25 transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-white/70">
                  {copiedLink ? (
                    <Check className="w-5 h-5 text-green-400" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-white">
                    {copiedLink
                      ? "পার্টনার লিংক কপি হয়েছে!"
                      : "অফিশিয়াল পার্টনার লিংক কপি করো"}
                  </p>
                  <p className="text-xs text-white/50 mt-0.5 truncate font-mono">
                    {HOME_REF_LINK}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-white/70 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
