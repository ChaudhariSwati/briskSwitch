"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { claims } from "@/data/claims";

interface AnimatedCounterProps {
  claimId: keyof typeof claims;
  className?: string;
}

/**
 * Renders an animated number ONLY when the underlying claim has `verified: true`.
 * Unverified claims are never rendered to keep marketing copy honest.
 */
export function AnimatedCounter({ claimId, className }: AnimatedCounterProps) {
  const claim = claims[claimId];
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = React.useState(
    claim && claim.verified ? claim.value : 0
  );

  React.useEffect(() => {
    if (!claim || !claim.verified) return;
    if (prefersReduced) {
      setDisplayValue(claim.value);
      return;
    }
    if (!inView) return;

    const target = claim.value;
    const duration = 700;
    const start = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [claim, inView, prefersReduced]);

  if (!claim || !claim.verified) {
    return null;
  }

  return (
    <span ref={ref} className={className}>
      {displayValue}
      {claim.suffix ?? ""}
    </span>
  );
}
