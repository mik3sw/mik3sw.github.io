"use client";

import { forwardRef, type ComponentProps } from "react";
import { AsciiReveal, type AsciiRevealHandle } from "ascii-reveal";

type DecodeProps = ComponentProps<typeof AsciiReveal>;

/**
 * The page's one entrance: content decodes through a character grid the
 * first time it scrolls into view (ascii-reveal). Text stays real and in
 * place the whole time, so nothing shifts and screen readers read it as
 * normal; reduced motion gets a short fade.
 *
 * Server-rendered content is decoded too (`revealOnHydrate`): on a static
 * export everything arrives that way. Mark cards `data-ascii="surface"`,
 * buttons and chips `data-ascii="fade"`, and anything that must stay put
 * `data-ascii="skip"`.
 */
export const Decode = forwardRef<AsciiRevealHandle, DecodeProps>(function Decode(
  { preset = "decode", revealOnHydrate = true, ...props },
  ref
) {
  return <AsciiReveal ref={ref} preset={preset} revealOnHydrate={revealOnHydrate} {...props} />;
});
