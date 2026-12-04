import { describe, expect, it } from "vitest";
import { posts } from "../../data/blog-posts";
import type { Post } from "../../types/post";
import {
  isoDate,
  postCategories,
  postTime,
  postsInCategory,
  sortNewestFirst,
} from "./posts";

function post(id: string, date: string, category = "Article"): Post {
  return {
    id,
    date,
    category,
    title: id,
    description: "",
    content: id,
    type: "Blog",
  };
}

describe("postTime", () => {
  it("reads the 'Month day, year' form the data uses", () => {
    expect(postTime("October 15, 2024")).toBe(Date.UTC(2024, 9, 15));
    expect(postTime("March 04, 2026")).toBe(Date.UTC(2026, 2, 4));
  });

  it("reads an ISO date", () => {
    expect(postTime("2025-11-15")).toBe(Date.UTC(2025, 10, 15));
  });

  it("puts a date it cannot read last instead of throwing", () => {
    expect(postTime("someday")).toBe(Number.NEGATIVE_INFINITY);
  });

  it("can read every date in the data", () => {
    for (const p of posts) {
      expect(Number.isFinite(postTime(p.date)), p.id).toBe(true);
    }
  });
});

describe("isoDate", () => {
  it("gives yyyy-mm-dd for a machine-readable time element", () => {
    expect(isoDate("March 04, 2026")).toBe("2026-03-04");
  });

  it("returns undefined when the date cannot be read", () => {
    expect(isoDate("someday")).toBeUndefined();
  });
});

describe("sortNewestFirst", () => {
  it("orders by date, newest first, without changing the input", () => {
    const input = [
      post("a", "April 1, 2025"),
      post("b", "May 20, 2026"),
      post("c", "October 15, 2024"),
    ];
    const sorted = sortNewestFirst(input);
    expect(sorted.map((p) => p.id)).toEqual(["b", "a", "c"]);
    expect(input.map((p) => p.id)).toEqual(["a", "b", "c"]);
  });

  it("keeps every post in the data", () => {
    expect(sortNewestFirst(posts)).toHaveLength(posts.length);
  });
});

describe("postCategories", () => {
  it("lists each category once, in the order the newest-first list meets it", () => {
    const list = [
      post("a", "May 1, 2026", "Project Breakdown"),
      post("b", "April 1, 2026", "Article"),
      post("c", "March 1, 2026", "Project Breakdown"),
      post("d", "February 1, 2026", "Podcast"),
    ];
    expect(postCategories(list)).toEqual([
      "Project Breakdown",
      "Article",
      "Podcast",
    ]);
  });

  it("covers every category in the data", () => {
    const categories = postCategories(posts);
    for (const p of posts) expect(categories).toContain(p.category);
  });
});

describe("postsInCategory", () => {
  const list = [
    post("a", "May 1, 2026", "Article"),
    post("b", "April 1, 2026", "Podcast"),
  ];

  it("returns every post when no category is chosen", () => {
    expect(postsInCategory(list, null)).toEqual(list);
  });

  it("returns only the posts of the chosen category", () => {
    expect(postsInCategory(list, "Podcast").map((p) => p.id)).toEqual(["b"]);
  });
});
