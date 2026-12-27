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

function getRichAcademicDetails(
  categorySlug: string,
  courseTitle: string,
  courseSlug: string,
  instructorName: string,
  highlights: string
) {
  const hay = `${courseTitle} ${courseSlug}`.toLowerCase();
  const parsedHighlights = highlights
    ? highlights
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  // 1. HSC 28 — Subject-specific tailored breakdowns
  if (categorySlug === "hsc-28" || hay.includes("hsc-28") || hay.includes("hsc 28")) {
    if (hay.includes("pcmb")) {
      return {
        booksAddonPrice: 6000,
        stats: [
          "HSC 28-এর সব ২৬–২৭টি একাডেমিক সাইকেল এক বান্ডেলে (১ম + ২য় পত্র)",
          "Physics, Chemistry, Higher Math, Biology + EBI ফুল সিলেবাস কাভারেজ",
          "ফেসবুক প্রাইভেট গ্রুপ + ওয়েব অ্যাপে লাইভ ও আনলিমিটেড রেকর্ডেড ক্লাস",
        ],
        schedule: {
          start: "HSC 28 ফুল একাডেমিক সেশন (চলমান)",
          end: "HSC 2028 বোর্ড ও এডমিশন টেস্ট শেষ না হওয়া পর্যন্ত সব ক্লাস রেকর্ডেড থাকবে",
        },
        teachers: [
          { subject: "Physics", names: "অপূর্ব অপু (BUET) ও এম মাশরুর হোসাইন (BUET)" },
          { subject: "Higher Math", names: "অভি দত্ত তুষার (BUET) ও কাজী রাকিবুল হাসান (BUET CSE)" },
          { subject: "Chemistry", names: "সঞ্জয় দাদা (BUET) / পাহলভী ও হিমেল ভাইয়া" },
          { subject: "Biology & EBI", names: "ACS এক্সপার্ট বায়োলজি ও বাংলা-ইংরেজি-ICT প্যানেল" },
        ],
        features: [
          "প্রতিটি সাইকেলের বেসিক থেকে এডভান্স ও এডমিশন-লিঙ্কড কনসেপ্ট ক্লাস",
          "ফেসবুক প্রাইভেট গ্রুপ এবং ওয়েব অ্যাপে একসাথে লাইভ + সিরিয়াল অনুযায়ী রেকর্ডিং",
          "প্রতিটি অধ্যায়ের লেকচার শিট, প্র্যাকটিস প্রবলেম ও ফর্মুলা নোট",
          "প্রতি সপ্তাহে প্রবলেম সলভিং ক্লাস ও অধ্যায়ভিত্তিক পরীক্ষা",
          "HSC ও Admission টেস্ট শেষ হওয়া পর্যন্ত পুরো আর্কাইভ অ্যাক্সেস",
        ],
        intro: `${courseTitle} হলো HSC 28 বিজ্ঞান বিভাগের পূর্ণাঙ্গ অল-ইন-ওয়ান প্যাকেজ—এক বান্ডেলেই বোর্ড ও বুয়েট/মেডিকেল/ঢাবি এডমিশনের শক্ত ভিত্তি তৈরি হবে।`,
      };
    }

    if (hay.includes("bio") || hay.includes("জীববিজ্ঞান")) {
      return {
        booksAddonPrice: 1700,
        stats: [
          "HSC 28 বায়োলজি একাডেমিক কোর্সের সব সাইকেলের অধ্যায় একসাথে",
          "Botany (১ম পত্র) + Zoology (২য় পত্র) ফুল সিলেবাস + মেডিকেল এডমিশন টেকনিক",
          "প্রতি সপ্তাহে প্রবলেম সলভিং ক্লাস ও অধ্যায়ভিত্তিক পর্যাপ্ত পরীক্ষা",
        ],
        schedule: {
          start: "HSC 28 Biology Academic Session (চলমান)",
          end: "তোমাদের HSC পরীক্ষা এবং Admission টেস্ট শেষ না হওয়া পর্যন্ত সবগুলো ক্লাস রেকর্ডেড থাকবে",
        },
        teachers: [
          {
            subject: "HSC Biology",
            names: instructorName || "ACS এক্সপার্ট মেডিকেল ও বায়োলজি টিচার প্যানেল",
          },
        ],
        features: [
          "HSC 28 ব্যাচের বায়োলজি একাডেমিক কোর্সের Total Combo-এর সকল সাইকেলের অধ্যায়গুলো একসাথে ক্লাস করানো হবে",
          "ক্লাসগুলো একসাথে ফেসবুক প্রাইভেট গ্রুপে এবং ওয়েব অ্যাপে লাইভ হবে; সিরিয়াল ওয়াইজ রেকর্ডেড ভিডিও থাকবে",
          "একদম বেসিক থেকে শুরু করে প্রতিটি চ্যাপ্টারের সকল প্রয়োজনীয় টপিক ও এডমিশনের গুরুত্বপূর্ণ টেকনিক কভার করা হবে",
          "তোমাদের পার্সোনাল প্রবলেম সলভিংয়ের জন্য প্রতি সপ্তাহে প্রবলেম সলভিং ক্লাস নেওয়া হবে",
          "প্রতি সপ্তাহে যতটুকু পড়ানো হবে তার ওপর পরীক্ষা নিয়ে এখন থেকেই সর্বোচ্চ প্রস্তুতি নিশ্চিত করা হবে",
        ],
        intro: `যাদের টার্গেট HSC Biology-তে শক্ত ভিত্তি তৈরি করা এবং মেডিকেল/ভার্সিটি Admission প্রস্তুতিতে এগিয়ে থাকা—তাদের জন্য ${courseTitle} হলো সেরা সমাধান।`,
      };
    }

    if (hay.includes("phy") || hay.includes("পদার্থ")) {
      return {
        booksAddonPrice: 2000,
        stats: [
          "HSC 28 Physics ১ম ও ২য় পত্রের সাইকেলভিত্তিক ফুল একাডেমিক কাভারেজ",
          "কনসেপ্ট + ম্যাথমেটিকাল প্রবলেম সলভিং + ইঞ্জিনিয়ারিং/বোর্ড ফাউন্ডেশন",
          "অধ্যায়ভিত্তিক প্র্যাকটিস শিট, কুইজ ও লিখিত মূল্যায়ন পরীক্ষা",
        ],
        schedule: {
          start: "HSC 28 Physics Academic Session (চলমান)",
          end: "HSC 2028 বোর্ড ও এডমিশন টেস্ট শেষ না হওয়া পর্যন্ত সব রেকর্ডেড ক্লাস থাকবে",
        },
        teachers: [
          {
            subject: "HSC Physics",
            names: instructorName || "অপূর্ব অপু (BUET) ও এম মাশরুর হোসাইন (BUET)",
          },
        ],
        features: [
          "HSC 28 Physics-এর প্রতিটি অধ্যায়ের একদম জিরো বেসিক থেকে এডভান্স কনসেপ্ট ও গ্রাফিকাল ভিজুয়ালাইজেশন",
          "ফেসবুক প্রাইভেট গ্রুপ + ওয়েব অ্যাপে লাইভ ও সিরিয়াল ওয়াইজ রেকর্ডেড ক্লাস",
          "বোর্ড সৃজনশীল (CQ), MCQ এবং BUET/ভার্সিটি এডমিশন টাইপ প্রবলেম সলভিং",
          "প্রতি সপ্তাহে প্রবলেম সলভিং সেশন ও অধ্যায়ভিত্তিক লাইভ এক্সাম",
        ],
        intro: `${courseTitle}-এ ফিজিক্সের ভয় দূর করে বোর্ড ও ইঞ্জিনিয়ারিং/ভার্সিটি এডমিশনের জন্য প্রতিটি সূত্র ও ম্যাথ একদম হাতে-কলমে শেখানো হবে।`,
      };
    }

    if (hay.includes("math") || hay.includes("গণিত")) {
      return {
        booksAddonPrice: 2000,
        stats: [
          "HSC 28 Higher Math ১ম ও ২য় পত্রের টাইপভিত্তিক সম্পূর্ণ কাভারেজ",
          "প্রতিটি অধ্যায়ের শর্টকাট, ফর্মুলা ও বোর্ড-এডমিশন ম্যাথ সলভ",
          "নিয়মিত প্র্যাকটিস শিট, ডাউট সলভিং ও লাইভ এক্সাম",
        ],
        schedule: {
          start: "HSC 28 Higher Math Session (চলমান)",
          end: "HSC 2028 ও Admission পরীক্ষা শেষ না হওয়া পর্যন্ত সম্পূর্ণ রেকর্ডেড অ্যাক্সেস",
        },
        teachers: [
          {
            subject: "HSC Higher Math",
            names: instructorName || "অভি দত্ত তুষার (BUET) ও কাজী রাকিবুল হাসান (BUET CSE)",
          },
        ],
        features: [
          "উচ্চতর গণিতের প্রতিটি অধ্যায়ের টাইপভিত্তিক কনসেপ্ট ও শর্টকাট টেকনিক",
          "ফেসবুক প্রাইভেট গ্রুপ ও ওয়েব অ্যাপে লাইভ + সিরিয়াল ওয়াইজ রেকর্ডিং",
          "বোর্ডের সকল গুরুত্বপূর্ণ CQ/MCQ এবং এডমিশন স্ট্যান্ডার্ড প্র্যাকটিস প্রবলেম",
          "অধ্যায়ভিত্তিক পরীক্ষা ও প্রবলেম সলভিং ক্লাস",
        ],
        intro: `${courseTitle} তৈরি করা হয়েছে উচ্চতর গণিতে সর্বোচ্চ নম্বর ও ইঞ্জিনিয়ারিং/ভার্সিটি এডমিশনের দুর্দান্ত প্রস্তুতির জন্য।`,
      };
    }

    if (hay.includes("chem") || hay.includes("রসায়ন")) {
      return {
        booksAddonPrice: 2000,
        stats: [
          "HSC 28 Chemistry ১ম ও ২য় পত্রের বিক্রিয়া, কনসেপ্ট ও ম্যাথ কাভারেজ",
          "জৈব রসায়ন (Organic) + গাণিতিক রসায়নের স্পেশাল ফোকাস",
          "অধ্যায়ভিত্তিক লেকচার শিট ও নিয়মিত মূল্যায়ন পরীক্ষা",
        ],
        schedule: {
          start: "HSC 28 Chemistry Session (চলমান)",
          end: "HSC 2028 ও Admission পরীক্ষা শেষ না হওয়া পর্যন্ত সম্পূর্ণ রেকর্ডেড অ্যাক্সেস",
        },
        teachers: [
          {
            subject: "HSC Chemistry",
            names: instructorName || "সঞ্জয় দাদা (BUET) / পাহলভী ও হিমেল ভাইয়া",
          },
        ],
        features: [
          "রসায়নের প্রতিটি অধ্যায়ের কনসেপ্ট, মেকানিজম ও গাণিতিক সমস্যা সহজভাবে সমাধান",
          "ফেসবুক প্রাইভেট গ্রুপ ও ওয়েব অ্যাপে লাইভ + সিরিয়াল ওয়াইজ রেকর্ডিং",
          "প্রতিটি ক্লাসের প্রিমিয়াম লেকচার নোট ও বোর্ড-এডমিশন প্র্যাকটিস শিট",
          "প্রতি সপ্তাহে প্রবলেম সলভিং ও অধ্যায়ভিত্তিক এক্সাম",
        ],
        intro: `${courseTitle}-এ রসায়নের জটিল বিক্রিয়া ও ম্যাথগুলো একদম সহজ টেকনিকে আয়ত্ত করতে পারবে।`,
      };
    }

    // HSC EBI / Bangla / English / ICT
    return {
      booksAddonPrice: 0,
      stats: parsedHighlights.length > 0
        ? parsedHighlights
        : [
            "HSC 28 বাংলা, ইংরেজি ও ICT (EBI) সম্পূর্ণ বোর্ড সিলেবাস কাভারেজ",
            "গ্রামার, সৃজনশীল, প্রোগ্রামিং ও ICT প্র্যাকটিক্যাল কনসেপ্ট",
            "নিয়মিত লেকচার শিট, মডেল টেস্ট ও রেকর্ডেড ক্লাস",
          ],
      schedule: {
        start: "HSC 28 Academic Session (চলমান)",
        end: "HSC 2028 বোর্ড পরীক্ষা পর্যন্ত সম্পূর্ণ রেকর্ডেড অ্যাক্সেস",
      },
      teachers: [
        {
          subject: "HSC EBI / Subject Panel",
          names: instructorName || "আবিদা আপু (DU), ওমর ফারুক (DU) ও ACS EBI টিম",
        },
      ],
      features: [
        "বোর্ড পরীক্ষায় A+ নিশ্চিত করার জন্য বাংলা, ইংরেজি ও ICT-এর গোছানো সিলেবাস",
        "ফেসবুক প্রাইভেট গ্রুপ ও ওয়েব অ্যাপে লাইভ + রেকর্ডেড ক্লাস",
        "প্রতিটি অধ্যায়ের লেকচার শিট, শর্ট নোট ও বোর্ড প্রশ্ন সলভ",
        "নিয়মিত কুইজ ও মডেল টেস্ট",
      ],
      intro: `${courseTitle}-এ বোর্ড পরীক্ষায় বাংলা, ইংরেজি ও ICT-তে নিশ্চিত A+ পাওয়ার পূর্ণাঙ্গ প্রস্তুতি সম্পন্ন হবে।`,
    };
  }

  // 2. Class 6-8
  if (categorySlug === "class-6-8") {
    return {
      booksAddonPrice: 1800,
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
        "ডেইলি প্রবলেম সলভিং ও টিচার সাপোর্ট — যেকোনো অধ্যায়ের প্রশ্নের দ্রুত সমাধান",
        "লাইভ ক্লাস মিস করলে রেকর্ডিং পাওয়া যাবে ওয়েবসাইট ও অ্যাপে",
        "পরীক্ষা মিস করলে যেকোনো সময় প্র্যাকটিস করে নেওয়া যাবে",
        "অভিভাবক প্রতি দুই মাস পর পর সন্তানের অগ্রগতির SMS পাবেন; অগ্রগতি খারাপ হলে কল দিয়ে জানানো হবে",
      ],
      intro: `${courseTitle} সাজানো হয়েছে বছরের প্রথম দিন থেকে শেষ দিন পর্যন্ত প্রতিটি অধ্যায় ধরে ধরে পড়ানোর জন্য—যাতে ক্লাসের পড়া ক্লাসেই শেষ হয় আর অর্ধবার্ষিক ও বার্ষিক পরীক্ষার আগে কোনো টপিক বাকি না থাকে।`,
    };
  }

  // 3. Class 9 & 10
  if (categorySlug === "class-9" || categorySlug === "class-10") {
    const isArts = hay.includes("arts") || hay.includes("মানবিক");
    const isCommerce = hay.includes("commerce") || hay.includes("ব্যবসায়");
    return {
      booksAddonPrice: 1800,
      stats: parsedHighlights.length > 0
        ? parsedHighlights
        : [
            "পুরো বছরের একাডেমিক লাইভ ও রেকর্ডেড ক্লাস",
            "অধ্যায়ভিত্তিক ডেইলি কুইজ, CQ ও MCQ লিখিত পরীক্ষা",
            "বোর্ড বইয়ের ১০০% কনসেপ্ট + টেস্ট পেপার সলভ",
          ],
      schedule: {
        start: "চলমান একাডেমিক সেশন ২০২৭",
        end: "বার্ষিক / প্রি-টেস্ট পরীক্ষার আগেই সম্পূর্ণ সিলেবাস শেষ + রিভিশন",
      },
      teachers: isArts
        ? [
            { subject: "মানবিক গ্রুপ বিষয়সমূহ", names: "ঢাকা বিশ্ববিদ্যালয় ও সেরা এক্সপার্ট টিচার প্যানেল" },
            { subject: "বাংলা, ইংরেজি, গণিত ও ICT", names: "কাজী রাকিবুল হাসান (BUET), ওমর ফারুক (DU) ও সুমন ভাইয়া (JnU)" },
          ]
        : isCommerce
          ? [
              { subject: "হিসাববিজ্ঞান, ফিন্যান্স ও ব্যবসায় উদ্যোগ", names: "ঢাবি FBS ও এক্সপার্ট কমার্স টিচার প্যানেল" },
              { subject: "বাংলা, ইংরেজি, গণিত ও ICT", names: "কাজী রাকিবুল হাসান (BUET), ওমর ফারুক (DU) ও সুমন ভাইয়া (JnU)" },
            ]
          : [
              { subject: "গণিত ও উচ্চতর গণিত", names: "রাকিব ভাইয়া (বুয়েট, CSE), অহিন ভাইয়া (বুয়েট, CSE) ও অভি দাদা (বুয়েট, ME)" },
              { subject: "পদার্থ ও রসায়ন", names: "রাকিব ভাইয়া (বুয়েট), সঞ্জয় দাদা (বুয়েট) ও সাকিব ভাইয়া (ঢাবি)" },
              { subject: "জীববিজ্ঞান ও EBI", names: "শুভ্র ভাইয়া (ShSMC), ওমর ফারুক (ঢাবি) ও সুমন ভাইয়া (জবি)" },
            ],
      features: [
        "রুটিন অনুযায়ী ডেইলি লাইভ ক্লাস ও ইনস্ট্যান্ট ডাউট সলভিং",
        "প্রতিটি অধ্যায়ের কালারফুল লেকচার শিট ও বোর্ড স্ট্যান্ডার্ড নোট",
        "অধ্যায়ভিত্তিক ডেইলি কুইজ ও CQ + MCQ মূল্যায়ন পরীক্ষা",
        "ডেইলি প্রবলেম সলভিং ও এক্সপার্ট টিচার সাপোর্ট — যেকোনো প্রশ্নের সমাধান",
        "লাইভ ক্লাস মিস করলে আনলিমিটেড রেকর্ডেড আর্কাইভ (ওয়েব ও অ্যাপ)",
        "অভিভাবকদের জন্য নিয়মিত প্রগ্রেস রিপোর্ট ও পারফরম্যান্স ট্র্যাকিং",
      ],
      intro: `${courseTitle} তৈরি করা হয়েছে মাধ্যমিকের মূল ভিত্তি শক্ত করার জন্য—যাতে বোর্ড প্রস্তুতি ও ভবিষ্যৎ SSC পরীক্ষায় A+ নিশ্চিত হয়।`,
    };
  }

  // 4. SSC 27
  const isArtsComm = hay.includes("arts") || hay.includes("commerce");
  return {
    booksAddonPrice: isArtsComm ? 0 : 2000,
    stats: isArtsComm
      ? [
          "৪৫+ ডেডিকেটেড মাস্টার ক্লাস (মানবিক ও ব্যবসায় শিক্ষা)",
          "বোর্ড স্ট্যান্ডার্ড CQ + MCQ সাজেশন ও মডেল টেস্ট",
          "অধ্যায়ভিত্তিক লেকচার শিট ও রেকর্ডেড আর্কাইভ",
        ]
      : [
          "১২০+ হাই-ইম্প্যাক্ট মাস্টার ক্লাস (ফুল সিলেবাস কাভারেজ)",
          "বোর্ড স্ট্যান্ডার্ড মডেল টেস্ট, ডেইলি কুইজ ও CQ সলভ",
          "অপশনাল ৬টি কম্প্যাক্ট সিরিজ প্রিন্টেড বুক প্যাকেজ",
        ],
    schedule: {
      start: "SSC 27 ডেডিকেটেড মাস্টার ব্যাচ (চলমান)",
      end: "SSC 2027 বোর্ড পরীক্ষা পর্যন্ত সম্পূর্ণ অ্যাক্সেস ও ফাইনাল মডেল টেস্ট",
    },
    teachers: [
      { subject: "ম্যাথ ও হায়ার ম্যাথ", names: "কাজী রাকিবুল হাসান (BUET CSE), অভি দত্ত তুষার (BUET) ও অহিন (BUET CSE)" },
      { subject: "ফিজিক্স ও কেমিস্ট্রি", names: "সঞ্জয় চক্রবর্তী (BUET), সাকিব ভাইয়া (DU) ও রাকিব ভাইয়া (BUET)" },
      { subject: "বায়োলজি ও EBI", names: "শুভ্র ভাইয়া (ShSMC), ওমর ফারুক (DU) ও মীর জালাল সুমন (JnU)" },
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
      images: course.thumbnailUrl
        ? [{ url: course.thumbnailUrl, alt: course.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${course.title} | ${priceText}`,
      description:
        course.shortDescription ||
        `${course.title} — অফিশিয়াল পার্টনার ডিসকাউন্ট (${AFFILIATE_CODE})।`,
      images: course.thumbnailUrl ? [course.thumbnailUrl] : undefined,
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
  const hasFreeGiftBundle =
    !isFree &&
    course.discountedPrice >= 9000 &&
    (category?.slug === "class-6-8" ||
      category?.slug === "class-9" ||
      category?.slug === "class-10");
  const pricing = getStackedPriceBreakdown(course);
  const rich = getRichAcademicDetails(
    category?.slug || "",
    course.title,
    course.slug,
    course.instructorName,
    course.highlights
  );

  const buyUrl = ensureRefLink(course.affiliateLink);
  const waHref = buildWhatsAppUrl(
    data.settings.whatsappNumber,
    course.whatsappMessage?.trim() ||
      `আসসালামু আলাইকুম! আমি "${course.title}" কোর্সে সর্বোচ্চ ডিসকাউন্টে (${AFFILIATE_CODE}) ভর্তি হতে চাই।`
  );

  const courseSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: course.title,
        description: course.shortDescription || rich.intro,
        ...(course.thumbnailUrl ? { image: course.thumbnailUrl } : {}),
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
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Courses",
            item: `${SITE_URL}/courses`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: course.title,
            item: `${SITE_URL}/courses/${course.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-20 sm:pt-24 pb-28 lg:pb-20">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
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

                {/* Exclusive RCSAVE Self-Serve Free Bonus Pack */}
                {hasFreeGiftBundle && (
                  <div className="rc-beam-wrap-gold rounded-3xl shadow-lg shadow-amber-500/15">
                    <div className="relative z-10 rounded-[calc(1.5rem-2px)] bg-gradient-to-br from-amber-50 via-[var(--bg-card)] to-emerald-50/70 [html[data-theme='dark']_&]:from-[#1a1508] [html[data-theme='dark']_&]:via-[#141414] [html[data-theme='dark']_&]:to-[#071f17] p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow-sm">
                            🎁 ফ্রি এক্সক্লুসিভ গিফট
                          </span>
                          <h2 className="mt-1.5 text-lg sm:text-xl font-black text-[var(--text-primary)]">
                            বান্ডেলের সাথে যা ফ্রি পাচ্ছো!
                          </h2>
                          <p className="text-xs text-[var(--text-muted)]">
                            কুরিয়ারে পাঠানো হবে — চেকআউটে বা কেনার পরে ঠিকানা দিলেই হবে।
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-extrabold text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
                          🚚 সারাদেশে কুরিয়ারে ডেলিভারি
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-4 items-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 shadow-sm">
                        <div className="overflow-hidden rounded-xl bg-[var(--bg-soft)] aspect-[4/3]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="https://assets.codervai.com/cdn-cgi/image/width=600,quality=80,fit=scale-down,format=auto,onerror=redirect/gifts/1795626668742-h84t1t-cropped-image.webp"
                            alt="Rakib's Classroom Official Hoodie + Water Bottle Free Gift"
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
                            Official Hoodie + Water Bottle
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            এই ফুল একাডেমিক বান্ডেলে ভর্তি হলেই পাচ্ছো{" "}
                            <strong>Rakib&apos;s Classroom-এর প্রিমিয়াম হুডি + ওয়াটার বোটল</strong>{" "}
                            সম্পূর্ণ ফ্রি—সরাসরি তোমার বাসার ঠিকানায় কুরিয়ার করে পাঠানো হবে!
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
                              ✓ ১০০% ফ্রি গিফট
                            </span>
                            <span className="rounded-lg bg-sky-500/15 px-2.5 py-1 text-[11px] font-extrabold text-sky-700 [html[data-theme='dark']_&]:text-sky-300">
                              ✓ হোম ডেলিভারি
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.08] via-[var(--bg-card)] to-sky-500/[0.06] p-5 space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" />
                    RCSAVE Partner Exclusive Bonus · Free
                  </span>
                  <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                    আমাদের লিংকে ভর্তি হলেই একদম ফ্রি বোনাস প্যাক!
                  </h2>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                      <span>বোর্ড পরীক্ষার শর্ট সাজেশন ও চ্যাপ্টার-ওয়াইজ ফর্মুলা শিট PDF</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                      <span>ডেইলি ও উইকলি স্মার্ট স্টাডি রুটিন প্ল্যানার</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                      <span>ভর্তি, এক্স-স্টুডেন্ট ভেরিফিকেশন ও ৫০% কিস্তি সাপোর্ট</span>
                    </li>
                  </ul>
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
                      {pricing.totalExtraSavings > 0 && (
                        <div className="rc-beam-wrap-gold rounded-2xl shadow-lg shadow-emerald-600/20">
                          <div className="relative z-10 rounded-[calc(1rem-2px)] bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 px-4 py-2.5 text-center text-sm font-black text-white">
                            🔥 এই কোর্সে মোট ৳{pricing.totalExtraSavings.toLocaleString("en-US")} পর্যন্ত ছাড়!
                          </div>
                        </div>
                      )}
                      {hasFreeGiftBundle && (
                        <div className="rounded-xl border border-amber-400/50 bg-amber-400/15 px-3.5 py-2 text-center text-xs font-black text-amber-900 [html[data-theme='dark']_&]:text-amber-300">
                          🎁 সাথে ফ্রি: Official Hoodie + Water Bottle (🚚 কুরিয়ারে ডেলিভারি!)
                        </div>
                      )}
                      {/* Package Selector Visual: Course Only + Course + Books with Rotating Gold Beam */}
                      <div className="rc-beam-wrap-gold rounded-2xl shadow-md shadow-amber-500/15">
                        <div className="relative z-10 rounded-[calc(1rem-2px)] bg-gradient-to-r from-amber-50 via-[var(--bg-card)] to-emerald-50/70 [html[data-theme='dark']_&]:from-[#1a1608] [html[data-theme='dark']_&]:via-[#141414] [html[data-theme='dark']_&]:to-[#071f17] p-3.5 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-black text-[var(--text-primary)]">
                              Course Only (সর্বোচ্চ ছাড়সহ)
                            </p>
                            <p className="text-[11px] font-semibold text-[var(--text-muted)]">
                              অফিশিয়াল <span className="line-through">{formatBDT(pricing.officialPrice)}</span> →
                            </p>
                          </div>
                          <span className="text-2xl font-black text-emerald-700 [html[data-theme='dark']_&]:text-emerald-400 tabular-nums">
                            {formatBDT(pricing.lowestEffectivePrice)}
                          </span>
                        </div>
                      </div>

                      {rich.booksAddonPrice > 0 && (
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] p-3.5 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold text-[var(--text-primary)]">
                              Course + Books (প্রিন্টেড বইসহ)
                            </p>
                            <p className="text-[11px] text-[var(--text-muted)]">
                              সারাদেশে হোম ডেলিভারিসহ
                            </p>
                          </div>
                          <span className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                            {formatBDT(
                              pricing.lowestEffectivePrice +
                                rich.booksAddonPrice
                            )}
                          </span>
                        </div>
                      )}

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

                {/* Official 60/40 কিস্তি (Class 6-10) OR Smart Budget Saver (HSC 28 High-Ticket) */}
                {!isFree &&
                  course.discountedPrice >= 6000 &&
                  category?.slug !== "hsc-28" && (
                    <div className="rc-beam-wrap rounded-2xl shadow-md">
                      <div className="relative z-10 rounded-[calc(1rem-2px)] bg-gradient-to-br from-[#eff6ff] via-[var(--bg-card)] to-[#ecfdf5] [html[data-theme='dark']_&]:from-[#0f172a] [html[data-theme='dark']_&]:to-[#064e3b]/50 p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#1d4ed8] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                            অফিশিয়াল কিস্তি চালু আছে
                          </span>
                          <span className="text-xs font-black text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-400">
                            ৬০% + ৪০%
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                          এখন মাত্র{" "}
                          <span className="text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-400">
                            {formatBDT(Math.round(pricing.officialPrice * 0.6))}
                          </span>{" "}
                          (৬০%) দিয়েই ক্লাস শুরু করো!
                        </p>
                        <p className="text-[11px] font-semibold text-[var(--text-secondary)] leading-relaxed">
                          বাকি <strong>৪০% পরে পরিশোধ</strong> করতে পারবে +{" "}
                          <strong>{AFFILIATE_CODE}</strong> পার্টনার ডিসকাউন্টও পাবে।
                          পার্সোনাল কিস্তি লিংকের জন্য নিচের WhatsApp বাটনে নক দাও!
                        </p>
                      </div>
                    </div>
                  )}

                {!isFree &&
                  category?.slug === "hsc-28" &&
                  course.discountedPrice >= 9000 && (
                    <div className="rc-beam-wrap rounded-2xl shadow-md">
                      <div className="relative z-10 rounded-[calc(1rem-2px)] bg-gradient-to-br from-sky-50 via-[var(--bg-card)] to-emerald-50 [html[data-theme='dark']_&]:from-[#0c1a2e] [html[data-theme='dark']_&]:to-[#07261c] p-4 space-y-2.5">
                        <span className="inline-block rounded-full bg-sky-600 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                          💡 বাজেট কম? ছোট প্যাক দিয়ে শুরু করো!
                        </span>
                        <p className="text-xs font-bold text-[var(--text-secondary)] leading-relaxed">
                          একসাথে ফুল বান্ডেল নিতে সমস্যা হলে কম বাজেটের অফিশিয়াল বান্ডেল দিয়ে
                          আজই ক্লাস শুরু করতে পারো (কোড{" "}
                          <strong className="font-mono text-[var(--text-primary)]">
                            {AFFILIATE_CODE}
                          </strong>{" "}
                          অটো-অ্যাপ্লাই হবে):
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <a
                            href={`https://rakibsclassroom.com/bundles/hsc-28-ebi-full-hsc-combo-acs?ref=${AFFILIATE_CODE}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-extrabold text-emerald-800 [html[data-theme='dark']_&]:text-emerald-300 hover:bg-emerald-500/20 transition"
                          >
                            🔥 EBI Full Combo →
                          </a>
                          <a
                            href={`https://rakibsclassroom.com/bundles/hsc-28-pcmb-1st-year-full?ref=${AFFILIATE_CODE}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-sky-500/35 bg-sky-500/10 px-3 py-2 text-xs font-extrabold text-sky-800 [html[data-theme='dark']_&]:text-sky-300 hover:bg-sky-500/20 transition"
                          >
                            📘 PCMB 1st Year →
                          </a>
                        </div>
                      </div>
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

      {/* Mobile Sticky Quick-Enroll + WhatsApp Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/95 backdrop-blur-xl px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-emerald-600 [html[data-theme='dark']_&]:text-emerald-400 leading-none">
              {isFree ? "সম্পূর্ণ ফ্রি" : `কোড: ${AFFILIATE_CODE}`}
            </p>
            <p className="mt-0.5 text-base font-black text-[var(--text-primary)] tabular-nums leading-tight">
              {isFree ? "৳0" : formatBDT(pricing.lowestEffectivePrice)}
              {!isFree && pricing.officialPrice > pricing.lowestEffectivePrice && (
                <span className="ml-1.5 text-[11px] font-semibold text-[var(--text-muted)] line-through">
                  {formatBDT(pricing.officialPrice)}
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-black text-[#052e16] shadow-sm"
            >
              <MessageCircle className="h-4 w-4 fill-current" />
              <span>WhatsApp</span>
            </a>
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-black text-white shadow-sm"
            >
              <span>ভর্তি হোন →</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
