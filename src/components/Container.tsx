import { type ElementType, type ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  /** The element to render, "div" by default. */
  as?: ElementType;
  className?: string;
  id?: string;
}

/** Page column: 1120 px wide at most, 32 px side padding (20 px under 480 px). */
export const containerClass =
  "mx-auto w-full max-w-container px-5 min-[480px]:px-8";

export default function Container({
  children,
  as: Tag = "div",
  className = "",
  id,
}: ContainerProps) {
  return (
    <Tag id={id} className={`${containerClass} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
