import { test, expect } from "@playwright/test";

/**
 * T0.1 smoke tests: enough to prove the harness runs in CI.
 * The real critical-path tests (booking link, form submit, nav, 404 links)
 * arrive with the pages they belong to, in M1.
 */

test("home page renders with exactly one h1", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
});

test("unknown URL returns a 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
});

test("home page has no horizontal scroll", async ({ page }) => {
  await page.goto("/");
  const overflows = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflows).toBe(false);
});

test("styleguide is not reachable in production", async ({ page }) => {
  // T0.2 acceptance: /styleguide is development only.
  const response = await page.goto("/styleguide");
  expect(response?.status()).toBe(404);
});
