"use client";

import { DitherShader } from "@/lib/dither";
import { cn } from "@/lib/utils";
import { SIGNAL_FIELD } from "./fields";

/**
 * The hero's ground: signal lines in cobalt dots on the page itself (the
 * paper is transparent). Decorative; size it with `className`.
 */
export function SignalField({ className, peak = 0.6 }: { className?: string; peak?: number }) {
  return (
    <DitherShader
      field={SIGNAL_FIELD}
      palette={["transparent", "--dither-ink"]}
      uniforms={{ signalPeak: peak }}
      stillTime={18}
      speed={0.8}
      className={cn("pointer-events-none", className)}
    />
  );
}
