import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[65vh] flex-col items-start justify-center py-20">
      <p className="text-accent-ink font-mono text-xs font-semibold tracking-widest uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        We could not find that page.
      </h1>
      <p className="text-text-muted mt-3 max-w-md text-base">
        The link may have moved or the URL was typed incorrectly. Head back home or explore our
        Solar EPC CRM.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/solutions/solar-crm">Explore Solar EPC CRM</Link>
        </Button>
      </div>
    </section>
  );
}
