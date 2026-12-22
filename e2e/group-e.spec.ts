import { expect, test } from "@playwright/test";

import { home } from "../content/pages/home";
import { notFound } from "../content/pages/not-found";
import { privacy } from "../content/pages/privacy";

/** `/`, `/book`, `/privacy` and the 404, rebuilt from docs/COPY.md. */

test.describe("the home page", () => {
  test("shows the approved h1, not the pre-redesign one", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText(home.hero.h1);
    expect(await page.title()).toBe(home.meta.title);
    // The pre-redesign title, which was never in docs/COPY.md.
    expect(await page.title()).not.toContain("Pays for Itself");
  });

  test("carries every approved section", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("main").innerText();

    for (const heading of [
      home.problems.h2,
      home.scale.h2,
      home.services.h2,
      home.proof.h2,
      home.lesson.h2,
      home.promise.h2,
      home.cta.h2,
    ]) {
      expect(text, `missing: ${heading}`).toContain(heading);
    }
  });

  test("names every service, Fractional included", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("main").innerText();

    expect(text).toContain("Seven services");

    /**
     * Six entries under a heading that says seven is what docs/COPY.md has:
     * the seventh step of the journey is the free ops call, which has no page
     * of its own. The count is asserted so a dropped item is caught.
     */
    expect(home.services.items).toHaveLength(6);

    for (const service of home.services.items) {
      expect(text, `missing: ${service.name}`).toContain(service.name);
    }

    // Fractional is held back as a page but still named, so the heading and
    // the list agree. /services does the same.
    expect(text).toContain("Fractional Systems & AI Leadership.");
    await expect(
      page.locator('main a[href="/services/fractional/"]'),
    ).toHaveCount(0);
  });

  test("does not link a page that is not built", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page
      .locator('main a[href^="/"]')
      .evaluateAll((links) =>
        Array.from(new Set(links.map((l) => l.getAttribute("href") ?? ""))),
      );

    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      expect((await request.get(href)).status(), href).toBe(200);
    }

    // Group (c) is unbuilt, so these must not appear as links.
    await expect(
      page.locator(`main a[href="${home.proof.caseStudy.href}/"]`),
    ).toHaveCount(0);
    await expect(
      page.locator(`main a[href="${home.proof.alsoBuilt.link.href}/"]`),
    ).toHaveCount(0);
  });

  test("still shows the case study, without linking it", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("main").innerText();
    expect(text).toContain(home.proof.caseStudy.title);
    expect(text).toContain(home.proof.caseStudy.tag);
  });

  test("reads the Key facts exactly as /about does", async ({ page }) => {
    await page.goto("/");
    const onHome = await page.locator("main").innerText();
    await page.goto("/about/");
    const onAbout = await page.locator("main").innerText();

    for (const fact of [
      "A business systems and AI engineering firm.",
      "Udupi, Karnataka, India.",
      "Narasimha Pai, founder.",
    ]) {
      expect(onHome, `home: ${fact}`).toContain(fact);
      expect(onAbout, `about: ${fact}`).toContain(fact);
    }
  });

  test("uses no photograph where copy calls for a placeholder", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("main img")).toHaveCount(0);
    // The founder photo, the case-study screenshots, and the WhatsApp number
    // in the closing band.
    await expect(page.locator("main [data-placeholder]")).toHaveCount(3);
  });
});

test.describe("/book", () => {
  test("does not fake the booking widget", async ({ page }) => {
    await page.goto("/book/");
    const placeholders = await page
      .locator("main [data-placeholder]")
      .allTextContents();

    // An invented booking form on the page carrying the site's one
    // conversion would be worse than an honest gap.
    expect(placeholders.join(" ")).toContain("Cal.com");
    expect(placeholders.join(" ")).toContain("enquiry form");
    await expect(page.locator("main form")).toHaveCount(0);
  });
});

test.describe("/privacy", () => {
  test("shows every missing value as a visible placeholder", async ({
    page,
  }) => {
    await page.goto("/privacy/");
    const placeholders = await page
      .locator("main [data-placeholder]")
      .allTextContents();

    const expected = privacy.items.filter(
      (item) => "fillIn" in item && item.fillIn,
    ).length;
    expect(placeholders).toHaveLength(expected);
  });
});

test.describe("the 404", () => {
  test("shows the approved copy and is not indexable", async ({ page }) => {
    const response = await page.goto("/no-such-page/");
    expect(response!.status()).toBe(404);

    await expect(page.locator("h1")).toHaveText(notFound.h1);

    // Next emits a robots tag of its own for a 404 as well as the page's, so
    // assert that every one of them says noindex rather than picking one.
    const robots = await page
      .locator('meta[name="robots"]')
      .evaluateAll((tags) => tags.map((t) => t.getAttribute("content") ?? ""));
    expect(robots.length).toBeGreaterThan(0);
    for (const value of robots) expect(value).toContain("noindex");
  });

  test("offers a way back", async ({ page, request }) => {
    await page.goto("/no-such-page/");
    for (const button of notFound.buttons) {
      // trailingSlash: true, so next/link ships "/book/" rather than "/book".
      const href =
        button.href === "/" ? "/" : `${button.href.replace(/\/$/, "")}/`;
      await expect(page.locator(`main a[href="${href}"]`)).toHaveCount(1);
      expect((await request.get(href)).status()).toBe(200);
    }
  });
});
