import Link from "next/link";
import { ArrowRight, GraduationCap, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";
import {
  AFFILIATE_CODE,
  buildDirectCheckoutLink,
  ensureRefLink,
  getStackedPriceBreakdown,
} from "@/lib/affiliate-config";
import { OfferCountdown } from "@/components/offer-countdown";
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
  const isFree = course.discountedPrice <= 0;
  const pricing = getStackedPriceBreakdown(course);
  const strikePrice = Math.max(pricing.regularPrice, pricing.officialPrice);
  const totalRealSavings = Math.max(0, strikePrice - pricing.lowestEffectivePrice);
  const hay = `${course.slug} ${course.title}`.toLowerCase();
  const isKistiEligible =
    !isFree &&
    course.discountedPrice >= 6000 &&
    !hay.includes("hsc") &&
    !hay.includes("pcmb");
  const kistiTodayAmount = Math.round(pricing.officialPrice * 0.6);

  const defaultWaMsg = isFree
    ? `আসসালামু আলাইকুম! আমি "${course.title}" ফ্রি কোর্সটি সম্পর্কে জানতে চাই।`
    : `আসসালামু আলাইকুম! আমি "${course.title}" (${formatBDT(course.discountedPrice)}) কোর্সে ${AFFILIATE_CODE} কোড দিয়ে ভর্তি হতে চাই।`;

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    course.whatsappMessage?.trim() || defaultWaMsg
  );

  const detailHref = `/courses/${course.slug}`;
  const directBuyHref = isFree
    ? ensureRefLink(course.affiliateLink)
    : buildDirectCheckoutLink(
        course.affiliateLink,
        pricing.earlyBirdDiscount > 0
      );

  return (
    <article className="rc-course-card group rounded-2xl overflow-hidden shadow-sm flex flex-col">
      {/* Thumbnail links to dedicated SEO Course Detail page */}
      <Link
        href={detailHref}
        className="relative aspect-video bg-[var(--bg-soft)] overflow-hidden block"
      >
        {course.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
            <GraduationCap className="h-9 w-9 text-[var(--text-muted)]" />
            <span className="text-xs font-semibold text-[var(--text-muted)]">
              {categoryName || "Rakib's Classroom"}
            </span>
          </div>
        )}

        {(isFree || course.badge) && (
          <span
            className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-sm ${
              isFree
                ? "bg-green-600 text-white"
                : "bg-[#0a0a0a]/85 text-amber-300 border border-white/15 backdrop-blur-md"
            }`}
          >
            {isFree ? "Free" : course.badge}
          </span>
        )}

        {!isFree && totalRealSavings > 0 && (
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1 text-xs font-black text-white shadow-lg shadow-emerald-700/30">
            <Sparkles className="h-3.5 w-3.5" />
            ৳{totalRealSavings.toLocaleString("en-US")} ছাড়!
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <Link
          href={detailHref}
          className="font-bold text-[var(--text-primary)] mb-1 line-clamp-1 group-hover:text-[var(--rc-orange)] transition-colors"
          title={course.title}
        >
          {course.title}
        </Link>

        {course.shortDescription ? (
          <p className="text-xs text-[var(--text-muted)] mb-3 line-clamp-2 leading-relaxed">
            {course.shortDescription}
          </p>
        ) : (
          <p className="text-xs text-[var(--text-muted)] mb-3 line-clamp-2 leading-relaxed">
            {course.highlights
              ? course.highlights.split("\n").join(" · ")
              : `${categoryName || "Rakib's Classroom"} — অফিশিয়াল কোর্স`}
          </p>
        )}

        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <div className="min-w-0">
            {isFree ? (
              <span className="text-base font-black text-green-500">
                ফ্রি কোর্স
                {course.originalPrice > 0 && (
                  <span className="text-xs text-[var(--text-muted)] font-medium line-through ml-1.5">
                    {formatBDT(course.originalPrice)}
                  </span>
                )}
              </span>
            ) : (
              <div className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-lg font-black text-[var(--text-primary)] tabular-nums leading-tight">
                    {formatBDT(pricing.lowestEffectivePrice)}
                    {strikePrice > pricing.lowestEffectivePrice && (
                      <span className="text-xs text-[var(--text-muted)] font-medium line-through ml-1">
                        {formatBDT(strikePrice)}
                      </span>
                    )}
                  </span>
                  <OfferCountdown variant="compact" />
                </div>
                {isKistiEligible ? (
                  <span className="text-[10px] font-extrabold text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-400">
                    💳 ৬০% কিস্তিতে আজ মাত্র {formatBDT(kistiTodayAmount)}
                  </span>
                ) : (
                  pricing.totalExtraSavings > 0 && (
                    <span className="text-[10px] font-semibold text-emerald-600 [html[data-theme='dark']_&]:text-emerald-400">
                      🔒 সর্বোচ্চ ছাড় আনলক: WhatsApp / {AFFILIATE_CODE}
                    </span>
                  )
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp-এ জিজ্ঞাসা করো"
              aria-label={`WhatsApp support for ${course.title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] text-[#25D366] hover:border-[#25D366] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
            </a>

            <Link
              href={detailHref}
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] px-2.5 py-1.5 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <span>বিস্তারিত</span>
            </Link>

            <a
              href={directBuyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl bg-green-600 px-2.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-green-700"
            >
              <span>{isFree ? "জয়েন" : "ভর্তি"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
