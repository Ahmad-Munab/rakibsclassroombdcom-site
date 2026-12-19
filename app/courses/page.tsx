import type { Metadata } from "next";
import { getStorefrontData } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CourseCatalog } from "@/components/course-catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "সকল কোর্স | Rakib's Classroom Partner",
  description:
    "ক্লাস ৬–১০, SSC 27, HSC 28 ও ফ্রি কোর্সসমূহ — এক্সক্লুসিভ অ্যাফিলিয়েট ডিসকাউন্টে ভর্তি হোন।",
};

interface CoursesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const [{ category }, data] = await Promise.all([
    searchParams,
    getStorefrontData(),
  ]);

  const initialSlug =
    category && data.categories.some((c) => c.slug === category)
      ? category
      : "all";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={data.settings} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0097fe]">
            All Categories &amp; Batches
          </span>
          <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            সকল <span className="text-[#0097fe]">কোর্সসমূহ</span>
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-muted)]">
            নিচের ক্যাটাগরি থেকে তোমার ক্লাস বা ব্যাচ সিলেক্ট করো। প্রতিটি কোর্সেই
            অরিজিনাল ফির চেয়ে বিশেষ অ্যাফিলিয়েট ডিসকাউন্ট এবং WhatsApp সাপোর্ট থাকছে।
          </p>
        </div>

        <CourseCatalog
          categories={data.categories}
          whatsappNumber={data.settings.whatsappNumber}
          initialCategorySlug={initialSlug}
        />
      </main>

      <Footer settings={data.settings} categories={data.categories} />
      <FloatingWhatsapp whatsappNumber={data.settings.whatsappNumber} />
    </div>
  );
}
