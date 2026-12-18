"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: number;
};

/**
 * Plays every time the block scrolls into view and resets once it has left.
 * The observed wrapper is never transformed, so the animation can't feed back
 * into the observer and cause flicker at the screen edge.
 */
export function Reveal({ children, className, delay = 0, y = 36, blur = 8 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -6% 0px" });

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={false}
        animate={
          inView
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y, filter: `blur(${blur}px)` }
        }
        transition={{ duration: 1.1, delay: inView ? delay : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-[11px] font-medium uppercase tracking-[.14em] text-[#2c3d35]", className)}>
      {children}
    </p>
  );
}
