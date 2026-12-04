import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sortNewestFirst } from "../components/writing/posts";
import { headValue, renderPage } from "../components/writing/render";
import { posts } from "../data/blog-posts";
import Blog from "./Blog";

const newestFirst = sortNewestFirst(posts);

function titles(): string[] {
  return screen
    .getAllByRole("heading", { level: 2 })
    .map((h) => h.textContent ?? "");
}

describe("Writing page", () => {
  it("has one h1, Writing", () => {
    renderPage(<Blog />, "/writing");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "Writing" }),
    ).toBeInTheDocument();
  });

  it("lists every post as an h2, newest first, each linking to /blog/<id>", () => {
    renderPage(<Blog />, "/writing");
    expect(titles()).toEqual(newestFirst.map((p) => p.title));
    for (const post of posts) {
      expect(screen.getByRole("link", { name: post.title })).toHaveAttribute(
        "href",
        `/blog/${post.id}`,
      );
    }
  });

  it("shows the same list at /blog", () => {
    renderPage(<Blog />, "/blog");
    expect(titles()).toEqual(newestFirst.map((p) => p.title));
  });

  it("builds one filter button per category in the data, plus All", () => {
    renderPage(<Blog />, "/writing");
    const group = screen.getByRole("group", { name: "Category" });
    const buttons = Array.from(group.querySelectorAll("button")).map(
      (b) => b.textContent,
    );
    const categories = [...new Set(posts.map((p) => p.category))];
    expect(buttons[0]).toBe("All");
    expect(buttons.slice(1).sort()).toEqual([...categories].sort());
  });

  it("narrows the list to one category and back", () => {
    renderPage(<Blog />, "/writing");
    const podcast = screen.getByRole("button", { name: "Podcast" });
    fireEvent.click(podcast);
    expect(podcast).toHaveAttribute("aria-pressed", "true");
    expect(titles()).toEqual(
      newestFirst.filter((p) => p.category === "Podcast").map((p) => p.title),
    );

    const all = screen.getByRole("button", { name: "All" });
    fireEvent.click(all);
    expect(all).toHaveAttribute("aria-pressed", "true");
    expect(titles()).toHaveLength(posts.length);
  });

  it("reads the category from the address and ignores an unknown one", () => {
    const { unmount } = renderPage(<Blog />, "/writing?category=Podcast");
    expect(titles()).toHaveLength(
      posts.filter((p) => p.category === "Podcast").length,
    );
    unmount();
    renderPage(<Blog />, "/writing?category=nonsense");
    expect(titles()).toHaveLength(posts.length);
  });

  it("uses /writing as the canonical for both addresses", async () => {
    renderPage(<Blog />, "/blog");
    await waitFor(
      () =>
        expect(headValue('link[rel="canonical"]', "href")).toBe(
          "https://www.kinloephraim.com/writing",
        ),
      { timeout: 5000 },
    );
    await waitFor(() => expect(document.title).toBe("Writing, Kinlo Tangiri"));
  });
});
