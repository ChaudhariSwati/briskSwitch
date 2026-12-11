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

const WORK_DIR = path.join(process.cwd(), "src", "content", "work");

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
