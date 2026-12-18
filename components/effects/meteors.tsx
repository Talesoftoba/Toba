"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Meteor = { left: number; delay: number; duration: number };

/** Aceternity UI–style meteors (generated after mount to avoid hydration mismatch). */
export function Meteors({ number = 14, className }: { number?: number; className?: string }) {
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    setMeteors(
      Array.from({ length: number }, () => ({
        left: Math.floor(Math.random() * 1400) - 200,
        delay: Math.random() * 6,
        duration: 4 + Math.random() * 6,
      }))
    );
  }, [number]);

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {meteors.map((m, i) => (
        <span
          key={i}
          className="absolute h-0.5 w-0.5 rotate-[215deg] animate-meteor-effect rounded-full bg-brand-lime/70 shadow-[0_0_0_1px_#ffffff10] before:absolute before:top-1/2 before:h-px before:w-[60px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-brand-lime/60 before:to-transparent before:content-['']"
          style={{ top: -10, left: m.left, animationDelay: `${m.delay}s`, animationDuration: `${m.duration}s` }}
        />
      ))}
    </div>
  );
}
