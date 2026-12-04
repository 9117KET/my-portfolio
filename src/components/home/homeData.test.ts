import { describe, expect, it } from "vitest";
import { experience } from "../../data/experience";
import { posts } from "../../data/blog-posts";
import type { Post } from "../../types/post";
import { homeRoles, isoDay, monthYear, newestPosts } from "./homeData";

const post = (id: string, date: string): Post => ({
  id,
  date,
  title: id,
  type: "Blog",
  content: id,
  category: "Post",
  description: id,
});

describe("newestPosts", () => {
  it("sorts by date, not by position in the list", () => {
    const list = [
      post("old", "October 15, 2024"),
      post("newest", "May 20, 2026"),
      post("middle", "March 04, 2026"),
      post("oldest", "January 1, 2020"),
    ];
    expect(newestPosts(list, 3).map((p) => p.id)).toEqual([
      "newest",
      "middle",
      "old",
    ]);
  });

  it("does not change the list it is given", () => {
    const list = [post("a", "January 1, 2020"), post("b", "May 1, 2026")];
    newestPosts(list, 1);
    expect(list.map((p) => p.id)).toEqual(["a", "b"]);
  });

  it("finds three posts in the real data, each with a readable date", () => {
    const three = newestPosts(posts, 3);
    expect(three).toHaveLength(3);
    for (const p of three) expect(Number.isNaN(Date.parse(p.date))).toBe(false);
  });
});

describe("monthYear", () => {
  it("writes the month in full and the year", () => {
    expect(monthYear("May 20, 2026")).toBe("May 2026");
    expect(monthYear("March 04, 2026")).toBe("March 2026");
    expect(monthYear("May 1, 2026")).toBe("May 2026");
  });
});

describe("isoDay", () => {
  it("keeps the day the text names", () => {
    expect(isoDay("May 1, 2026")).toBe("2026-05-01");
    expect(isoDay("March 04, 2026")).toBe("2026-03-04");
  });
});

describe("homeRoles", () => {
  it("is the four newest roles plus KET Academy", () => {
    const roles = homeRoles(experience);
    expect(roles).toHaveLength(5);
    expect(roles.slice(0, 4)).toEqual(experience.slice(0, 4));
    expect(roles[4]?.company).toBe("KET Academy");
  });

  it("does not list KET Academy twice when it is already in the first four", () => {
    const ket = experience.find((e) => e.company === "KET Academy");
    if (!ket) throw new Error("KET Academy is missing from experience.ts");
    const roles = homeRoles([ket, ...experience.slice(0, 3)]);
    expect(roles.filter((r) => r.company === "KET Academy")).toHaveLength(1);
  });
});
