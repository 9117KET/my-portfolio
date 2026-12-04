import { expect, test, type Page } from "@playwright/test";
import { posts } from "../src/data/blog-posts";
import { papers } from "../src/data/reading";

// The content pages over the production build: Experience, Writing (/writing and
// /blog), every article, Reading and not found. Data is imported, not copied,
// so a new post or paper is covered without editing this file.

/** Page errors and console errors seen while the test runs. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  return errors;
}

async function noSidewaysScroll(page: Page) {
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow, "page is wider than the viewport").toBeLessThanOrEqual(0);
}

const pages = [
  { path: "/experience", h1: "Experience" },
  { path: "/writing", h1: "Writing" },
  { path: "/blog", h1: "Writing" },
  { path: "/reading", h1: "Reading" },
  { path: "/no-such-page", h1: "This page does not exist" },
];

for (const { path, h1 } of pages) {
  test(`${path} has one h1, no sideways scroll at 390 px and no console error`, async ({
    page,
  }) => {
    const errors = watchErrors(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(h1);
    await noSidewaysScroll(page);
    expect(errors).toEqual([]);
  });
}

test("/writing and /blog show the same list, newest first", async ({
  page,
}) => {
  await page.goto("/writing");
  const writing = await page.locator("main h2").allTextContents();
  await page.goto("/blog");
  const blog = await page.locator("main h2").allTextContents();
  expect(writing).toHaveLength(posts.length);
  expect(blog).toEqual(writing);
  // The newest post in the data comes first.
  expect(writing[0]).toBe("My Thesis on Ontology-Enhanced LLMs");
});

test("the category filter narrows the list", async ({ page }) => {
  await page.goto("/writing");
  await page.getByRole("button", { name: "Podcast", exact: true }).click();
  await expect(page).toHaveURL(/category=Podcast/);
  await expect(page.locator("main h2")).toHaveCount(
    posts.filter((p) => p.category === "Podcast").length,
  );
});

for (const post of posts) {
  test(`/blog/${post.id} loads its article`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/blog/${post.id}`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(post.title);
    await expect(
      page.getByRole("link", { name: "Back to writing" }),
    ).toHaveAttribute("href", "/writing");
    // The lazy article body has rendered (some articles have no h2).
    await expect(page.getByText("Loading the article…")).toHaveCount(0);
    await expect(page.locator("article > div p").first()).toBeVisible();
    await expect(page.getByText("This article is not available.")).toHaveCount(
      0,
    );
    await noSidewaysScroll(page);
    expect(errors).toEqual([]);
  });
}

test("an unknown post id says so", async ({ page }) => {
  await page.goto("/blog/no-such-post");
  await expect(page.locator("h1")).toHaveText("Post not found");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex",
  );
});

test("the not-found page is kept out of search results", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex",
  );
  await expect(
    page.getByRole("link", { name: "Go to the home page" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "See the work" })).toBeVisible();
});

test(`Reading shows ${papers.length} external links, each with noopener`, async ({
  page,
}) => {
  await page.goto("/reading");
  const links = page.locator("main a");
  await expect(links).toHaveCount(15);
  expect(papers).toHaveLength(15);
  for (const link of await links.all()) {
    expect(await link.getAttribute("rel")).toContain("noopener");
    expect(await link.getAttribute("target")).toBe("_blank");
  }
});

test("the podcast page contacts Spotify only after the button is pressed", async ({
  page,
}) => {
  const spotify: string[] = [];
  page.on("request", (r) => {
    if (/(^|\.)spotify\.com$/.test(new URL(r.url()).hostname)) {
      spotify.push(r.url());
    }
  });
  // Answer the frame locally, so the test needs no network.
  await page.route(/spotify\.com/, (route) =>
    route.fulfill({ status: 200, contentType: "text/html", body: "<p>ok</p>" }),
  );

  await page.goto("/blog/startup_journey");
  const play = page.getByRole("button", {
    name: "Play the episode on this page (loads Spotify)",
  });
  await expect(play).toBeVisible();
  await page.waitForLoadState("networkidle");
  expect(spotify).toEqual([]);
  await expect(page.locator("iframe")).toHaveCount(0);

  await play.click();
  await expect(page.locator("iframe")).toHaveAttribute(
    "src",
    /^https:\/\/open\.spotify\.com\/embed\/episode\//,
  );
  await expect.poll(() => spotify.length).toBeGreaterThan(0);
});
