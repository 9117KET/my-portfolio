import { type ReactNode } from "react";

// Inline SVG icons (no icon font, no third-party request). 24 by 24 grid,
// drawn with the current text colour. Decorative by default (aria-hidden);
// pass a label when the icon is the only content of a control.

export type IconName =
  "menu" | "close" | "sun" | "moon" | "arrow-left" | "share" | "check";

const paths = new Map<IconName, ReactNode>([
  ["menu", <path key="p" d="M4 7h16M4 12h16M4 17h16" />],
  ["close", <path key="p" d="M6 6l12 12M18 6L6 18" />],
  [
    "sun",
    <g key="p">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </g>,
  ],
  [
    "moon",
    <path
      key="p"
      d="M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.6 6.6 0 0 0 10.6 10.6z"
    />,
  ],
  ["arrow-left", <path key="p" d="M19 12H5M11 18l-6-6 6-6" />],
  [
    "share",
    <path
      key="p"
      d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13"
    />,
  ],
  ["check", <path key="p" d="M20 6L9 17l-5-5" />],
]);

interface IconProps {
  name: IconName;
  /** Accessible name. Without it the icon is hidden from assistive tech. */
  label?: string;
  /** Rendered width and height in px. */
  size?: number;
  className?: string;
}

export default function Icon({
  name,
  label,
  size = 20,
  className = "",
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      focusable="false"
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {paths.get(name)}
    </svg>
  );
}
