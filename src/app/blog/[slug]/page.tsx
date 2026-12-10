import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { JsonLd } from "@/components/layout/json-ld";
import { MdxContent } from "@/components/mdx/mdx-content";
import { TableOfContents } from "@/components/mdx/table-of-contents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import {
  formatDisplayDate,
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    path: `/blog/${post.slug}`,
    keywords: post.frontmatter.keywords,
    type: "article",
    publishedTime: post.frontmatter.publishedAt,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const related = getRelatedBlogPosts(post.slug, 2);
  const articleUrl = `${siteConfig.url}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: post.frontmatter.title,
            description: post.frontmatter.description,
            url: articleUrl,
            datePublished: post.frontmatter.publishedAt,
            authorName: post.frontmatter.author,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: siteConfig.url },
            { name: "Blog", url: `${siteConfig.url}/blog` },
            { name: post.frontmatter.title, url: articleUrl },
          ]),
        ]}
      />

      <article className="py-12 sm:py-16">
        <div className="container-page">
          <Link
            href="/blog"
            className="text-text-muted hover:text-text inline-flex items-center gap-1.5 text-sm font-medium"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All articles
          </Link>

          <header className="border-border mt-6 max-w-3xl space-y-4 border-b pb-8">
            <Badge variant="accent">{post.frontmatter.category}</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {post.frontmatter.title}
            </h1>
            <p className="text-text-secondary text-lg">{post.frontmatter.description}</p>
            <div className="text-text-muted flex flex-wrap items-center gap-4 pt-2 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <User aria-hidden="true" className="h-3.5 w-3.5" />
                {post.frontmatter.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                {formatDisplayDate(post.frontmatter.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                {post.readingTimeText}
              </span>
            </div>
          </header>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <MdxContent source={post.content} />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                <TableOfContents headings={post.toc} />
                <div className="border-border bg-surface space-y-3 rounded-[var(--radius-lg)] border p-5">
                  <p className="text-text text-sm font-semibold">
                    Want a walkthrough for your team?
                  </p>
                  <p className="text-text-muted text-xs leading-relaxed">
                    Talk directly with Rishabh or Aditya in Nagpur about Solar EPC CRM or custom
                    software.
                  </p>
                  <Button asChild size="sm" className="w-full">
                    <Link href="/contact#lead-form">
                      Book a free demo <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <section className="border-border mt-16 border-t pt-10">
              <h2 className="text-text text-xl font-bold">Related articles</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="border-border bg-surface hover:border-accent/60 rounded-[var(--radius-lg)] border p-5 transition-colors"
                  >
                    <p className="text-accent-ink text-xs font-medium">
                      {item.frontmatter.category}
                    </p>
                    <h3 className="text-text mt-1.5 text-lg font-semibold">
                      {item.frontmatter.title}
                    </h3>
                    <p className="text-text-muted mt-1.5 text-sm">{item.readingTimeText}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
