import { defineConfig } from "@playwright/test";

/**
 * Unit tests for the truth guard and the content loader (docs/PLAN.md T0.4:
 * "unit tests cover each rule").
 *
 * A separate config from the end-to-end one because these need no browser and
 * no server: they are pure functions over strings. Playwright's runner is used
 * rather than a new dependency, since it already handles TypeScript here.
 */
export default defineConfig({
  testDir: "./tests/unit",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "github" : "list",
});
