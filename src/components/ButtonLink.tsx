import { type ReactNode } from "react";
import { Link } from "react-router";
import ExternalLink from "./ExternalLink";

export type ButtonLinkVariant = "accent" | "ink" | "outline";

interface CommonProps {
  children: ReactNode;
  /**
   * accent: filled with the accent colour (the main action on a page).
   * ink: filled with the text colour ("Download CV" in the header).
   * outline: a border in the text colour (a second action beside a filled one).
   */
  variant?: ButtonLinkVariant;
  className?: string;
}

/** Internal route: rendered with the router's Link. */
interface InternalProps extends CommonProps {
  to: string;
  href?: never;
}

/** http(s) opens in a new tab through ExternalLink; mailto: stays a plain link. */
interface ExternalProps extends CommonProps {
  href: string;
  to?: never;
}

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-[22px] py-3 font-medium leading-tight no-underline transition-colors";

function variantClass(variant: ButtonLinkVariant): string {
  switch (variant) {
    case "ink":
      return "bg-ink text-ground hover:bg-ink/85";
    case "outline":
      return "border border-ink text-ink hover:bg-ink/5";
    default:
      return "bg-accent text-on-accent hover:bg-accent/90";
  }
}

/** A link that looks like a button. It navigates; it never submits. */
export default function ButtonLink(props: InternalProps | ExternalProps) {
  const { children, variant = "accent", className = "" } = props;
  const classes = `${base} ${variantClass(variant)} ${className}`.trim();

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }
  if (/^https?:\/\//.test(props.href)) {
    return (
      <ExternalLink href={props.href} className={classes}>
        {children}
      </ExternalLink>
    );
  }
  return (
    <a href={props.href} className={classes}>
      {children}
    </a>
  );
}
