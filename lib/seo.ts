import type { Metadata } from "next";

export const SITE_URL = "https://mik3sw.github.io";
export const SITE_NAME = "Michele Angelo Marcucci";

/** The social preview, rendered by `npm run og` into public/og.png. */
const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Michele Angelo Marcucci | AI Software Engineer",
};

/**
 * Title, description, canonical URL and the social cards for one page.
 * Next replaces `openGraph` and `twitter` whole rather than merging them
 * with the layout's, so every page builds its own here, image included.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
