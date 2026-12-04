import { type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { canonicalUrl } from "../../utils/url";
import { pageTitle } from "./meta";

interface PageMetaProps {
  /** Page name; the site name is added after it. */
  title: string;
  description?: string;
  /**
   * Absolute canonical URL. Defaults to canonicalUrl() (the current path on
   * the canonical host). Pages with noindex get none.
   */
  canonical?: string;
  /** Keep the page out of search results (not-found views). */
  noindex?: boolean;
  /** og:type, "website" by default. */
  type?: "website" | "article";
  children?: ReactNode;
}

/** Title, description, canonical and Open Graph tags for one page. */
export default function PageMeta({
  title,
  description,
  canonical: canonicalOverride,
  noindex = false,
  type = "website",
  children,
}: PageMetaProps) {
  const fullTitle = pageTitle(title);
  const canonical = noindex ? undefined : (canonicalOverride ?? canonicalUrl());
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description ? <meta name="description" content={description} /> : null}
      {noindex ? <meta name="robots" content="noindex" /> : null}
      {canonical ? <link rel="canonical" href={canonical} /> : null}
      <meta property="og:title" content={title} />
      {description ? (
        <meta property="og:description" content={description} />
      ) : null}
      <meta property="og:type" content={type} />
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      {children}
    </Helmet>
  );
}
