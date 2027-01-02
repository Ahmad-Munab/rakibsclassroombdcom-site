"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import type { CategoryWithCourses } from "@/lib/data";
import { BOOK_BUNDLES } from "@/lib/books-data";
import {
  AFFILIATE_CODE,
  EX_STUDENT_DISCOUNT,
  ensureRefLink,
  getAffiliateInstantDiscount,
  isExStudentDiscountEligible,
} from "@/lib/affiliate-config";
import { formatBDT } from "@/lib/utils";

const SUBJECT_POSTERS = [
  {
    subject: "MATH, HIGHER MATH",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1789487843718-cropped-image.webp",
    href: "/courses?q=Math",
  },
  {
    subject: "PHYSICS",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1785677209484-cropped-image.webp",
    href: "/courses?q=Physics",
  },
  {
    subject: "CHEMISTRY",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1785677227728-cropped-image.webp",
    href: "/courses?q=Chemistry",
  },
  {
    subject: "BIOLOGY",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1785677263934-cropped-image.webp",
    href: "/courses?q=Biology",
  },
  {
    subject: "BANGLA",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1785353949408-cropped-image.webp",
    href: "/courses?q=বাংলা",
  },
  {
    subject: "ENGLISH",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1789487691136-cropped-image.webp",
    href: "/courses?q=English",
  },
  {
    subject: "ICT",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1785677329244-cropped-image.webp",
    href: "/courses?q=ICT",
  },
  {
    subject: "BGS",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1787904923112-cropped-image.webp",
    href: "/courses?q=BGS",
  },
  {
    subject: "ISLAM",
    src: "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1787904993668-cropped-image.webp",
    href: "/courses?q=ধর্ম",
  },
];

const EXPERT_FACULTY = [
  {
    name: "Kazi Rakibul Hasan",
    institution: "BUET CSE'18",
    experience: "8+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781105101-cropped-image.webp",
    youtubeUrl: "https://www.youtube.com/@Rakibs_SSC",
  },
  {
    name: "Abhi Datta Tushar",
    institution: "BUET",
    experience: "11+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1789486025697-cropped-image.webp",
    youtubeUrl: "https://www.youtube.com/@abhidattatushar156",
  },
  {
    name: "Md. Mir Jalal Sumon",
    institution: "Jagannath University",
    experience: "15+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781169575-cropped-image.webp",
  },
  {
    name: "Omar Faruq",
    institution: "University of Dhaka",
    experience: "14+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781227510-cropped-image.webp",
  },
  {
    name: "Suhaib Sinan Aohin",
    institution: "BUET CSE'22",
    experience: "4+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781396114-cropped-image.webp",
  },
  {
    name: "Sheikh Hasnat Zaman Shuvro",
    institution: "Shaheed Suhrawardy Medical College",
    experience: "10+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781349518-cropped-image.webp",
  },
  {
    name: "Sanjoy Chakraborty",
    institution: "BUET",
    experience: "16+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781376675-cropped-image.webp",
  },
  {
    name: "Md Nazmus Sakib",
    institution: "University of Dhaka",
    experience: "9+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781194514-cropped-image.webp",
  },
  {
    name: "Tanvir Rahman",
    institution: "Jahangirnagar University",
    experience: "4+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1787520725720-cropped-image.webp",
  },
  {
    name: "Nahidur Rahman Totul",
    institution: "University of Dhaka",
    experience: "1+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1787520811189-cropped-image.webp",
  },
  {
    name: "Emran Mostofa",
    institution: "BUET",
    experience: "9+ years of Teaching Experience",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1789149322915-cropped-image.webp",
  },
];

const HOME_FAQS = [
  {
    q: `Rakib's Classroom-এ ${AFFILIATE_CODE} প্রোমো কোড কীভাবে ব্যবহার করব?`,
    a: `যেকোনো কোর্সের 'ভর্তি' বাটনে ক্লিক করে Chrome/Safari ব্রাউজারে rakibsclassroom.com ওপেন করে লগইন করুন। চেকআউটে ${AFFILIATE_CODE} অটোমেটিক বসে যাবে (না বসলে 'রেফারেল / অ্যাফিলিয়েট কোড' বক্সে লিখে Apply দিন — কুপন বক্সে নয়)।`,
  },
  {
    q: "মোবাইল অ্যাপ থেকে কিনলে কি ডিসকাউন্ট ও সাপোর্ট পাব?",
    a: "অ্যাপে রেফারাল লিংক ট্র্যাক হয় না। তাই ভর্তি হওয়ার সময় অবশ্যই ব্রাউজারে আমাদের লিংকে পেমেন্ট করুন—এরপর অ্যাপে লগইন করেই সব ক্লাস করতে পারবেন।",
  },
  {
    q: "Ex-ACS / AFS স্টুডেন্ট ডিসকাউন্ট (ক্লাস ৬–১০-এ ৳১,০০০) কি এর সাথে যুক্ত হবে?",
    a: "হ্যাঁ! ক্লাস ৬–১০ এবং SSC 27-এ Ex-ACS/AFS ডিসকাউন্টের সাথে আমাদের পার্টনার কোড (RCSAVE) আলাদাভাবে যুক্ত হয়।",
  },
  {
    q: "অনলাইনে পেমেন্ট করতে না পারলে কী করব?",
    a: "কোনো চিন্তা নেই! আমাদের WhatsApp-এ নক দিন—অফিশিয়াল 'Pay for a Student' সুবিধার মাধ্যমে আমরা ১ মিনিটে আপনার নিজের অ্যাকাউন্টে কোর্স অ্যাক্টিভ করে দেব।",
  },
];

export function CourseDiscountCalculatorSection({
  categories,
}: {
  categories: CategoryWithCourses[];
}) {
  const paidCategories = useMemo(
    () => categories.filter((c) => !c.isFreeSection && c.courses.length > 0),
    [categories]
  );

  const [selectedSlug, setSelectedSlug] = useState(
    paidCategories[0]?.slug || ""
  );
  const [isExStudent, setIsExStudent] = useState(false);

  const activeCategory =
    paidCategories.find((c) => c.slug === selectedSlug) ?? paidCategories[0];

  const topCourses = (activeCategory?.courses ?? []).slice(0, 3);

  if (paidCategories.length === 0) return null;

  return (
    <section className="py-10 px-3 sm:px-4 lg:px-6">
      <div className="mx-auto max-w-[1400px] rounded-[1.75rem] md:rounded-[2rem] border border-[var(--pr-shell-border)] bg-[var(--bg-card)] p-5 sm:p-8 lg:p-10 shadow-[var(--pr-shadow)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-500 mb-3">
              <Calculator className="h-3.5 w-3.5" />
              স্মার্ট কোর্স ফাইন্ডার ও ডিসকাউন্ট ক্যালকুলেটর
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              তোমার ক্লাস বেছে নাও — সাথে সাথে আসল ছাড় দেখে নাও!
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              কোনো লুকানো চার্জ বা ফেক প্রাইস নয়—অফিশিয়াল প্রাইস, {AFFILIATE_CODE} ছাড় ও
              Ex-ACS ডিসকাউন্টের লাইভ হিসাব:
            </p>
          </div>

          {/* Ex-ACS Toggle */}
          <label className="inline-flex items-center gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-soft)] px-4 py-3 cursor-pointer select-none shrink-0">
            <input
              type="checkbox"
              checked={isExStudent}
              onChange={(e) => setIsExStudent(e.target.checked)}
              className="h-4 w-4 accent-emerald-500 cursor-pointer"
            />
            <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
              আমি Ex-ACS / AFS স্টুডেন্ট (-৳{EX_STUDENT_DISCOUNT})
            </span>
          </label>
        </div>

          {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
          {paidCategories.map((cat) => {
            const active = cat.slug === activeCategory?.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSlug(cat.slug)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? "bg-[var(--text-primary)] text-[var(--bg-page)] shadow-md"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-soft)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat.nameBn}
              </button>
            );
          })}
        </div>

        {/* Matching Top 3 Courses with Live Calculated Prices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {topCourses.map((course) => {
            const partnerOff = getAffiliateInstantDiscount(course);
            const exEligible = isExStudentDiscountEligible(course);
            const exOff = isExStudent && exEligible ? EX_STUDENT_DISCOUNT : 0;
            const finalPrice = Math.max(
              0,
              course.discountedPrice - partnerOff - exOff
            );

            return (
              <div
                key={course.id}
                className="rc-course-card rounded-[1.5rem] overflow-hidden flex flex-col justify-between"
              >
                <div>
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
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    )}
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-2.5 py-1 text-[11px] font-black text-white shadow-md">
                      <Sparkles className="h-3 w-3" />
                      {AFFILIATE_CODE}: -৳{partnerOff}
                      {exOff > 0 ? ` + Ex-ACS: -৳${exOff}` : ""}
                    </span>
                  </Link>
                  <div className="p-5 pb-0">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="block text-base font-bold text-[var(--text-primary)] hover:text-[var(--rc-orange)] line-clamp-2"
                    >
                      {course.title}
                    </Link>
                  </div>
                </div>

                <div className="p-5 pt-4 mt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-xs text-[var(--text-muted)]">
                      সম্ভাব্য প্রাইস
                    </span>
                    <div className="text-right">
                      <span className="text-xl font-black text-[var(--text-primary)] tabular-nums">
                        {formatBDT(finalPrice)}
                      </span>
                      <span className="ml-1.5 text-xs text-[var(--text-muted)] line-through">
                        {formatBDT(course.discountedPrice)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="flex-1 text-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] py-2 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--rc-blue)]"
                    >
                      বিস্তারিত
                    </Link>
                    <a
                      href={ensureRefLink(course.affiliateLink)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-green-600 py-2 text-xs font-bold text-white hover:bg-green-700"
                    >
                      <span>ভর্তি হোন</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BooksPreviewSection() {
  const featuredBooks = BOOK_BUNDLES.filter((b) => b.isFeatured).slice(0, 3);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
              <BookMarked className="h-4 w-4" />
              Official Book Store
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              SSC 27 ও HSC 28 কম্প্যাক্ট সিরিজ বইয়ের বান্ডেল
            </h2>
          </div>
          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--rc-blue)] hover:underline"
          >
            <span>সব ১৪টি বুক বান্ডেল দেখুন</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredBooks.map((book) => (
            <article
              key={book.id}
              className="rc-course-card rounded-[1.5rem] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[var(--bg-soft)] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={book.imageUrl}
                    alt={book.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-extrabold text-[#1d4ed8] shadow-sm">
                    {book.badge}
                  </span>
                </div>
                <div className="p-5 pb-0">
                  <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug">
                    {book.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                    {book.description}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <span className="text-lg font-black text-[var(--text-primary)]">
                    {formatBDT(book.discountedPrice)}
                  </span>
                  <span className="ml-1.5 text-xs text-[var(--text-muted)] line-through">
                    {formatBDT(book.originalPrice)}
                  </span>
                </div>
                <a
                  href={book.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-green-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-green-700"
                >
                  <span>অর্ডার</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeacherPanelSection() {
  const facultyRef = useRef<HTMLDivElement>(null);

  const slideFaculty = (dir: -1 | 1) => {
    if (!facultyRef.current) return;
    facultyRef.current.scrollBy({ left: dir * 560, behavior: "smooth" });
  };

  return (
    <div className="space-y-12 py-10 px-3 sm:px-5 lg:px-6">
      {/* 1. আমাদের শিক্ষকবৃন্দ — Official Subject Poster Grid */}
      <section className="mx-auto max-w-[1400px]">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            আমাদের শিক্ষকবৃন্দ
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)]">
            বিষয়ভিত্তিক দেশের সেরা BUET, DU ও মেডিকেল শিক্ষক প্যানেল
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {SUBJECT_POSTERS.map((poster) => (
            <Link
              key={poster.subject}
              href={poster.href}
              className="rc-poster-card group overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={poster.src}
                alt={poster.subject}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Meet Our Expert Faculty — Horizontal Portrait Slider */}
      <section className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              — আমাদের পরিচয়
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Meet Our Expert Faculty
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideFaculty(-1)}
              aria-label="Previous faculty"
              className="h-9 w-9 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--rc-blue)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideFaculty(1)}
              aria-label="Next faculty"
              className="h-9 w-9 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--rc-blue)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              href="/courses"
              className="ml-1 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:text-[var(--rc-blue)]"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Smooth Infinite Auto-Scrolling Marquee (pauses on hover, plus manual arrows above) */}
        <div
          ref={facultyRef}
          className="relative overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="rc-faculty-marquee gap-4 pr-4">
            {[...EXPERT_FACULTY, ...EXPERT_FACULTY].map((teacher, idx) => (
              <article
                key={`${teacher.name}-${idx}`}
                className="rc-course-card w-[220px] sm:w-[250px] shrink-0 rounded-[1.5rem] overflow-hidden flex flex-col"
              >
                <div className="aspect-[3/4] bg-[var(--bg-soft)] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={teacher.imageUrl}
                    alt={teacher.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--rc-blue)]">
                    {teacher.institution}
                  </p>
                  <h3 className="mt-1 text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-snug">
                    {teacher.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {teacher.experience}
                  </p>
                  {teacher.youtubeUrl && (
                    <a
                      href={teacher.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-red-500 hover:underline"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      <span>YouTube</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function HomeFaqSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--rc-blue)]">
            <HelpCircle className="h-4 w-4" />
            সাধারণ জিজ্ঞাসা
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            ভর্তি ও প্রোমো কোড ({AFFILIATE_CODE}) নিয়ে প্রশ্নোত্তর
          </h2>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
            >
              <summary className="cursor-pointer list-none font-bold text-[var(--text-primary)] flex items-center justify-between gap-4">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  {item.q}
                </span>
                <span className="text-[var(--text-muted)] group-open:rotate-45 transition-transform text-lg">
                  +
                </span>
              </summary>
              <p className="mt-3 pl-6 text-sm text-[var(--text-muted)] leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
