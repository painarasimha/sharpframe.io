import { expect, test } from "@playwright/test";

import { publishedServicePages } from "../content/pages/services";
import { services } from "../content/pages/services/overview";
import { builtRoutes } from "../content/site";

/** Step 4: SEO, structured data and the GEO files, checked on every page. */

const routes = [...builtRoutes].map((path) =>
  path === "/" ? "/" : `${path}/`,
);

for (const route of routes) {
  test.describe(route, () => {
    test("is indexable and correctly described", async ({ page }) => {
      await page.goto(route);

      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");

      expect((await page.title()).length).toBeLessThan(60);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description, `${route} has no description`).toBeTruthy();
      expect(description!.length).toBeLessThan(155);
    });

    test("its canonical points at itself, not at a redirect", async ({
      page,
      request,
    }) => {
      await page.goto(route);
      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");

      /**
       * The canonical names the production origin, from NEXT_PUBLIC_SITE_URL,
       * while these tests run against localhost. Only the path can be
       * compared; the origin is covered by the unit tests for `absoluteUrl`.
       */
      const url = new URL(canonical!);
      expect(url.pathname).toBe(route);
      expect(url.protocol).toBe("https:");

      // Fetch the same path here, to prove it is the page and not a redirect.
      const response = await request.get(url.pathname, {
        maxRedirects: 0,
        failOnStatusCode: false,
      });
      expect(response.status(), `${url.pathname} is a redirect`).toBe(200);
    });

    test("its structured data is valid and claims nothing untrue", async ({
      page,
    }) => {
      await page.goto(route);

      const blocks = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      expect(blocks.length).toBeGreaterThan(0);

      for (const block of blocks) {
        const parsed = JSON.parse(block);
        const serialised = JSON.stringify(parsed);

        // CLAUDE.md rule 1: no placeholder may reach a reader or a crawler.
        expect(serialised).not.toContain("FILL IN");
        // The SEO brief: never claim a review or a rating we do not have.
        expect(serialised).not.toContain("AggregateRating");
        expect(serialised).not.toContain('"Review"');
      }
    });

    test("marks up only FAQ answers the page actually shows", async ({
      page,
    }) => {
      await page.goto(route);

      /**
       * Google requires FAQ markup to describe content visible on the page.
       * The home page briefly carried a FAQPage for six questions that were
       * nowhere on it — markup is a claim about the page, and that one was
       * false.
       */
      const blocks = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      const visible = await page.locator("main").innerText();

      for (const block of blocks) {
        const parsed = JSON.parse(block) as {
          "@type"?: string;
          mainEntity?: { name: string }[];
        };
        if (parsed["@type"] !== "FAQPage") continue;

        for (const question of parsed.mainEntity ?? []) {
          expect(
            visible,
            `${route}: "${question.name}" is marked up but not shown`,
          ).toContain(question.name);
        }
      }
    });

    test("its share card exists and is not a redirect", async ({
      page,
      request,
    }) => {
      await page.goto(route);
      const image = await page
        .locator('meta[property="og:image"]')
        .getAttribute("content");
      expect(image, `${route} has no og:image`).toBeTruthy();

      // As above: the tag names the production origin, so fetch the path.
      const path = new URL(image!).pathname;
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), `${path} is a redirect`).toBe(200);
      expect(response.headers()["content-type"]).toContain("image");
    });

    test("keeps every social tag, not just the ones it sets", async ({
      page,
    }) => {
      await page.goto(route);

      /**
       * A page-level `openGraph` replaces the layout's rather than merging,
       * and `twitter` is a separate block. Both traps dropped tags here
       * before `pageMetadata` existed, so each one is asserted.
       */
      for (const [selector, expected] of [
        ['meta[property="og:site_name"]', "Sharpframe"],
        ['meta[property="og:locale"]', "en_IN"],
        ['meta[property="og:type"]', "website"],
        ['meta[name="twitter:card"]', "summary_large_image"],
      ] as const) {
        await expect(
          page.locator(selector),
          `${route} ${selector}`,
        ).toHaveAttribute("content", expected);
      }

      // The share card must be the same picture in both blocks.
      const og = await page
        .locator('meta[property="og:image"]')
        .getAttribute("content");
      const twitter = await page
        .locator('meta[name="twitter:image"]')
        .getAttribute("content");
      expect(twitter, `${route} twitter:image`).toBe(og);
    });

    test("reads without JavaScript", async ({ browser }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto(route);
      expect((await page.locator("main").innerText()).length).toBeGreaterThan(
        200,
      );
      await context.close();
    });
  });
}

test.describe("the GEO files", () => {
  test("/llms.txt is served as plain text and lists the built pages", async ({
    request,
  }) => {
    const response = await request.get("/llms.txt");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/plain");

    const body = await response.text();
    for (const page of publishedServicePages()) {
      expect(body).toContain(`/services/${page.slug}/`);
    }
    expect(body).not.toContain("FILL IN");
  });

  test("neither file leaks a price while showPrices is false", async ({
    request,
  }) => {
    for (const path of ["/llms.txt", "/llms-full.txt"]) {
      const body = await (await request.get(path)).text();
      expect(body, path).not.toMatch(/[₹$]\s?\d/);
      expect(body, path).not.toContain("FILL IN");
    }
  });

  test("/llms-full.txt carries the answers, not just links", async ({
    request,
  }) => {
    const body = await (await request.get("/llms-full.txt")).text();
    expect(body.length).toBeGreaterThan(5000);
    expect(body).toContain("Q:");
    expect(body).toContain("A:");
  });

  test("names each service as the services page names it", async ({
    request,
  }) => {
    // The page `label` is an all-caps display eyebrow. A name that drifts from
    // the approved list would reach llms.txt, the breadcrumbs and the schema.
    const body = await (await request.get("/llms.txt")).text();

    for (const page of publishedServicePages()) {
      const listed = services.list.items.find((item) =>
        item.name.replace(/\.$/, "").startsWith(page.name),
      );
      expect(listed, `"${page.name}" is not on the services page`).toBeTruthy();
      expect(body).toContain(`[${page.name}]`);
    }
  });
});

test.describe("robots.txt", () => {
  test("allows the answer engines and points at the sitemap", async ({
    request,
  }) => {
    const body = await (await request.get("/robots.txt")).text();
    for (const agent of [
      "OAI-SearchBot",
      "ClaudeBot",
      "PerplexityBot",
      "Googlebot",
    ]) {
      expect(body).toContain(agent);
    }
    expect(body).toContain("/sitemap.xml");
  });
});

test.describe("the sitemap", () => {
  test("lists every built route, each a 200", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

    expect(locs.length).toBe(routes.length);

    for (const loc of locs) {
      const path = new URL(loc).pathname;
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), loc).toBe(200);
    }
  });

  test("lists no retired route", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const retired of ["/blueprint/", "/terms/", "/thank-you/"]) {
      expect(xml).not.toContain(retired);
    }
  });
});

test.describe("the 301s", () => {
  test("/blueprint reaches the audit page in one hop", async ({ request }) => {
    const response = await request.get("/blueprint/", { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers()["location"]).toContain("/services/audit/");
  });
});

test.describe("the AI referral event", () => {
  test("fires once when an answer engine sent the visitor", async ({
    browser,
  }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Capture what the analytics client is handed, before the app loads.
    await page.addInitScript(() => {
      (window as unknown as { __events: unknown[] }).__events = [];
      (window as unknown as { va: unknown }).va = (...args: unknown[]) =>
        (window as unknown as { __events: unknown[] }).__events.push(args);
    });

    await page.goto("/", { referer: "https://chatgpt.com/" });
    await page.waitForFunction(
      () =>
        (window as unknown as { __events: unknown[] }).__events.some(
          (event) =>
            (event as [string, { name?: string }])[1]?.name === "ai_referral",
        ),
      undefined,
      { timeout: 5000 },
    );

    const events = await page.evaluate(
      () => (window as unknown as { __events: unknown[] }).__events,
    );
    const referral = (events as [string, Record<string, unknown>][]).find(
      (event) => event[1]?.name === "ai_referral",
    )!;

    // Vercel reads custom properties from `data`; spread at the top level
    // they are dropped.
    expect(referral[1].data).toMatchObject({ engine: "chatgpt" });

    await context.close();
  });

  test("stays quiet for an ordinary referrer", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.addInitScript(() => {
      (window as unknown as { __events: unknown[] }).__events = [];
      (window as unknown as { va: unknown }).va = (...args: unknown[]) =>
        (window as unknown as { __events: unknown[] }).__events.push(args);
    });

    await page.goto("/", { referer: "https://example.com/" });
    await page.waitForTimeout(1000);

    const events = await page.evaluate(
      () => (window as unknown as { __events: unknown[] }).__events,
    );
    expect(
      (events as [string, { name?: string }][]).some(
        (event) => event[1]?.name === "ai_referral",
      ),
    ).toBe(false);

    await context.close();
  });
});
