"use client";

import * as React from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-page flex min-h-[65vh] flex-col items-start justify-center py-20">
      <p className="text-danger font-mono text-xs font-semibold tracking-widest uppercase">
        Something went wrong
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        An unexpected error occurred.
      </h1>
      <p className="text-text-muted mt-3 max-w-md text-base">
        Please try reloading this view. If the issue persists, contact our Nagpur team directly on
        WhatsApp or email.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={reset}>
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          Try again
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact support</Link>
        </Button>
      </div>
    </section>
  );
}
