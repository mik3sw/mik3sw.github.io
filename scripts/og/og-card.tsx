"use client";

import { SignalField } from "@/components/dither/signal-field";

/*
  The 1200x630 social preview, in the hero's language: the same copy, the
  signal field along the bottom in cobalt dots, dark theme. Screenshotted
  into public/og.png by scripts/render-og.sh; it is never part of the site.
*/

const MONO = "var(--font-jetbrains), ui-monospace, monospace";

// The hero's mask: the field fades out to the left, under the copy.
const FADE = {
  maskImage: "linear-gradient(to right, transparent 50%, #000 78%)",
  WebkitMaskImage: "linear-gradient(to right, transparent 50%, #000 78%)",
};

export function OgCard() {
  return (
    <div
      className="dark"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: 1200,
        height: 630,
        overflow: "hidden",
        zIndex: 2147483647,
        background: "var(--background)",
        color: "var(--foreground)",
        fontFamily: "var(--font-schibsted), ui-sans-serif, system-ui, sans-serif",
        fontFeatureSettings: '"ss01", "cv11"',
      }}
    >
      {/* Hide Next's dev badge in the screenshot. */}
      <style>{"nextjs-portal{display:none!important}"}</style>

      {/* Inline styles: Tailwind may not scan scripts/ for arbitrary values. */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "36%", ...FADE }}>
        <SignalField peak={0.74} className="absolute inset-0" />
      </div>

      <div style={{ position: "absolute", inset: "64px 80px auto 80px", display: "flex", justifyContent: "space-between" }}>
        <p style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 21, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--muted-foreground)" }}>
          <span style={{ width: 12, height: 12, background: "var(--signal)", display: "block" }} />
          Michele Angelo Marcucci / Milan, IT
        </p>
        <p style={{ fontFamily: MONO, fontSize: 21, letterSpacing: "0.04em", textTransform: "uppercase" }}>
          mik3sw.github.io
        </p>
      </div>

      <div style={{ position: "absolute", left: 80, top: 140 }}>
        <h1 style={{ fontWeight: 600, fontSize: 128, lineHeight: 0.95, letterSpacing: "-0.045em" }}>
          AI Software
          <br />
          <span style={{ color: "var(--signal)" }}>Engineer.</span>
        </h1>
        <p style={{ marginTop: 26, fontSize: 28, lineHeight: 1.4, color: "var(--muted-foreground)", whiteSpace: "nowrap" }}>
          Full-stack developer wiring AI into real products.
        </p>
      </div>
    </div>
  );
}
