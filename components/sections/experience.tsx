import { experience } from "@/lib/data";
import { Kicker, Reveal } from "@/components/effects/reveal";
import { SplitText } from "@/components/effects/split-text";

export function Experience() {
  return (
    <section id="experience" className="bg-brand-bg px-[5vw] pb-[88px] pt-11 min-[851px]:pt-14">
      <div className="grid gap-10 min-[851px]:grid-cols-[.82fr_1.18fr] min-[851px]:gap-[6vw]">
        <div>
          <Reveal>
            <Kicker>Experience</Kicker>
          </Reveal>
          <SplitText
            text={"Learning.\nBuilding.\nImproving."}
            as="h2"
            className="mt-3.5 text-[clamp(48px,7.4vw,108px)] font-extrabold leading-[.88] tracking-[-0.08em] text-brand-ink"
          />
        </div>

        <div className="border-t border-brand-ink/25">
          {experience.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06} y={28}>
              <div className="flex items-start justify-between gap-6 border-b border-brand-ink/25 py-7">
                <div>
                  <h3 className="max-w-[560px] text-xl font-extrabold tracking-[-0.04em] text-brand-ink">{e.title}</h3>
                  <p className="mt-2 max-w-[600px] text-[14px] font-medium leading-[1.6] text-[#30413a]">{e.text}</p>
                </div>
                <span className="shrink-0 rounded-full border border-brand-ink/30 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[.06em] text-[#1c2d26]">
                  {e.kind}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
