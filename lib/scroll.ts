import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Smooth-scroll to a hash like "#about" (or "#top"). Works with or without Lenis. */
export function scrollToHash(hash: string) {
  if (typeof window === "undefined") return;
  const id = hash.replace(/^#/, "");
  const el = id && id !== "top" ? document.getElementById(id) : null;
  const lenis = window.__lenis;

  if (id === "top" || !id) {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (!el) return;
  // Leave room for the floating navbar when jumping to the contact list + form.
  const offset = id === "contact-details" ? -110 : 0;
  if (lenis) lenis.scrollTo(el, { duration: 1.4, offset });
  else el.scrollIntoView({ behavior: "smooth" });
}