import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { COMPANY_INFO, HERO_ROLES } from "@/lib/config/constants";
import { Decode } from "./dither/decode";
import { SignalField } from "./dither/signal-field";
import { HeroArt } from "./hero-art";
import { Magnetic } from "./motion/magnetic";
import { RotatingWord } from "./motion/rotating-word";

/*
  The copy decodes in through the character grid on load (Decode); the
  signal field runs along the bottom of the screen behind everything, and
  is masked away on the left so the copy always sits on clean paper.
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
          <Decode duration="cinematic" origin="top-left" lazy={false} className="md:col-span-7">
            <p className="flex items-center gap-3 font-mono text-sm tracking-wide text-muted-foreground uppercase">
              <span aria-hidden="true" className="size-2 bg-signal" />
              {COMPANY_INFO.greeting}
              <span aria-hidden="true" className="text-foreground/25">/</span>
              Milan, IT
            </p>

            <h1 className="mt-6 text-6xl leading-[0.95] font-semibold tracking-[-0.045em] text-balance md:text-7xl lg:text-[6.25rem]">
              AI Software <span className="text-signal">Engineer.</span>
            </h1>

            <p className="mt-7 max-w-[40ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
              {COMPANY_INFO.lead}{" "}
              <span data-ascii="skip">
                <RotatingWord words={HERO_ROLES} />
              </span>
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#contact"
                  data-ascii="fade"
                  className="inline-flex h-12 items-center rounded-full bg-foreground px-7 text-base font-medium text-background transition-transform active:scale-[0.98]"
                >
                  Contact me
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href="#projects"
                  data-ascii="fade"
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-line bg-background px-6 text-base font-medium transition-colors hover:border-foreground/40 active:scale-[0.98]"
                >
                  See projects
                  <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </div>
          </Decode>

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
