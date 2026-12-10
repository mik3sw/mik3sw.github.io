import { ScrambleText } from "@/components/dithercn/scramble-text";
import { cn } from "@/lib/utils";

/*
  Section headings resolve character by character through dithered blocks
  when they scroll into view (dithercn ScrambleText). The final text is
  laid out from the start, so nothing shifts while it plays.
*/
export function SectionTitle({ children, className }: { children: string; className?: string }) {
  return (
    <ScrambleText
      as="h2"
      trigger="in-view"
      color="--signal"
      stagger={22}
      duration={480}
      className={cn("text-5xl font-semibold tracking-[-0.04em] md:text-7xl", className)}
    >
      {children}
    </ScrambleText>
  );
}
