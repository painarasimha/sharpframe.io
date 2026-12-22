import { expect, test } from "@playwright/test";

/** The six `/services/*` pages (docs/PLAN.md Step 3, group b). */

const built = [
  { slug: "pilot", h1: "Fix one painful workflow, and prove it worked" },
  { slug: "audit", h1: "Find every leak, and what each one costs you" },
  { slug: "operations-systems", h1: "One system that runs the daily work" },
  {
    slug: "automation-ai",
    h1: "Automation that removes the typing, and AI that asks first",
  },
  { slug: "partnerships", h1: "Launch is where the work starts" },
];

for (const service of built) {
  test.describe(`/services/${service.slug}/`, () => {
    test("has one h1, the approved one", async ({ page }) => {
      await page.goto(`/services/${service.slug}/`);
      const h1 = page.locator("h1");
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText(service.h1);
    });

    test("does not scroll horizontally", async ({ page }) => {
      await page.goto(`/services/${service.slug}/`);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        ),
      ).toBe(false);
    });

    test("shows the call to action without scrolling", async ({ page }) => {
      await page.goto(`/services/${service.slug}/`);
      await expect(
        page.getByRole("link", { name: "Book a discovery call" }).first(),
      ).toBeInViewport();
    });

    test("has a canonical, a short title and a short description", async ({
      page,
    }) => {
      await page.goto(`/services/${service.slug}/`);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeLessThan(60);
      expect(title.endsWith("| Sharpframe")).toBe(true);
      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description!.length).toBeLessThan(155);
    });

    test("renders no price", async ({ page }) => {
      await page.goto(`/services/${service.slug}/`);
      expect(await page.locator("main").innerText()).not.toMatch(/[₹$]\s?\d/);
    });

    test("every internal link resolves", async ({ page, request }) => {
      await page.goto(`/services/${service.slug}/`);
      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((links) =>
          Array.from(
            new Set(links.map((link) => link.getAttribute("href") ?? "")),
          ),
        );
      for (const href of hrefs) {
        expect((await request.get(href)).status(), href).toBe(200);
      }
    });
  });
}

test.describe("Fractional is held back", () => {
  test("its URL is a 404 while the flag is false, not an unlinked page", async ({
    request,
  }) => {
    expect((await request.get("/services/fractional/")).status()).toBe(404);
  });

  test("nothing links to it", async ({ page }) => {
    for (const path of ["/services/", "/services/partnerships/"]) {
      await page.goto(path);
      await expect(page.locator('a[href="/services/fractional"]')).toHaveCount(
        0,
      );
    }
  });

  test("but /services still names it, so the headline stays true", async ({
    page,
  }) => {
    await page.goto("/services/");
    expect(await page.locator("main").innerText()).toContain(
      "Fractional Systems & AI Leadership.",
    );
  });
});

test.describe("the Blueprint day-by-day block", () => {
  test("is a table on desktop and a list on a phone", async ({
    page,
    viewport,
  }) => {
    await page.goto("/services/audit/");
    const table = page.locator("table");
    const list = page.locator("dl").filter({ hasText: "Kickoff" });

    if ((viewport?.width ?? 0) < 768) {
      await expect(table).toBeHidden();
      await expect(list).toBeVisible();
    } else {
      await expect(table).toBeVisible();
      await expect(table.locator("tbody tr")).toHaveCount(9);
    }
  });
});

test.describe("/services links its detail pages now they exist", () => {
  test("each built service is a link", async ({ page }) => {
    await page.goto("/services/");
    for (const service of built) {
      await expect(
        page.locator(`main a[href="/services/${service.slug}/"]`).first(),
      ).toBeVisible();
    }
  });
});
