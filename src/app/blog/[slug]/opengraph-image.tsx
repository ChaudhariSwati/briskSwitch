import { ImageResponse } from "next/og";

export const dynamic = "force-static";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/mdx";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0b0c10",
        color: "#f3f4f7",
        padding: "64px",
        fontFamily: "system-ui, sans-serif",
        borderBottom: "10px solid #ff7a00",
      }}
    >
      <div style={{ display: "flex", gap: "8px", fontSize: "26px", fontWeight: 800 }}>
        <span>SETU</span>
        <span style={{ color: "#ff7a00" }}>SOLUTION</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
        <div style={{ fontSize: "18px", color: "#ff9838", fontWeight: 700 }}>
          {post?.frontmatter.category ?? "BLOG"}
        </div>
        <div style={{ fontSize: "46px", fontWeight: 800, lineHeight: 1.15 }}>
          {post?.frontmatter.title ?? "Setu Solution Blog"}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "20px",
          color: "#c5c9d6",
        }}
      >
        <span>{post?.frontmatter.author ?? "Setu Solution"}</span>
        <span style={{ color: "#ff7a00", fontWeight: 700 }}>setusolution.in/blog</span>
      </div>
    </div>,
    { ...size }
  );
}
