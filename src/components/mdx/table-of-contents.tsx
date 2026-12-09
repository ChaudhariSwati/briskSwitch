import type { TocHeading } from "@/lib/mdx";
import { cn } from "@/lib/utils";

export function TableOfContents({ headings }: { headings: TocHeading[] }) {
  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="border-border bg-surface rounded-[var(--radius-lg)] border p-5"
    >
      <p className="text-text-muted text-xs font-semibold tracking-wider uppercase">On this page</p>
      <ul className="mt-3 space-y-2 text-sm">
        {headings.map((heading) => (
          <li key={heading.id} className={cn(heading.level === 3 && "pl-3")}>
            <a
              href={`#${heading.id}`}
              className="text-text-secondary hover:text-accent-ink block transition-colors"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
