import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SOCIALS } from "@/lib/config/constants";
import activity from "@/lib/data/github-activity.json";
import { DitherNumber } from "./dithercn/dither-number";
import { FlowField } from "./dithercn/flow-field";
import { Heatmap } from "./dithercn/heatmap";
import { Reveal } from "./motion/reveal";

/*
  A year of public GitHub activity, from a snapshot (npm run activity).
  A slow dithered wind (dithercn FlowField) blows through the empty top
  right of the card (a band above the copy on phones), clear of the text; the calendar is a dithercn Heatmap whose
  squares step from a few dots to solid, with a readout on hover.
*/
export function GithubActivity() {
  return (
    <Reveal className="relative isolate mt-20 overflow-hidden rounded-2xl border border-line bg-surface md:mt-28">
      {/* Phones: a band above the copy. md+: the empty top right, beside it. */}
      <FlowField
        aria-hidden="true"
        turbulence={1.2}
        speed={0.7}
        intensity={0.85}
        palette={["--surface", "color-mix(in oklch, var(--dither-ink) 35%, var(--surface))", "--dither-ink"]}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 [mask-image:linear-gradient(to_bottom,#000_35%,transparent)] md:right-0 md:left-auto md:h-80 md:w-[55%] md:[mask-image:linear-gradient(to_bottom,#000_40%,transparent),linear-gradient(to_right,transparent,#000_50%)] md:[mask-composite:intersect]"
      />

      <div className="flex flex-col gap-10 p-6 pt-40 md:p-10">
        <div className="md:max-w-[45%]">
          <p className="font-mono text-sm tracking-wide text-muted-foreground uppercase">On GitHub</p>
          <p className="mt-4 text-6xl font-semibold tracking-[-0.04em] md:text-7xl">
            <DitherNumber value={activity.contributions} locales="en" effect="resolve" accent="--signal" />
          </p>
          <p className="mt-2 text-muted-foreground">public contributions in the last year</p>

          <dl className="mt-8 flex gap-10">
            <div>
              <dt className="text-sm text-muted-foreground">Public repos</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">
                <DitherNumber value={activity.repositories} locales="en" effect="resolve" accent="--signal" />
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Stars</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">
                <DitherNumber value={activity.stars} locales="en" effect="resolve" accent="--signal" />
              </dd>
            </div>
          </dl>
        </div>

        <Heatmap cell={4} data={activity.days} unit={{ one: "contribution", other: "contributions" }} weekStart={1} />

        <a
          href={SOCIALS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-11 w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          See everything on GitHub
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </Reveal>
  );
}
