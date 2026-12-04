import { siteUrl } from "../data/constants";

/**
 * Absolute URL for the current route on the canonical host, without query
 * string or hash. Used for canonical links and og:url, where a stable URL
 * matters: a preview deployment or localhost still names the real site.
 */
export function canonicalUrl(): string {
  return siteUrl + window.location.pathname;
}
