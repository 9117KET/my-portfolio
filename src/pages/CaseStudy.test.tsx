import { screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubRequestForRouter } from "../components/test-stubs";
import {
  canonicalHref,
  renderPage,
  robotsContent,
} from "../components/work/renderPage";
import { projectBySlug, projects } from "../data/projects";
import CaseStudy from "./CaseStudy";

const show = (slug: string) =>
  renderPage(`/work/${slug}`, "/work/:slug", <CaseStudy />);

describe("Case study page", () => {
  beforeEach(() => stubRequestForRouter());
  afterEach(() => vi.unstubAllGlobals());

  it.each(projects.map((p) => [p.slug]))(
    "%s renders its name, lead, facts and links",
    async (slug) => {
      const project = projectBySlug(slug);
      if (!project) throw new Error(slug);
      show(slug);

      expect(
        await screen.findByRole("heading", { level: 1, name: project.name }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      // getAll: the BMW lead is also its result paragraph in the data.
      expect(screen.getAllByText(project.lead).length).toBeGreaterThan(0);
      expect(
        screen.getByRole("link", { name: "Back to all work" }),
      ).toHaveAttribute("href", "/work");

      // Each story section is there exactly when the data has text for it.
      const sections: [string, string[] | undefined][] = [
        ["The problem", project.problem],
        ["What I built", project.built],
        ["The result", project.result],
      ];
      for (const [title, paragraphs] of sections) {
        const heading = screen.queryByRole("heading", {
          level: 2,
          name: title,
        });
        if (paragraphs && paragraphs.length > 0) {
          expect(heading).toBeInTheDocument();
          for (const text of paragraphs)
            expect(screen.getAllByText(text).length).toBeGreaterThan(0);
        } else {
          expect(heading).toBeNull();
        }
      }

      const facts = screen.getByRole("complementary", {
        name: "Project facts",
      });
      const terms = within(facts)
        .getAllByRole("term")
        .map((t) => t.textContent);
      expect(terms).toEqual(
        [
          "What it was",
          "Status",
          project.myPart ? "My part" : null,
          "Built with",
        ].filter(Boolean),
      );
      expect(within(facts).getByText(project.status)).toBeInTheDocument();
      expect(
        within(facts).getByText(project.stack.join(", ")),
      ).toBeInTheDocument();

      for (const link of project.links) {
        const anchor = within(facts).getByRole("link", {
          name: new RegExp(
            `^${link.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
          ),
        });
        expect(anchor).toHaveAttribute("href", link.href);
      }
      if (project.links.length === 0) {
        expect(within(facts).queryByRole("list")).toBeNull();
      }

      await waitFor(() =>
        expect(canonicalHref()).toBe(
          `https://www.kinloephraim.com/work/${slug}`,
        ),
      );
      expect(document.title).toBe(`${project.name}, Kinlo Tangiri`);
    },
  );

  it("links to the previous and next project in Work order", async () => {
    show("physics-tutor");
    await screen.findByRole("heading", { level: 1 });
    const more = screen.getByRole("navigation", { name: "More work" });
    expect(
      within(more).getByRole("link", { name: "Previous: Deepblock" }),
    ).toHaveAttribute("href", "/work/deepblock");
    expect(
      within(more).getByRole("link", { name: "Next: BMW causal ML hackathon" }),
    ).toHaveAttribute("href", "/work/bmw-causal-ml");
  });

  it("has no previous link on the first project", async () => {
    show("infraradar");
    await screen.findByRole("heading", { level: 1 });
    const more = screen.getByRole("navigation", { name: "More work" });
    expect(within(more).getAllByRole("link")).toHaveLength(1);
    expect(within(more).getByRole("link")).toHaveTextContent(
      "Next: KET Academy",
    );
  });

  it("shows the not-found page with noindex for an unknown slug", async () => {
    show("no-such-project");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "This page does not exist",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    await waitFor(() => expect(robotsContent()).toMatch(/noindex/));
  });
});
