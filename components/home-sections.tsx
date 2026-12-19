import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  Headphones,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettings } from "@/db/schema";

interface HeroSectionProps {
  settings: SiteSettings;
  totalCourses: number;
}

export function HeroSection({ settings, totalCourses }: HeroSectionProps) {
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্স ডিসকাউন্টে কিনতে চাই। আমাকে একটু গাইড করবেন?"
  );

  return (
    <section className="rc-grid-bg relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
      {/* Ambient Radial Glows matching Rakib's Classroom */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[#0097fe]/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-20 h-64 w-64 rounded-full bg-[#00f0ff]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Announcement Pill */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0097fe]/30 bg-[#0097fe]/10 px-4 py-1.5 text-xs font-semibold text-[#7cc7ff] backdrop-blur-md sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#fbbf24]" />
            <span>{settings.announcementText}</span>
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
            <ShieldCheck className="h-4 w-4 text-[#25D366]" />
            <span>Rakib&apos;s Classroom-এর অফিশিয়াল অ্যাফিলিয়েট পার্টনার</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            সঠিক কোর্স বাছাই ও{" "}
            <span className="bg-gradient-to-r from-[#0097fe] via-[#00f0ff] to-[#fbbf24] bg-clip-text text-transparent">
              এক্সক্লুসিভ ডিসকাউন্টে
            </span>{" "}
            ভর্তি হও সহজেই
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            ক্লাস ৬ থেকে ১০, SSC এবং HSC—যে কোনো কোর্স অরিজিনাল ফির চেয়ে{" "}
            <strong className="text-[#fbbf24]">
              বিশেষ অ্যাফিলিয়েট ডিসকাউন্টে
            </strong>{" "}
            কিনুন। ভর্তি হতে বা কোনো প্রশ্ন থাকলে সরাসরি আমাদের WhatsApp-এ মেসেজ
            করুন!
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-7 py-3.5 text-base font-extrabold text-[#052e16] shadow-lg shadow-[#25D366]/25 transition hover:scale-[1.02] hover:brightness-105 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 fill-current" />
              <span>WhatsApp-এ মেসেজ করো</span>
            </a>

            <Link
              href="/#courses"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0097fe] to-[#0944df] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-[#0097fe]/25 transition hover:scale-[1.02] hover:brightness-110 sm:w-auto"
            >
              <span>কোর্সগুলো দেখো {totalCourses > 0 ? `(${totalCourses})` : ""}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Trust Quick Stats */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-4 py-3 text-left">
              <BadgePercent className="h-6 w-6 shrink-0 text-[#fbbf24]" />
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  অরিজিনাল ফির চেয়ে কম দাম
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  আমাদের কমিশন থেকে সরাসরি শিক্ষার্থীদের ছাড়
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-4 py-3 text-left">
              <Zap className="h-6 w-6 shrink-0 text-[#0097fe]" />
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  ইনস্ট্যান্ট এনরোলমেন্ট
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  ১ ক্লিকেই অফিশিয়াল কোর্স অ্যাক্সেস
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-4 py-3 text-left">
              <Headphones className="h-6 w-6 shrink-0 text-[#25D366]" />
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  সরাসরি WhatsApp সাপোর্ট
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  ভর্তি ও গাইডলাইনে যেকোনো সময় সাহায্য
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection({ settings }: { settings: SiteSettings }) {
  const steps = [
    {
      num: "০১",
      title: "পছন্দের কোর্স বেছে নাও",
      desc: "ক্লাস ৬–১০, SSC অথবা HSC—তোমার প্রয়োজনীয় কোর্সটি তালিকা থেকে সিলেক্ট করো।",
    },
    {
      num: "০২",
      title: "আমাদের ডিসকাউন্ট লিংক বা WhatsApp",
      desc: "সরাসরি 'কোর্সটি কিনুন' বাটনে ক্লিক করো অথবা ডিসকাউন্ট/সাহায্যের জন্য WhatsApp-এ নক দাও।",
    },
    {
      num: "০৩",
      title: "কম খরচে ভর্তি ও সাপোর্ট পাও",
      desc: "অফিশিয়াল Rakib's Classroom প্ল্যাটফর্মে এনরোল করে ক্লাস শুরু করো এবং যেকোনো সমস্যায় আমাদের পাশে পাও।",
    },
  ];

  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="rc-section-panel rounded-3xl p-6 sm:p-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fbbf24]/15 px-3 py-1 text-xs font-bold text-[#fbbf24]">
              <BadgePercent className="h-3.5 w-3.5" />
              কেন আমাদের মাধ্যমে ভর্তি হবে?
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
              সহজ ৩ ধাপে ডিসকাউন্টে কোর্স ভর্তি
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            অনেক শিক্ষার্থী বা অভিভাবক প্রথমবার অনলাইন কোর্স কিনতে কনফিউজড থাকেন—আমরা
            পুরো প্রক্রিয়াটি সহজ ও সাশ্রয়ী করে দিই।
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-[#0097fe]">
                  {step.num}
                </span>
                <CheckCircle2 className="h-5 w-5 text-[#25D366]" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Contact CTA Band */}
        <div
          id="contact"
          className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#25D366]/30 bg-gradient-to-r from-[#25D366]/10 via-[#0097fe]/10 to-transparent p-6 sm:flex-row"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
              কোন কোর্সটি তোমার জন্য সেরা বুঝতে পারছো না?
            </h3>
            <p className="text-sm text-[var(--text-muted)]">
              WhatsApp-এ তোমার ক্লাস ও লক্ষ্য লিখে মেসেজ করো—আমরা ফ্রি পরামর্শ দেব! ({settings.whatsappDisplay})
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              settings.whatsappNumber,
              "আসসালামু আলাইকুম! আমার ক্লাস অনুযায়ী সঠিক কোর্স বাছাই করতে সাহায্য চাই।"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#052e16] shadow-lg shadow-[#25D366]/20 transition hover:brightness-105"
          >
            <MessageCircle className="h-5 w-5 fill-current" />
            <span>সরাসরি WhatsApp করো</span>
          </a>
        </div>
      </div>
    </section>
  );
}
