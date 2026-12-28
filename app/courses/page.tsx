import type { Metadata } from "next";
import { getStorefrontData } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CourseCatalog } from "@/components/course-catalog";

export const dynamic = "force-dynamic";

const CATEGORY_META: Record<string, { title: string; description: string }> = {
  "class-6-8": {
    title: "Class 6–8 Academic Course 2027",
    description:
      "Rakib's Classroom × ACS Class 6, 7 & 8 Full Year Academic Course 2027. EARLYBIRD + RCSAVE instant discount, 60/40 Kisti & free Official Hoodie gift.",
  },
  "class-9": {
    title: "Class 9 Academic Course 2027 (SSC 28)",
    description:
      "Rakib's Classroom × ACS Class 9 Science, PCMMB, Arts & Commerce Academic Course 2027. EARLYBIRD + RCSAVE discount, 60/40 Kisti & free Hoodie + Water Bottle.",
  },
  "class-10": {
    title: "Class 10 Academic Course 2027 (SSC 27)",
    description:
      "Rakib's Classroom × ACS Class 10 Science, PCMMB, Arts & Commerce Academic Course 2027. EARLYBIRD + RCSAVE discount, 60/40 Kisti & free Hoodie + Water Bottle.",
  },
  "ssc-27": {
    title: "SSC 27 Master Course (Science, Arts & Commerce)",
    description:
      "Rakib's Classroom × ACS SSC 27 Master Course (120+ classes + Compact Books). Instant RCSAVE partner discount via direct browser checkout.",
  },
  "hsc-28": {
    title: "HSC 28 Academic Courses (PCMB, EBI & Cycles)",
    description:
      "Rakib's Classroom × ACS HSC 28 PCMB + EBI Full, EBI Full Combo, Physics, Chemistry (ChemShifu), Math & Biology cycles with instant RCSAVE discount.",
  },
  "free-courses": {
    title: "Free Courses (SSC & Class 6–10)",
    description:
      "100% Free courses from Rakib's Classroom × ACS — SSC Physics, Chemistry, Higher Math, General Math & Biology Basic to Advance.",
  },
};

export async function generateMetadata({
  searchParams,
}: CoursesPageProps): Promise<Metadata> {
  const { category } = await searchParams;
  const matched = category ? CATEGORY_META[category] : undefined;
  if (matched) {
    return {
      title: matched.title,
      description: matched.description,
      alternates: { canonical: `/courses?category=${category}` },
    };
  }
  return {
    title: "Courses (Class 6–10, SSC 27 & HSC 28)",
    description:
      "Explore all 96+ Rakib's Classroom × ACS paid & free courses (Class 6–10, SSC 27, HSC 28 PCMB & EBI) with official RCSAVE partner discount & 60/40 Kisti.",
    alternates: { canonical: "/courses" },
  };
}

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
