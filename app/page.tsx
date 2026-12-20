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
import {
  BooksPreviewSection,
  CourseDiscountCalculatorSection,
  HomeFaqSection,
  TeacherPanelSection,
} from "@/components/home-extras";
import {
  MobileAppBottomBar,
  SmartCourseWizard,
  VerifiedReviewsSection,
  WhyPartnerComparison,
} from "@/components/tenx-upgrades";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getStorefrontData();

  // Curate top hero slides across SSC 27, HSC 28, Class 10, and Class 8 so all major programs appear right at the top
  const prioritySlugs = [
    "smc27",
    "hsc-28-pcmb-ebi-full",
    "hsc-28-biology-academic-all-cycles",
    "acs-class-10-science-full",
    "acs-class8",
  ];
  const heroSlides = [
    ...prioritySlugs
      .map((slug) => data.allCourses.find((c) => c.slug === slug))
      .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    ...data.featuredCourses.filter((c) => !prioritySlugs.includes(c.slug)),
  ].slice(0, 6);

  const categoryMap: Record<number, string> = {};
  for (const cat of data.categories) {
    categoryMap[cat.id] = cat.slug;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={data.settings} />

      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          featuredCourses={heroSlides}
          totalCourses={data.allCourses.length}
        />

        <SmartCourseWizard
          allCourses={data.allCourses}
          categoryMap={categoryMap}
          whatsappNumber={data.settings.whatsappNumber}
        />

        <PremiumShowcaseSection categories={data.categories} />

        <WhyPartnerComparison whatsappNumber={data.settings.whatsappNumber} />

        <CourseDiscountCalculatorSection categories={data.categories} />

        <BooksPreviewSection />

        <TeacherPanelSection />

        <VerifiedReviewsSection />

        <TrustGridSection
          settings={data.settings}
          totalCourses={data.allCourses.length}
        />

        <HomeFaqSection />

        <ContactSection settings={data.settings} />
      </main>

      <Footer
        settings={data.settings}
        categories={data.categories}
        featuredCourses={data.featuredCourses}
      />
      <FloatingWhatsapp whatsappNumber={data.settings.whatsappNumber} />
      <MobileAppBottomBar whatsappNumber={data.settings.whatsappNumber} />
    </div>
  );
}
