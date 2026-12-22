import { expect, test } from "@playwright/test";

/**
 * `/approach` and `/services` (docs/PLAN.md Step 3, group a).
 *
 * Runs at both viewports in playwright.config.ts, so the mobile-first rule is
 * checked rather than assumed.
 */

const pages = [
  { path: "/approach/", h1: "One method, from diagnosis to growth" },
  { path: "/services/", h1: "Seven services, one journey" },
];

for (const page of pages) {
  test.describe(page.path, () => {
    test("has exactly one h1, and it is the approved one", async ({
      page: browserPage,
    }) => {
      await browserPage.goto(page.path);
      const headings = browserPage.locator("h1");
      await expect(headings).toHaveCount(1);
      await expect(headings).toHaveText(page.h1);
    });

    test("does not scroll horizontally", async ({ page: browserPage }) => {
      await browserPage.goto(page.path);
      const overflows = await browserPage.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflows).toBe(false);
    });

    test("shows the primary call to action without scrolling", async ({
      page: browserPage,
    }) => {
      await browserPage.goto(page.path);
      const cta = browserPage
        .getByRole("link", { name: "Book a discovery call" })
        .first();
      await expect(cta).toBeInViewport();
    });

    test("has a canonical, a title and a description", async ({
      page: browserPage,
    }) => {
      await browserPage.goto(page.path);
      await expect(browserPage.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(browserPage).toHaveTitle(/\| Sharpframe$/);
      const description = await browserPage
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description).toBeTruthy();
      expect(description!.length).toBeLessThan(155);
    });

    test("every internal link resolves", async ({
      page: browserPage,
      request,
    }) => {
      await browserPage.goto(page.path);
      const hrefs = await browserPage
        .locator('a[href^="/"]')
        .evaluateAll((links) =>
          Array.from(
            new Set(links.map((link) => link.getAttribute("href") ?? "")),
          ),
        );
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        const response = await request.get(href);
        expect(response.status(), `${href} should not be a dead link`).toBe(
          200,
        );
      }
    });

    test("renders no price, since prices live only on /local", async ({
      page: browserPage,
    }) => {
      await browserPage.goto(page.path);
      const text = await browserPage.locator("main").innerText();
      expect(text).not.toMatch(/[₹$]\s?\d/);
    });
  });
}

test.describe("/services names every service in the approved copy", () => {
  test("lists all seven, so the headline stays true", async ({ page }) => {
    await page.goto("/services/");
    const text = await page.locator("main").innerText();
    for (const name of [
      "Pilot.",
      "Systems Audit & Blueprint.",
      "Operations System.",
      "Automation & AI Agents.",
      "Growth & Systems Partnership.",
      "Fractional Systems & AI Leadership.",
      "Sharpframe Launch.",
    ]) {
      expect(text).toContain(name);
    }
  });
});

test.describe("the site chrome", () => {
  test("never links a page that has not been built", async ({
    page,
    request,
  }) => {
    await page.goto("/approach/");
    for (const scope of ["header", "footer"]) {
      const hrefs = await page
        .locator(`${scope} a[href^="/"]`)
        .evaluateAll((links) =>
          Array.from(
            new Set(links.map((link) => link.getAttribute("href") ?? "")),
          ),
        );
      for (const href of hrefs) {
        expect((await request.get(href)).status(), `${scope} ${href}`).toBe(
          200,
        );
      }
    }
  });

  test("shows unfilled details as placeholders, not as broken links", async ({
    page,
  }) => {
    await page.goto("/approach/");
    const placeholders = page.locator("footer [data-placeholder]");
    expect(await placeholders.count()).toBeGreaterThan(0);
    await expect(page.locator('footer a[href*="FILL IN"]')).toHaveCount(0);
  });
});
