import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

// Loading a page talks to this site only, and the Content Security
// Policy from vercel.json (served by `vite preview` too) blocks nothing the
// site needs. The podcast article may reach Spotify after the click only.
const vercel = JSON.parse(
  readFileSync(new URL("../vercel.json", import.meta.url), "utf8"),
) as {
  headers: { source: string; headers: { key: string; value: string }[] }[];
};
const CSP = vercel.headers
  .find((rule) => rule.source === "/(.*)")
  ?.headers.find((h) => h.key === "Content-Security-Policy")?.value;

const routes = [
  "/",
  "/work",
  "/work/physics-tutor",
  "/experience",
  "/writing",
  "/blog",
  "/reading",
  // An article: its page adds a JSON-LD script block through Helmet.
  "/blog/ontology-physics-tutor",
  "/blog/startup_journey",
  "/no-such-page",
  // Old addresses that redirect in the app.
  "/projects",
  "/misc",
];

interface Watch {
  requests: string[];
  violations: () => Promise<string[]>;
}

/** Records every request and every CSP violation the top page sees. */
async function watch(page: Page): Promise<Watch> {
  const requests: string[] = [];
  const consoleViolations: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  page.on("console", (message) => {
    if (/content security policy/i.test(message.text())) {
      consoleViolations.push(`console: ${message.text()}`);
    }
  });
  await page.addInitScript(() => {
    const seen: string[] = [];
    (window as unknown as { __csp: string[] }).__csp = seen;
    document.addEventListener("securitypolicyviolation", (event) => {
      seen.push(`${event.violatedDirective} blocked ${event.blockedURI}`);
    });
  });
  return {
    requests,
    violations: async () => [
      ...consoleViolations,
      ...(await page.evaluate(
        () => (window as unknown as { __csp: string[] }).__csp,
      )),
    ],
  };
}

function foreign(requests: string[], origin: string): string[] {
  return requests.filter(
    (url) => !url.startsWith(`${origin}/`) && !url.startsWith("data:"),
  );
}

test("the CSP in vercel.json is strict and is the one the preview serves", async ({
  request,
}) => {
  expect(CSP).toBeTruthy();
  expect(CSP).not.toMatch(/script-src[^;]*'unsafe-inline'/);
  const response = await request.get("/");
  expect(response.headers()["content-security-policy"]).toBe(CSP);
});

for (const path of routes) {
  test(`${path} requests only this site and breaks no CSP rule`, async ({
    page,
    baseURL,
  }) => {
    const seen = await watch(page);
    const response = await page.goto(path);
    expect(response?.headers()["content-security-policy"]).toBe(CSP);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForLoadState("networkidle");
    expect(foreign(seen.requests, new URL(baseURL ?? "").origin)).toEqual([]);
    expect(await seen.violations()).toEqual([]);
  });
}

test("the podcast article reaches Spotify only after the click, and only Spotify", async ({
  page,
  baseURL,
}) => {
  // Answer Spotify locally: the test checks where requests go and what the
  // CSP allows, and needs no network.
  await page.route(/^https:\/\/[^/]*spotify\.com\//, (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<p>player</p>",
    }),
  );
  const seen = await watch(page);
  await page.goto("/blog/startup_journey");
  await page.waitForLoadState("networkidle");
  const origin = new URL(baseURL ?? "").origin;
  expect(foreign(seen.requests, origin)).toEqual([]);

  await page
    .getByRole("button", {
      name: "Play the episode on this page (loads Spotify)",
    })
    .click();
  const frame = page.locator('iframe[src^="https://open.spotify.com/embed/"]');
  await expect(frame).toHaveCount(1);
  await expect(frame).toHaveAttribute(
    "sandbox",
    "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox",
  );
  await expect
    .poll(() =>
      page
        .frames()
        .some((f) => f.url().startsWith("https://open.spotify.com/")),
    )
    .toBe(true);
  await expect(page.frameLocator("iframe").getByText("player")).toBeVisible();

  const after = foreign(seen.requests, origin);
  expect(after.length).toBeGreaterThan(0);
  for (const url of after) {
    expect(new URL(url).hostname).toBe("open.spotify.com");
  }
  expect(await seen.violations()).toEqual([]);
});
