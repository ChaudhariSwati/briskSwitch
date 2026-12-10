import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate, getAllBlogPosts } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Solar EPC CRM & Custom Software Guides",
  description:
    "Practical articles by Setu Solution on Solar EPC CRM workflows, PM Surya Ghar compliance, and custom software vs. SaaS decisions for Indian businesses.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <section className="hero-mesh border-border border-b py-14 sm:py-20">
        <div className="container-page max-w-3xl space-y-4">
          <Badge variant="accent">Engineering & Operations Notes</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Guides for Solar EPCs and growing SMBs.
          </h1>
          <p className="text-text-secondary text-base sm:text-lg">
            Plain-language playbooks on running cleaner field operations, compliance tracking, and
            deciding when custom software pays off.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid auto-rows-fr gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border-border bg-surface hover:border-border-strong flex h-full flex-col rounded-[var(--radius-lg)] border p-6 transition-colors"
            >
              <div className="flex-1 space-y-3">
                <div className="text-text-muted flex flex-wrap items-center gap-3 text-xs">
                  <Badge variant="default">{post.frontmatter.category}</Badge>
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                    {post.readingTimeText}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                    {formatDisplayDate(post.frontmatter.publishedAt)}
                  </span>
                </div>

                <h2 className="text-text text-2xl font-bold">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-accent-strong transition-colors"
                  >
                    {post.frontmatter.title}
                  </Link>
                </h2>

                <p className="text-text-secondary text-sm leading-relaxed">
                  {post.frontmatter.description}
                </p>
              </div>

              <div className="border-border mt-auto flex items-center justify-between border-t pt-4">
                <span className="text-text-muted text-xs font-medium">
                  By {post.frontmatter.author}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-accent-strong inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                >
                  Read guide <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
