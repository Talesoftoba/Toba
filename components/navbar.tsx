"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Magnet } from "@/components/effects/magnet";

const sectionIds = ["about", "work", "experience", "contact"];

/**
 * Hidden over the hero; slides in as you leave it.
 * Desktop: floating dark pill. Mobile: compact pill with a dropdown menu.
 */
export function Navbar() {
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const about = document.getElementById("about");
      setShown(!!about && about.getBoundingClientRect().top <= 140);
      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!shown) setOpen(false);
  }, [shown]);

  const isActive = (href: string) => (href === "#top" ? active === "top" : active === href.slice(1));

  return (
    <>
     {/* Desktop pill */}
      <motion.nav
        aria-label="Primary"
        initial={false}
        animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : -28 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: "-50%" }}
        className={cn(
          "fixed left-1/2 top-4 z-50 hidden h-[66px] w-[min(880px,calc(100vw_-_40px))] grid-cols-[1fr_auto_1fr] items-center overflow-hidden rounded-full border border-white/10 bg-[rgba(40,32,34,.86)] pl-9 pr-2.5 shadow-[0_18px_44px_rgba(9,21,16,.3)] backdrop-blur-xl min-[851px]:grid",
          !shown && "pointer-events-none"
        )}
      >
        <a href="#top" className="inline-flex items-baseline justify-self-start text-[28px] font-extrabold tracking-[-0.05em] text-white">
          {site.brand}
          <span className="text-[30px] leading-none text-brand-pink">.</span>
        </a>
        <ul className="flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "rounded-full px-4 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white/80 transition-colors duration-300 hover:bg-white/10 hover:text-white",
                  isActive(l.href) && "bg-white/15 text-white"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="justify-self-end">
          <Magnet strength={0.2}>
            <a
              href="#contact-details"
              className="inline-flex h-[46px] items-center rounded-full bg-brand-blush px-6 text-[15px] font-bold tracking-[-0.02em] text-[#141012] transition-colors duration-300 hover:bg-brand-lime"
            >
              Contact me
            </a>
          </Magnet>
        </div>
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-brand-lime"
        />
      </motion.nav>

      {/* Mobile pill */}
      <motion.div
        initial={false}
        animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : -24 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={cn("fixed inset-x-4 top-3 z-50 min-[851px]:hidden", !shown && "pointer-events-none")}
      >
        <div className="flex h-[58px] items-center justify-between rounded-full border border-white/10 bg-[rgba(52,46,40,.8)] pl-5 pr-2.5 shadow-[0_14px_34px_rgba(9,21,16,.3)] backdrop-blur-xl">
          <a href="#top" className="inline-flex items-baseline text-[24px] font-extrabold tracking-[-0.05em] text-white">
            {site.brand}
            <span className="text-[26px] leading-none text-brand-pink">.</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white transition-transform active:scale-90"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 overflow-hidden rounded-3xl border border-white/10 bg-[rgba(30,26,24,.92)] p-2 shadow-[0_20px_44px_rgba(9,21,16,.4)] backdrop-blur-xl"
            >
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-2xl px-4 py-3.5 text-base font-semibold text-white/85",
                      isActive(l.href) && "bg-white/12 text-white"
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="p-1.5">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-brand-blush py-3.5 text-center text-base font-bold text-[#141012]"
                >
                  Contact me
                </a>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
