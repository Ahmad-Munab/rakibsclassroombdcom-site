import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { Category, Course, SiteSettings } from "@/db/schema";

interface FooterProps {
  settings: SiteSettings;
  categories: Category[];
  featuredCourses?: Course[];
}

const RC_LOGO_URL =
  "https://assets.codervai.com/site/1779644840327-cropped-image.webp";

export function Footer({
  settings,
  categories,
  featuredCourses = [],
}: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি কোর্সে ভর্তি হতে সাহায্য চাই।"
  );

  const runningBatches = featuredCourses.slice(0, 5);

  return (
    <footer className="mt-auto bg-[#0a0a0a] text-white border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-14 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          {/* Brand & Official Partner Info */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <Link href="/" className="inline-flex items-center gap-2 mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={RC_LOGO_URL}
                  alt={settings.brandName}
                  width={120}
                  height={36}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00f0ff]">
                Official Affiliate Partner · Code: RCSAVE
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1 text-sm text-white/55 leading-relaxed">
                <p>{settings.brandTagline}</p>
                <p className="text-xs text-white/45">
                  ভেরিফায়েড পার্টনার পেজ:{" "}
                  <a
                    href="https://rakibsclassroom.com/a/RCSAVE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00f0ff] underline hover:opacity-80"
                  >
                    rakibsclassroom.com/a/RCSAVE
                  </a>
                </p>
              </div>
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
          </div>

          {/* 3 Link Columns matching rakibsclassroom.com footer */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-5">
                Short Links
              </p>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/courses"
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    All Courses
                  </Link>
                </li>
                {categories.slice(0, 4).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/courses?category=${cat.slug}`}
                      className="text-sm text-white/55 hover:text-white transition-colors"
                    >
                      {cat.nameBn}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/books"
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    Book Store (বইসমূহ)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/promo-code"
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    Promo Code (RCSAVE)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/how-to-enroll"
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    ভর্তি ও ডিসকাউন্ট গাইড
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    স্টাডি ব্লগ ও টিপস
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-5">
                Running Batches
              </p>
              <ul className="space-y-3">
                {runningBatches.map((course) => (
                  <li key={course.id}>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="text-sm text-white/55 hover:text-white transition-colors line-clamp-1"
                    >
                      {course.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-5">
                Get the App
              </p>
              <a
                href="https://play.google.com/store/apps/details?id=com.rakibsclassroom.lms"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center w-full gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 hover:border-white/25 hover:bg-white/[0.08] transition-all duration-200"
              >
                <svg className="h-6 w-6 shrink-0" viewBox="0 0 512 512" aria-hidden="true">
                  <path fill="#00A0FF" d="M40 20 L232 256 L40 492 Q14 256 40 20 Z" />
                  <path fill="#00E676" d="M40 20 L354 190 L232 256 Z" />
                  <path fill="#FFCE00" d="M354 190 L476 256 L354 322 L232 256 Z" />
                  <path fill="#FF3A44" d="M40 492 L232 256 L354 322 Z" />
                </svg>
                <span className="flex flex-col leading-none text-left">
                  <span className="text-[9px] font-black uppercase tracking-[0.18em] text-white/40">
                    Android
                  </span>
                  <span className="mt-1 text-sm font-bold text-white">
                    Rakib&apos;s Classroom App
                  </span>
                </span>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 opacity-40 transition-transform group-hover:translate-x-1" />
              </a>
              <p className="mt-3 text-xs leading-relaxed text-amber-300/80">
                বিঃদ্রঃ ডিসকাউন্ট পেতে অ্যাপে না, আগে ব্রাউজারে আমাদের লিংক থেকে
                ভর্তি হোন—এরপর অ্যাপে লগইন করে ক্লাস করুন!
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] py-5 pb-20 sm:pb-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {settings.brandName} · Official Affiliate
            Partner (RCSAVE).
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50">
            <a
              href="https://rakibsclassroom.com/?ref=RCSAVE"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition-colors"
            >
              rakibsclassroom.com
            </a>
            <Link href="/courses" className="hover:text-white/80 transition-colors">
              All Courses
            </Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors">
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
