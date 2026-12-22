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
  title: "Rakib's Classroom × ACS — কোর্স রিভিউ, প্রোমো কোড (RCSAVE) ও ভর্তি গাইড",
  description:
    "Rakib's Classroom × ACS প্রোমো কোড (RCSAVE), ক্লাস ৬–১০, SSC 27/28 মাস্টার কোর্স, HSC 28 (PCMB + ChemShifu) রিভিউ এবং ৳২০০ পর্যন্ত অতিরিক্ত ডিসকাউন্টের সম্পূর্ণ গাইড।",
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
            {BLOG_POSTS.map((post) => {
              const coverUrl =
                data.allCourses.find((c) => c.slug === post.coverSlug)
                  ?.thumbnailUrl ||
                data.featuredCourses[0]?.thumbnailUrl ||
                "";

              return (
                <article
                  key={post.slug}
                  className="group rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden flex flex-col justify-between transition hover:border-[var(--border-strong)] hover:shadow-lg"
                >
                  <div>
                    {coverUrl && (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-video block overflow-hidden bg-[var(--bg-soft)]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={coverUrl}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-slate-950/80 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white border border-white/15">
                          {post.category}
                        </span>
                      </Link>
                    )}

                    <div className="p-5 sm:p-6 pb-0">
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] mb-2.5">
                        <span className="rounded-full bg-[var(--rc-blue)]/15 px-2.5 py-0.5 font-bold text-[var(--rc-blue)]">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>

                      <Link href={`/blog/${post.slug}`}>
                        <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--rc-blue)] transition-colors leading-snug">
                          {post.title}
                        </h2>
                      </Link>
                      <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mx-5 sm:mx-6 mt-5 mb-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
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
              );
            })}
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
