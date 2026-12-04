/**
 * Shown inside <main> while a lazily loaded page chunk resolves. The header
 * stays on screen above it. No animation. It is one viewport tall, so the
 * footer starts below the fold and does not jump when the page replaces it
 * (layout shift test in e2e/shell.spec.ts). `min-h-screen` is a class the
 * shell already uses, so it adds no CSS.
 */
export default function LoadingFallback() {
  return (
    <div className="min-h-screen" role="status">
      <span className="sr-only">Loading the page…</span>
    </div>
  );
}
