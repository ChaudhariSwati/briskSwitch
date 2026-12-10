import fs from "fs";
import path from "path";
import matter from "gray-matter";

export function computeReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function formatDisplayDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getRealWorkImagePath(slug: string): string | null {
  const rel = `/work/${slug}.png`;
  if (fs.existsSync(path.join(process.cwd(), "public", "work", `${slug}.png`))) {
    return rel;
  }
  return null;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  category: string;
  tags: string[];
  keywords?: string[];
  draft?: boolean;
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
  readingTimeText: string;
  toc: TocHeading[];
}

export interface WorkFrontmatter {
  title: string;
  description: string;
  client: string;
  sector: string;
  location: string;
  publishedAt: string;
  deliverables: string[];
  outcomeSummary: string;
  screenImage?: string;
  screenCaption?: string;
  quote?: string;
  quoteAuthor?: string;
  quoteVerified?: boolean;
}

export interface WorkCaseStudy {
  slug: string;
  frontmatter: WorkFrontmatter;
  content: string;
  readingTimeText: string;
}

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");
const WORK_DIR = path.join(process.cwd(), "src", "content", "work");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~()[\]{}!?.:,;'"]/g, "")
    .replace(/&/g, "")
    .replace(/\s+/g, "-");
}

function extractToc(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split(/\r?\n/);
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const level = match[1]!.length as 2 | 3;
    const rawText = match[2]!.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
    headings.push({
      id: slugifyHeading(rawText),
      text: rawText,
      level,
    });
  }

  return headings;
}

export function getAllBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx"));

  const posts = files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
      const { data, content } = matter(raw);
      const frontmatter = data as BlogFrontmatter;
      return {
        slug,
        frontmatter,
        content,
        readingTimeText: computeReadingTime(content),
        toc: extractToc(content),
      };
    })
    .filter((post) => !post.frontmatter.draft);

  return posts.sort(
    (a, b) =>
      new Date(b.frontmatter.publishedAt).getTime() - new Date(a.frontmatter.publishedAt).getTime()
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(currentSlug: string, limit = 2): BlogPost[] {
  const all = getAllBlogPosts();
  const current = all.find((p) => p.slug === currentSlug);
  const others = all.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  return others
    .sort((a, b) => {
      const aOverlap = a.frontmatter.tags.filter((t) =>
        current.frontmatter.tags.includes(t)
      ).length;
      const bOverlap = b.frontmatter.tags.filter((t) =>
        current.frontmatter.tags.includes(t)
      ).length;
      return bOverlap - aOverlap;
    })
    .slice(0, limit);
}

export function getAllWorkStudies(): WorkCaseStudy[] {
  if (!fs.existsSync(WORK_DIR)) return [];
  const files = fs.readdirSync(WORK_DIR).filter((file) => file.endsWith(".mdx"));

  const studies = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(WORK_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    return {
      slug,
      frontmatter: data as WorkFrontmatter,
      content,
      readingTimeText: computeReadingTime(content),
    };
  });

  return studies.sort(
    (a, b) =>
      new Date(b.frontmatter.publishedAt).getTime() - new Date(a.frontmatter.publishedAt).getTime()
  );
}

export function getWorkStudyBySlug(slug: string): WorkCaseStudy | undefined {
  return getAllWorkStudies().find((study) => study.slug === slug);
}
