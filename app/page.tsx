import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CourseCatalog } from "@/components/course-catalog";
import { HeroSection, HowItWorksSection } from "@/components/home-sections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getStorefrontData();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={data.settings} />

      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          totalCourses={data.allCourses.length}
        />

        {/* Premium Courses & Categories Section */}
        <section id="courses" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0097fe]">
                Rakib&apos;s Classroom Courses
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
                প্রিমিয়াম ও একাডেমিক{" "}
                <span className="text-[#0097fe]">কোর্সসমূহ</span>
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0097fe] hover:underline"
            >
              <span>সব কোর্স আলাদা পেজে দেখো</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <CourseCatalog
            categories={data.categories}
            whatsappNumber={data.settings.whatsappNumber}
          />
        </section>

        <HowItWorksSection settings={data.settings} />
      </main>

      <Footer settings={data.settings} categories={data.categories} />
      <FloatingWhatsapp whatsappNumber={data.settings.whatsappNumber} />
    </div>
  );
}
