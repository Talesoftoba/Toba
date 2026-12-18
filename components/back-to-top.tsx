"use client";

import { ArrowUp } from "lucide-react";
import { scrollToHash } from "@/lib/scroll";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToHash("#top")}
      aria-label="Back to top"
      className="group inline-flex items-center gap-3 font-mono text-[13px] font-semibold uppercase tracking-[.1em] text-white"
    >
      <span>Back to top</span>
      <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-lime text-brand-ink shadow-[0_10px_24px_rgba(217,244,119,.28)] transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-white group-active:scale-90">
        <ArrowUp size={22} strokeWidth={2.6} className="transition-transform duration-500 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
