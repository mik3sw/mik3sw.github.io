"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { ditherMask } from "@/lib/dither";
import { cn } from "@/lib/utils";

/*
  The page's one entrance: content dissolves in cell by cell, in the order
  of a 4x4 Bayer matrix, so it arrives as a dither and not as a fade. It is
  a CSS mask stepped through the matrix's 17 levels (no canvas, no layout
  work); once done the mask is removed, so nothing stays masked.

  Server-rendered content starts at level 0 (hidden) from the first paint,
  so there is no flash before hydration. <noscript> in the layout and
  reduced motion both show it straight away.
*/
const STEPS = 16;

const frames = Array.from({ length: STEPS + 1 }, (_, i) => {
  const mask = ditherMask(i / STEPS);
  return `${((i / STEPS) * 100).toFixed(2)}%{-webkit-mask-image:${mask};mask-image:${mask}}`;
}).join("");

const hidden = ditherMask(0);

const CSS = [
  `@keyframes dither-in{${frames}}`,
  `.dither-reveal{-webkit-mask-image:${hidden};mask-image:${hidden};-webkit-mask-size:var(--dr-tile);mask-size:var(--dr-tile);-webkit-mask-repeat:repeat;mask-repeat:repeat}`,
  `.dither-reveal[data-dr="in"]{animation:dither-in var(--dr-duration) linear var(--dr-delay) both}`,
  `.dither-reveal[data-dr="done"]{-webkit-mask-image:none;mask-image:none}`,
  `@media (prefers-reduced-motion:reduce){.dither-reveal{-webkit-mask-image:none!important;mask-image:none!important;animation:none!important}}`,
].join("");

type DitherRevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** Seconds to wait once in view, to sequence siblings. */
  delay?: number;
  /** Dither cell in CSS pixels. Larger cells read as a coarser dissolve. */
  cell?: number;
  /** Milliseconds for the whole dissolve. */
  duration?: number;
  /** Change it to dissolve the content in again (after the first reveal). */
  replay?: unknown;
  /** Reveal on mount instead of when scrolled into view (above the fold). */
  immediate?: boolean;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "style">;

export function DitherReveal({
  children,
  as: Tag = "div",
  className,
  style,
  delay = 0,
  cell = 3,
  duration = 560,
  replay,
  immediate = false,
  ...rest
}: DitherRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const first = useRef(true);

  // First reveal: on mount or when the element scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = () => {
      el.dataset.dr = "in";
    };
    const done = (e: AnimationEvent) => {
      if (e.target === el && e.animationName === "dither-in") el.dataset.dr = "done";
    };
    el.addEventListener("animationend", done);
    if (immediate) {
      start();
      return () => el.removeEventListener("animationend", done);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          start();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener("animationend", done);
    };
  }, [immediate]);

  // Replays: restart the dissolve from level 0.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el || el.dataset.dr !== "done") return;
    el.style.setProperty("--dr-delay", "0ms");
    el.dataset.dr = "";
    void el.offsetWidth;
    el.dataset.dr = "in";
  }, [replay]);

  const vars = {
    "--dr-tile": `${cell * 4}px`,
    "--dr-delay": `${Math.round(delay * 1000)}ms`,
    "--dr-duration": `${duration}ms`,
  } as CSSProperties;

  return (
    <Tag ref={ref} className={cn("dither-reveal", className)} style={{ ...vars, ...style }} {...rest}>
      <style href="dither-reveal" precedence="default">
        {CSS}
      </style>
      {children}
    </Tag>
  );
}
