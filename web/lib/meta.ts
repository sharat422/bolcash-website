import type { Metadata } from "next";
import { pageUrl, SITE_URL } from "./site";

/** Title, description and canonical URL for a page. `slug` is "" for home. */
export function pageMeta({
  slug,
  title,
  description,
  keywords,
  locale = "en_IN",
}: {
  slug: string;
  title: string;
  description: string;
  keywords?: string[];
  locale?: string;
}): Metadata {
  const url = pageUrl(slug);
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Bolcash",
      locale,
      type: "website",
      images: [{ url: SITE_URL + "/bolcash-logo.png", alt: "Bolcash logo" }],
    },
  };
}
