import { render } from "@testing-library/react";
import { type ReactElement } from "react";
import { HelmetProvider } from "react-helmet-async";
import { createMemoryRouter, RouterProvider } from "react-router";

/** Test helper: one page in a memory router with Helmet, without the shell. */
export function renderPage(
  path: string,
  routePath: string,
  page: ReactElement,
) {
  const router = createMemoryRouter([{ path: routePath, element: page }], {
    initialEntries: [path],
  });
  return render(
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>,
  );
}

/** The href of the canonical link Helmet wrote into the head, if any. */
export function canonicalHref(): string | null {
  return (
    document.head
      .querySelector('link[rel="canonical"]')
      ?.getAttribute("href") ?? null
  );
}

/** The content of the robots meta tag Helmet wrote into the head, if any. */
export function robotsContent(): string | null {
  return (
    document.head
      .querySelector('meta[name="robots"]')
      ?.getAttribute("content") ?? null
  );
}
