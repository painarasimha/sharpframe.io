import { expect, test } from "@playwright/test";

/** `/about`, `/faq` and `/local` (docs/PLAN.md Step 3, group d). */

const pages = [
  {
    path: "/about/",
    h1: "A business systems and AI engineering firm, built from India",
  },
  { path: "/faq/", h1: "Questions owners and companies ask" },
  {
    path: "/local/",
    h1: "For owner-run businesses in Udupi, Manipal and Mangalore",
  },
];

for (const page of pages) {
  test.describe(page.path, () => {
    test("has one h1, the approved one", async ({ page: browser }) => {
      await browser.goto(page.path);
      await expect(browser.locator("h1")).toHaveCount(1);
      await expect(browser.locator("h1")).toHaveText(page.h1);
    });

    test("does not scroll horizontally", async ({ page: browser }) => {
      await browser.goto(page.path);
      expect(
        await browser.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        ),
      ).toBe(false);
    });

    test("has a canonical, a short title and a short description", async ({
      page: browser,
    }) => {
      await browser.goto(page.path);
      await expect(browser.locator('link[rel="canonical"]')).toHaveCount(1);
      expect((await browser.title()).length).toBeLessThan(60);
      const description = await browser
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description!.length).toBeLessThan(155);
    });

    test("every internal link resolves", async ({ page: browser, request }) => {
      await browser.goto(page.path);
      const hrefs = await browser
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

test.describe("prices (CLAUDE.md rule 4)", () => {
  test("/local shows 'Ask for a quote' while showPrices is false", async ({
    page,
  }) => {
    await page.goto("/local/");
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/[₹$]\s?\d/);
    expect(text.match(/Ask for a quote/g)).toHaveLength(3);
  });

  test("no other page shows a price", async ({ page }) => {
    for (const path of ["/", "/about/", "/faq/", "/services/", "/approach/"]) {
      await page.goto(path);
      expect(await page.locator("main").innerText(), path).not.toMatch(
        /[₹$]\s?\d/,
      );
    }
  });
});

test.describe("/local is linked from the footer, never the main nav", () => {
  test("the header does not offer it", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.locator('header a[href="/local/"]')).toHaveCount(0);
  });

  test("the footer does", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.locator('footer a[href="/local/"]')).toHaveCount(1);
  });
});

test.describe("the Key facts block", () => {
  test("reads identically on /about and in content", async ({ page }) => {
    await page.goto("/about/");
    const text = await page.locator("main").innerText();
    for (const fact of [
      "A business systems and AI engineering firm.",
      "Udupi, Karnataka, India.",
      "Narasimha Pai, founder.",
      "The SCALE method — Study, Calculate, Architect, Launch, Evolve.",
    ]) {
      expect(text).toContain(fact);
    }
  });

  test("leaves Fractional out while it is held back", async ({ page }) => {
    await page.goto("/about/");
    const facts = await page.locator("main dl").first().innerText();
    expect(facts).not.toContain("Fractional Systems & AI Leadership");
  });
});

test.describe("/faq", () => {
  test("every question is a real heading, readable without JavaScript", async ({
    page,
  }) => {
    await page.goto("/faq/");
    // 15 questions plus the closing CTA heading.
    await expect(page.locator("main h2")).toHaveCount(16);
  });
});

test.describe("the founder photo", () => {
  test("is a visible placeholder, not a stock photo", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.locator("main [data-placeholder]").first()).toContainText(
      "founder photo",
    );
    await expect(page.locator("main img")).toHaveCount(0);
  });
});
