import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Rakib's Classroom | অফিশিয়াল অ্যাফিলিয়েট পার্টনার (RCSAVE)",
  description:
    "Rakib's Classroom-এর অফিশিয়াল অ্যাফিলিয়েট পার্টনার। ক্লাস ৬–১০, SSC 27 ও HSC 28 কোর্স, বান্ডেল ও কম্বো সরাসরি ডিসকাউন্ট লিংকে এবং WhatsApp গাইডলাইনে।",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('rc-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.backgroundColor = theme === 'light' ? '#ffffff' : '#0a0a0a';
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${hindSiliguri.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="rc-shell min-h-full flex flex-col selection:bg-[#0097fe]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
