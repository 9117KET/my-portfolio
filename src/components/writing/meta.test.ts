import { describe, expect, it } from "vitest";
import { canonicalFor, pageTitle } from "./meta";

describe("canonicalFor", () => {
  it("puts the path on the canonical host", () => {
    expect(canonicalFor("/reading")).toBe(
      "https://www.kinloephraim.com/reading",
    );
  });

  it("adds the leading slash when it is missing", () => {
    expect(canonicalFor("blog/ai_africa")).toBe(
      "https://www.kinloephraim.com/blog/ai_africa",
    );
  });

  it("drops a query string and a hash", () => {
    expect(canonicalFor("/writing?x=1#top")).toBe(
      "https://www.kinloephraim.com/writing",
    );
  });
});

describe("pageTitle", () => {
  it("adds the site name after the page name", () => {
    expect(pageTitle("Reading")).toBe("Reading, Kinlo Tangiri");
  });
});
