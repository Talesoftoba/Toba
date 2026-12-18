"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Fades in place (no vertical movement) so the hero never appears to jump on load or refresh. */
export function HeroFade({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
