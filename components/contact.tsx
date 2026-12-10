import { SOCIAL_LINKS } from "@/lib/config/constants";
import { ContactEmail } from "./contact-email";
import { CopyEmail } from "./copy-email";
import { Galaxy } from "./dithercn/galaxy";
import { Magnetic } from "./motion/magnetic";
import { Reveal } from "./motion/reveal";
import { SectionTitle } from "./motion/section-title";
import { SocialIcon } from "./social-icon";

/*
  The finale sits under a dithered galaxy (dithercn Galaxy), turning slowly.
  From md up it fills the right half beside the copy, its left edge dithered
  out; on phones it gets its own band above the heading, so it never runs
  behind the text.
*/
export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-24 md:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-8 mb-6 h-72 md:absolute md:inset-y-0 md:right-0 md:m-0 md:h-auto md:w-1/2 md:[mask-image:linear-gradient(to_right,transparent,#000_30%)]"
      >
        <Galaxy
          tilt={50}
          angle={110}
          stars={0.8}
          speed={0.6}
          direction="counterclockwise"
          className="absolute inset-0"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle className="max-w-[14ch] text-6xl leading-[0.95] tracking-[-0.045em] text-balance md:text-8xl">
          Have a project in mind?
        </SectionTitle>
        <Reveal as="p" delay={0.1} className="mt-8 max-w-[44ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
          Write me an email or find me on LinkedIn.
        </Reveal>

        <Reveal delay={0.2} className="mt-14 md:mt-20">
          <ContactEmail />

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Magnetic strength={0.25}>
              <CopyEmail />
            </Magnetic>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <SocialIcon icon={icon} className="size-[18px]" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export { Contact };
