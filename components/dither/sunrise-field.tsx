"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { DitherShader } from "@/lib/dither";
import { cn } from "@/lib/utils";
import { SUNRISE_FIELD } from "./fields";

/**
 * The contact chapter's sun: it rises from the bottom edge as the chapter
 * scrolls in and sinks again if the visitor turns back. Progress is kept in
 * hundredths so the shader re-renders only when the picture changes.
 */
export function SunriseField({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [rise, setRise] = useState(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.round(v * 100) / 100;
    setRise((prev) => (prev === next ? prev : next));
  });

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)}>
      <DitherShader
        field={SUNRISE_FIELD}
        palette={["transparent", "--dither-ink"]}
        uniforms={{ sunRise: reduce ? 1 : rise }}
        stillTime={6}
        className="absolute inset-0"
      />
    </div>
  );
}
