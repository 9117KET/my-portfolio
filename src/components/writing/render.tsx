import { render } from "@testing-library/react";
import { type ReactElement } from "react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router";

/**
 * Test helper: render one page at a path, inside Helmet and a memory router.
 * `pattern` is the route path the page is mounted on, e.g. "/blog/:postId".
 */
export function renderPage(
  page: ReactElement,
  path = "/",
  pattern = "*",
): ReturnType<typeof render> {
  // canonicalUrl() reads window.location, which a memory router leaves alone.
  window.history.replaceState(null, "", path);
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path={pattern} element={page} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

/** The value of a meta or link tag Helmet wrote into document.head. */
export function headValue(selector: string, attribute: string): string | null {
  return document.head.querySelector(selector)?.getAttribute(attribute) ?? null;
}
