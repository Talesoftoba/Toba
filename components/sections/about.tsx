import { aboutHeadline, aboutIntro, aboutStory } from "@/lib/data";
import { Kicker, Reveal } from "@/components/effects/reveal";
import { SplitText } from "@/components/effects/split-text";
import { TechStack } from "@/components/sections/tech-stack";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section id="about" className="bg-brand-sage px-[5vw] pb-[88px] pt-20 min-[851px]:pt-24">
      <div className="grid gap-12 min-[901px]:grid-cols-2 min-[901px]:gap-[6vw]">
        <div className="min-[901px]:sticky min-[901px]:top-[130px] min-[901px]:self-start">
          <Reveal>
            <Kicker>About the engineer</Kicker>
          </Reveal>
          <SplitText
            text={aboutHeadline}
            as="h2"
            className="mt-[18px] text-[clamp(32px,3.55vw,54px)] font-extrabold leading-[1.04] tracking-[-0.06em] text-brand-ink"
            accent={{ Communication: "text-[#6d99b5]", Code: "text-[#6d99b5]" }}
          />
          <Reveal delay={0.45}>
            <p className="mt-7 max-w-[470px] text-[clamp(17px,1.5vw,20px)] font-semibold leading-[1.55] tracking-[-0.02em] text-[#1a2b24]">
              {aboutIntro}
            </p>
          </Reveal>
        </div>

        <div>
          {aboutStory.map((p, i) => (
            <Reveal key={i} delay={0.12 + i * 0.07}>
              <p
                className={cn(
                  "mb-[22px] text-[clamp(16px,1.35vw,19px)] font-medium leading-[1.7] text-brand-ink/90",
                  p.lead && "mb-[26px] text-[clamp(22px,2.2vw,30px)] font-extrabold leading-[1.22] tracking-[-0.04em] text-brand-ink"
                )}
              >
                {p.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      <TechStack />
    </section>
  );
}
