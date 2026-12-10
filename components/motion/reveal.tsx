"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const TAGS = {
  div: motion.div,
  li: motion.li,
  p: motion.p,
  span: motion.span,
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds after entering the viewport, to sequence siblings. */
  delay?: number;
  /** Pixels the element travels up as it settles. */
  y?: number;
  /** Starts on mount instead of on scroll (above the fold). */
  immediate?: boolean;
  as?: keyof typeof TAGS;
};

/*
  The site's one entrance for content: a short rise out of a soft blur,
  on a long ease-out. Under reduced motion the content is simply there.
  Every revealed element carries data-reveal, so the <noscript> rule in
  the layout can show it when JavaScript never runs.
*/
export function Reveal({ children, className, delay = 0, y = 28, immediate = false, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = TAGS[as];
  const hidden = { opacity: 0, y, filter: "blur(10px)" };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };

  if (reduce) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag
      data-reveal=""
      className={className}
      initial={hidden}
      {...(immediate ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "0px 0px -12% 0px" } })}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
