interface StatusDotProps {
  className?: string;
}

/**
 * The green dot beside "Live" or "Running today". Decorative: the text next
 * to it carries the meaning, so it is hidden from assistive tech. The colour
 * reaches 3:1 against ground and surface (src/tokens.test.ts).
 */
export default function StatusDot({ className = "" }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[9px] w-[9px] shrink-0 rounded-full bg-status-live ${className}`.trim()}
    />
  );
}
