"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "toba-portrait";
/** Drop your photo at public/images/portrait.jpg to make it permanent for every visitor. */
const DEFAULT_SRC = "/images/portrait.jpg";

async function fileToDataUrl(file: File, max = 1000): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.88);
}

/**
 * Portrait hanging from a rope: drops in, gets tugged from above every few seconds,
 * and can be grabbed and swung. Clicking opens the photo picker only in edit mode
 * (always in development, or add ?edit=true to the URL in production).
 */
export function PortraitCard() {
  const colRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const noClickUntil = useRef(0);
  const [photo, setPhoto] = useState<string | null>(null);
  const [defaultFailed, setDefaultFailed] = useState(false);
  const [canEdit, setCanEdit] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setPhoto(saved);
    } catch {
      /* storage unavailable */
    }
    setCanEdit(process.env.NODE_ENV !== "production" || new URLSearchParams(window.location.search).has("edit"));
  }, []);

  // Rope physics
  useEffect(() => {
    const wrap = wrapRef.current;
    const col = colRef.current;
    const hero = document.getElementById("hero");
    if (!wrap || !col || !hero) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wrap.style.opacity = "1";
      return;
    }

    let L = 140;
    let th = 0;
    let w = 0;
    let py = 0;
    let vy = 0;
    let t = 0;
    let last = 0;
    let born = 0;
    let nextTug = 0;
    let raf = 0;
    let inView = true;
    let drag: { x: number; y: number; th: number; py: number; moved: boolean } | null = null;

    const isMobile = () => window.innerWidth <= 850;

    const measure = () => {
      const d = col.getBoundingClientRect().top - hero.getBoundingClientRect().top;
      L = Math.min(Math.max(d, 70), 300);
      wrap.style.setProperty("--L", `${L}px`);
      wrap.style.setProperty("--Lvis", `${isMobile() ? 34 : L}px`);
    };

    const paint = () => {
      wrap.style.transform = `rotate(${th.toFixed(3)}deg)`;
      wrap.style.setProperty("--py", `${py.toFixed(2)}px`);
    };

    const step = (now: number) => {
      raf = 0;
      if (!inView) return;
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      t += dt;

      if (drag) {
        const prev = th;
        th += (drag.th - th) * Math.min(1, dt * 20);
        w = (th - prev) / dt;
        py += (drag.py - py) * Math.min(1, dt * 14);
        vy = 0;
      } else {
        // pendulum: spring toward vertical, light damping, tiny constant sway
        w += (-20 * th - 2.4 * w + 60 * Math.sin(t * 1.25)) * dt;
        th += w * dt;
        // rope bounce
        vy += (-55 * py - 7.5 * vy) * dt;
        py += vy * dt;
        // periodic tug from above
        const landed = now - born > 1900 && py > -6;
        if (landed && now > nextTug) {
          vy -= 190;
          w += (Math.random() < 0.5 ? -1 : 1) * 38;
          nextTug = now + 4600 + Math.random() * 2400;
        }
      }
      paint();
      raf = requestAnimationFrame(step);
    };

    const run = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const start = () => {
      measure();
      py = isMobile() ? -30 : -(L + 420);
      th = 0;
      vy = 0;
      w = isMobile() ? 44 : 58;
      paint();
      wrap.style.opacity = "1";
      born = performance.now();
      nextTug = born + 3600;
      run();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      drag = { x: e.clientX, y: e.clientY, th, py, moved: false };
      try {
        wrap.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 7) {
        drag.moved = true;
        wrap.classList.add("is-grabbing");
      }
      if (!drag.moved) return;
      const R = L + wrap.offsetHeight * 0.5;
      drag.th = Math.max(-14, Math.min(26, (-Math.atan2(dx, R) * 180) / Math.PI));
      drag.py = Math.max(-14, Math.min(38, dy * 0.35));
    };
    const release = () => {
      if (!drag) return;
      if (drag.moved) noClickUntil.current = performance.now() + 320;
      drag = null;
      vy = 0;
      wrap.classList.remove("is-grabbing");
    };

    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", release);
    wrap.addEventListener("pointercancel", release);
    window.addEventListener("resize", measure);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView) run();
      },
      { threshold: 0.05 }
    );
    io.observe(hero);
    const onVisibility = () => {
      if (!document.hidden) run();
    };
    document.addEventListener("visibilitychange", onVisibility);

    start();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", release);
      wrap.removeEventListener("pointercancel", release);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const onPick = () => {
    if (!canEdit || performance.now() < noClickUntil.current) return;
    inputRef.current?.click();
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const url = await fileToDataUrl(file);
      setPhoto(url);
      window.localStorage.setItem(STORAGE_KEY, url);
    } catch {
      /* ignore unreadable files */
    }
    e.target.value = "";
  };

  const src = photo ?? (defaultFailed ? null : DEFAULT_SRC);

  return (
    <div ref={colRef} className="relative flex justify-center pt-2 min-[851px]:justify-end">
      <div ref={wrapRef} className="portrait-wrap relative" style={{ opacity: 0 }}>
        <span className="portrait-cord" aria-hidden="true">
          <i className="cord-anchor" />
          <i className="cord-pin" />
        </span>

        <div
          className={cn(
            "portrait-frame relative aspect-[4/5] w-[min(78vw,340px)] overflow-hidden rounded-b-[22px] rounded-t-[999px] border border-white/20 bg-gradient-to-br from-[#cfe0d8] via-[#b9d3d6] to-[#a9c6d9] shadow-[0_30px_60px_rgba(0,0,0,.28)] min-[851px]:w-[420px]"
          )}
          onClick={onPick}
          role={canEdit ? "button" : undefined}
          tabIndex={canEdit ? 0 : undefined}
          aria-label={canEdit ? "Choose a portrait photo" : undefined}
          onKeyDown={(e) => {
            if (canEdit && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
        >
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt="Portrait of Toba Ayoola, Software Engineer"
              draggable={false}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
              onError={() => (photo ? setPhoto(null) : setDefaultFailed(true))}
            />
          ) : (
            <svg viewBox="0 0 200 240" className="absolute inset-x-[22%] bottom-[8%] top-[18%] h-auto w-[56%] opacity-80" aria-hidden="true">
              <circle cx="100" cy="64" r="44" fill="#9db7b3" stroke="#7f9a97" strokeWidth="1.5" />
              <path d="M12 238c0-62 40-92 88-92s88 30 88 92Z" fill="#9db7b3" stroke="#7f9a97" strokeWidth="1.5" />
            </svg>
          )}
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
        </div>

        <div className="portrait-tag absolute -left-5 bottom-14 animate-tag-float bg-brand-lime px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[.08em] text-brand-ink shadow-[0_14px_30px_rgba(0,0,0,.3)] min-[851px]:-left-8">
          Backend-minded / Product-focused
        </div>
      </div>
    </div>
  );
}
