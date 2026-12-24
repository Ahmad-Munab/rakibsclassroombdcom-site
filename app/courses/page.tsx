import type { Metadata } from "next";
import { getStorefrontData } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CourseCatalog } from "@/components/course-catalog";

export const dynamic = "force-dynamic";

const CATEGORY_META: Record<string, { title: string; description: string }> = {
  "class-6-8": {
    title: "Class 6, 7 & 8 Academic Course 2027 | Rakib's Classroom × ACS (৳২০০ ছাড়)",
    description:
      "Rakib's Classroom × ACS ক্লাস ৬, ৭ ও ৮ ফুল ইয়ার একাডেমিক কোর্স ২০২৭। EARLYBIRD + Ex-AFS + RCSAVE কোডে সর্বোচ্চ ৳২,২০০ ছাড় ও ৫০%+৫০% কিস্তিতে ভর্তি হোন।",
  },
  "class-9": {
    title: "Class 9 Academic Course 2027 (SSC 2028) | Rakib's Classroom × ACS (RCSAVE)",
    description:
      "SSC 2028 ব্যাচের ক্লাস ৯ সায়েন্স, আর্টস ও কমার্স ফুল একাডেমিক কোর্স ২০২৭। EARLYBIRD + Ex-ACS + RCSAVE কোডে ৳২,২০০ পর্যন্ত ছাড় ও ৫০% কিস্তি সুবিধা।",
  },
  "class-10": {
    title: "Class 10 Academic Course 2027 (SSC 27) | Rakib's Classroom × ACS (RCSAVE)",
    description:
      "ক্লাস ১০ বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা ফুল একাডেমিক কোর্স ২০২৭। EARLYBIRD + Ex-ACS + RCSAVE কোডে সর্বোচ্চ ছাড় ও ৫০%+৫০% কিস্তিতে ভর্তি হোন।",
  },
  "ssc-27": {
    title: "SSC 27 Master Course (Science, Arts & Commerce) | Rakib's Classroom (RCSAVE)",
    description:
      "Rakib's Classroom × ACS SSC 27 মাস্টার কোর্স (১২০+ ক্লাস + কম্প্যাক্ট বই)। RCSAVE কোডে ৳১৫০ ইনস্ট্যান্ট ছাড় + Ex-ACS ৳৫০০ ডিসকাউন্ট! সরাসরি ব্রাউজার লিংকে ভর্তি হোন।",
  },
  "hsc-28": {
    title: "HSC 28 Academic Courses (PCMB, EBI, ChemShifu) | Rakib's Classroom (RCSAVE)",
    description:
      "ACS HSC 28 PCMB + EBI ফুল বান্ডেল, ChemShifu ও একক সাইকেল কোর্সসমূহ। RCSAVE প্রোমো কোডে অফিশিয়াল সর্বোচ্চ ৳২০০ ইনস্ট্যান্ট ডিসকাউন্ট ও বুক বান্ডেল।",
  },
  "free-courses": {
    title: "Rakib's Classroom Free Courses (৳০) — SSC & Class 6–10 Basic to Advance",
    description:
      "Rakib's Classroom × ACS-এর ১০০% ফ্রি কোর্স (SSC Physics, Chemistry, Higher Math, General Math, Biology Basic to Advance) — আজই বিনামূল্যে ক্লাস শুরু করুন।",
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
    title: "Rakib's Classroom Courses — ক্লাস ৬–১০, SSC 27/28, HSC 28 ও ফ্রি কোর্স (RCSAVE)",
    description:
      "Rakib's Classroom × ACS-এর ৯৬+ পেইড ও ফ্রি কোর্স (Class 6–10, SSC 27/28, HSC 28 PCMB, EBI, ChemShifu, Arts & Commerce) — সরাসরি অফিশিয়াল ডিসকাউন্ট লিংকে (RCSAVE) ৳২০০ পর্যন্ত অতিরিক্ত ছাড়ে ভর্তি হোন।",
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
