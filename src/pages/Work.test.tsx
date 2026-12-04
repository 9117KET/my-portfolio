import { screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubRequestForRouter } from "../components/test-stubs";
import { canonicalHref, renderPage } from "../components/work/renderPage";
import { projects } from "../data/projects";
import Work from "./Work";

describe("Work page", () => {
  beforeEach(() => stubRequestForRouter());
  afterEach(() => vi.unstubAllGlobals());

  it("has one h1 and the three groups in order", async () => {
    renderPage("/work", "/work", <Work />);
    expect(
      await screen.findByRole("heading", { level: 1, name: "Work" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
    ).toEqual(["Running today", "Measured results", "Built once"]);
  });

  it("lists all nine projects, each linking to its case study", async () => {
    renderPage("/work", "/work", <Work />);
    await screen.findByRole("heading", { level: 1 });
    expect(projects).toHaveLength(9);
    const names = screen.getAllByRole("heading", { level: 3 });
    expect(names).toHaveLength(9);
    for (const project of projects) {
      const link = screen.getByRole("link", { name: project.name });
      expect(link).toHaveAttribute("href", `/work/${project.slug}`);
      expect(screen.getByText(project.summary)).toBeInTheDocument();
    }
  });

  it("puts each project in its group", async () => {
    renderPage("/work", "/work", <Work />);
    await screen.findByRole("heading", { level: 1 });
    const running = screen.getByRole("region", { name: "Running today" });
    expect(
      within(running)
        .getAllByRole("heading", { level: 3 })
        .map((h) => h.textContent),
    ).toEqual(["InfraRadar", "KET Academy", "Deepblock"]);
  });

  it("ends with the GitHub link for earlier projects", async () => {
    renderPage("/work", "/work", <Work />);
    await screen.findByRole("heading", { level: 1 });
    const github = screen.getByRole("link", { name: /^GitHub/ });
    expect(github).toHaveAttribute("href", "https://github.com/9117KET");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("sets the title and the canonical address", async () => {
    renderPage("/work", "/work", <Work />);
    await waitFor(() =>
      expect(canonicalHref()).toBe("https://www.kinloephraim.com/work"),
    );
    expect(document.title).toBe("Work, Kinlo Tangiri");
  });
});
