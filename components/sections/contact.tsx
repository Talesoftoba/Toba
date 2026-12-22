import {ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/icons";
import { Kicker, Reveal } from "@/components/effects/reveal";
import { SplitText } from "@/components/effects/split-text";
import { Meteors } from "@/components/effects/meteors";
import { ContactForm } from "@/components/contact-form";
import { BackToTop } from "@/components/back-to-top";

const socials = [
  { label: "GitHub", handle: "github.com/Talesoftoba", href: site.github, icon: <GitHubIcon className="h-5 w-5" /> },
  { label: "LinkedIn", handle: "Toba Ayoola", href: site.linkedin, icon: <LinkedInIcon className="h-5 w-5" /> },
  { label: "WhatsApp", handle: "Message me directly", href: site.whatsapp, icon: <WhatsAppIcon className="h-5 w-5" /> },
  { label: "Email", handle: site.email, href: `mailto:${site.email}`, icon: <Mail size={20} /> },
  { label: "X", handle: "Follow on X", href: site.x, icon: <XIcon className="h-5 w-5" /> },
];

export function Contact() {
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative flex min-h-[470px] flex-col overflow-hidden bg-[linear-gradient(135deg,#08130f,#15261f)] px-[5vw] pb-7 pt-24 text-brand-mist min-[851px]:pt-[104px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] -top-[8%] h-[420px] w-[900px] bg-[radial-gradient(closest-side,rgba(217,244,119,.11),transparent)]"
      />
      <Meteors number={12} />

      <div className="relative z-10">
        <Reveal>
          <Kicker className="text-[#c6d4cb]">Contact</Kicker>
        </Reveal>
        <SplitText
          text="Have a good problem? Let’s talk."
          as="h2"
          className="mt-5 max-w-[900px] text-[clamp(52px,8.6vw,124px)] font-extrabold leading-[.86] tracking-[-0.07em] text-white"
          accent={{ Lets: "text-brand-lime", talk: "text-brand-lime" }}
        />

<div id="contact-details" className="mt-12 grid scroll-mt-28 gap-x-[6vw] gap-y-10 border-t border-white/20 pt-12 min-[851px]:grid-cols-2">
          <Reveal className="min-[851px]:col-start-1 min-[851px]:row-start-1">
            <p className="max-w-[480px] text-[clamp(17px,1.6vw,21px)] font-medium leading-[1.6] text-white">
              I’m open to interesting projects, collaborations and engineering opportunities. Reach out through any of
              these channels.
            </p>
          </Reveal>

          <div className="hidden items-end min-[851px]:col-start-2 min-[851px]:row-start-1 min-[851px]:flex">
            <Kicker className="text-[#c6d4cb]">Or send me a message</Kicker>
          </div>

          <Reveal delay={0.15} className="min-[851px]:col-start-1 min-[851px]:row-start-2">
            <ul className="max-w-[480px] divide-y divide-white/15 overflow-hidden rounded-[22px] border border-white/20 bg-white/[.05]">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="me noreferrer"
                    className="group flex items-center gap-4 px-5 py-4 transition-colors duration-300 hover:bg-white/[.07]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand-lime transition-colors duration-300 group-hover:bg-brand-lime group-hover:text-brand-ink">
                      {s.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-bold tracking-[-0.01em] text-white">{s.label}</span>
                      <span className="block truncate text-[13px] font-medium text-white/60">{s.handle}</span>
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-white/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-lime"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="min-[851px]:col-start-2 min-[851px]:row-start-2">
            <ContactForm />
          </Reveal>
        </div>
      </div>
      
      <div className="relative z-10 mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/30 pt-[34px] min-[851px]:mt-12">
        <span className="font-mono text-[12px] font-semibold uppercase tracking-[.1em] text-white min-[851px]:text-[13px]">
          © {year} {site.name}
        </span>
    
        <BackToTop />
      </div>
    </section>
  );
}
