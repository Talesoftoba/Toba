"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectColor } from "@/lib/data";
import { Kicker, Reveal } from "@/components/effects/reveal";
import { SplitText } from "@/components/effects/split-text";
import { ProjectShot } from "@/components/project-shot";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const tone: Record<ProjectColor, string> = {
  sky: "bg-brand-sky",
  lime: "bg-brand-lime",
  coral: "bg-brand-coral",
};

/* ------------------------------------------------------------------ */
/* Desktop: pinned stage — scrolling the page peels through each build */
/* ------------------------------------------------------------------ */
function DesktopStack() {
  const scope = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 851px)", () => {
        const root = scope.current;
        const pin = stage.current;
        if (!root || !pin) return;
        const cards = gsap.utils.toArray<HTMLElement>("[data-vs-card]", root);
        const infos = gsap.utils.toArray<HTMLElement>("[data-vs-info]", root);
        const N = cards.length;

        gsap.set(cards, { transformOrigin: "50% 0%" });
        gsap.set(cards.slice(1), { yPercent: 105 });
        gsap.set(infos.slice(1), { y: 270, opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: pin,
            start: "top 112px",
            end: () => `+=${Math.round(window.innerHeight * 0.95 * (N - 1))}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.round(self.progress * (N - 1))),
          },
        });

        for (let i = 1; i < N; i++) {
          const at = i - 1;
          tl.fromTo(cards[i], { yPercent: 105 }, { yPercent: 0, duration: 1, immediateRender: false }, at);
          for (let j = 0; j < i; j++) {
            const depth = i - j;
            tl.fromTo(
              cards[j],
              { y: -20 * (depth - 1), scale: 1 - 0.04 * (depth - 1) },
              { y: -20 * depth, scale: 1 - 0.04 * depth, duration: 1, immediateRender: false },
              at
            );
          }
          tl.fromTo(infos[i - 1], { y: 0, opacity: 1 }, { y: -270, opacity: 0, duration: 1, ease: "power2.in", immediateRender: false }, at);
          tl.fromTo(infos[i], { y: 270, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out", immediateRender: false }, at);
        }
      });
      return () => mm.revert();
    },
    { scope }
  );

  const current = projects[active] ?? projects[0];

  return (
    <div ref={scope} className="mx-auto hidden max-w-[1180px] min-[851px]:block">
      <div
        ref={stage}
        className="grid h-[min(660px,calc(100svh_-_150px))] grid-cols-[.92fr_1.08fr] overflow-hidden rounded-[40px] bg-[#e7eae5] shadow-[0_40px_80px_rgba(9,21,16,.22),0_10px_24px_rgba(9,21,16,.1)]"
      >
        <div className="relative z-[2] flex flex-col bg-[#0b1511] px-[50px] pb-9 pt-16 text-white">
          <div className="relative flex-1">
            {projects.map((p) => (
              <div key={p.slug} data-vs-info className="absolute inset-x-0 top-0 will-change-transform">
                <h3 className="mb-[18px] text-[clamp(42px,4.6vw,64px)] font-extrabold leading-none tracking-[-0.07em]">
                  {p.name}
                </h3>
                <p className="max-w-[410px] text-[18px] font-medium leading-[1.55] text-white/80">{p.description}</p>
                <div className="mt-[26px] flex flex-wrap gap-2.5">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outlineLight">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-white/20 pt-6">
            <a
              href={current.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 border-b-2 border-white/85 pb-[3px] text-base font-bold text-white transition-[color,border-color,gap] duration-500 hover:gap-3 hover:border-brand-lime hover:text-brand-lime"
            >
              View project <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden bg-[#e7eae5]">
          {projects.map((p) => (
            <div
              key={p.slug}
              data-vs-card
              className={cn(
                "absolute inset-x-0 bottom-0 top-[50px] grid place-items-center rounded-t-[40px] border border-brand-ink/10 shadow-[0_-12px_30px_rgba(9,21,16,.14)] will-change-transform",
                tone[p.color]
              )}
            >
              <ProjectShot project={p} className="w-[min(80%,640px)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile: swipe deck                                                  */
/* ------------------------------------------------------------------ */
function DeckCard({ project, depth, onSwipe }: { project: Project; depth: number; onSwipe: (dir: 1 | -1) => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-9, 9]);
  const dragging = useRef(false);

  return (
    <motion.article
      className={cn(
        "absolute inset-x-0 top-0 flex h-[490px] flex-col rounded-[28px] border border-brand-ink/15 p-5 shadow-[0_22px_44px_rgba(9,21,16,.18)]",
        tone[project.color],
        depth !== 0 && "pointer-events-none"
      )}
      style={{ x, rotate, zIndex: 10 - depth, transformOrigin: "50% 100%", touchAction: "pan-y" }}
      animate={{ y: depth * 24, scale: 1 - depth * 0.06, opacity: depth > 2 ? 0 : 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      drag={depth === 0 ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.85}
      onDragStart={() => {
        dragging.current = true;
      }}
      onDragEnd={(_, info) => {
        setTimeout(() => {
          dragging.current = false;
        }, 60);
        if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 500) onSwipe(info.offset.x < 0 ? 1 : -1);
      }}
    >
      <h3 className="text-[34px] font-extrabold leading-none tracking-[-0.06em] text-brand-ink">{project.name}</h3>
      <p className="mt-3 text-[14.5px] font-semibold leading-[1.5] text-[#0b1812]">{project.description}</p>
      <div className="mt-3.5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Badge key={t} variant="outline" className="px-3 py-1.5">
            {t}
          </Badge>
        ))}
      </div>
      <ProjectShot project={project} className="mt-4 w-full" />
      <div className="mt-auto pt-4">
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => {
            if (dragging.current) e.preventDefault();
          }}
          className="inline-flex items-center gap-2 rounded-full bg-brand-ink/15 px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[.08em] text-brand-ink"
        >
          View project <ArrowUpRight size={13} />
        </a>
      </div>
    </motion.article>
  );
}

function MobileDeck() {
  const [active, setActive] = useState(0);
  const N = projects.length;
  const go = (dir: 1 | -1) => setActive((a) => (a + dir + N) % N);

  return (
    <div className="min-[851px]:hidden">
      <div className="relative mx-auto h-[545px] max-w-[440px]">
        {projects.map((p, i) => (
          <DeckCard key={p.slug} project={p} depth={(i - active + N) % N} onSwipe={go} />
        ))}
      </div>
      <p className="mt-2 flex items-center justify-center gap-3 text-center font-mono text-[11px] uppercase tracking-[.12em] text-[#2c3d35]">
        <ArrowLeft size={13} /> Swipe to switch projects <ArrowRight size={13} />
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "rounded-full border px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[.08em] transition-colors duration-300",
              i === active ? "border-brand-ink bg-brand-ink text-white" : "border-brand-ink/30 text-brand-ink"
            )}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="mt-3.5 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          className="inline-flex items-center gap-2 rounded-full border border-brand-ink/30 bg-white px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[.08em] active:scale-95"
        >
          <ArrowLeft size={13} /> Prev
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="inline-flex items-center gap-2 rounded-full border border-brand-ink/30 bg-white px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[.08em] active:scale-95"
        >
          Next <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="work" className="bg-brand-bg px-[5vw] pb-5 pt-20 min-[851px]:pt-24">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <Kicker>Selected work</Kicker>
        </Reveal>
        <SplitText
          text="Take a look at my recent projects."
          as="h2"
          className="mt-3.5 max-w-[780px] text-[clamp(38px,5.6vw,76px)] font-extrabold leading-[.96] tracking-[-0.075em] text-brand-ink"
        />
      </div>
      <div className="mt-10">
        <DesktopStack />
        <MobileDeck />
      </div>
    </section>
  );
}
