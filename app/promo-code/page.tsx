import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  FlaskConical,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import {
  AFFILIATE_CODE,
  AFFILIATE_PUBLIC_PAGE,
  HOME_REF_LINK,
} from "@/lib/affiliate-config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CopyCodeGo } from "@/components/copy-code-go";
import { OfferCountdown } from "@/components/offer-countdown";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Promo Code (RCSAVE) — Official Discount",
  description:
    "Verified official Rakib's Classroom × ACS promo code RCSAVE for Class 6–10, SSC 27 & HSC 28 courses, 60/40 Kisti & free Official Hoodie gift.",
  alternates: { canonical: "/promo-code" },
};

const PROMO_TABLE = [
  {
    program: "ক্লাস ৯ ও ১০ Science ফুল একাডেমিক কোর্স ২০২৭ (SSC 27/28)",
    regular: "৳17,000",
    officialOffer: "৳14,000",
    partnerDiscount: "-৳300 (RCSAVE)",
    exStudentNote: "EARLYBIRD (-৳1,000) + Ex-ACS (-৳1,000) + RCSAVE (-৳300) = ৳2,300 ছাড় → সর্বনিম্ন ৳11,700!",
    slug: "acs-class-10-science-full",
    link: `https://rakibsclassroom.com/bundles/acs-class-10-science-full/checkout?ref=${AFFILIATE_CODE}&coupon=EARLYBIRD`,
  },
  {
    program: "ক্লাস ৬, ৭ ও ৮ ফুল ইয়ার একাডেমিক কোর্স ২০২৭",
    regular: "৳12,000–৳13,000",
    officialOffer: "৳11,000–৳12,000",
    partnerDiscount: "-৳300 (RCSAVE)",
    exStudentNote: "EARLYBIRD (-৳1,000) + Ex-AFS (-৳1,000) + RCSAVE (-৳300) স্ট্যাক হয়!",
    slug: "acs-class8",
    link: `https://rakibsclassroom.com/courses/acs-class8/checkout?ref=${AFFILIATE_CODE}&coupon=EARLYBIRD`,
  },
  {
    program: "SSC 27 Master Course (Science)",
    regular: "৳5,000",
    officialOffer: "৳3,500",
    partnerDiscount: "-৳200 (RCSAVE)",
    exStudentNote: "Ex-ACS হলে আরও -৳500 (সর্বনিম্ন ৳2,800)",
    slug: "smc27",
    link: `https://rakibsclassroom.com/courses/smc27/checkout?ref=${AFFILIATE_CODE}`,
  },
  {
    program: "SSC 27 Master Course (Arts & Commerce)",
    regular: "৳2,500",
    officialOffer: "৳1,700",
    partnerDiscount: "-৳100 (RCSAVE)",
    exStudentNote: "Ex-ACS হলে আরও -৳500 (সর্বনিম্ন ৳1,100)",
    slug: "smc27-artscommerce",
    link: `https://rakibsclassroom.com/courses/smc27-artscommerce/checkout?ref=${AFFILIATE_CODE}`,
  },
  {
    program: "HSC 28 — PCMB + EBI Full / 1st & 2nd Year Bundles",
    regular: "৳12,000–৳27,750",
    officialOffer: "৳9,850–৳21,000",
    partnerDiscount: "-৳200 (RCSAVE)",
    exStudentNote: "অফিশিয়াল সর্বোচ্চ পার্টনার লিমিট ৳200 ইনস্ট্যান্ট ছাড়!",
    slug: "hsc-28-pcmb-ebi-full",
    link: `https://rakibsclassroom.com/bundles/hsc-28-pcmb-ebi-full?ref=${AFFILIATE_CODE}`,
  },
  {
    program: "HSC 28 — একক সাবজেক্ট All Cycles ও Paper Combos",
    regular: "৳3,000–৳6,000",
    officialOffer: "৳2,600–৳5,000",
    partnerDiscount: "-৳50–৳100 (RCSAVE)",
    exStudentNote: "Physics, Math, Biology, Chemistry (ChemShifu)",
    slug: "physics-academic-all-cycles",
    link: `https://rakibsclassroom.com/bundles/physics-academic-all-cycles?ref=${AFFILIATE_CODE}`,
  },
];

const PROMO_FAQS = [
  {
    q: "Rakib's Classroom-এর অফিশিয়াল প্রোমো কোড কোনটি?",
    a: `আমাদের ভেরিফায়েড অফিশিয়াল পার্টনার কোড হলো ${AFFILIATE_CODE}। আপনি rakibsclassroom.com/a/${AFFILIATE_CODE} পেজে গিয়ে সরাসরি অফিশিয়াল ভেরিফিকেশন চেক করতে পারবেন।`,
  },
  {
    q: "প্রোমো কোড দিলে কি Ex-ACS স্টুডেন্ট (৳১,০০০ পর্যন্ত) ডিসকাউন্ট বাতিল হয়ে যাবে?",
    a: "না! ক্লাস ৬–১০ এবং SSC 27-এ Ex-ACS/AFS স্টুডেন্ট ভেরিফিকেশন ডিসকাউন্টের সাথে আমাদের পার্টনার কোড (RCSAVE) আলাদাভাবে যুক্ত হয়—কোনো ডিসকাউন্ট বাতিল হয় না।",
  },
  {
    q: "অ্যাপ থেকে কিনলে কি প্রোমো কোড কাজ করবে?",
    a: "মোবাইল অ্যাপে রেফারাল লিংক অনেক সময় ট্র্যাক হয় না। তাই শতভাগ নিশ্চিত ডিসকাউন্ট ও আমাদের লাইফটাইম WhatsApp সাপোর্ট পেতে Chrome/Safari ব্রাউজারে আমাদের লিংক ওপেন করে লগইন করে ভর্তি হোন।",
  },
  {
    q: "কিস্তিতে (Installment) ভর্তি হওয়া যাবে কি?",
    a: "ক্লাস ৬–১০-এর বড় একাডেমিক প্রোগ্রামগুলোতে সাধারণত কিস্তি সুবিধা থাকে। আপনার নির্দিষ্ট কোর্সে কিস্তি চালু আছে কিনা জানতে সরাসরি আমাদের WhatsApp-এ মেসেজ দিন।",
  },
];

export default async function PromoCodePage() {
  const data = await getStorefrontData();

  const waHref = buildWhatsAppUrl(
    data.settings.whatsappNumber,
    `আসসালামু আলাইকুম! আমি ${AFFILIATE_CODE} প্রোমো কোড ব্যবহার করে Rakib's Classroom-এ ভর্তি হতে চাই।`
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PROMO_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Hero Coupon Box */}
          <section className="rounded-3xl border border-[var(--border-subtle)] bg-[#0a0a0a] text-white p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/35 px-3.5 py-1 text-xs font-bold text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  100% Verified Official Partner · 2027 Active
                </div>
                <OfferCountdown variant="banner" />
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Rakib&apos;s Classroom Promo Code{" "}
                <span className="text-[#00f0ff] font-mono">{AFFILIATE_CODE}</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                ভুয়া বা এক্সপায়ার্ড কোডে সময় নষ্ট না করে সরাসরি অফিশিয়াল পার্টনার কোড{" "}
                <strong className="text-white font-mono">{AFFILIATE_CODE}</strong> ব্যবহার
                করুন। ক্লাস ৬–১০, SSC 27 মাস্টার কোর্স এবং HSC 28-এর যেকোনো বান্ডেলে ইনস্ট্যান্ট
                পার্টনার ছাড়ের পাশাপাশি পাবেন Ex-ACS ৳১,০০০ পর্যন্ত ডিসকাউন্ট গাইড ও সরাসরি WhatsApp সাপোর্ট।
              </p>

              <div className="mt-6">
                <CopyCodeGo
                  href={HOME_REF_LINK}
                  size="lg"
                  label={`${AFFILIATE_CODE} কপি করে অফিশিয়াল সাইটে যান`}
                />
              </div>

              {/* 1-Click Direct Affiliate Links for Hottest Courses (Fixes 11s bounce on /promo-code) */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.05] p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-2.5">
                  ⚡ সরাসরি কোর্সে ঢুকে RCSAVE অটো-অ্যাপ্লাই করুন (১ ক্লিকেই):
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    {
                      label: "🔥 HSC 28 EBI Full Combo",
                      href: `https://rakibsclassroom.com/bundles/hsc-28-ebi-full-hsc-combo-acs/checkout?ref=${AFFILIATE_CODE}`,
                    },
                    {
                      label: "🎓 Class 9 Science",
                      href: `https://rakibsclassroom.com/bundles/acs-class-9-science-full/checkout?ref=${AFFILIATE_CODE}&coupon=EARLYBIRD`,
                    },
                    {
                      label: "🎓 Class 10 Science",
                      href: `https://rakibsclassroom.com/bundles/acs-class-10-science-full/checkout?ref=${AFFILIATE_CODE}&coupon=EARLYBIRD`,
                    },
                    {
                      label: "🚀 HSC 28 PCMB Full",
                      href: `https://rakibsclassroom.com/bundles/hsc-28-pcmb-full/checkout?ref=${AFFILIATE_CODE}`,
                    },
                    {
                      label: "📚 Class 6–8 Full",
                      href: `https://rakibsclassroom.com/courses/acs-class8/checkout?ref=${AFFILIATE_CODE}&coupon=EARLYBIRD`,
                    },
                    {
                      label: "🎯 SSC 27 Science",
                      href: `https://rakibsclassroom.com/courses/smc27/checkout?ref=${AFFILIATE_CODE}`,
                    },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-500/30"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-300" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/60">
                <a
                  href={AFFILIATE_PUBLIC_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  অফিশিয়াল পার্টনার ভেরিফিকেশন দেখুন →
                </a>
                <Link href="/how-to-enroll" className="underline hover:text-white">
                  কীভাবে কোড অ্যাপ্লাই করবেন? (৩ ধাপের গাইড) →
                </Link>
              </div>
            </div>
          </section>

          {/* Direct Self-Serve Comparison: Main Site vs RCSAVE Partner Link */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                সরাসরি মেইন ওয়েবসাইটে ভর্তি হলে
              </span>
              <h2 className="mt-1 text-lg font-extrabold text-[var(--text-primary)]">
                সাধারণ অফার (পার্টনার বোনাস ছাড়া)
              </h2>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[var(--text-muted)]">
                <li>• শুধু অফিশিয়াল EARLYBIRD / Ex-ACS ছাড় পাবেন</li>
                <li>• অতিরিক্ত ৳২০০–৳৩০০ ইনস্ট্যান্ট পার্টনার ছাড় মিস করবেন</li>
                <li>• SSC 27 মাস্টার কোর্সে কোনো অটো-ডিসকাউন্ট নেই (৳৩,৫০০ পুরোটা দিতে হবে)</li>
                <li>• পেমেন্ট বা কিস্তি সমস্যায় আলাদা পার্টনার হেল্পলাইন নেই</li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/[0.06] p-5 sm:p-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                আমাদের ভেরিফায়েড লিংকে ({AFFILIATE_CODE}) ভর্তি হলে
              </span>
              <h2 className="mt-1 text-lg font-extrabold text-[var(--text-primary)]">
                অফিশিয়াল ছাড় + অতিরিক্ত ৳২০০–৳৩০০ ইনস্ট্যান্ট বোনাস!
              </h2>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[var(--text-primary)] font-medium">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>লিংকে ক্লিক করলেই <strong className="font-mono">{AFFILIATE_CODE}</strong> অটো-অ্যাপ্লাই হয়—কোনো ঝামেলা নেই</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>SSC 27-এ সরাসরি <strong>-৳২০০</strong> এবং ক্লাস ৬–১০ ফুল বান্ডেলে <strong>-৳৩০০</strong> অতিরিক্ত ছাড়</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>EARLYBIRD + Ex-ACS ডিসকাউন্ট অটুট রেখেই স্ট্যাক হয়</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>৬০/৪০ কিস্তি ও বুক বান্ডেল গাইড + সরাসরি ভেরিফায়েড সাপোর্ট</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Transparent Price & Discount Breakdown Table */}
          <section>
            <div className="mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--rc-blue)]">
                <BadgePercent className="h-4 w-4" />
                স্বচ্ছ প্রাইস ব্রেকডাউন (কোনো ফেক প্রাইস নয়)
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                কোন কোর্সে কত টাকা ছাড় পাবেন?
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                অন্যান্য সাইটের মতো বিভ্রান্তিকর ফেক প্রাইস নয়—অফিশিয়াল প্রাইস, পার্টনার ছাড় এবং
                Ex-ACS ডিসকাউন্টের আসল হিসাব নিচে দেওয়া হলো:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-soft)] text-xs uppercase text-[var(--text-muted)]">
                  <tr>
                    <th className="px-4 py-3.5 font-bold">কোর্স / প্রোগ্রাম</th>
                    <th className="px-4 py-3.5 font-bold">রেগুলার</th>
                    <th className="px-4 py-3.5 font-bold">অফিশিয়াল অফার</th>
                    <th className="px-4 py-3.5 font-bold">পার্টনার ছাড়</th>
                    <th className="px-4 py-3.5 font-bold">অতিরিক্ত সুবিধা</th>
                    <th className="px-4 py-3.5 font-bold text-right">লিংক</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {PROMO_TABLE.map((row) => (
                    <tr key={row.program} className="hover:bg-[var(--bg-soft)]/60">
                      <td className="px-4 py-4 font-bold text-[var(--text-primary)]">
                        {row.program}
                      </td>
                      <td className="px-4 py-4 text-[var(--text-muted)] line-through tabular-nums">
                        {row.regular}
                      </td>
                      <td className="px-4 py-4 font-extrabold text-[var(--text-primary)] tabular-nums">
                        {row.officialOffer}
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-500">
                          <Sparkles className="h-3 w-3" />
                          {row.partnerDiscount}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-xs text-[var(--text-muted)]">
                        {row.exStudentNote}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <a
                          href={row.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-green-700"
                        >
                          ভর্তি <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* HSC 28 Exclusive Comparison: Sanjay vs Pahlovi & Hemel */}
          <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              <FlaskConical className="h-4 w-4" />
              HSC 28 স্টুডেন্টদের জন্য এক্সক্লুসিভ গাইড
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              HSC 28 Chemistry: সঞ্জয় দাদা নাকি পাহলভী ও হিমেল ভাইয়া—কোন বান্ডেল নেবে?
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              HSC 28-এর PCMB ফুল বান্ডেলে ২ জন কেমিস্ট্রি টিচার প্যানেল আছে। পাহলভী ও হিমেল ভাইয়ার
              বান্ডেলগুলো সাধারণত শুধু অফিশিয়াল পার্টনার লিংকে পাওয়া যায়!
            </p>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] p-5">
                <span className="text-xs font-bold text-[var(--rc-blue)]">Option 01</span>
                <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                  PCMB + EBI Full (ChemShifu / সঞ্জয় দাদা)
                </h3>
                <p className="mt-1 text-2xl font-black text-[var(--text-primary)]">
                  ৳21,000{" "}
                  <span className="text-xs font-medium text-[var(--text-muted)] line-through">
                    ৳27,750
                  </span>
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    ১ম + ২য় পত্র সব ২৬+ একাডেমিক সাইকেল
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    তুলনামূলক বাজেট-ফ্রেন্ডলি ফুল প্যাকেজ
                  </li>
                </ul>
                <a
                  href={`https://rakibsclassroom.com/bundles/hsc-28-pcmb-ebi-full?ref=${AFFILIATE_CODE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700"
                >
                  সরাসরি ডিসকাউন্ট লিংকে ভর্তি হোন <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-amber-500/35 bg-amber-500/5 p-5">
                <span className="text-xs font-bold text-amber-400">
                  Option 02 · Affiliate Exclusive
                </span>
                <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                  PCMB + EBI Full (Chemistry by Pahlovi &amp; Hemel)
                </h3>
                <p className="mt-1 text-2xl font-black text-[var(--text-primary)]">
                  ৳22,250{" "}
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    (27 Cycles)
                  </span>
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" />
                    কেমিস্ট্রিতে পাহলভী ভাইয়া ও হিমেল ভাইয়ার স্পেশাল সাইকেল
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" />
                    এক্সক্লুসিভ লিংক পেতে নিচের WhatsApp বাটনে নক দিন
                  </li>
                </ul>
                <a
                  href={buildWhatsAppUrl(
                    data.settings.whatsappNumber,
                    "আসসালামু আলাইকুম! আমি HSC 28 PCMB + EBI Full (Chemistry by Pahlovi & Hemel) বান্ডেলের এক্সক্লুসিভ ডিসকাউন্ট লিংকটা নিতে চাই।"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-[#052e16] hover:opacity-90"
                >
                  <MessageCircle className="h-3.5 w-3.5 fill-current" />
                  WhatsApp-এ এক্সক্লুসিভ লিংক নিন
                </a>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section>
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)] mb-5">
              প্রোমো কোড নিয়ে সাধারণ জিজ্ঞাসা (FAQ)
            </h2>
            <div className="space-y-3">
              {PROMO_FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
                >
                  <summary className="cursor-pointer list-none font-bold text-[var(--text-primary)] flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <span className="text-[var(--text-muted)] group-open:rotate-45 transition-transform text-lg">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-[#052e16] hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                আরও কোনো প্রশ্ন থাকলে WhatsApp-এ নক দিন
              </a>
            </div>
          </section>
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
