import { type ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  className?: string;
}

/** A plain label for a technology. Not a link, not a button, no hover. */
export default function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-block rounded border border-rule bg-surface px-2 py-0.5 text-[15px] leading-snug text-muted ${className}`.trim()}
    >
      {children}
    </span>
  );
}
