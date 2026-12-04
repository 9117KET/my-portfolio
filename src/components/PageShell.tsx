import { type ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

interface PageShellProps {
  children: ReactNode;
}

/**
 * The frame around every page: skip link, header, main, footer.
 *
 * It is rendered once, by the layout route (src/App.tsx), around the router
 * outlet and its Suspense boundary, so the header and footer stay on screen
 * while a lazy page loads. Pages render only their own content and must not
 * wrap themselves in PageShell (that would nest a second header and main).
 */
export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-ground text-ink">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-control bg-accent px-4 py-2 text-on-accent no-underline focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
