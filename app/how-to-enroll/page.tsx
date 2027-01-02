import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Globe,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import { AFFILIATE_CODE, HOME_REF_LINK } from "@/lib/affiliate-config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CopyCodeGo } from "@/components/copy-code-go";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "How to Enroll & 60/40 Kisti Guide",
  description:
    "Step-by-step guide to enroll in Rakib's Classroom × ACS courses with promo code RCSAVE, EARLYBIRD coupon & official 60/40 Kisti.",
  alternates: { canonical: "/how-to-enroll" },
};

const STEPS = [
  {
    step: "ধাপ ০১",
    title: "ব্রাউজারে আমাদের পার্টনার লিংকে ক্লিক করুন",
    description:
      "আপনার পছন্দের কোর্সের 'ভর্তি হোন' বাটনে ক্লিক করে Chrome বা Safari ব্রাউজারে rakibsclassroom.com ওপেন করুন। (মনে রাখবেন: মোবাইল অ্যাপে নয়, ব্রাউজারেই ওপেন করতে হবে।)",
    icon: Globe,
  },
  {
    step: "ধাপ ০২",
    title: "Google বা ফোন নম্বর দিয়ে লগইন করুন",
    description:
      "ওয়েবসাইটে ঢোকার পর একই ভিজিটে আপনার অ্যাকাউন্টে লগইন বা সাইন-আপ করুন। আগে থেকে ACS/AFS স্টুডেন্ট হয়ে থাকলে আপনার পুরোনো নম্বর দিয়ে Ex-Student ছাড় (ক্লাস ৬–১০: ৳১,০০০, SSC 27: ৳৫০০) ভেরিফাই করে নিন।",
    icon: UserCheck,
  },
  {
    step: "ধাপ ০৩",
    title: `চেকআউটে ${AFFILIATE_CODE} কোড চেক করে পেমেন্ট করুন`,
    description: `আমাদের লিংক থেকে গেলে চেকআউটে অটোমেটিক ${AFFILIATE_CODE} কোড বসে যাবে। লগইনের পর ২–৩ সেকেন্ড অপেক্ষা করুন। 'রেফারেল / অ্যাফিলিয়েট কোড' বক্স খালি থাকলে সেখানে ${AFFILIATE_CODE} লিখে Apply দিন (কুপন বক্সে নয়—কুপন বক্সে EARLYBIRD), তারপর bKash / Nagad / Card দিয়ে পেমেন্ট কনফার্ম করুন।`,
    icon: CreditCard,
  },
];

export default async function HowToEnrollPage() {
  const data = await getStorefrontData();

  const assistedWa = buildWhatsAppUrl(
    data.settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি বিকাশ/নগদে আপনাদের মাধ্যমে (Assisted Enrollment) Rakib's Classroom-এর কোর্সে ভর্তি হতে চাই।"
  );

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "কীভাবে Rakib's Classroom কোর্সে প্রোমো কোড (RCSAVE) দিয়ে ভর্তি হবেন",
    step: STEPS.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.title,
      text: s.description,
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rc-blue)]/15 px-3 py-1 text-xs font-bold text-[var(--rc-blue)] mb-3">
              Step-by-Step Enrollment Guide
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
              মাত্র ২ মিনিটে Rakib&apos;s Classroom কোর্সে ভর্তি হওয়ার সঠিক নিয়ম
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              সঠিক নিয়মে ভর্তি হলে আপনি পাবেন ইনস্ট্যান্ট পার্টনার ডিসকাউন্ট ({AFFILIATE_CODE}),
              Ex-ACS ৳১,০০০ পর্যন্ত ছাড়ের সুবিধা এবং পুরো বছরজুড়ে আমাদের ডেডিকেটেড WhatsApp সাপোর্ট।
            </p>

            <div className="mt-6">
              <CopyCodeGo href={HOME_REF_LINK} size="lg" />
            </div>
          </div>

          {/* 3 Visual Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded-full bg-[var(--rc-blue)]/15 px-3 py-1 text-xs font-extrabold text-[var(--rc-blue)]">
                      {item.step}
                    </span>
                    <Icon className="h-6 w-6 text-[var(--rc-blue)]" />
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Critical Browser vs App Warning */}
          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-6 flex flex-col sm:flex-row gap-4 items-start">
            <AlertTriangle className="h-7 w-7 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                অ্যাপ বনাম ব্রাউজার — কেন ব্রাউজারে ভর্তি হওয়া জরুরি?
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Rakib&apos;s Classroom-এর অফিসিয়াল নিয়ম অনুযায়ী মোবাইল অ্যাপের ভেতর থেকে পেমেন্ট
                করলে অ্যাফিলিয়েট/পার্টনার লিংক ট্র্যাক হয় না। তাই <strong>ভর্তি হওয়ার সময়</strong>{" "}
                অবশ্যই Chrome/Safari ব্রাউজার থেকে আমাদের লিংকে পেমেন্ট করুন। পেমেন্ট হয়ে গেলে{" "}
                <strong className="text-[var(--text-primary)]">
                  Rakib&apos;s Classroom Android App
                </strong>
                -এ লগইন করলেই আপনার কেনা সব ক্লাস ও লেকচার শিট সাথে সাথে পেয়ে যাবেন!
              </p>
            </div>
          </div>

          {/* Assisted Enrollment ("Pay for a Student") Section */}
          <section className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-500 mb-2">
              <ShieldCheck className="h-4 w-4" />
              Assisted Enrollment · সরাসরি আমাদের মাধ্যমে ভর্তি
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              অনলাইনে পেমেন্ট করতে ঝামেলা হচ্ছে? আমরাই আপনার অ্যাকাউন্টে ভর্তি করিয়ে দেব!
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
              অফিশিয়াল পার্টনার হিসেবে আমাদের ড্যাশবোর্ডে সরাসরি{" "}
              <strong>&ldquo;Pay for a Student&rdquo;</strong> সুবিধা রয়েছে। আপনি শুধু নিচের ৩টি
              কাজ করলেই আমরা ১ মিনিটের মধ্যে আপনার নিজের অ্যাকাউন্টে কোর্সটি অ্যাক্টিভ করে দেব:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-primary)]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                প্রথমে rakibsclassroom.com-এ আপনার ফোন নম্বর দিয়ে ফ্রি অ্যাকাউন্ট খুলুন।
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                WhatsApp-এ আপনার কোর্সের নাম ও রেজিস্টার্ড ফোন নম্বরটি পাঠান।
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                আমাদের অফিশিয়াল ইনভয়েসসহ আপনার অ্যাকাউন্টে সাথে সাথে কোর্সটি চালু হয়ে যাবে!
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={assistedWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#052e16] hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                WhatsApp-এ Assisted Enrollment নিন
              </a>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-bold text-[var(--text-primary)]"
              >
                <Smartphone className="h-4 w-4" />
                আগে কোর্স পছন্দ করুন
              </Link>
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
