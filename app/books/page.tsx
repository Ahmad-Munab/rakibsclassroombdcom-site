import type { Metadata } from "next";
import Link from "next/link";
import { BookMarked, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import { BOOK_BUNDLES } from "@/lib/books-data";
import { AFFILIATE_CODE, STORE_REF_LINK } from "@/lib/affiliate-config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CopyCodeGo } from "@/components/copy-code-go";
import { BooksCatalog } from "@/components/books-catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Rakib's Classroom Book Store | SSC 27/28 ও HSC 28 কম্প্যাক্ট সিরিজ বই (RCSAVE)",
  description:
    "Rakib's Classroom × ACS-এর SSC 27/28 ও HSC 28 কম্প্যাক্ট সিরিজ এবং পদার্থ, রসায়ন (ChemShifu), গণিত ও জীববিজ্ঞান বইয়ের বান্ডেল সরাসরি অফিশিয়াল পার্টনার লিংকে (RCSAVE) অর্ডার করুন।",
  alternates: { canonical: "/books" },
};

export default async function BooksPage() {
  const data = await getStorefrontData();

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

          {/* Interactive Subject & Batch Filterable Book Catalog */}
          <BooksCatalog
            books={BOOK_BUNDLES}
            whatsappNumber={data.settings.whatsappNumber}
          />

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
