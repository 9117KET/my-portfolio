import { type AnchorHTMLAttributes, type ReactNode } from "react";

type ExternalLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "target" | "rel" | "href"
> & {
  href: string;
  children: ReactNode;
};

/**
 * A link to another site. It always opens in a new tab with
 * rel="noopener noreferrer", so the other page cannot reach back into this
 * one through window.opener (reverse tabnabbing) and gets no referrer. The
 * new tab is announced to screen reader users.
 *
 * target and rel cannot be overridden: they are applied after the caller's
 * props.
 */
export default function ExternalLink({
  href,
  children,
  ...rest
}: ExternalLinkProps) {
  return (
    <a {...rest} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
