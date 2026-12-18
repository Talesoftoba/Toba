import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Spotlight } from "@/components/effects/spotlight";
import { ShinyText } from "@/components/effects/shiny-text";
import { Magnet } from "@/components/effects/magnet";
import { PortraitCard } from "@/components/portrait-card";
import { Button } from "@/components/ui/button";
import { HeroFade } from "@/components/sections/hero-fade";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-hero px-[5vw] pb-[8vh] pt-[7vh] min-[851px]:pt-[10vh]"
    >
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#d9f477" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-12 min-[851px]:grid-cols-[1.05fr_.95fr] min-[851px]:gap-8">
        <HeroFade className="max-w-[640px]">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[.14em] text-[#b4c8bc]">
            Software engineer · Lagos, Nigeria
          </p>
          <h1 className="mt-5 text-[clamp(25px,3vw,38px)] font-bold leading-[1.22] tracking-[-0.03em] text-white">
            I’m{" "}
            <ShinyText className="font-extrabold">Toba Ayoola</ShinyText> — a software engineer building thoughtful
            digital products, dependable backend systems and clean web experiences.
          </h1>
        </HeroFade>

        <div className="flex flex-col items-center gap-9 min-[851px]:items-end">
          <PortraitCard />
          {/* Mobile-only calls to action */}
          <div className="flex flex-wrap justify-center gap-3 min-[851px]:hidden">
            <Magnet>
              <Button asChild variant="lime" size="lg">
                <a href="#work">
                  Explore my work <ArrowDownRight size={14} />
                </a>
              </Button>
            </Magnet>
            <Magnet>
              <Button asChild variant="outline" size="lg" className="text-white">
                <a href="#contact">
                  Get in touch <ArrowUpRight size={14} />
                </a>
              </Button>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}
