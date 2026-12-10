import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-provider";
import { SiteHeader } from "@/components/site-header";
import { Analytics } from "@/components/analytics";
import { CookieBanner } from "@/components/cookie-banner";
import Footer from "@/components/ui/footer-component";
import { SOCIALS } from "@/lib/config/constants";
import { pageMetadata, SITE_URL } from "@/lib/seo";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = SITE_URL;
const description =
  "Personal portfolio of Michele Angelo Marcucci, AI Software Engineer based in Milan specializing in AI pipeline integrations, web and desktop applications.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  keywords: [
    "Michele Angelo Marcucci",
    "AI Software Engineer",
    "Full-stack developer",
    "Machine Learning",
    "Milan",
  ],
  authors: [{ name: "Michele Angelo Marcucci" }],
  ...pageMetadata({
    title: "Michele Angelo Marcucci | AI Software Engineer",
    description,
    path: "/",
  }),
};

/** Browser chrome on mobile follows the page background in each theme. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafb" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e11" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Michele Angelo Marcucci",
  alternateName: "Mike",
  url: siteUrl,
  jobTitle: "AI Software Engineer",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Milan",
    addressCountry: "IT",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Milano-Bicocca",
  },
  knowsAbout: [
    "Software Engineering",
    "Full-stack Development",
    "Clean Architecture",
    "REST APIs",
    "Docker",
    "Artificial Intelligence",
    "Machine Learning",
    "Retrieval-Augmented Generation",
    "LLM Fine-tuning",
    "Data Extraction",
  ],
  sameAs: [SOCIALS.github, SOCIALS.linkedin, SOCIALS.huggingface],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${schibsted.variable} ${jetbrains.variable} antialiased`}>
        {/* Without JavaScript the entrances never run, so show everything. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <SiteHeader />
            {children}
            <Footer />
            <CookieBanner />
            <Analytics />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
