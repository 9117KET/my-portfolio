import { screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { newestPosts } from "../components/home/homeData";
import { stubRequestForRouter } from "../components/test-stubs";
import { canonicalHref, renderPage } from "../components/work/renderPage";
import { posts } from "../data/blog-posts";
import { siteTitle, tagline } from "../data/constants";
import { projects } from "../data/projects";
import Home from "./Home";

const show = () => renderPage("/", "/", <Home />);

describe("Home page", () => {
  beforeEach(() => stubRequestForRouter());
  afterEach(() => vi.unstubAllGlobals());

  it("the tagline is the only h1, with no typing animation", async () => {
    show();
    expect(
      await screen.findByRole("heading", { level: 1, name: tagline }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      document.querySelector('[class*="typing" i], [class*="typewriter" i]'),
    ).toBeNull();
  });

  it("shows the three selected projects in order, each linking to its case study", async () => {
    show();
    await screen.findByRole("heading", { level: 1 });
    const section = screen
      .getByRole("heading", { level: 2, name: "Selected work" })
      .closest("section") as HTMLElement;
    const names = within(section).getAllByRole("heading", { level: 3 });
    expect(names.map((h) => h.textContent)).toEqual([
      "InfraRadar",
      "Document Q&A on AWS Bedrock",
      "Ontology-grounded physics tutor",
    ]);
    const slugs = ["infraradar", "bedrock-document-qa", "physics-tutor"];
    names.forEach((heading, i) => {
      expect(within(heading).getByRole("link")).toHaveAttribute(
        "href",
        `/work/${slugs.slice(i, i + 1)[0]}`,
      );
    });
    expect(
      within(section).getAllByRole("link", { name: "Read the case study" }),
    ).toHaveLength(3);
    expect(
      within(section).getByRole("link", {
        name: `All ${projects.length} projects`,
      }),
    ).toHaveAttribute("href", "/work");
    // Each selected project has its aside panel.
    expect(within(section).getByText("Running it")).toBeInTheDocument();
    expect(
      within(section).getByText("How a question is answered"),
    ).toBeInTheDocument();
    expect(
      within(section).getByText("What the ontology holds"),
    ).toBeInTheDocument();
  });

  it("opens with the two actions and a sized portrait served as AVIF and WebP", async () => {
    show();
    await screen.findByRole("heading", { level: 1 });
    expect(screen.getByRole("link", { name: "See the work" })).toHaveAttribute(
      "href",
      "/work",
    );
    expect(screen.getByRole("link", { name: "Email me" })).toHaveAttribute(
      "href",
      "mailto:kinlotangiri1@gmail.com",
    );
    const img = screen.getByRole("img", { name: "Portrait of Kinlo Tangiri" });
    expect(img).toHaveAttribute("width");
    expect(img).toHaveAttribute("height");
    expect(img.getAttribute("src")).toMatch(/\.png/);
    const types = Array.from(
      img.closest("picture")?.querySelectorAll("source") ?? [],
    ).map((s) => s.getAttribute("type"));
    expect(types).toEqual(["image/avif", "image/webp"]);
  });

  it("shows the M.Sc. at FAU under the opening and in education", async () => {
    show();
    await screen.findByRole("heading", { level: 1 });
    expect(
      screen.getByText(
        "Now studying for an M.Sc. in Artificial Intelligence at FAU Erlangen-Nürnberg, and open to working student roles.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Education" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("M.Sc. Artificial Intelligence"),
    ).toBeInTheDocument();
  });

  it("lists five roles and links to the Experience page", async () => {
    show();
    await screen.findByRole("heading", { level: 1 });
    const section = document.getElementById("experience") as HTMLElement;
    expect(within(section).getAllByRole("listitem")).toHaveLength(5);
    expect(
      within(section).getByText("Founder and Lead Developer"),
    ).toBeInTheDocument();
    expect(
      within(section).getByRole("link", {
        name: "See all roles with what I did in each",
      }),
    ).toHaveAttribute("href", "/experience");
  });

  it("has the recognition anchor that /misc points at", async () => {
    show();
    await screen.findByRole("heading", { level: 1 });
    const recognition = document.getElementById("recognition") as HTMLElement;
    expect(
      within(recognition).getByRole("heading", { name: "Recognition" }),
    ).toBeInTheDocument();
    expect(within(recognition).getAllByRole("listitem")).toHaveLength(3);
  });

  it("scrolls to the section the URL hash names once it has rendered", async () => {
    const scrolled: string[] = [];
    // jsdom has no scrollIntoView; give elements one that records the call.
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this.id);
    };
    try {
      renderPage("/#recognition", "/", <Home />);
      await screen.findByRole("heading", { level: 1 });
      await waitFor(() => expect(scrolled).toEqual(["recognition"]));
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });

  it("ignores a malformed hash", async () => {
    renderPage("/#%E0", "/", <Home />);
    expect(
      await screen.findByRole("heading", { level: 1 }),
    ).toBeInTheDocument();
  });

  it("lists the three newest posts and the real post count", async () => {
    show();
    await screen.findByRole("heading", { level: 1 });
    const section = document.getElementById("writing") as HTMLElement;
    const titles = within(section)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(titles).toEqual(newestPosts(posts, 3).map((p) => p.title));
    expect(
      within(section).getByRole("link", { name: `All ${posts.length} posts` }),
    ).toHaveAttribute("href", "/writing");
  });

  it("headings step down without skipping a level", async () => {
    show();
    await screen.findByRole("heading", { level: 1 });
    const levels = screen
      .getAllByRole("heading")
      .map((h) => Number(h.tagName.slice(1)));
    levels.reduce((previous, level) => {
      expect(level - previous).toBeLessThanOrEqual(1);
      return level;
    }, 0);
  });

  it("sets the site title and canonical address", async () => {
    show();
    await waitFor(() => expect(document.title).toBe(siteTitle));
    await waitFor(() =>
      expect(canonicalHref()).toBe("https://www.kinloephraim.com/"),
    );
  });
});
