import { afterEach, describe, expect, it } from "vitest";
import { siteUrl } from "../data/constants";
import { canonicalUrl } from "./url";

describe("canonicalUrl", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("uses the canonical host, not the page's own origin", () => {
    expect(siteUrl).toBe("https://www.kinloephraim.com");
    window.history.replaceState(null, "", "/blog/ai_africa");
    expect(canonicalUrl()).toBe("https://www.kinloephraim.com/blog/ai_africa");
    expect(canonicalUrl().startsWith(window.location.origin)).toBe(false);
  });

  it("drops the query string and the hash", () => {
    window.history.replaceState(null, "", "/work?tag=ai#top");
    expect(canonicalUrl()).toBe("https://www.kinloephraim.com/work");
  });

  it("keeps the trailing slash on the root path", () => {
    window.history.replaceState(null, "", "/");
    expect(canonicalUrl()).toBe("https://www.kinloephraim.com/");
  });
});
