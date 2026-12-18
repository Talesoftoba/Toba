"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Magnet } from "@/components/effects/magnet";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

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
      setError("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <SpotlightCard className="rounded-[26px] border border-white/20 bg-white/[.06] p-7 backdrop-blur-md transition-colors duration-500 focus-within:border-brand-lime/45 focus-within:bg-white/[.08] min-[851px]:p-8">
      <form onSubmit={onSubmit} className="relative z-10">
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

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Magnet>
            <Button type="submit" variant="lime" size="lg" disabled={status === "sending"} className="shadow-[0_10px_26px_rgba(217,244,119,.25)]">
              {status === "sending" ? "Sending…" : "Send me a message"} <Send size={13} />
            </Button>
          </Magnet>
          <p role="status" aria-live="polite" className="font-mono text-[11px] uppercase tracking-[.08em] text-white/80">
            {status === "sent" && "Thanks — your message is on its way."}
            {status === "error" && error}
          </p>
        </div>
      </form>
    </SpotlightCard>
  );
}
