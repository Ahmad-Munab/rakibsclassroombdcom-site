import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import { BLOG_POSTS } from "@/lib/blog-data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "স্টাডি ব্লগ ও কোর্স গাইড | Rakib's Classroom × ACS",
  description:
    "Rakib's Classroom প্রোমো কোড গাইড, SSC 27 মাস্টার কোর্স রিভিউ, HSC 28 কেমিস্ট্রি টিচার তুলনা এবং ক্লাস ৬–১০ ভর্তি টিপস।",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const data = await getStorefrontData();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rc-blue)]/15 px-3 py-1 text-xs font-bold text-[var(--rc-blue)] mb-3">
              <BookOpen className="h-3.5 w-3.5" />
              Student Guides &amp; SEO Blog
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
              স্টাডি ব্লগ, কোর্স রিভিউ ও ডিসকাউন্ট গাইড
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
              সঠিক কোর্স বাছাই, প্রোমো কোড ব্যবহার এবং পরীক্ষার প্রস্তুতি নিয়ে আমাদের বিস্তারিত
              গাইডগুলো পড়ুন।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col justify-between transition hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] mb-3">
                    <span className="rounded-full bg-[var(--rc-blue)]/15 px-2.5 py-0.5 font-bold text-[var(--rc-blue)]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] hover:text-[var(--rc-orange)] transition-colors leading-snug">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <span className="text-xs text-[var(--text-muted)]">
                    আপডেট: {post.publishedAt}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--rc-blue)] hover:underline"
                  >
                    <span>পুরো গাইড পড়ুন</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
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
