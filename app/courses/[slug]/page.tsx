import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Tag,
  Users,
} from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import {
  AFFILIATE_CODE,
  EARLY_BIRD_CODE,
  SITE_URL,
  ensureRefLink,
  getStackedPriceBreakdown,
} from "@/lib/affiliate-config";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CopyCodeGo } from "@/components/copy-code-go";
import { CourseCard } from "@/components/course-card";

export const dynamic = "force-dynamic";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

function getRichAcademicDetails(categorySlug: string, courseTitle: string) {
  if (categorySlug === "class-6-8") {
    return {
      stats: [
        "মোট ২১০+ ক্লাস (লাইভ + রেকর্ডেড)",
        "মোট ২৫০+ পরীক্ষা (ডেইলি কুইজ ও লিখিত পরীক্ষা মিলিয়ে)",
        "৯টি বিষয় — পুরো সিলেবাস, এক কোর্সেই",
      ],
      schedule: {
        start: "১৫ জানুয়ারি ২০২৭",
        end: "অক্টোবর ২০২৭ — বার্ষিক পরীক্ষার আগেই পুরো সিলেবাস শেষ করা হবে",
      },
      teachers: [
        {
          subject: "বাংলা",
          names: "তাসমিয়া আপু (ঢাকা বিশ্ববিদ্যালয়) ও আবিদা আপু (ঢাকা বিশ্ববিদ্যালয়)",
        },
        {
          subject: "ইংরেজি",
          names: "জুয়েল ভাই (ইংরেজি) ও সুমন ভাই (ইংরেজি সাহিত্যে স্নাতকোত্তর, Applied Linguistics & ELT)",
        },
        {
          subject: "গণিত",
          names: "দীপিত ভাই (বুয়েট, সিএসই), অহিন ভাই (বুয়েট, সিএসই), রাফিন ভাই (ঢাবি, সিএসই) ও রোমাইসা আপু (ঢাবি, IBA)",
        },
        {
          subject: "বিজ্ঞান",
          names: "ফারহানা আপু (ঢাবি, জেনেটিক ইঞ্জিনিয়ারিং), রাফিন ভাই (বুয়েট) ও প্রমিতি (ShSMC)",
        },
        {
          subject: "বাংলাদেশ ও বিশ্বপরিচয় (BGS)",
          names: "টিনা আপু ও রোহিত ভাইয়া (ঢাকা বিশ্ববিদ্যালয়)",
        },
        {
          subject: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
          names: "সুরাইয়া আপু ও রাফিন ভাই (বুয়েট, ICT)",
        },
      ],
      features: [
        "প্রতিদিন লাইভ ক্লাস — বেশিরভাগ সন্ধ্যায়, রুটিন অনুযায়ী; ক্লাস চলাকালেই প্রশ্ন করার সুযোগ",
        "প্রতিটি ক্লাসের প্রিমিয়াম লেকচার শিট ও ক্লাস নোট PDF",
        "ডেইলি কুইজ — প্রতিদিনের পড়া প্রতিদিন যাচাই",
        "নিয়মিত লিখিত পরীক্ষা — ওয়েবসাইটের মাধ্যমে, বার্ষিক পরীক্ষার ধাঁচে",
        "২৪/৭ AI ভাইয়া — যেকোনো সময়, যেকোনো প্রশ্নের ইনস্ট্যান্ট উত্তর",
        "লাইভ ক্লাস মিস করলে রেকর্ডিং পাওয়া যাবে ওয়েবসাইট ও অ্যাপে",
        "পরীক্ষা মিস করলে যেকোনো সময় প্র্যাকটিস করে নেওয়া যাবে",
        "অভিভাবক প্রতি দুই মাস পর পর সন্তানের অগ্রগতির SMS পাবেন; অগ্রগতি খারাপ হলে কল দিয়ে জানানো হবে",
      ],
      intro: `${courseTitle} সাজানো হয়েছে বছরের প্রথম দিন থেকে শেষ দিন পর্যন্ত প্রতিটি অধ্যায় ধরে ধরে পড়ানোর জন্য—যাতে ক্লাসের পড়া ক্লাসেই শেষ হয় আর অর্ধবার্ষিক ও বার্ষিক পরীক্ষার আগে কোনো টপিক বাকি না থাকে।`,
    };
  }

  if (categorySlug === "class-9" || categorySlug === "class-10") {
    return {
      stats: [
        "মোট ৩০০+ লাইভ ও রেকর্ডেড একাডেমিক ক্লাস",
        "অধ্যায়ভিত্তিক ডেইলি কুইজ, CQ ও MCQ লিখিত পরীক্ষা",
        "বোর্ড বইয়ের ১০০% কনসেপ্ট + টেস্ট পেপার সলভ",
      ],
      schedule: {
        start: "চলমান একাডেমিক সেশন ২০২৭",
        end: "বার্ষিক / প্রি-টেস্ট পরীক্ষার আগেই সম্পূর্ণ সিলেবাস শেষ + রিভিশন",
      },
      teachers: [
        {
          subject: "গণিত ও উচ্চতর গণিত",
          names: "রাকিব ভাইয়া (বুয়েট, CSE), অহিন ভাইয়া (বুয়েট, CSE) ও অভি দাদা (বুয়েট, ME)",
        },
        {
          subject: "পদার্থবিজ্ঞান",
          names: "রাকিব ভাইয়া (বুয়েট, CSE) ও অহিন ভাইয়া (বুয়েট, CSE)",
        },
        {
          subject: "রসায়ন",
          names: "সঞ্জয় দাদা (বুয়েট, ME) ও সাকিব ভাইয়া (ঢাবি, Chemistry)",
        },
        {
          subject: "জীববিজ্ঞান",
          names: "শুভ্র ভাইয়া (শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ)",
        },
        {
          subject: "ইংরেজি, বাংলা ও ICT",
          names: "ওমর ফারুক (ঢাবি), সুমন ভাইয়া (জবি) ও এক্সপার্ট প্যানেল",
        },
      ],
      features: [
        "রুটিন অনুযায়ী ডেইলি লাইভ ক্লাস ও ইনস্ট্যান্ট ডাউট সলভিং",
        "প্রতিটি অধ্যায়ের কালারফুল লেকচার শিট ও বোর্ড স্ট্যান্ডার্ড নোট",
        "অধ্যায়ভিত্তিক ডেইলি কুইজ ও CQ + MCQ মূল্যায়ন পরীক্ষা",
        "২৪/৭ AI স্টাডি পার্টনার — যেকোনো সময় প্রশ্নের সমাধান",
        "লাইভ ক্লাস মিস করলে আনলিমিটেড রেকর্ডেড আর্কাইভ (ওয়েব ও অ্যাপ)",
        "অভিভাবকদের জন্য নিয়মিত প্রগ্রেস রিপোর্ট ও পারফরম্যান্স ট্র্যাকিং",
      ],
      intro: `${courseTitle} তৈরি করা হয়েছে মাধ্যমিকের মূল ভিত্তি শক্ত করার জন্য—যাতে নবম-দশম শ্রেণির বোর্ড প্রস্তুতি ও ভবিষ্যৎ SSC বোর্ড পরীক্ষায় A+ নিশ্চিত হয়।`,
    };
  }

  if (categorySlug === "ssc-27") {
    return {
      stats: [
        "১২০+ হাই-ইম্প্যাক্ট মাস্টার ক্লাস (ফুল সিলেবাস কাভারেজ)",
        "বোর্ড স্ট্যান্ডার্ড মডেল টেস্ট, ডেইলি কুইজ ও CQ সলভ",
        "অপশনাল ৬টি কম্প্যাক্ট সিরিজ প্রিন্টেড বুক প্যাকেজ",
      ],
      schedule: {
        start: "SSC 27 ডেডিকেটেড মাস্টার ব্যাচ (চলমান)",
        end: "SSC 2027 বোর্ড পরীক্ষা পর্যন্ত সম্পূর্ণ অ্যাক্সেস ও ফাইনাল মডেল টেস্ট",
      },
      teachers: [
        {
          subject: "ম্যাথ ও হায়ার ম্যাথ",
          names: "কাজী রাকিবুল হাসান (BUET CSE), অভি দত্ত তুষার (BUET) ও অহিন (BUET CSE)",
        },
        {
          subject: "ফিজিক্স ও কেমিস্ট্রি",
          names: "সঞ্জয় চক্রবর্তী (BUET), সাকিব ভাইয়া (DU) ও রাকিব ভাইয়া (BUET)",
        },
        {
          subject: "বায়োলজি ও EBI",
          names: "শুভ্র ভাইয়া (ShSMC), ওমর ফারুক (DU) ও মীর জালাল সুমন (JnU)",
        },
      ],
      features: [
        "১ কোর্সেই SSC 27-এর শতভাগ বোর্ড প্রস্তুতি ও টেস্ট পেপার অ্যানালাইসিস",
        "প্রতিটি অধ্যায়ের টাইপভিত্তিক CQ + MCQ সাজেশন ও লেকচার শিট",
        "নিয়মিত লাইভ এক্সাম, লিডারবোর্ড ও দুর্বল অধ্যায়ের রিভিশন গাইড",
        "২৪/৭ AI ভাইয়া ও ডেডিকেটেড ডাউট সলভিং কমিউনিটি",
        "লাইভ মিস করলে ওয়েবসাইট ও অ্যাপে সব রেকর্ডেড ক্লাস",
      ],
      intro: `${courseTitle} হলো SSC 27 ব্যাচের সবচেয়ে জনপ্রিয় অল-ইন-ওয়ান ফাইনাল প্রস্তুতি প্রোগ্রাম—যেখানে জিরো থেকে এডভান্স লেভেলে পুরো সিলেবাস গুছিয়ে শেষ করানো হয়।`,
    };
  }

  return {
    stats: [
      "HSC 28 একাডেমিক ফুল সিলেবাস (সাইকেলভিত্তিক গোছানো ক্লাস)",
      "বোর্ড + এডমিশন ফাউন্ডেশন লেকচার শিট ও প্র্যাকটিস শিট",
      "অধ্যায়ভিত্তিক MCQ ও লিখিত মূল্যায়ন পরীক্ষা",
    ],
    schedule: {
      start: "HSC 28 একাডেমিক সেশন (চলমান)",
      end: "HSC 2028 বোর্ড পরীক্ষা পর্যন্ত সব রেকর্ডেড ক্লাস ও নোটের সম্পূর্ণ অ্যাক্সেস",
    },
    teachers: [
      {
        subject: "Physics & Higher Math",
        names: "অপূর্ব অপু (BUET), মাশরুর হোসাইন (BUET), অভি দত্ত তুষার (BUET) ও রাকিব ভাইয়া (BUET)",
      },
      {
        subject: "Chemistry & Biology",
        names: "সঞ্জয় দাদা (BUET) / পাহলভী ও হিমেল ভাইয়া এবং ACS এক্সপার্ট বায়োলজি প্যানেল",
      },
      {
        subject: "Bangla, English & ICT",
        names: "আবিদা আপু (DU), ওমর ফারুক (DU) ও ACS EBI টিম",
      },
    ],
    features: [
      "প্রতিটি অধ্যায়ের বেসিক থেকে এডভান্স ও এডমিশন-লিঙ্কড কনসেপ্ট ক্লাস",
      "অধ্যায়ভিত্তিক লেকচার শিট, প্র্যাকটিস প্রবলেম ও ফর্মুলা বুক",
      "নিয়মিত কুইজ, সাইকেল এক্সাম ও ইনস্ট্যান্ট রেজাল্ট অ্যানালাইসিস",
      "লাইভ ক্লাস মিস করলে ওয়েবসাইট ও Android অ্যাপে রেকর্ডিং",
      "বইসহ (Course + Books) প্যাকেজে সারাদেশে হোম ডেলিভারি সুবিধা",
    ],
    intro: `${courseTitle} তৈরি করা হয়েছে HSC 28 শিক্ষার্থীদের কলেজ লাইফের শুরু থেকেই বোর্ড ও বুয়েট/মেডিকেল/ঢাবি এডমিশনের শক্ত ভিত্তি গড়ে তোলার জন্য।`,
  };
}

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getStorefrontData();
  const course = data.allCourses.find((c) => c.slug === slug);

  if (!course) {
    return { title: "কোর্স পাওয়া যায়নি" };
  }

  const pricing = getStackedPriceBreakdown(course);
  const priceText =
    course.discountedPrice > 0
      ? `সর্বনিম্ন ${formatBDT(pricing.lowestEffectivePrice)} (৳${pricing.totalExtraSavings.toLocaleString("en-US")} পর্যন্ত ছাড় — কোড: ${AFFILIATE_CODE})`
      : "সম্পূর্ণ ফ্রি কোর্স";

  return {
    title: `${course.title} — কুপন কোড (${AFFILIATE_CODE}), সিলেবাস ও ভর্তি গাইড`,
    description: `${course.title} — ${priceText}। ক্লাস সংখ্যা, টিচার প্যানেল, সময়সূচি, EARLYBIRD + Ex-Student ছাড় ও সরাসরি ব্রাউজার ভর্তি লিংক।`,
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
    openGraph: {
      title: `${course.title} | ${priceText}`,
      description:
        course.shortDescription ||
        `${course.title} — Rakib's Classroom × ACS অফিশিয়াল পার্টনার (${AFFILIATE_CODE})।`,
      images: course.thumbnailUrl ? [{ url: course.thumbnailUrl }] : undefined,
    },
  };
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { slug } = await params;
  const data = await getStorefrontData();
  const course = data.allCourses.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const category = data.categories.find((c) => c.id === course.categoryId);
  const relatedCourses = data.allCourses
    .filter((c) => c.categoryId === course.categoryId && c.id !== course.id)
    .slice(0, 3);

  const isFree = course.discountedPrice <= 0;
  const pricing = getStackedPriceBreakdown(course);
  const rich = getRichAcademicDetails(category?.slug || "", course.title);

  const buyUrl = ensureRefLink(course.affiliateLink);
  const waHref = buildWhatsAppUrl(
    data.settings.whatsappNumber,
    course.whatsappMessage?.trim() ||
      `আসসালামু আলাইকুম! আমি "${course.title}" কোর্সে সর্বোচ্চ ডিসকাউন্টে (${AFFILIATE_CODE}) ভর্তি হতে চাই।`
  );

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDescription || rich.intro,
    provider: {
      "@type": "Organization",
      name: "Rakib's Classroom × ACS",
      sameAs: "https://rakibsclassroom.com",
    },
    offers: {
      "@type": "Offer",
      price: pricing.lowestEffectivePrice,
      priceCurrency: "BDT",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/courses/${course.slug}`,
    },
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 font-semibold text-[var(--rc-blue)] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              সকল কোর্স
            </Link>
            <span>/</span>
            {category && (
              <>
                <Link
                  href={`/courses?category=${category.slug}`}
                  className="hover:text-[var(--text-primary)]"
                >
                  {category.nameBn}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-[var(--text-primary)] font-semibold line-clamp-1">
              {course.title}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-8 items-start">
            {/* Left Column (Below Checkout Card on Mobile, Left on Desktop) */}
            <div className="order-2 lg:order-1 space-y-6">
              {/* Top Summary Card */}
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  {category && (
                    <span className="rounded-full bg-[var(--pr-price-bg)] px-3 py-1 text-xs font-bold text-[var(--pr-price-text)]">
                      {category.nameBn}
                    </span>
                  )}
                  {course.badge && (
                    <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-600 [html[data-theme='dark']_&]:text-amber-300">
                      {course.badge}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] leading-tight">
                  {course.title}
                </h1>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {course.shortDescription || rich.intro}
                </p>
              </div>

              {/* Detailed Academic Breakdown Card (Matches rakibsclassroom.com depth) */}
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-sm space-y-8">
                {/* Intro Paragraph */}
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {rich.intro}
                </p>

                {/* সংখ্যায় কোর্সটি */}
                <div>
                  <h2 className="text-lg font-extrabold text-[var(--text-primary)] flex items-center gap-2 mb-3">
                    <BookOpen className="h-5 w-5 text-[var(--rc-blue)]" />
                    সংখ্যায় কোর্সটি
                  </h2>
                  <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                    {rich.stats.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 font-semibold">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--rc-blue)] shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* যারা পড়াবেন — দেশসেরা টিচার প্যানেল */}
                <div>
                  <h2 className="text-lg font-extrabold text-[var(--text-primary)] flex items-center gap-2 mb-3">
                    <Users className="h-5 w-5 text-[var(--rc-blue)]" />
                    যারা পড়াবেন — দেশসেরা টিচার প্যানেল
                  </h2>
                  <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {rich.teachers.map((t) => (
                      <p key={t.subject}>
                        <strong className="text-[var(--text-primary)]">
                          {t.subject}:
                        </strong>{" "}
                        {t.names}।
                      </p>
                    ))}
                  </div>
                </div>

                {/* কোর্সে যা যা থাকছে */}
                <div>
                  <h2 className="text-lg font-extrabold text-[var(--text-primary)] flex items-center gap-2 mb-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    কোর্সে যা যা থাকছে
                  </h2>
                  <ul className="space-y-2.5">
                    {rich.features.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* সময়সূচি */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] p-5 space-y-2">
                  <h2 className="text-base font-extrabold text-[var(--text-primary)] flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[var(--rc-blue)]" />
                    সময়সূচি
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">ক্লাস শুরু:</strong>{" "}
                    {rich.schedule.start}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">কোর্স শেষ:</strong>{" "}
                    {rich.schedule.end}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (Top on Mobile for instant conversion, Sticky Right on Desktop) */}
            <aside className="order-1 lg:order-2 lg:sticky lg:top-24 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] overflow-hidden shadow-xl">
              {/* Course Thumbnail */}
              <div className="aspect-video bg-[var(--bg-soft)] overflow-hidden">
                {course.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={course.thumbnailUrl}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                    <GraduationCap className="h-10 w-10 text-[var(--text-muted)]" />
                  </div>
                )}
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 [html[data-theme='dark']_&]:text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                    Official Partner Checkout ({AFFILIATE_CODE})
                  </span>

                  {isFree ? (
                    <p className="mt-2 text-3xl font-black text-green-500">
                      সম্পূর্ণ ফ্রি!
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2.5">
                      {/* Package Selector Visual */}
                      <div className="rounded-2xl border-2 border-amber-400/60 bg-amber-400/5 p-3.5 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-[var(--text-primary)]">
                            Course Only (সর্বোচ্চ ছাড়সহ)
                          </p>
                          <p className="text-[11px] text-[var(--text-muted)]">
                            অফিশিয়াল {formatBDT(pricing.officialPrice)} →
                          </p>
                        </div>
                        <span className="text-2xl font-black text-[var(--text-primary)] tabular-nums">
                          {formatBDT(pricing.lowestEffectivePrice)}
                        </span>
                      </div>

                      {/* Transparent Stacked Savings Breakdown */}
                      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/8 p-3.5 space-y-1.5 text-xs">
                        {pricing.earlyBirdDiscount > 0 && (
                          <div className="flex items-center justify-between text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300 font-semibold">
                            <span className="inline-flex items-center gap-1">
                              <Tag className="h-3.5 w-3.5" />
                              আর্লি বার্ড কুপন ({EARLY_BIRD_CODE})
                            </span>
                            <span>-৳{pricing.earlyBirdDiscount.toLocaleString("en-US")}</span>
                          </div>
                        )}
                        {pricing.exStudentDiscount > 0 && (
                          <div className="flex items-center justify-between text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300 font-semibold">
                            <span>পুরাতন শিক্ষার্থী (Ex-ACS / AFS) ছাড়</span>
                            <span>-৳{pricing.exStudentDiscount.toLocaleString("en-US")}</span>
                          </div>
                        )}
                        {pricing.partnerDiscount > 0 && (
                          <div className="flex items-center justify-between text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300 font-semibold">
                            <span className="inline-flex items-center gap-1">
                              <Sparkles className="h-3.5 w-3.5" />
                              পার্টনার কোড ({AFFILIATE_CODE})
                            </span>
                            <span>-৳{pricing.partnerDiscount} পর্যন্ত</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* কিস্তি (Installment) সুবিধা — ৫০% + ৫০% */}
                {!isFree && course.discountedPrice >= 5000 && (
                  <div className="rounded-2xl border border-blue-500/25 bg-blue-500/8 p-4 space-y-1">
                    <p className="text-xs font-extrabold text-[var(--rc-blue)]">
                      কিস্তিতে ভর্তি সুবিধা (Installment Available)
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                      একসাথে পুরো ফি দিতে না পারলে প্রথমে <strong>৫০%</strong> এবং বাকি{" "}
                      <strong>৫০% পরবর্তী ৩০ দিনের মধ্যে</strong> পরিশোধ করেও ভর্তি হওয়ার
                      সুযোগ রয়েছে। কিস্তিতে ভর্তি হতে নিচের WhatsApp বাটনে নক দিন!
                    </p>
                  </div>
                )}

                <CopyCodeGo
                  href={buyUrl}
                  size="md"
                  label={
                    isFree
                      ? "ফ্রি কোর্সে জয়েন করুন"
                      : `${AFFILIATE_CODE} কপি করে ব্রাউজারে ভর্তি হোন`
                  }
                />

                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-[#052e16] hover:opacity-90 transition"
                  >
                    <MessageCircle className="h-4 w-4 fill-current" />
                    WhatsApp-এ হেল্প / Assisted ভর্তি নিন
                  </a>
                  <Link
                    href="/how-to-enroll"
                    className="block text-center text-xs font-semibold text-[var(--rc-blue)] hover:underline"
                  >
                    কীভাবে EARLYBIRD + Ex-Student + RCSAVE একসাথে পাবেন? →
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Courses */}
          {relatedCourses.length > 0 && (
            <section className="mt-16">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                  একই ক্যাটাগরির আরও কোর্সসমূহ
                </h2>
                <Link
                  href={`/courses?category=${category?.slug || ""}`}
                  className="text-xs font-bold text-[var(--rc-blue)] hover:underline"
                >
                  সব দেখুন →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedCourses.map((rel) => (
                  <CourseCard
                    key={rel.id}
                    course={rel}
                    whatsappNumber={data.settings.whatsappNumber}
                    categoryName={category?.nameBn}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer
        settings={data.settings}
        categories={data.categories}
        featuredCourses={data.featuredCourses}
      />
      <FloatingWhatsapp whatsappNumber={data.settings.whatsappNumber} />
    </div>
  );
}
