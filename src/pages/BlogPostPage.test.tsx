import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { headValue, renderPage } from "../components/writing/render";
import { posts } from "../data/blog-posts";
import { formatDate } from "../utils/Date";
import BlogPostPage from "./BlogPostPage";

function renderPost(id: string) {
  return renderPage(<BlogPostPage />, `/blog/${id}`, "/blog/:postId");
}

describe("Article page", () => {
  const post = posts.find((p) => p.id === "ai_africa");
  if (!post) throw new Error("test post missing from the data");

  it("shows the title as the only h1, with the back link and Share", async () => {
    renderPost(post.id);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: post.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to writing" }),
    ).toHaveAttribute("href", "/writing");
    expect(
      screen.getByRole("button", { name: `Share: ${post.title}` }),
    ).toBeInTheDocument();
    // The article body loads lazily.
    expect(
      await screen.findAllByRole("heading", { level: 2 }, { timeout: 5000 }),
    ).not.toHaveLength(0);
  });

  it("shows the date once", async () => {
    renderPost(post.id);
    await screen.findAllByRole("heading", { level: 2 }, { timeout: 5000 });
    expect(
      screen.getAllByText(formatDate(post.date), { exact: false }),
    ).toHaveLength(1);
  });

  it("sets title, canonical on the site's host and article metadata", async () => {
    renderPost(post.id);
    // Helmet writes the head after render; wait for every tag.
    await waitFor(
      () => {
        expect(document.title).toBe(`${post.title}, Kinlo Tangiri`);
        expect(headValue('link[rel="canonical"]', "href")).toBe(
          `https://www.kinloephraim.com/blog/${post.id}`,
        );
        expect(headValue('meta[property="og:type"]', "content")).toBe(
          "article",
        );
      },
      { timeout: 5000 },
    );
  });

  it("says when a post id is unknown, with noindex", async () => {
    renderPost("no-such-post");
    expect(
      screen.getByRole("heading", { level: 1, name: "Post not found" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See all posts" })).toHaveAttribute(
      "href",
      "/writing",
    );
    await waitFor(
      () => expect(headValue('meta[name="robots"]', "content")).toBe("noindex"),
      { timeout: 5000 },
    );
  });
});
