"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Home,
  MessageCircle,
  Sparkles,
  Star,
  Tag,
  Wand2,
  X,
} from "lucide-react";
import type { Course } from "@/db/schema";
import {
  AFFILIATE_CODE,
  getStackedPriceBreakdown,
} from "@/lib/affiliate-config";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";

const CLASS_OPTIONS = [
  { id: "class-6-8", label: "ক্লাস ৬–৮" },
  { id: "class-9", label: "ক্লাস ৯" },
  { id: "class-10", label: "ক্লাস ১০" },
  { id: "ssc-27", label: "SSC 27" },
  { id: "hsc-28", label: "HSC 28" },
] as const;

const GOAL_OPTIONS = [
  { id: "all", label: "সব সেরা বান্ডেল" },
  { id: "science", label: "বিজ্ঞান (Science)" },
  { id: "arts", label: "মানবিক (Arts)" },
  { id: "commerce", label: "ব্যবসায় শিক্ষা" },
] as const;

export function SmartCourseWizard({
  allCourses,
  categoryMap,
  whatsappNumber,
}: {
  allCourses: Course[];
  categoryMap: Record<number, string>;
  whatsappNumber: string;
}) {
  const [selectedClass, setSelectedClass] = useState<string>("ssc-27");
  const [selectedGoal, setSelectedGoal] = useState<string>("all");

  const recommendations = useMemo(() => {
    const byClass = allCourses.filter(
      (c) => categoryMap[c.categoryId] === selectedClass && c.discountedPrice > 0
    );

    const filtered =
      selectedGoal === "all"
        ? byClass
        : byClass.filter((c) => {
            const hay = `${c.title} ${c.slug} ${c.shortDescription}`.toLowerCase();
            if (selectedGoal === "science") {
              return (
                hay.includes("science") ||
                hay.includes("pcm") ||
                hay.includes("phy") ||
                hay.includes("chem") ||
                hay.includes("bio") ||
                hay.includes("math") ||
                hay.includes("smc27") && !hay.includes("arts")
              );
            }
            if (selectedGoal === "arts") {
              return hay.includes("arts") || hay.includes("মানবিক");
            }
            if (selectedGoal === "commerce") {
              return hay.includes("commerce") || hay.includes("ব্যবসায়") || hay.includes("ব্যবসায়");
            }
            return true;
          });

    const pool = [...(filtered.length > 0 ? filtered : byClass)].sort(
      (a, b) => (b.discountedPrice || 0) - (a.discountedPrice || 0)
    );
    return pool.slice(0, 3);
  }, [allCourses, categoryMap, selectedClass, selectedGoal]);

  return (
    <section className="py-10 px-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px] rounded-[2rem] border border-[var(--border-subtle)] bg-gradient-to-br from-[#f8faff] via-[var(--bg-card)] to-[#f0fdf4] p-5 sm:p-8 lg:p-10 shadow-md [html[data-theme='dark']_&]:from-[#0f172a] [html[data-theme='dark']_&]:via-[#11141c] [html[data-theme='dark']_&]:to-[#062e24]/40">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1d4ed8]/12 border border-[#1d4ed8]/25 px-3 py-1 text-xs font-extrabold text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-400 mb-2">
              <Wand2 className="h-3.5 w-3.5" />
              ১০ সেকেন্ডে স্মার্ট কোর্স ফাইন্ডার
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              কোন কোর্স নিবে কনফিউজড? ক্লাস ও বিভাগ সিলেক্ট করো!
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
              মেইন ওয়েবসাইটে ৯৬টি কোর্সের ভিড়ে না হারিয়ে সাথে সাথে তোমার জন্য সেরা ৩টি কোর্স,
              সর্বোচ্চ ছাড় এবং ৫০% কিস্তির হিসাব দেখে নাও:
            </p>
          </div>
        </div>

        {/* 2-Step Interactive Pill Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
            <p className="text-[11px] font-black uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
              ধাপ ১ — তোমার ক্লাস / ব্যাচ
            </p>
            <div className="flex overflow-x-auto rc-no-scrollbar sm:flex-wrap gap-2">
              {CLASS_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedClass(opt.id)}
                  className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                    selectedClass === opt.id
                      ? "bg-[#1d4ed8] text-white shadow-md shadow-blue-600/20"
                      : "bg-[var(--bg-soft)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
            <p className="text-[11px] font-black uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
              ধাপ ২ — বিভাগ / পছন্দ
            </p>
            <div className="flex overflow-x-auto rc-no-scrollbar sm:flex-wrap gap-2">
              {GOAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedGoal(opt.id)}
                  className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                    selectedGoal === opt.id
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                      : "bg-[var(--bg-soft)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Instant Smart Results — With Real Course Thumbnails & Rotating Beam on #1 Pick */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendations.map((course, idx) => {
            const pricing = getStackedPriceBreakdown(course);
            const halfInstallment = Math.round(pricing.lowestEffectivePrice / 2);
            const waHref = buildWhatsAppUrl(
              whatsappNumber,
              `আসসালামু আলাইকুম! আমি "${course.title}" কোর্সটিতে সর্বোচ্চ ছাড়ে (${AFFILIATE_CODE}) অথবা কিস্তিতে ভর্তি হতে চাই।`
            );

            const cardContent = (
              <div className="relative z-10 h-full rounded-[calc(1.5rem-2px)] bg-[var(--bg-card)] overflow-hidden flex flex-col justify-between">
                <div>
                  {/* Real Course Thumbnail Banner */}
                  <Link
                    href={`/courses/${course.slug}`}
                    className="relative block aspect-video bg-[var(--bg-soft)] overflow-hidden group"
                  >
                    {course.thumbnailUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={course.thumbnailUrl}
                        alt={course.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    )}
                    <span
                      className={`absolute top-2.5 left-2.5 rounded-full px-3 py-1 text-[10px] font-black shadow-md ${
                        idx === 0
                          ? "bg-amber-400 text-black"
                          : "bg-[#0f172a]/85 text-white backdrop-blur-md"
                      }`}
                    >
                      {idx === 0 ? "★ সেরা পছন্দ" : `Top Pick #${idx + 1}`}
                    </span>
                    {pricing.totalExtraSavings > 0 && (
                      <span className="absolute bottom-2.5 left-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1 text-xs font-black text-white shadow-lg">
                        🔥 ৳{pricing.totalExtraSavings.toLocaleString("en-US")} ছাড়!
                      </span>
                    )}
                  </Link>

                  <div className="p-5 pb-0">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="block text-base font-extrabold text-[var(--text-primary)] hover:text-[#1d4ed8] leading-snug line-clamp-2"
                    >
                      {course.title}
                    </Link>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-[var(--text-primary)] tabular-nums">
                        {formatBDT(pricing.lowestEffectivePrice)}
                      </span>
                      {pricing.officialPrice > pricing.lowestEffectivePrice && (
                        <span className="text-xs text-[var(--text-muted)] line-through">
                          {formatBDT(pricing.officialPrice)}
                        </span>
                      )}
                    </div>

                    {course.discountedPrice >= 3000 && (
                      <p className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-blue-500/10 px-2.5 py-1 text-[11px] font-extrabold text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-400">
                        কিস্তিতে মাত্র {formatBDT(halfInstallment)} দিয়ে শুরু!
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center gap-2">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-2.5 text-xs font-extrabold text-white shadow-md shadow-emerald-600/20 hover:opacity-95 transition"
                  >
                    <span>বিস্তারিত ও অফার</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp help"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#128c7e] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-white transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );

            return idx === 0 ? (
              <div
                key={course.id}
                className="rc-beam-wrap-gold rounded-[1.5rem] shadow-xl shadow-amber-500/15 transition-transform duration-300 hover:-translate-y-1.5"
              >
                {cardContent}
              </div>
            ) : (
              <div
                key={course.id}
                className="rc-course-card rounded-[1.5rem] overflow-hidden"
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyPartnerComparison({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const rows = [
    {
      feature: "সর্বোচ্চ কুপন স্ট্যাকিং (EARLYBIRD + Ex-ACS + RCSAVE)",
      direct: "নিজে খুঁজতে গিয়ে অনেক সময় মিস হয়",
      partner: "এক ক্লিকে অটো-অ্যাপ্লাই + ধাপে ধাপে গাইড",
    },
    {
      feature: "৫০% + ৫০% সহজ কিস্তি ও Assisted ভর্তি সাপোর্ট",
      direct: "অনলাইন পেমেন্টে আটকে গেলে সমাধান পেতে দেরি",
      partner: "WhatsApp-এ ১ মিনিটেই আমাদের মাধ্যমে ভর্তি",
    },
    {
      feature: "অ্যাপে কিনে ডিসকাউন্ট মিস হওয়া থেকে সুরক্ষা",
      direct: "অনেকেই অ্যাপে কিনে কোড ছাড় মিস করে",
      partner: "সঠিক ব্রাউজার চেকআউট ওয়ার্নিং ও লাইভ হেল্প",
    },
    {
      feature: "HSC 28 সঞ্জয় দাদা vs পাহলভী-হিমেল এক্সক্লুসিভ লিংক",
      direct: "পাহলভী-হিমেল বান্ডেল সাধারণত হোমে থাকে না",
      partner: "সব এক্সক্লুসিভ বান্ডেল ও টিচার তুলনা এক জায়গায়",
    },
  ];

  const waHref = buildWhatsAppUrl(
    whatsappNumber,
    `আসসালামু আলাইকুম! আমি Rakib's Classroom BD (${AFFILIATE_CODE}) থেকে সর্বোচ্চ ছাড়ে ভর্তি হতে চাই।`
  );

  return (
    <section className="py-10 px-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px] rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-8 lg:p-10 shadow-sm">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-extrabold text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300 mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            কেন আমাদের পোর্টাল ১০ গুণ বেশি সহজ?
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            সরাসরি ভর্তি বনাম Rakib&apos;s Classroom BD ({AFFILIATE_CODE})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-subtle)]">
                <th className="py-3.5 px-4 font-extrabold text-[var(--text-primary)]">
                  সুবিধাসমূহ
                </th>
                <th className="py-3.5 px-4 font-bold text-[var(--text-muted)]">
                  সাধারণ ভর্তি
                </th>
                <th className="py-3.5 px-4 font-extrabold text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300 bg-emerald-500/10 rounded-t-2xl">
                  আমাদের পার্টনার পোর্টাল ({AFFILIATE_CODE})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {rows.map((r) => (
                <tr key={r.feature}>
                  <td className="py-4 px-4 font-bold text-[var(--text-primary)]">
                    {r.feature}
                  </td>
                  <td className="py-4 px-4 text-[var(--text-muted)]">
                    <span className="inline-flex items-start gap-1.5">
                      <X className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{r.direct}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-[var(--text-primary)] bg-emerald-500/[0.06]">
                    <span className="inline-flex items-start gap-1.5">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{r.partner}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-center">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#052e16] shadow-md hover:opacity-95 transition"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            সরাসরি WhatsApp-এ ফ্রি ভর্তি গাইডলাইন নিন
          </a>
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    name: "তানভীর আহমেদ",
    batch: "SSC 27 Master Course",
    text: "RCSAVE কোড আর Ex-Student ছাড় একসাথে পেয়ে গেছি! ব্রাউজারে কীভাবে পেমেন্ট করতে হবে ভাইয়া ১ মিনিটে WhatsApp-এ বুঝিয়ে দিয়েছে।",
  },
  {
    name: "ফারহানা আক্তার (অভিভাবক)",
    batch: "ক্লাস ৮ একাডেমিক কোর্স ২০২৭",
    text: "একসাথে পুরো ফি দেওয়া কঠিন ছিল—এখান থেকে ৫০% কিস্তির গাইড পেয়ে মেয়েকে সহজেই ভর্তি করিয়ে দিলাম। সার্ভিস দারুণ!",
  },
  {
    name: "মাহমুদুল হাসান",
    batch: "HSC 28 PCMB + EBI Full",
    text: "সঞ্জয় দাদা নাকি পাহলভী-হিমেল ভাইয়ার কেমিস্ট্রি নেব বুঝছিলাম না। এখানের তুলনা দেখে একদম ক্লিয়ার হয়ে ভর্তি হয়েছি।",
  },
];

export function VerifiedReviewsSection() {
  return (
    <section className="py-10 px-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-extrabold text-amber-600 [html[data-theme='dark']_&]:text-amber-300 mb-2">
            <Star className="h-3.5 w-3.5 fill-current" />
            শিক্ষার্থী ও অভিভাবকদের রিভিউ
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            আমাদের মাধ্যমে ভর্তি হয়ে শিক্ষার্থীরা যা বলছে
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((rev) => (
            <article
              key={rev.name}
              className="rc-course-card rounded-[1.5rem] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-0.5 text-amber-400 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-[var(--text-primary)]">
                    {rev.name}
                  </p>
                  <p className="text-[11px] font-semibold text-[var(--rc-blue)]">
                    {rev.batch}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 [html[data-theme='dark']_&]:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MobileAppBottomBar({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const pathname = usePathname();
  const waHref = buildWhatsAppUrl(
    whatsappNumber,
    `আসসালামু আলাইকুম! আমি ${AFFILIATE_CODE} কোডে Rakib's Classroom কোর্সে ভর্তি হতে চাই।`
  );

  const items = [
    { href: "/", label: "হোম", icon: Home },
    { href: "/courses", label: "কোর্স", icon: BookOpen },
    { href: "/books", label: "বই", icon: BookMarked },
    { href: "/promo-code", label: "প্রোমো", icon: Tag },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-[var(--border-subtle)] bg-[var(--rc-nav-scrolled)]/95 backdrop-blur-xl px-2 py-1.5 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]"
    >
      <div className="grid grid-cols-5 items-center gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold transition ${
                active
                  ? "text-[#1d4ed8] bg-blue-500/10 [html[data-theme='dark']_&]:text-sky-400"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-extrabold text-[#128c7e] bg-[#25D366]/15"
        >
          <MessageCircle className="h-4 w-4 mb-0.5" />
          <span>হেল্প</span>
        </a>
      </div>
    </nav>
  );
}
