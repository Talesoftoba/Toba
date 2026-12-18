import { Mail } from "lucide-react";
import { site } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/icons";
import { Kicker, Reveal } from "@/components/effects/reveal";
import { SplitText } from "@/components/effects/split-text";
import { Meteors } from "@/components/effects/meteors";
import { ContactForm } from "@/components/contact-form";
import { BackToTop } from "@/components/back-to-top";

const socials = [
  { label: "GitHub", href: site.github, icon: <GitHubIcon className="h-[19px] w-[19px]" /> },
  { label: "X", href: site.x, icon: <XIcon className="h-[19px] w-[19px]" /> },
  { label: "LinkedIn", href: site.linkedin, icon: <LinkedInIcon className="h-[19px] w-[19px]" /> },
  { label: "WhatsApp", href: site.whatsapp, icon: <WhatsAppIcon className="h-[19px] w-[19px]" /> },
  { label: "Email", href: `mailto:${site.email}`, icon: <Mail size={19} /> },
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

        <div className="mt-12 grid gap-12 border-t border-white/20 pt-12 min-[851px]:grid-cols-2 min-[851px]:gap-[6vw]">
          <div>
            <Reveal>
              <p className="max-w-[480px] text-[clamp(17px,1.6vw,21px)] font-medium leading-[1.6] text-white">
                I’m open to interesting projects, collaborations and engineering opportunities. Reach out through any of
                these channels.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-8 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full border-[1.5px] border-white/60 bg-white/[.13] px-[17px] py-[13px] font-mono text-[12px] font-semibold uppercase tracking-[.08em] text-white shadow-[0_12px_28px_rgba(0,0,0,.3),inset_0_1px_0_rgba(255,255,255,.16)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-brand-lime hover:bg-brand-lime hover:text-brand-ink hover:shadow-[0_18px_38px_rgba(217,244,119,.3)] min-[851px]:px-6 min-[851px]:py-4 min-[851px]:text-[13px]"
                    >
                      <span className="text-brand-lime transition-colors duration-300 group-hover:text-brand-ink">{s.icon}</span>
                      {s.label}
                      <span aria-hidden="true" className="text-brand-lime transition-colors duration-300 group-hover:text-brand-ink">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <ContactForm />
          </Reveal>
        </div>
      </div>

      <div className="relative z-10 mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/30 pt-[34px] min-[851px]:mt-12">
        <span className="font-mono text-[12px] font-semibold uppercase tracking-[.1em] text-white min-[851px]:text-[13px]">
          © {year} {site.name}
        </span>
        <span className="font-mono text-[12px] font-semibold uppercase tracking-[.1em] text-white min-[851px]:text-[13px]">
          {site.location}
        </span>
        <BackToTop />
      </div>
    </section>
  );
}
