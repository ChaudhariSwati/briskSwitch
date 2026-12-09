"use client";

import * as React from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({ children, className, strength = 6 }: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  if (prefersReduced) {
    return <div className={cn("inline-flex", className)}>{children}</div>;
  }

  return (
    <m.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={(e) => {
        if (!ref.current || e.pointerType !== "mouse") return;
        const rect = ref.current.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        x.set(relX * strength);
        y.set(relY * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn("inline-flex", className)}
    >
      {children}
    </m.div>
  );
}
