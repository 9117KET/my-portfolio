import { expect, test, type Page } from "@playwright/test";

// Home, the Work index and the nine case studies, on the production build.
// Names and slugs match src/data/projects.ts.
const TAGLINE = "I turn manual work into software, and use AI where it helps.";

const caseStudies: { slug: string; name: string }[] = [
  { slug: "infraradar", name: "InfraRadar" },
  { slug: "ket-academy", name: "KET Academy" },
  { slug: "deepblock", name: "Deepblock" },
  { slug: "physics-tutor", name: "Ontology-grounded physics tutor" },
  { slug: "bmw-causal-ml", name: "BMW causal ML hackathon" },
  { slug: "forecast-ladder", name: "forecast-ladder" },
  { slug: "bedrock-document-qa", name: "Document Q&A on AWS Bedrock" },
  { slug: "rate-my-professor", name: "Rate My Professor" },
  { slug: "paraquake", name: "ParaQuake" },
];

/** Collects uncaught errors and console errors for the whole test. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  return errors;
}

test("On a wide screen the tagline spans the text and the portrait", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const heading = await page.locator("h1").boundingBox();
  const portrait = await page
    .getByAltText("Portrait of Kinlo Tangiri")
    .boundingBox();
  if (!heading || !portrait) throw new Error("heading or portrait not found");
  // The heading sits above the portrait and its box reaches the portrait's right edge.
  expect(heading.y + heading.height).toBeLessThanOrEqual(portrait.y);
  expect(heading.x + heading.width).toBeGreaterThanOrEqual(
    portrait.x + portrait.width - 1,
  );
  // The words themselves run past the middle of the portrait.
  const textRight = await page.locator("h1").evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return Math.max(...[...range.getClientRects()].map((rect) => rect.right));
  });
  expect(textRight).toBeGreaterThan(portrait.x + portrait.width / 2);
});

test("Home has the tagline as its one h1 and no page or console error", async ({
  page,
}) => {
  const errors = watchErrors(page);
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText(TAGLINE);
  // The master's at FAU is on Home.
  await expect(
    page.getByText(
      "Now studying for an M.Sc. in Artificial Intelligence at FAU",
    ),
  ).toBeVisible();
  await expect(
    page.getByText("M.Sc. Artificial Intelligence", { exact: true }),
  ).toBeVisible();
  expect(errors, errors.join("\n")).toEqual([]);
});

test("the three selected projects link to case studies that load", async ({
  page,
}) => {
  const errors = watchErrors(page);
  const selected = [
    { slug: "infraradar", name: "InfraRadar" },
    { slug: "bedrock-document-qa", name: "Document Q&A on AWS Bedrock" },
    { slug: "physics-tutor", name: "Ontology-grounded physics tutor" },
  ];
  for (const project of selected) {
    await page.goto("/");
    await page
      .getByRole("heading", { level: 3, name: project.name })
      .getByRole("link")
      .click();
    await expect(page).toHaveURL(`/work/${project.slug}`);
    await expect(page.locator("h1")).toHaveText(project.name);
  }
  expect(errors, errors.join("\n")).toEqual([]);
});

test("Work lists nine projects in three groups and links through", async ({
  page,
}) => {
  const errors = watchErrors(page);
  await page.goto("/work");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Work");
  await expect(page.locator("main h2")).toHaveText([
    "Running today",
    "Measured results",
    "Built once",
  ]);
  await expect(page.locator("main h3 a")).toHaveCount(9);
  await page
    .getByRole("link", { name: "forecast-ladder", exact: true })
    .click();
  await expect(page).toHaveURL("/work/forecast-ladder");
  await expect(page.locator("h1")).toHaveText("forecast-ladder");
  expect(errors, errors.join("\n")).toEqual([]);
});

for (const project of caseStudies) {
  test(`/work/${project.slug} loads with its name as the one h1`, async ({
    page,
  }) => {
    const errors = watchErrors(page);
    await page.goto(`/work/${project.slug}`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(project.name);
    await expect(
      page.getByRole("complementary", { name: "Project facts" }),
    ).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.kinloephraim.com/work/${project.slug}`,
    );
    expect(errors, errors.join("\n")).toEqual([]);
  });
}

test("an unknown slug shows not found with noindex", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/work/no-such-project");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("This page does not exist");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  expect(errors, errors.join("\n")).toEqual([]);
});

test("/misc lands on the Recognition heading of Home", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/misc");
  await expect(page).toHaveURL("/#recognition");
  await expect(
    page.getByRole("heading", { level: 2, name: "Recognition" }),
  ).toBeInViewport();
  expect(errors, errors.join("\n")).toEqual([]);
});

test("Home at 390 px does not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/work", "/work/physics-tutor"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `${path} scrolls sideways by ${overflow} px`).toBe(0);
  }
});
