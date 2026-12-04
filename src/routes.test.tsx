import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  stubLocalStorage,
  stubMatchMedia,
  stubRequestForRouter,
} from "./components/test-stubs";
import { routes } from "./routes";

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>,
  );
  return router;
}

describe("routes", () => {
  beforeEach(() => {
    stubLocalStorage();
    stubMatchMedia(() => false);
    stubRequestForRouter();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ["/", "I turn manual work into software, and use AI where it helps."],
    ["/work", "Work"],
    ["/work/physics-tutor", "Ontology-grounded physics tutor"],
    ["/experience", "Experience"],
    ["/writing", "Writing"],
    ["/blog", "Writing"],
    ["/reading", "Reading"],
    ["/no-such-page", "This page does not exist"],
  ])("%s renders inside the shell with one h1", async (path, heading) => {
    renderAt(path);
    // Pages are lazy chunks; under a full parallel run the first import can
    // take longer than findBy's 1 s default.
    expect(
      await screen.findByRole(
        "heading",
        { level: 1, name: heading },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("banner")).toHaveLength(1);
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
  });

  it("sends /projects to /work", async () => {
    const router = renderAt("/projects");
    expect(
      await screen.findByRole(
        "heading",
        { level: 1, name: "Work" },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/work");
  });

  it("sends /misc to the recognition section of Home", async () => {
    const router = renderAt("/misc");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    expect(router.state.location.pathname).toBe("/");
    expect(router.state.location.hash).toBe("#recognition");
  });

  it("puts the skip link first and points it at main", async () => {
    renderAt("/work");
    await screen.findByRole(
      "heading",
      { level: 1, name: "Work" },
      { timeout: 5000 },
    );
    const skip = screen.getAllByRole("link")[0];
    expect(skip).toHaveTextContent("Skip to main content");
    expect(skip).toHaveAttribute("href", "#main-content");
    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", "main-content");
    expect(main).toHaveAttribute("tabindex", "-1");
  });
});
