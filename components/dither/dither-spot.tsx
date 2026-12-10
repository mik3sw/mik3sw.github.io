import type { CSSProperties } from "react";
import { ditherMask } from "@/lib/dither";
import { cn } from "@/lib/utils";

/*
  Nested circles, each masked to one Bayer level. Bayer levels nest (every
  cell inked at 25% is also inked at 50%), so stacking them gives the
  stepped falloff of a real dither, with no canvas: densest at the pointer,
  thinning outwards. The parent writes --spot-x and --spot-y.
*/
const RINGS = [
  { radius: "18rem", level: 0.0625 },
  { radius: "12rem", level: 0.1875 },
  { radius: "7rem", level: 0.375 },
  { radius: "3.5rem", level: 0.5625 },
] as const;

const CELL = 3;
const TILE = `${CELL * 4}px`;

const ringStyle = (radius: string, level: number): CSSProperties => {
  const circle = `radial-gradient(circle ${radius} at var(--spot-x, 50%) var(--spot-y, 50%), #000 99%, transparent 100%)`;
  const mask = `${ditherMask(level)}, ${circle}`;
  return {
    WebkitMaskImage: mask,
    maskImage: mask,
    WebkitMaskSize: `${TILE} ${TILE}, 100% 100%`,
    maskSize: `${TILE} ${TILE}, 100% 100%`,
    WebkitMaskRepeat: "repeat, no-repeat",
    maskRepeat: "repeat, no-repeat",
    WebkitMaskComposite: "source-in",
    maskComposite: "intersect",
  };
};

/** A dithered glow that follows the pointer while the parent `group` is hovered. */
export function DitherSpot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-40",
        className
      )}
    >
      {RINGS.map(({ radius, level }) => (
        <span key={radius} className="absolute inset-0 bg-dither-ink" style={ringStyle(radius, level)} />
      ))}
    </span>
  );
}
