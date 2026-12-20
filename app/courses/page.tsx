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
    "ক্লাস ৬–১০, SSC 27, HSC 28 ও ফ্রি কোর্সসমূহ — সরাসরি অ্যাফিলিয়েট ডিসকাউন্ট লিংকে ভর্তি হোন।",
};

interface CoursesPageProps {
  searchParams: Promise<{ category?: string; q?: string }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const [{ category, q }, data] = await Promise.all([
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

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <CourseCatalog
          categories={data.categories}
          whatsappNumber={data.settings.whatsappNumber}
          initialCategorySlug={initialSlug}
          initialQuery={q ?? ""}
        />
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
