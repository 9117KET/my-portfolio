import { siteName, siteUrl } from "../../data/constants";

// Page metadata helpers. Canonical links always name the site's own host
// (siteUrl), whatever host serves the page (a preview build,
// localhost), so search engines see one address per page.

/** Absolute canonical URL for a path on the site, without query or hash. */
export function canonicalFor(path: string): string {
  const clean = path.split(/[?#]/)[0];
  return siteUrl + (clean.startsWith("/") ? clean : `/${clean}`);
}

/** "Reading, Kinlo Tangiri". Home uses siteTitle instead. */
export function pageTitle(title: string): string {
  return `${title}, ${siteName}`;
}
