import { getStorefrontData } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import {
  ContactSection,
  HeroSection,
  PremiumShowcaseSection,
  TrustGridSection,
} from "@/components/home-sections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getStorefrontData();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={data.settings} />

      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          featuredCourses={data.featuredCourses}
          totalCourses={data.allCourses.length}
        />

        <PremiumShowcaseSection categories={data.categories} />

        <TrustGridSection
          settings={data.settings}
          totalCourses={data.allCourses.length}
        />

        <ContactSection settings={data.settings} />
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
