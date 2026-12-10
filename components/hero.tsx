import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { COMPANY_INFO, HERO_ROLES } from "@/lib/config/constants";
import { ScrambleText } from "./dithercn/scramble-text";
import { SignalField } from "./dither/signal-field";
import { HeroArt } from "./hero-art";
import { Magnetic } from "./motion/magnetic";
import { Reveal } from "./motion/reveal";
import { RotatingWord } from "./motion/rotating-word";

/*
  The greeting and headline resolve through dithered blocks on load
  (dithercn ScrambleText); the lead and the buttons then rise in out of a
  soft blur. The signal field runs along the bottom of the screen behind
  everything, masked away on the left so the copy sits on clean paper.
*/
export default function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      <SignalField
        peak={0.62}
        className="absolute inset-x-0 bottom-0 h-[44vh] min-h-72 [mask-image:linear-gradient(to_right,transparent,#000_38%)] md:[mask-image:linear-gradient(to_right,transparent_18%,#000_55%)]"
      />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-7xl items-center px-5 pt-24 pb-16 md:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="flex items-center gap-3 font-mono text-sm tracking-wide text-muted-foreground uppercase">
              <span aria-hidden="true" className="size-2 bg-signal" />
              <ScrambleText trigger="mount" color="--signal" stagger={18} duration={420}>
                {`${COMPANY_INFO.greeting} / Milan, IT`}
              </ScrambleText>
            </p>

            <h1 className="mt-6 text-6xl leading-[0.95] font-semibold tracking-[-0.045em] text-balance md:text-7xl lg:text-[6.25rem]">
              <ScrambleText trigger="mount" color="--signal" delay={150} stagger={40} duration={620}>
                AI Software
              </ScrambleText>{" "}
              <ScrambleText trigger="mount" color="--signal" delay={550} stagger={40} duration={620} className="text-signal">
                Engineer.
              </ScrambleText>
            </h1>

            <Reveal immediate delay={0.9} as="p" className="mt-7 max-w-[40ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
              {COMPANY_INFO.lead} <RotatingWord words={HERO_ROLES} />
            </Reveal>

            <Reveal immediate delay={1.05} className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center rounded-full bg-foreground px-7 text-base font-medium text-background transition-transform active:scale-[0.98]"
                >
                  Contact me
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href="#projects"
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-line bg-background px-6 text-base font-medium transition-colors hover:border-foreground/40 active:scale-[0.98]"
                >
                  See projects
                  <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </Reveal>
          </div>

          {/* Offset down from the headline so the two columns don't line up flat. */}
          <figure className="md:col-span-5 md:col-start-8 md:mt-24">
            <HeroArt />
          </figure>
        </div>
      </div>
    </section>
  );
}

export { Hero };
