export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bolcash.com").replace(
  /\/$/,
  "",
);

// Canonical host is www: the apex 301-redirects to www, so the sitemap,
// canonicals, Open Graph URLs and robots.txt must all list www URLs.
/** Absolute URL of a page from its slug, e.g. "guides/gst" -> https://www.bolcash.com/guides/gst/ */
export function pageUrl(slug: string): string {
  const s = slug.replace(/^\/+|\/+$/g, "");
  return s ? `${SITE_URL}/${s}/` : `${SITE_URL}/`;
}

/** Planned launch month, as given by the owner. */
export const LAUNCH = "early January 2027";

/** Base URL of the API, from NEXT_PUBLIC_API_URL. Empty means same origin. Dev value is in .env.development. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
