"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Magnet } from "@/components/effects/magnet";

type Status = "idle" | "sending" | "sent" | "error";

const ease = [0.16, 1, 0.3, 1] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [sent, setSent] = useState({ name: "", email: "" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSent({ name: payload.name.trim().split(" ")[0] ?? "", email: payload.email.trim() });
        setStatus("sent");
        form.reset();
        return;
      }
      if (res.status === 501) {
        // Email service not configured yet: fall back to the visitor's mail app.
        const subject = encodeURIComponent(`Portfolio message from ${payload.name || "a visitor"}`);
        const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setStatus("idle");
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { error?: string };
      setError(j.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <SpotlightCard className="rounded-[26px] border border-white/20 bg-white/[.06] p-7 backdrop-blur-md transition-colors duration-500 focus-within:border-brand-lime/45 focus-within:bg-white/[.08] min-[851px]:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease }}
            className="relative z-10 flex min-h-[340px] flex-col items-center justify-center text-center"
            role="status"
            aria-live="polite"
          >
            <motion.span
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="grid h-20 w-20 place-items-center rounded-full bg-brand-lime text-brand-ink shadow-[0_0_0_10px_rgba(217,244,119,.12),0_18px_40px_rgba(217,244,119,.3)]"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <motion.path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
                />
              </svg>
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease }}
              className="mt-7 text-[28px] font-extrabold tracking-[-0.04em] text-white"
            >
              Message received
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease }}
              className="mt-3 max-w-[360px] text-[15px] font-medium leading-[1.65] text-white/75"
            >
              Thank you{sent.name ? `, ${sent.name}` : ""}. Your note is in my inbox and I’ll reply
              {sent.email ? (
                <>
                  {" "}
                  to <span className="font-bold text-white">{sent.email}</span>
                </>
              ) : null}{" "}
              as soon as I can.
            </motion.p>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              onClick={() => setStatus("idle")}
              className="mt-7 text-sm font-semibold text-brand-lime underline decoration-brand-lime/40 underline-offset-[6px] transition-colors hover:decoration-brand-lime"
            >
              Send another message
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            className="relative z-10"
          >
            <div className="grid gap-x-6 min-[851px]:grid-cols-2">
              <Input name="name" placeholder="Your name" autoComplete="name" required maxLength={120} aria-label="Your name" />
              <Input
                name="email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                required
                maxLength={200}
                aria-label="Your email address"
              />
            </div>
            <Textarea
              name="message"
              placeholder="Tell me a little about what you have in mind..."
              required
              rows={4}
              maxLength={4000}
              aria-label="Your message"
            />
            {/* Honeypot for bots */}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <AnimatePresence>
              {status === "error" && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 20 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="overflow-hidden"
                >
                  <div className="flex items-start gap-3 rounded-2xl border border-[#ff8aa5]/40 bg-brand-pink/15 px-4 py-3 text-sm font-medium text-white">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-[#ff8aa5]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9.5" />
                      <path d="M12 7.5v5.5M12 16.6v.1" />
                    </svg>
                    <span>{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-7 flex justify-center">
              <Magnet>
                <Button
                  type="submit"
                  variant="lime"
                  size="lg"
                  disabled={status === "sending"}
                  className="h-[52px] px-12 font-sans text-[15px] font-bold normal-case tracking-normal shadow-[0_10px_26px_rgba(217,244,119,.25)]"
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                </Button>
              </Magnet>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}