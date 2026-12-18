"use client";

import { useRef, type ElementType } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Map a word (without punctuation) to extra classes, e.g. { Code: "text-brand-sky" } */
  accent?: Record<string, string>;
  delay?: number;
  stagger?: number;
};

/** React Bits–style word-by-word blur-in. Use "\n" for line breaks. */
export function SplitText({ text, as: Tag = "h2", className, accent = {}, delay = 0, stagger = 0.07 }: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -8% 0px" });
  let index = 0;

  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\n/g, " ")}>
      {text.split("\n").map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((word, wi) => {
            const i = index++;
            const key = word.replace(/[.,!?’']/g, "");
            return (
              <motion.span
                key={`${li}-${wi}`}
                className={cn("mr-[0.22em] inline-block will-change-transform", accent[key])}
                initial={false}
                animate={
                  inView
                    ? { opacity: 1, y: "0em", filter: "blur(0px)" }
                    : { opacity: 0, y: "0.55em", filter: "blur(10px)" }
                }
                transition={{
                  duration: 0.95,
                  delay: inView ? delay + i * stagger : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
