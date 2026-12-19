import Link from "next/link";
import { GraduationCap, MessageCircle, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { Category, SiteSettings } from "@/db/schema";

interface FooterProps {
  settings: SiteSettings;
  categories: Category[];
}

export function Footer({ settings, categories }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি কোর্সে ভর্তি হতে সাহায্য চাই।"
  );

  return (
    <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[var(--bg-page)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0097fe] to-[#0944df] text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-[var(--text-primary)]">
                  {settings.brandName}
                </div>
                <div className="text-xs text-[#0097fe] flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Official Affiliate
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {settings.brandTagline}
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 px-3.5 py-2 text-xs font-semibold text-[#25D366] transition hover:bg-[#25D366]/25"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp: {settings.whatsappDisplay}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              দ্রুত লিংক
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[var(--text-secondary)] hover:text-[#0097fe]"
                >
                  হোম
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-[var(--text-secondary)] hover:text-[#0097fe]"
                >
                  সকল কোর্স
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-[var(--text-secondary)] hover:text-[#0097fe]"
                >
                  ডিসকাউন্ট কিভাবে কাজ করে
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[var(--text-secondary)] hover:text-[#fbbf24]"
                >
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              কোর্স ক্যাটাগরি
            </h3>
            <ul className="space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/courses?category=${cat.slug}`}
                    className="text-[var(--text-secondary)] hover:text-[#0097fe]"
                  >
                    {cat.nameBn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Support */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              স্টুডেন্ট হেল্পলাইন
            </h3>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2.5">
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                কোর্স বাছাই, পেমেন্ট বা ডিসকাউন্ট নিয়ে যেকোনো প্রশ্ন থাকলে নির্দ্বিধায় মেসেজ করো!
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-2 text-xs font-bold text-[#052e16] transition hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                এখনই চ্যাট করো
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. Rakib&apos;s Classroom-এর
            অফিশিয়াল অ্যাফিলিয়েট পার্টনার।
          </p>
          <p>দ্রুত ভর্তি ও সেরা ডিসকাউন্টের জন্য সর্বদা শিক্ষার্থীদের পাশে।</p>
        </div>
      </div>
    </footer>
  );
}
