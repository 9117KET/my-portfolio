import { act, fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../contexts/ThemeContext";
import Header from "./Header";
import { isActivePath } from "./nav";
import {
  stubLocalStorage,
  stubMatchMedia,
  stubRequestForRouter,
} from "./test-stubs";

function renderHeader(path = "/") {
  const router = createMemoryRouter(
    [
      {
        path: "*",
        element: (
          <ThemeProvider>
            <Header />
            <p>Page</p>
          </ThemeProvider>
        ),
      },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

const menuButton = () => screen.getByRole("button", { name: "Menu" });
const panel = () => document.getElementById("main-menu") as HTMLElement;

describe("Header", () => {
  beforeEach(() => {
    stubLocalStorage();
    stubRequestForRouter();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("on a phone (under 768 px)", () => {
    beforeEach(() => {
      stubMatchMedia((q) => q.includes("max-width: 767.98px"));
    });

    it("has one header and one main navigation", () => {
      renderHeader();
      expect(screen.getAllByRole("banner")).toHaveLength(1);
      expect(screen.getAllByRole("navigation", { name: "Main" })).toHaveLength(
        1,
      );
    });

    it("keeps the closed menu inert, so Tab cannot reach its links", () => {
      renderHeader();
      expect(menuButton()).toHaveAttribute("aria-expanded", "false");
      expect(menuButton()).toHaveAttribute("aria-controls", "main-menu");
      expect(panel()).toHaveAttribute("inert");
    });

    it("opens, and closes on Escape with focus back on the button", () => {
      renderHeader();
      fireEvent.click(menuButton());
      expect(menuButton()).toHaveAttribute("aria-expanded", "true");
      expect(panel()).not.toHaveAttribute("inert");

      screen.getByRole("link", { name: "Reading" }).focus();
      fireEvent.keyDown(document, { key: "Escape" });
      expect(menuButton()).toHaveAttribute("aria-expanded", "false");
      expect(panel()).toHaveAttribute("inert");
      expect(menuButton()).toHaveFocus();
    });

    it("closes on navigation", async () => {
      renderHeader();
      fireEvent.click(menuButton());
      const link = screen.getByRole("link", { name: "Work" });
      link.focus();
      await act(async () => {
        fireEvent.click(link);
      });
      expect(menuButton()).toHaveAttribute("aria-expanded", "false");
      expect(menuButton()).toHaveFocus();
    });

    it("closes on a press outside the header", () => {
      renderHeader();
      fireEvent.click(menuButton());
      fireEvent.pointerDown(screen.getByText("Page"));
      expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("on a wide screen", () => {
    beforeEach(() => {
      stubMatchMedia(() => false);
    });

    it("shows the links without a menu and never makes them inert", () => {
      renderHeader();
      expect(panel()).not.toHaveAttribute("inert");
      expect(screen.getAllByRole("link").map((l) => l.textContent)).toEqual([
        "Kinlo Tangiri",
        "Work",
        "Experience",
        "Writing",
        "Reading",
        "Download CV (opens in a new tab)",
      ]);
    });

    it("marks the current section, including /blog for Writing", () => {
      renderHeader("/blog/ai_africa");
      expect(screen.getByRole("link", { name: "Writing" })).toHaveAttribute(
        "aria-current",
        "page",
      );
      expect(screen.getByRole("link", { name: "Work" })).not.toHaveAttribute(
        "aria-current",
      );
    });

    it("opens the CV in a new tab", () => {
      renderHeader();
      const cv = screen.getByRole("link", { name: /download cv/i });
      expect(cv).toHaveAttribute("target", "_blank");
      expect(cv).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("gives the theme toggle a label that says what it does", () => {
      renderHeader();
      expect(
        screen.getByRole("button", { name: "Switch to dark theme" }),
      ).toBeInTheDocument();
    });
  });
});

describe("isActivePath", () => {
  const work = { label: "Work", to: "/work" };
  const writing = { label: "Writing", to: "/writing", alsoActiveOn: ["/blog"] };

  it("matches the page and pages below it", () => {
    expect(isActivePath("/work", work)).toBe(true);
    expect(isActivePath("/work/paraquake", work)).toBe(true);
    expect(isActivePath("/workshop", work)).toBe(false);
    expect(isActivePath("/", work)).toBe(false);
  });

  it("matches the aliases", () => {
    expect(isActivePath("/blog", writing)).toBe(true);
    expect(isActivePath("/blog/ai_africa", writing)).toBe(true);
    expect(isActivePath("/writing", writing)).toBe(true);
  });
});
