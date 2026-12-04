import { expect, test, type Page } from "@playwright/test";

// The site shell on the production build: the phone menu, the theme and
// security.txt.

/** Where keyboard focus is: tag, text and whether it sits in the menu panel. */
function focused(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el?.tagName ?? "",
      text: (el?.textContent ?? "").trim(),
      inMenu: !!el?.closest("#main-menu"),
    };
  });
}

test.describe("phone menu at 390 px", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the page does not scroll sideways", async ({ page }) => {
    for (const path of ["/", "/work", "/experience", "/writing", "/reading"]) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });

  test("Tab skips the closed menu", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#main-menu")).toHaveAttribute("inert", "");
    const stops: { text: string; inMenu: boolean }[] = [];
    for (let i = 0; i < 8; i += 1) {
      await page.keyboard.press("Tab");
      stops.push(await focused(page));
    }
    expect(stops.map((s) => s.text)).toContain("Menu");
    expect(stops.filter((s) => s.inMenu)).toEqual([]);
  });

  test("the menu opens, Escape closes it and focus returns to the button", async ({
    page,
  }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Menu" });
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#main-menu")).not.toHaveAttribute("inert");
    const menuWork = page
      .locator("#main-menu")
      .getByRole("link", { name: "Work", exact: true });
    await expect(menuWork).toBeVisible();
    // Once open, Tab reaches the menu links.
    await page.keyboard.press("Tab");
    expect((await focused(page)).inMenu).toBe(true);

    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
    await expect(page.locator("#main-menu")).toHaveAttribute("inert", "");
  });

  test("following a menu link closes the menu", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Menu" });
    await button.click();
    await page
      .locator("#main-menu")
      .getByRole("link", { name: "Reading", exact: true })
      .click();
    await expect(page).toHaveURL("/reading");
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("the home page loads without layout shift above 0.1", async ({
    page,
  }) => {
    // Sum every layout shift that no input caused, from the first paint on.
    await page.addInitScript(() => {
      const box = window as unknown as { __cls: number };
      box.__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & {
          value: number;
          hadRecentInput: boolean;
        })[]) {
          if (!entry.hadRecentInput) box.__cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    // Hold the lazy Home chunk back, as a slow network would, so the loading
    // state is painted before the page replaces it.
    let delayedChunks = 0;
    await page.route(/\/assets\/Home-[\w-]+\.js$/, async (route) => {
      delayedChunks += 1;
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await page.waitForLoadState("networkidle");
    // The Home chunk really was held back, so the loading state was painted.
    expect(delayedChunks).toBeGreaterThanOrEqual(1);
    const cls = await page.evaluate(async () => {
      await document.fonts.ready;
      // Two frames, so the last layout is measured.
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      return (window as unknown as { __cls: number }).__cls;
    });
    expect(cls).toBeLessThanOrEqual(0.1);
  });
});

test.describe("theme", () => {
  test.describe("with the system set to dark", () => {
    test.use({ colorScheme: "dark" });

    test("the page is dark before first paint and stays dark", async ({
      page,
    }) => {
      // Record every class change on <html> with the document state it
      // happened in. Changes while "loading" happen before first paint.
      await page.addInitScript(() => {
        const changes: string[] = [];
        (window as unknown as { __classChanges: string[] }).__classChanges =
          changes;
        // <html> may not exist yet when this runs, so watch the document.
        new MutationObserver((records) => {
          for (const record of records) {
            if (record.target !== document.documentElement) continue;
            changes.push(
              `${document.readyState}:${document.documentElement.className}`,
            );
          }
        }).observe(document, {
          attributes: true,
          attributeFilter: ["class"],
          subtree: true,
        });
      });
      await page.goto("/");
      await expect(page.locator("h1")).toBeVisible();
      await page.waitForLoadState("networkidle");

      const changes = await page.evaluate(
        () =>
          (window as unknown as { __classChanges: string[] }).__classChanges,
      );
      expect(changes.length).toBeGreaterThan(0);
      expect(
        changes.filter((c) => !c.startsWith("loading:")),
        "class changed after the document was parsed",
      ).toEqual([]);
      await expect(page.locator("html")).toHaveClass(/\bdark\b/);
      const ground = await page.evaluate(
        () => getComputedStyle(document.body).backgroundColor,
      );
      expect(ground).toBe("rgb(18, 22, 20)");
    });
  });

  test.describe("with the system set to light", () => {
    test.use({ colorScheme: "light" });

    test("the toggle switches to dark and the choice survives a reload", async ({
      page,
    }) => {
      await page.goto("/");
      await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);

      await page.getByRole("button", { name: "Switch to dark theme" }).click();
      await expect(page.locator("html")).toHaveClass(/\bdark\b/);

      await page.reload();
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("html")).toHaveClass(/\bdark\b/);
      expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
        "dark",
      );
      await expect(
        page.getByRole("button", { name: "Switch to light theme" }),
      ).toBeVisible();
    });
  });
});

test("/.well-known/security.txt is served as plain text", async ({
  request,
}) => {
  const response = await request.get("/.well-known/security.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/plain/);
  const body = await response.text();
  expect(body).toMatch(/^Contact: mailto:/m);
  expect(body).toMatch(/^Expires: /m);
  expect(body).not.toContain("<html");
});

test("security.txt names the same address as the footer's email link", async ({
  page,
  request,
}) => {
  const body = await (await request.get("/.well-known/security.txt")).text();
  const contact = /^Contact: (mailto:\S+)$/m.exec(body)?.[1];
  expect(contact).toBeTruthy();

  await page.goto("/");
  const footerMail = await page
    .locator("footer#contact")
    .getByRole("link", { name: "Write an email" })
    .getAttribute("href");
  expect(footerMail).toBe(contact);
});
