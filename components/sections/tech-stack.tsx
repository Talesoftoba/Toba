"use client";

import { ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { techColumns, type TechTile } from "@/lib/tech-tiles";
import { Reveal } from "@/components/effects/reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HEIGHTS = [128, 112, 136, 120];

function Tile({ tile, height, className }: { tile: TechTile; height: number; className?: string }) {
  return (
    <div
      className={cn(
        "tech-tile flex shrink-0 flex-col items-center justify-center gap-2.5 rounded-[18px] bg-[#f6f8f2] shadow-[0_10px_24px_rgba(0,0,0,.22)] transition-[transform,box-shadow,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
        className
      )}
      style={{ height }}
    >
      <svg
        viewBox={tile.viewBox}
        className="h-7 w-7"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: tile.svg }}
      />
      <span className="font-mono text-[9px] font-medium uppercase tracking-[.06em] text-[#22332b]">{tile.label}</span>
    </div>
  );
}

export function TechStack() {
  return (
    <Reveal className="mt-[52px]" y={54}>
      <SpotlightCard className="isolate grid items-center gap-8 rounded-[34px] border border-brand-lime/20 bg-gradient-to-br from-[#0d1a15] via-[#162a21] to-[#1e3b2d] p-6 shadow-[0_34px_70px_rgba(9,21,16,.3),0_6px_18px_rgba(9,21,16,.14)] min-[851px]:grid-cols-2 min-[851px]:gap-12 min-[851px]:p-[45px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[140px] -top-[170px] -z-10 h-[460px] w-[460px] animate-glow-drift rounded-full bg-[radial-gradient(circle,rgba(217,244,119,.24),transparent_65%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[190px] -left-[140px] -z-10 h-[380px] w-[380px] animate-glow-drift-reverse rounded-full bg-[radial-gradient(circle,rgba(185,217,237,.16),transparent_65%)]"
        />

        <div>
          <h3 className="text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.05] tracking-[-0.05em] text-white">
            Key Technologies &amp; Platforms
          </h3>
          <p className="mt-4 max-w-[430px] text-[15px] font-medium leading-[1.65] text-white/80">
            I work with modern platforms and backend technologies that power dependable full-stack products, accelerate
            delivery, and scale cleanly.
          </p>
          <Button asChild variant="lime" size="lg" className="mt-7 shadow-[0_10px_26px_rgba(217,244,119,.22)]">
            <a href="#work">
              Explore Tech Stack <ArrowDownRight size={14} />
            </a>
          </Button>
        </div>

        <div className="tech-mask relative h-[340px] overflow-hidden rounded-[26px] border border-white/10 bg-white/[.07] p-3 min-[851px]:h-[400px]">
          <div className="tech-grid grid h-full grid-cols-4 gap-3.5">
            {techColumns.map((col, ci) => (
              <div
                key={ci}
                className={cn(
                  "tech-col flex flex-col gap-3.5 will-change-transform",
                  ci % 2 === 0 ? "animate-marquee-up" : "animate-marquee-down"
                )}
              >
                {col.map((tile, ti) => (
                  <motion.div
                    key={tile.label}
                    initial={{ opacity: 0, y: 22, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.3 + (ci * 2 + Math.min(ti, 4)) * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Tile tile={tile} height={HEIGHTS[ti % HEIGHTS.length]} />
                  </motion.div>
                ))}
                {col.map((tile, ti) => (
                  <div key={`dup-${tile.label}`} aria-hidden="true">
                    <Tile tile={tile} height={HEIGHTS[ti % HEIGHTS.length]} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}
