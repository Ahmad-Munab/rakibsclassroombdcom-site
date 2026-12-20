"use client";

import { useMemo, useState } from "react";
import { ArrowRight, MessageCircle, Search } from "lucide-react";
import type { BookBundleItem } from "@/lib/books-data";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";

const BATCH_TABS = [
  { id: "all", label: "সব ব্যাচ" },
  { id: "HSC 28", label: "HSC 28" },
  { id: "SSC 27", label: "SSC 27" },
  { id: "HSC 27", label: "HSC 27" },
] as const;

const SUBJECT_TABS = [
  { id: "all", label: "সব বিষয়" },
  { id: "combo", label: "PCMB / কম্প্যাক্ট কম্বো" },
  { id: "physics", label: "পদার্থবিজ্ঞান (Physics)" },
  { id: "chemistry", label: "রসায়ন (Chemistry)" },
  { id: "math", label: "উচ্চতর গণিত (Math)" },
  { id: "biology", label: "জীববিজ্ঞান (Biology)" },
] as const;

function matchesSubject(book: BookBundleItem, subject: string): boolean {
  if (subject === "all") return true;
  const hay = `${book.title} ${book.id} ${book.badge} ${book.description}`.toLowerCase();
  if (subject === "combo") {
    return hay.includes("pcmb") || hay.includes("কম্প্যাক্ট") || hay.includes("compact");
  }
  if (subject === "physics") {
    return hay.includes("physics") || hay.includes("পদার্থ");
  }
  if (subject === "chemistry") {
    return hay.includes("chemistry") || hay.includes("রসায়ন") || hay.includes("রসায়ন");
  }
  if (subject === "math") {
    return hay.includes("math") || hay.includes("গণিত");
  }
  if (subject === "biology") {
    return hay.includes("biology") || hay.includes("জীববিজ্ঞান") || hay.includes("botany") || hay.includes("zoology");
  }
  return true;
}

export function BooksCatalog({
  books,
  whatsappNumber,
}: {
  books: BookBundleItem[];
  whatsappNumber: string;
}) {
  const [batch, setBatch] = useState<string>("all");
  const [subject, setSubject] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      if (batch !== "all" && book.category !== batch) return false;
      if (!matchesSubject(book, subject)) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.description.toLowerCase().includes(q) ||
        book.badge.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q)
      );
    });
  }, [books, batch, subject, query]);

  return (
    <div className="space-y-6">
      {/* Interactive Batch + Subject + Search Filter Bar */}
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Batch Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {BATCH_TABS.map((tab) => {
              const count =
                tab.id === "all"
                  ? books.length
                  : books.filter((b) => b.category === tab.id).length;
              const active = batch === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBatch(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                    active
                      ? "bg-[#1d4ed8] text-white shadow-md shadow-blue-600/20"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-soft)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="বই বা বিষয় খুঁজুন..."
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-input)] py-2.5 pl-10 pr-4 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1d4ed8] focus:outline-none"
            />
          </div>
        </div>

        {/* Subject-Wise Filter Pills */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mr-1">
            বিষয় অনুযায়ী:
          </span>
          {SUBJECT_TABS.map((sub) => {
            const active = subject === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSubject(sub.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-soft)] text-[var(--text-secondary)] hover:border-emerald-500"
                }`}
              >
                {sub.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredBooks.length === 0 ? (
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center">
          <p className="text-base font-bold text-[var(--text-primary)]">
            এই ফিল্টারে কোনো বই পাওয়া যায়নি।
          </p>
          <button
            type="button"
            onClick={() => {
              setBatch("all");
              setSubject("all");
              setQuery("");
            }}
            className="mt-3 rounded-xl bg-[#1d4ed8] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            সব বই দেখুন
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBooks.map((book) => {
            const save = Math.max(0, book.originalPrice - book.discountedPrice);
            const bookWa = buildWhatsAppUrl(
              whatsappNumber,
              `আসসালামু আলাইকুম! আমি "${book.title}" (${formatBDT(book.discountedPrice)}) বইয়ের বান্ডেলটি অর্ডার করতে চাই।`
            );
            return (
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
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#1d4ed8] shadow-sm">
                      {book.category} · {book.badge}
                    </span>
                    {save > 0 && (
                      <span className="absolute bottom-2 right-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1 text-xs font-black text-white shadow-md">
                        ৳{save} সাশ্রয়!
                      </span>
                    )}
                  </div>

                  <div className="p-5 pb-0">
                    <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug">
                      {book.title}
                    </h3>
                    <p className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
                      {book.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xl font-black text-[var(--text-primary)] tabular-nums">
                      {formatBDT(book.discountedPrice)}
                    </span>
                    {book.originalPrice > book.discountedPrice && (
                      <span className="ml-2 text-xs text-[var(--text-muted)] line-through">
                        {formatBDT(book.originalPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={bookWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp for ${book.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] text-[#25D366] hover:border-[#25D366]"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <a
                      href={book.affiliateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-green-700 transition"
                    >
                      <span>অর্ডার করুন</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
