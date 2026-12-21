import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { getStorefrontData } from "@/lib/data";
import { BLOG_POSTS } from "@/lib/blog-data";
import { HOME_REF_LINK, SITE_URL } from "@/lib/affiliate-config";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { CopyCodeGo } from "@/components/copy-code-go";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "পোস্ট পাওয়া যায়নি" };

  const data = await getStorefrontData();
  const coverUrl =
    data.allCourses.find((c) => c.slug === post.coverSlug)?.thumbnailUrl ||
    data.featuredCourses[0]?.thumbnailUrl;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: coverUrl ? [{ url: coverUrl, alt: post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: coverUrl ? [coverUrl] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const data = await getStorefrontData();
  const coverUrl =
    data.allCourses.find((c) => c.slug === post.coverSlug)?.thumbnailUrl ||
    data.featuredCourses[0]?.thumbnailUrl;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    ...(coverUrl ? { image: [coverUrl] } : {}),
    author: {
      "@type": "Person",
      name: "Md. Salman",
    },
    publisher: {
      "@type": "Organization",
      name: "Rakib's Classroom BD (RCSAVE)",
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-24 pb-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--rc-blue)] hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            সব ব্লগ পোস্টে ফিরে যান
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] mb-3">
            <span className="rounded-full bg-[var(--rc-blue)]/15 px-3 py-1 font-bold text-[var(--rc-blue)]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
            <span>আপডেট: {post.publishedAt}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-base text-[var(--text-muted)] leading-relaxed">
            {post.excerpt}
          </p>

          {coverUrl && (
            <div className="mt-6 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverUrl}
                alt={post.title}
                className="w-full aspect-video object-cover block"
              />
            </div>
          )}

          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
              এখনই ডিসকাউন্টে ভর্তি হতে চান?
            </h3>
            <CopyCodeGo href={HOME_REF_LINK} />
            <Link
              href={post.ctaHref}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--rc-blue)] hover:underline"
            >
              <span>{post.ctaText}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </article>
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
