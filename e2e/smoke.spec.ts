import { expect, test, type Page } from "@playwright/test";

// Smoke tests over the production build. Every route renders inside the
// shell with exactly one h1 and throws no uncaught error. The route list
// covers every page, old addresses included. The headings are the built
// pages' own.
const HOME_TITLE =
  "Kinlo Tangiri, software engineer for AI applications and digitalisation";

const routes: { path: string; h1: string | RegExp }[] = [
  {
    path: "/",
    h1: "I turn manual work into software, and use AI where it helps.",
  },
  { path: "/work", h1: "Work" },
  { path: "/work/physics-tutor", h1: "Ontology-grounded physics tutor" },
  { path: "/experience", h1: "Experience" },
  { path: "/writing", h1: "Writing" },
  { path: "/blog", h1: "Writing" },
  { path: "/reading", h1: "Reading" },
  // A real post id from src/data/blog-posts.ts (no third-party embed).
  { path: "/blog/ai_africa", h1: "AI, IoT, Big Data & Africa" },
  // Unknown post id: BlogPostPage's own not-found branch.
  { path: "/blog/no-such-post", h1: "Post not found" },
  // Unknown path: the catch-all route.
  { path: "/this-page-does-not-exist", h1: "This page does not exist" },
];

function collectPageErrors(page: Page): Error[] {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  return errors;
}

for (const route of routes) {
  test(`renders ${route.path}`, async ({ page }) => {
    const errors = collectPageErrors(page);

    await page.goto(route.path);

    const h1 = page.locator("h1");
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText(route.h1);
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(1);
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.locator("footer#contact")).toHaveCount(1);
    expect(errors, errors.map((e) => e.message).join("\n")).toEqual([]);
  });
}

test("home has the site title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(HOME_TITLE);
});

test("/projects lands on /work", async ({ page }) => {
  await page.goto("/projects");
  await expect(page).toHaveURL("/work");
  await expect(page.locator("h1")).toHaveText("Work");
});

test("/misc lands on the recognition section of home", async ({ page }) => {
  await page.goto("/misc");
  await expect(page).toHaveURL("/#recognition");
  await expect(page.locator("h1")).toHaveCount(1);
});

test("each nav link navigates by click", async ({ page }) => {
  const errors = collectPageErrors(page);
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });

  const links = [
    { name: "Work", path: "/work", h1: "Work" },
    { name: "Experience", path: "/experience", h1: "Experience" },
    { name: "Writing", path: "/writing", h1: "Writing" },
    { name: "Reading", path: "/reading", h1: "Reading" },
  ];
  for (const link of links) {
    await nav.getByRole("link", { name: link.name, exact: true }).click();
    await expect(page).toHaveURL(link.path);
    await expect(page.locator("h1")).toHaveText(link.h1);
    await expect(
      nav.getByRole("link", { name: link.name, exact: true }),
    ).toHaveAttribute("aria-current", "page");
  }

  await page.getByRole("link", { name: "Kinlo Tangiri", exact: true }).click();
  await expect(page).toHaveURL("/");
  expect(errors, errors.map((e) => e.message).join("\n")).toEqual([]);
});
