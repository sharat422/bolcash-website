import type { Metadata } from "next";
import { languages } from "./nav";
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
  // Only the homepages have translated equivalents.
  const isHome = languages.some((l) => pageUrl(l.href) === url);
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      ...(isHome && {
        languages: {
          ...Object.fromEntries(languages.map((l) => [l.code + "-IN", pageUrl(l.href)])),
          "x-default": pageUrl(""),
        },
      }),
    },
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
