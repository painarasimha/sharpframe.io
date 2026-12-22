import { expect, test } from "@playwright/test";

/**
 * Section 1 of the SEO brief: the things a crawler reads before it reads a
 * word of copy. These assert the shape of the output, never the wording —
 * copy is docs/COPY.md's job and is checked per page.
 */

/** Set by the workflow and by .env.local; the helper in src/lib/seo.ts requires it. */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

test.describe("robots.txt", () => {
  test("is served, names the answer engines and points at the sitemap", async ({
    request,
  }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);

    const body = await response.text();

    for (const agent of [
      "Googlebot",
      "Bingbot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "ClaudeBot",
      "Claude-SearchBot",
      "PerplexityBot",
      "Applebot",
    ]) {
      expect(body).toContain(agent);
    }

    expect(body).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
    // Development-only and noindex routes stay out of the index.
    expect(body).toContain("/styleguide/");
    expect(body).toContain("/thank-you/");
  });
});

test.describe("sitemap.xml", () => {
  test("is served and every <loc> is an absolute, trailing-slash URL", async ({
    request,
  }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);

    const body = await response.text();
    const locations = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (m) => m[1],
    );

    expect(locations.length).toBeGreaterThan(0);

    for (const location of locations) {
      // One preferred origin everywhere.
      expect(location.startsWith(`${siteUrl}/`)).toBe(true);
      // `trailingSlash: true` means a slashless URL is a 308, not a page.
      expect(location.endsWith("/")).toBe(true);
    }

    // Every entry carries a real date, not the deploy timestamp.
    const lastmods = [...body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)];
    expect(lastmods.length).toBe(locations.length);

    // Neither disallowed route is listed.
    expect(body).not.toContain("/styleguide");
    expect(body).not.toContain("/thank-you");
  });
});

test.describe("head of the home page", () => {
  test("declares Indian English, one canonical and one share image", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");

    const canonicals = page.locator('link[rel="canonical"]');
    await expect(canonicals).toHaveCount(1);
    await expect(canonicals).toHaveAttribute("href", `${siteUrl}/`);

    // Duplicate og:image tags are the usual result of declaring the image in
    // both metadata and the opengraph-image file convention.
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
  });
});

test.describe("rendering without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the home page's h1 is in the HTML an AI crawler receives", async ({
    page,
  }) => {
    // AI crawlers generally do not execute JavaScript, so the page must carry
    // its text server-rendered.
    await page.goto("/");
    const headings = page.locator("h1");
    await expect(headings).toHaveCount(1);
    await expect(headings.first()).not.toBeEmpty();
  });
});
