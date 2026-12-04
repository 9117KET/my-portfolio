import { type ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  /** Optional anchor id, so the heading can be linked to directly. */
  id?: string;
  /** Heading level; sections under the page h1 are h2. */
  level?: 2 | 3;
  /** Optional link shown at the right, e.g. "All 9 projects". */
  action?: ReactNode;
  className?: string;
}

/** A section title in the heading face, sentence case, with an optional link. */
export default function SectionHeading({
  children,
  id,
  level = 2,
  action,
  className = "",
}: SectionHeadingProps) {
  const Tag = level === 2 ? "h2" : "h3";
  const size =
    level === 2
      ? "text-[28px] leading-tight sm:text-[34px]"
      : "text-[22px] leading-snug";
  const heading = (
    <Tag id={id} className={`font-heading font-[650] ${size}`}>
      {children}
    </Tag>
  );

  if (!action) {
    return className ? <div className={className}>{heading}</div> : heading;
  }
  return (
    <div
      className={`flex flex-wrap items-baseline justify-between gap-3 ${className}`.trim()}
    >
      {heading}
      {action}
    </div>
  );
}
