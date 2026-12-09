import Image from "next/image";
import { clients } from "@/data/clients";

export function TrustStrip() {
  const repeatedClients = [...clients, ...clients];

  return (
    <div className="border-border/80 bg-surface/65 border-t py-6">
      <div className="container-page mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-text-muted text-xs font-semibold tracking-wider uppercase">
          Trusted by Solar EPCs & Businesses Across Nagpur
        </p>
        <p className="text-text-muted text-xs">Hover or focus to pause</p>
      </div>

      <div className="marquee-group relative overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-4 px-4">
          {repeatedClients.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              tabIndex={0}
              className="border-border hover:border-accent/60 focus-visible:border-accent flex shrink-0 items-center gap-3 rounded-full border bg-white px-5 py-2 text-neutral-900 shadow-xs transition-colors"
              aria-label={`${client.name} — ${client.sector}`}
            >
              <Image
                src={client.logoPath}
                alt={client.name}
                width={176}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
