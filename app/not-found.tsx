import type { Metadata } from "next";
import Link from "next/link";

/*
  The 404 page (out/404.html, which GitHub Pages serves for unknown paths).
  Its own title and no canonical, so it never points search engines at the
  home page. Next adds noindex to it on its own.
*/
export const metadata: Metadata = {
  title: "Page not found | Michele Angelo Marcucci",
  description: "This page doesn't exist on mik3sw.github.io.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main id="top" className="mx-auto max-w-7xl px-5 pt-32 pb-24 md:px-8 md:pt-40 md:pb-32">
      <p className="flex items-center gap-3 font-mono text-sm tracking-wide text-muted-foreground uppercase">
        <span aria-hidden="true" className="size-2 bg-signal" />
        Error 404
      </p>
      <h1 className="mt-6 text-5xl leading-[1.05] font-semibold tracking-[-0.04em] md:text-6xl">
        Page not <span className="text-signal">found.</span>
      </h1>
      <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-muted-foreground">
        The link may be old or mistyped. Everything else is on the home page.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center rounded-full bg-foreground px-7 text-base font-medium text-background transition-transform active:scale-[0.98]"
      >
        Back to the home page
      </Link>
    </main>
  );
}
