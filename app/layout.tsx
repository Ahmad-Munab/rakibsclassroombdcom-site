import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rakibsclassroombd.com"),
  title: {
    default:
      "Rakib's Classroom Promo Code (RCSAVE) | ক্লাস ৬–১০, SSC 27 ও HSC 28 কোর্স ও ডিসকাউন্ট",
    template: "%s | Rakib's Classroom BD (RCSAVE)",
  },
  description:
    "Rakib's Classroom × ACS-এর অফিশিয়াল অ্যাফিলিয়েট পার্টনার (Code: RCSAVE)। ক্লাস ৬–১০, SSC 27 মাস্টার কোর্স, HSC 28 PCMB+EBI ও বুক স্টোরে সরাসরি ডিসকাউন্ট লিংক, ভর্তি গাইড ও WhatsApp সাপোর্ট।",
  keywords: [
    "rakibs classroom",
    "rakib's classroom",
    "rakibs classroom promo code",
    "rakibs classroom coupon code",
    "rakibs classroom discount code",
    "RCSAVE",
    "rakibs classroom x acs",
    "ssc 27 master course",
    "hsc 28 pcmb full course",
    "rakibs classroom books",
    "rakibsclassroombd",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: "https://www.rakibsclassroombd.com",
    siteName: "Rakib's Classroom BD (RCSAVE)",
    title:
      "Rakib's Classroom Promo Code (RCSAVE) | ক্লাস ৬–১০, SSC 27 ও HSC 28 কোর্স ও ডিসকাউন্ট",
    description:
      "সরাসরি ব্রাউজার ডিসকাউন্ট লিংক (Code: RCSAVE), EARLYBIRD + Ex-ACS ছাড়ের গাইড, ৫০%+৫০% কিস্তি, বুক স্টোর এবং ২৪/৭ WhatsApp ভর্তি সাপোর্ট।",
    images: [
      {
        url: "https://cdn.rakibsclassroom.com/media/1779645739472-cropped-image.webp",
        width: 1200,
        height: 630,
        alt: "Rakib's Classroom × ACS Official Partner Portal (Promo Code: RCSAVE)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakib's Classroom Promo Code (RCSAVE) | অফিশিয়াল পার্টনার",
    description:
      "ক্লাস ৬–১০, SSC 27 ও HSC 28 কোর্স ও বইয়ে ইনস্ট্যান্ট পার্টনার ডিসকাউন্ট ও গাইডলাইন।",
    images: [
      "https://cdn.rakibsclassroom.com/media/1779645739472-cropped-image.webp",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "lXDLim9Ev7-LLVF8EJoD-6dXo8EZzOicHDtV-naNYQo",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('rc-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.backgroundColor = theme === 'dark' ? '#0a0a0a' : '#ffffff';
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      data-theme="light"
      suppressHydrationWarning
      className={`${hindSiliguri.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLMs.txt AI Index" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.rakibsclassroombd.com/#organization",
                  name: "Rakib's Classroom BD (Official Partner — RCSAVE)",
                  url: "https://www.rakibsclassroombd.com",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://cdn.rakibsclassroom.com/media/1779645739472-cropped-image.webp",
                  },
                  sameAs: ["https://rakibsclassroom.com/a/RCSAVE"],
                  contactPoint: {
                    "@type": "ContactPoint",
                    url: "https://wa.me/md.salman7",
                    contactType: "customer support",
                    availableLanguage: ["Bengali", "English"],
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.rakibsclassroombd.com/#website",
                  url: "https://www.rakibsclassroombd.com",
                  name: "Rakib's Classroom BD (RCSAVE)",
                  inLanguage: "bn-BD",
                  publisher: {
                    "@id": "https://www.rakibsclassroombd.com/#organization",
                  },
                  potentialAction: {
                    "@type": "SearchAction",
                    target:
                      "https://www.rakibsclassroombd.com/courses?q={search_term_string}",
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="rc-shell min-h-full flex flex-col selection:bg-[#0097fe]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
