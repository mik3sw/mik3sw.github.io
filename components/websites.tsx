"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import type { AsciiRevealHandle } from "ascii-reveal";
import { WEBSITES } from "@/lib/config/constants";
import { cn } from "@/lib/utils";
import { Decode } from "./dither/decode";

/*
  List of sites with a shared preview. md+: names on the left, a capture of
  the hovered or focused site on the right; switching site decodes the new
  capture in from the side of the list. < md: each row carries its own
  capture above the text and the shared preview is hidden.
*/
export default function Websites() {
  const [active, setActive] = useState(0);
  const decode = useRef<AsciiRevealHandle>(null);
  const preview = useRef<HTMLSpanElement>(null);

  const show = (i: number, e?: PointerEvent) => {
    if (i === active) return;
    setActive(i);
    const within = preview.current;
    if (!within) return;
    const box = within.getBoundingClientRect();
    // Next frame, once the new capture is the visible one.
    requestAnimationFrame(() =>
      decode.current?.reveal({
        within,
        origin: { x: box.left, y: e ? e.clientY : box.top + box.height / 2 },
      })
    );
  };

  return (
    <Decode ref={decode} as="section" id="websites" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-5xl font-semibold tracking-[-0.04em] md:text-7xl">Websites I&apos;ve built</h2>

        <div className="mt-14 grid grid-cols-1 md:mt-20 md:grid-cols-12 md:gap-10">
          <ul className="divide-y divide-line md:col-span-5">
            {WEBSITES.map((site, i) => {
              const isActive = active === i;
              return (
                <li key={site.name} className="py-10 first:pt-0 last:pb-0 md:py-9">
                  <a
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerEnter={(e) => show(i, e)}
                    onFocus={() => show(i)}
                    className="group block"
                  >
                    <img
                      src={site.image}
                      width={1440}
                      height={900}
                      alt={`Homepage of ${site.name}`}
                      loading="lazy"
                      className="mb-6 aspect-[16/10] w-full rounded-xl border border-line object-cover object-top md:hidden"
                    />
                    <span className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          "text-3xl font-semibold tracking-[-0.03em] transition-colors duration-300 md:text-4xl",
                          !isActive && "md:text-muted-foreground"
                        )}
                      >
                        {site.name}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className={cn(
                          "size-6 shrink-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                          !isActive && "md:opacity-0"
                        )}
                      />
                    </span>
                    <span className="mt-2 block font-mono text-sm text-signal">
                      {site.domain}
                      {site.aliases && <span className="text-muted-foreground"> {site.aliases.join(" ")}</span>}
                    </span>
                    <span className="mt-3 block max-w-[46ch] leading-relaxed text-pretty text-muted-foreground">
                      {site.description}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:col-span-7 md:block">
            <a
              href={WEBSITES[active].href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="sticky top-24 block"
            >
              <span
                ref={preview}
                className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface"
              >
                {/* Every capture stays mounted, so a switch is a decode, not a load. */}
                {WEBSITES.map((site, i) => (
                  <img
                    key={site.name}
                    src={site.image}
                    width={1440}
                    height={900}
                    alt=""
                    loading="lazy"
                    className={cn(
                      "absolute inset-0 size-full object-cover object-top",
                      i === active ? "visible" : "invisible"
                    )}
                  />
                ))}
              </span>
            </a>
          </div>
        </div>
      </div>
    </Decode>
  );
}

export { Websites };
