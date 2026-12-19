import {
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Tag,
} from "lucide-react";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";
import type { Course } from "@/db/schema";

interface CourseCardProps {
  course: Course;
  whatsappNumber: string;
  categoryName?: string;
}

export function CourseCard({
  course,
  whatsappNumber,
  categoryName,
}: CourseCardProps) {
  const isFree = course.originalPrice <= 0 && course.discountedPrice <= 0;
  const hasDiscount =
    !isFree &&
    course.originalPrice > 0 &&
    course.discountedPrice < course.originalPrice;
  const savings = hasDiscount
    ? course.originalPrice - course.discountedPrice
    : 0;
  const effectivePercent =
    course.discountPercent > 0
      ? course.discountPercent
      : hasDiscount
        ? Math.round((savings / course.originalPrice) * 100)
        : 0;

  const defaultWaMsg = isFree
    ? `আসসালামু আলাইকুম! আমি "${course.title}" ফ্রি কোর্সটি সম্পর্কে জানতে চাই।`
    : `আসসালামু আলাইকুম! আমি "${course.title}" কোর্সটি ডিসকাউন্ট মূল্যে (${formatBDT(course.discountedPrice || course.originalPrice)}) ভর্তি হতে চাই।`;

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    course.whatsappMessage?.trim() || defaultWaMsg
  );

  const buyHref = course.affiliateLink?.trim() || whatsappHref;

  const highlightLines = course.highlights
    ? course.highlights
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];

  return (
    <article className="rc-card group flex flex-col overflow-hidden rounded-2xl">
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0c1a36] via-[#0f172a] to-[#111827]">
        {course.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
            <GraduationCap className="h-10 w-10 text-[#0097fe]/70" />
            <span className="text-xs font-semibold text-[#94a3b8]">
              {categoryName || "Rakib's Classroom"}
            </span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {course.badge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0a0a0a]/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md border border-white/15">
              <Sparkles className="h-3 w-3 text-[#fbbf24]" />
              {course.badge}
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3">
          {isFree ? (
            <span className="inline-flex items-center rounded-full bg-[#25D366] px-3 py-1 text-xs font-extrabold text-[#052e16] shadow-md">
              ফ্রি কোর্স
            </span>
          ) : hasDiscount ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] px-3 py-1 text-xs font-extrabold text-[#0a0a0a] shadow-md">
              <Tag className="h-3 w-3" />
              {effectivePercent}% ছাড়
            </span>
          ) : null}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          {categoryName && (
            <span className="font-semibold text-[#0097fe]">{categoryName}</span>
          )}
          {course.instructorName && (
            <span className="truncate">{course.instructorName}</span>
          )}
        </div>

        <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)] group-hover:text-[#0097fe] transition-colors">
          {course.title}
        </h3>

        {course.shortDescription && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
            {course.shortDescription}
          </p>
        )}

        {highlightLines.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {highlightLines.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0097fe]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Pricing + CTAs */}
        <div className="mt-auto pt-5">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
            {isFree ? (
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold text-[#25D366]">
                  সম্পূর্ণ ফ্রি
                </span>
              </div>
            ) : (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-extrabold text-[#0097fe]">
                    {formatBDT(course.discountedPrice || course.originalPrice)}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm font-medium text-[var(--text-muted)] line-through">
                      {formatBDT(course.originalPrice)}
                    </span>
                  )}
                </div>
                {hasDiscount && (
                  <span className="rounded-md bg-[#fbbf24]/15 px-2 py-0.5 text-[11px] font-bold text-[#fbbf24]">
                    সাশ্রয় {formatBDT(savings)}
                  </span>
                )}
              </>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={buyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0097fe] to-[#0944df] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-[#0097fe]/20 transition hover:brightness-110"
            >
              <span>{isFree ? "ফ্রি এনরোল করো" : "কোর্সটি কিনুন"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-sm font-bold text-[#25D366] transition hover:bg-[#25D366] hover:text-[#052e16]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
