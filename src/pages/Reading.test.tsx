import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { headValue, renderPage } from "../components/writing/render";
import { papers, readingGroups, readingIntro } from "../data/reading";
import Reading from "./Reading";

describe("Reading page", () => {
  it("has one h1, the intro and one h2 per group", () => {
    renderPage(<Reading />, "/reading");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(readingIntro)).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
    ).toEqual(readingGroups);
  });

  it("links each of the 15 titles to its source in a new tab, with noopener", () => {
    renderPage(<Reading />, "/reading");
    const links = screen.getAllByRole("link");
    expect(papers).toHaveLength(15);
    expect(links).toHaveLength(15);
    for (const paper of papers) {
      const link = links.find((l) => l.getAttribute("href") === paper.href);
      expect(link, paper.title).toBeDefined();
      expect(link).toHaveTextContent(paper.title);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link?.getAttribute("rel")).toContain("noopener");
      expect(link?.getAttribute("rel")).toContain("noreferrer");
    }
  });

  it("shows year, authors and note for every paper", () => {
    renderPage(<Reading />, "/reading");
    for (const paper of papers) {
      const row = screen
        .getByRole("heading", {
          level: 3,
          name: new RegExp(escape(paper.title)),
        })
        .closest("li");
      expect(row).toHaveTextContent(String(paper.year));
      expect(row).toHaveTextContent(paper.authors);
      expect(row).toHaveTextContent(paper.note);
    }
  });

  it("sets the canonical on the site's host", async () => {
    renderPage(<Reading />, "/reading");
    await waitFor(
      () =>
        expect(headValue('link[rel="canonical"]', "href")).toBe(
          "https://www.kinloephraim.com/reading",
        ),
      { timeout: 5000 },
    );
  });
});

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
