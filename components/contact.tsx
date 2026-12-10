import { SOCIAL_LINKS } from "@/lib/config/constants";
import { ContactEmail } from "./contact-email";
import { CopyEmail } from "./copy-email";
import { Decode } from "./dither/decode";
import { SunriseField } from "./dither/sunrise-field";
import { Magnetic } from "./motion/magnetic";
import { SocialIcon } from "./social-icon";

/*
  The finale: a dithered sun rises behind the right half of the chapter as
  it scrolls in. On phones it sits lower and fainter so the copy stays clean.
*/
export default function Contact() {
  return (
    <Decode as="section" id="contact" className="relative scroll-mt-20 overflow-hidden py-24 md:py-40">
      <SunriseField className="absolute inset-0 opacity-50 md:opacity-100 md:[mask-image:linear-gradient(to_right,transparent_38%,#000_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="max-w-[14ch] text-6xl leading-[0.95] font-semibold tracking-[-0.045em] text-balance md:text-8xl">
          Have a project in mind?
        </h2>
        <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
          Write me an email or find me on LinkedIn.
        </p>

        <div className="mt-14 md:mt-20">
          <ContactEmail />

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Magnetic strength={0.25}>
              <span data-ascii="fade">
                <CopyEmail />
              </span>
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
        </div>
      </div>
    </Decode>
  );
}

export { Contact };
