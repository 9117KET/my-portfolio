import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { headValue, renderPage } from "../components/writing/render";
import NotFound, { NotFoundView } from "./NotFound";

describe("Not found page", () => {
  it("says the page does not exist and offers two ways on", () => {
    renderPage(<NotFound />, "/nowhere");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "This page does not exist",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Go to the home page" }),
    ).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "See the work" })).toHaveAttribute(
      "href",
      "/work",
    );
    expect(document.body).not.toHaveTextContent(/oops/i);
  });

  it("asks search engines not to index it", async () => {
    renderPage(<NotFound />, "/nowhere");
    await waitFor(
      () => expect(headValue('meta[name="robots"]', "content")).toBe("noindex"),
      { timeout: 5000 },
    );
    await waitFor(() =>
      expect(headValue('link[rel="canonical"]', "href")).toBeNull(),
    );
  });

  it("exports the view on its own for the case study page", () => {
    renderPage(<NotFoundView />, "/work/unknown");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "This page does not exist",
      }),
    ).toBeInTheDocument();
  });
});
