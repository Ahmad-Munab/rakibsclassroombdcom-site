import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookMarked, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import { BOOK_BUNDLES } from "@/lib/books-data";
import { AFFILIATE_CODE, STORE_REF_LINK } from "@/lib/affiliate-config";
import { buildWhatsAppUrl, formatBDT } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CopyCodeGo } from "@/components/copy-code-go";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Rakib's Classroom Book Store | SSC 27 ও HSC 28 কম্প্যাক্ট সিরিজ বই",
  description:
    "Rakib's Classroom × ACS-এর SSC 27 ও HSC 28 কম্প্যাক্ট সিরিজ এবং পদার্থ, রসায়ন, গণিত ও জীববিজ্ঞান বইয়ের বান্ডেল সরাসরি অফিশিয়াল পার্টনার লিংকে (RCSAVE) অর্ডার করুন।",
  alternates: { canonical: "/books" },
};

export default async function BooksPage() {
  const data = await getStorefrontData();
  const categories = ["HSC 28", "SSC 27", "HSC 27"] as const;

  const waHref = buildWhatsAppUrl(
    data.settings.whatsappNumber,
    `আসসালামু আলাইকুম! আমি Rakib's Classroom-এর বইয়ের বান্ডেল অর্ডার করতে চাই (${AFFILIATE_CODE})।`
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Hero Header */}
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-10 mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-bold text-amber-400 [html[data-theme='light']_&]:text-amber-700">
                <BookMarked className="h-3.5 w-3.5" />
                Official Book Store · {BOOK_BUNDLES.length} Book Bundles
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
                <Truck className="h-3.5 w-3.5" />
                সারাদেশে হোম ডেলিভারি
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Rakib&apos;s Classroom বুক স্টোর — SSC 27 ও HSC 28 কম্প্যাক্ট সিরিজ
            </h1>
            <p className="mt-3 max-w-3xl text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              ক্লাসের পাশাপাশি প্রিন্টেড লেকচার বুক ও প্র্যাকটিস শিট থাকলে প্রস্তুতি হয় দ্বিগুণ দ্রুত।
              নিচের যেকোনো বইয়ের বান্ডেল সরাসরি আমাদের অফিশিয়াল পার্টনার লিংক ({AFFILIATE_CODE})
              ব্যবহার করে ব্রাউজার থেকে অর্ডার করুন।
            </p>

            <div className="mt-6">
              <CopyCodeGo
                href={STORE_REF_LINK}
                label="পুরো বুক স্টোর ভিজিট করুন (RCSAVE)"
              />
            </div>
          </div>

          {/* Book Sections by Exam */}
          <div className="space-y-12">
            {categories.map((cat) => {
              const items = BOOK_BUNDLES.filter((b) => b.category === cat);
              if (items.length === 0) return null;

              return (
                <section key={cat}>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                        {cat} বইয়ের বান্ডেলসমূহ ({items.length})
                      </h2>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                        সরাসরি rakibsclassroom.com অফিশিয়াল স্টোর থেকে প্রিন্টেড কপি ডেলিভারি
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((book) => {
                      const save = Math.max(0, book.originalPrice - book.discountedPrice);
                      const bookWa = buildWhatsAppUrl(
                        data.settings.whatsappNumber,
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
                              <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-extrabold text-[#1d4ed8] shadow-sm">
                                {book.badge}
                              </span>
                              {save > 0 && (
                                <span className="absolute bottom-2 right-2 rounded-lg bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                                  ৳{save} সাশ্রয়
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
                </section>
              );
            })}
          </div>

          {/* Assisted Order Banner */}
          <div className="mt-14 rounded-3xl border border-emerald-500/25 bg-emerald-500/10 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                <ShieldCheck className="h-4 w-4" />
                অনলাইনে অর্ডার করতে সমস্যা হচ্ছে?
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
                WhatsApp-এ নক দিন — আমরাই আপনার অর্ডার ও কোর্স ভর্তি কনফার্ম করে দেব!
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                কোর্স + বই একসাথে নিলে কম্বো প্যাকেজে আরও সাশ্রয় পাওয়া যায়।
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#052e16] hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                WhatsApp হেল্প
              </a>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-bold text-[var(--text-primary)]"
              >
                সব কোর্স দেখুন
              </Link>
            </div>
          </div>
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
