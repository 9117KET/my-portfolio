import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// Axe on every route, in light and dark, on the production build.
// A serious or critical violation fails the test; moderate and minor ones are
// printed so they stay visible. No axe rule is switched off.
const routes = [
  "/",
  "/work",
  "/work/physics-tutor",
  "/experience",
  "/writing",
  "/blog",
  "/reading",
  // One article, and the podcast article with its click-to-load player.
  "/blog/ontology-physics-tutor",
  "/blog/startup_journey",
  "/no-such-page",
];

/** Waits until the lazy page, and an article body where there is one, shows. */
async function waitForPage(page: Page, path: string) {
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toBeVisible();
  if (path.startsWith("/blog/")) {
    await expect(page.getByText("Loading the article…")).toHaveCount(0);
    await expect(page.locator("article > div p").first()).toBeVisible();
  }
}

for (const scheme of ["light", "dark"] as const) {
  test.describe(`${scheme} theme`, () => {
    test.use({ colorScheme: scheme });

    for (const path of routes) {
      test(`${path} has no serious or critical axe violation`, async ({
        page,
      }) => {
        await page.goto(path);
        await waitForPage(page, path);
        // The system setting decides the theme when nothing is stored.
        const dark = await page.evaluate(() =>
          document.documentElement.classList.contains("dark"),
        );
        expect(dark).toBe(scheme === "dark");

        const results = await new AxeBuilder({ page }).analyze();
        const blocking = results.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical",
        );
        const other = results.violations.filter((v) => !blocking.includes(v));
        for (const v of other) {
          console.log(
            `axe ${v.impact} on ${path} (${scheme}): ${v.id}, ${v.nodes.length} node(s)`,
          );
        }
        expect(
          blocking.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.map((n) => n.target.join(" ")),
          })),
        ).toEqual([]);
      });
    }
  });
}
