import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

import matter from "gray-matter";

/**
 * The truth guard (docs/PLAN.md T0.4), run from `prebuild`.
 *
 * It enforces the promises in CLAUDE.md that a reviewer cannot be expected to
 * check by eye on every pull request. Each rule is a pure function over file
 * contents, so each has a unit test and none of them needs a built site.
 *
 * Failing the build is the point. A placeholder that reaches production is a
 * worse outcome than a build that stops.
 *
 * truth-guard:ignore-file — this file names the markers it looks for.
 */

export interface Violation {
  rule: string;
  file: string;
  line?: number;
  message: string;
}

/** Files whose visible strings end up on the site. */
const CONTENT_GLOBS = [".ts", ".tsx", ".mdx", ".md"];

/** `/styleguide` is development only and `docs/` is the source, not the site. */
const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "out",
  "docs",
  "playwright-report",
  "test-results",
  "e2e",
  "tests",
]);

/**
 * Opt-out marker for the handful of files that implement the mechanism and so
 * contain the markers as code, not as copy: this file, the type that describes
 * a placeholder, and the component that renders one. A file opts out by
 * carrying this string; nothing in `content/` may use it.
 */
export const IGNORE_MARKER = "truth-guard:ignore-file";

export function isIgnored(file: string, source: string): boolean {
  if (!source.includes(IGNORE_MARKER)) return false;
  // Content is copy. It never gets to excuse itself from the rules.
  return !file.startsWith("content" + sep) && file !== "content";
}

export function listContentFiles(root: string): string[] {
  const found: string[] = [];

  function walk(dir: string) {
    for (const entry of readdirSync(dir)) {
      if (SKIP_DIRS.has(entry)) continue;
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (CONTENT_GLOBS.some((ext) => entry.endsWith(ext))) found.push(full);
    }
  }

  walk(root);
  return found;
}

/* ---------------------------------------------------------------- rule 1 */

/**
 * No `[FILL IN` may survive into production (CLAUDE.md rule 1).
 *
 * The marker is matched without its closing bracket so a placeholder split
 * across two lines is still caught.
 */
export function findFillIns(file: string, source: string): Violation[] {
  return source
    .split("\n")
    .map((text, index) => ({ text, line: index + 1 }))
    .filter(({ text }) => text.includes("[FILL IN"))
    .map(({ text, line }) => ({
      rule: "no-fill-in",
      file,
      line,
      message: `Unfilled placeholder: ${text.trim().slice(0, 120)}`,
    }));
}

/* ---------------------------------------------------------------- rule 2 */

/** A price may appear only under `/local` (CLAUDE.md rule 4). */
const PRICE =
  /(?:₹|\$|USD\s|INR\s)\s?\d[\d,]*(?:\.\d+)?\s*(?:lakh|crore|k\b|K\b|\/mo)?/g;

/** The only places a price may be written. */
export function isLocalSource(file: string): boolean {
  const path = file.split(sep).join("/");
  return (
    path.startsWith("src/app/local/") ||
    path === "content/local.ts" ||
    path === "content/pages/local.ts"
  );
}

export function findPrices(file: string, source: string): Violation[] {
  // Sharpframe Launch is the one exception (CLAUDE.md rule 4).
  if (isLocalSource(file)) return [];

  const violations: Violation[] = [];

  source.split("\n").forEach((text, index) => {
    // A comment explaining the rule is not a price on a page.
    const code = text.replace(/\/\/.*$|\/\*.*?\*\//g, "");
    for (const match of code.matchAll(PRICE)) {
      violations.push({
        rule: "no-prices-outside-local",
        file,
        line: index + 1,
        message: `Price "${match[0].trim()}" outside /local. Prices belong in proposals (CLAUDE.md rule 4).`,
      });
    }
  });

  return violations;
}

/* ------------------------------------------------------------- rules 3–5 */

export interface CaseStudyCheckInput {
  file: string;
  frontmatter: Record<string, unknown>;
}

/** A client is never named without written permission (CLAUDE.md rule 2). */
export function checkClientAnonymity({
  file,
  frontmatter,
}: CaseStudyCheckInput): Violation[] {
  const published = frontmatter.status === "published";
  const named =
    typeof frontmatter.clientName === "string" &&
    frontmatter.clientName.length > 0;

  if (published && named && frontmatter.permissionToName !== true) {
    return [
      {
        rule: "client-anonymous",
        file,
        message:
          `Published case study names "${String(frontmatter.clientName)}" but ` +
          "permissionToName is not true. Clients stay anonymous without written permission.",
      },
    ];
  }

  return [];
}

/** Every screenshot has client and customer data blurred (CLAUDE.md rule 2). */
export function checkScreenshotsBlurred({
  file,
  frontmatter,
}: CaseStudyCheckInput): Violation[] {
  const screenshots = Array.isArray(frontmatter.screenshots)
    ? frontmatter.screenshots
    : [];

  return screenshots.flatMap((shot, index) => {
    const blurred = (shot as { blurred?: unknown })?.blurred;
    if (blurred === true) return [];
    return [
      {
        rule: "screenshots-blurred",
        file,
        message: `screenshots[${index}] is not marked blurred. Client and customer data must be blurred.`,
      },
    ];
  });
}

/** An unverified metric is never rendered (CLAUDE.md rule 3). */
export function unverifiedMetrics({
  frontmatter,
}: CaseStudyCheckInput): string[] {
  const metrics = Array.isArray(frontmatter.metrics) ? frontmatter.metrics : [];
  return metrics
    .filter((metric) => (metric as { verified?: unknown })?.verified !== true)
    .map((metric) =>
      String((metric as { label?: unknown })?.label ?? "(unlabelled)"),
    );
}

/* ------------------------------------------------------------------ run */

export interface GuardResult {
  violations: Violation[];
  /** Metrics dropped rather than rendered. Reported, not a failure. */
  filteredMetrics: { file: string; label: string }[];
  filesChecked: number;
}

export function runTruthGuard(root: string): GuardResult {
  const violations: Violation[] = [];
  const filteredMetrics: { file: string; label: string }[] = [];
  const files = listContentFiles(root);

  for (const full of files) {
    const rel = relative(root, full);
    const source = readFileSync(full, "utf8");

    if (isIgnored(rel, source)) continue;

    violations.push(...findFillIns(rel, source));
    violations.push(...findPrices(rel, source));

    if (full.endsWith(".mdx")) {
      const { data } = matter(source);
      const input = { file: rel, frontmatter: data as Record<string, unknown> };
      violations.push(...checkClientAnonymity(input));
      violations.push(...checkScreenshotsBlurred(input));
      for (const label of unverifiedMetrics(input)) {
        filteredMetrics.push({ file: rel, label });
      }
    }
  }

  return { violations, filteredMetrics, filesChecked: files.length };
}

/** The report printed by `scripts/truth-guard.mts`. */
export function formatReport(result: GuardResult): string {
  const lines: string[] = [];

  for (const { file, label } of result.filteredMetrics) {
    lines.push(
      `  note  ${file}: metric "${label}" is unverified and will not be rendered.`,
    );
  }

  const byRule = new Map<string, Violation[]>();
  for (const violation of result.violations) {
    const list = byRule.get(violation.rule) ?? [];
    list.push(violation);
    byRule.set(violation.rule, list);
  }

  for (const [rule, list] of byRule) {
    lines.push("", `${rule} (${list.length})`);
    for (const violation of list) {
      const where = violation.line
        ? `${violation.file}:${violation.line}`
        : violation.file;
      lines.push(`  ${where}`, `    ${violation.message}`);
    }
  }

  return lines.join("\n");
}

/* ------------------------------------------------------- rendered output */

/**
 * The authoritative check (docs/PLAN.md T0.4: "rendered copy").
 *
 * Scanning source files is a useful early warning but is wrong in both
 * directions: it flags markers in a draft case study that is never rendered,
 * and it misses the amber `<Placeholder>` component, whose source carries no
 * marker at all. Scanning the prerendered HTML catches what a visitor would
 * actually see, however it got there.
 */

const PRERENDER_DIR = join(".next", "server", "app");

export function listRenderedPages(root: string): string[] {
  const dir = join(root, PRERENDER_DIR);
  if (!existsSync(dir)) return [];

  const found: string[] = [];

  function walk(current: string) {
    for (const entry of readdirSync(current)) {
      const full = join(current, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (entry.endsWith(".html")) found.push(full);
    }
  }

  walk(dir);
  return found;
}

/** The route a prerendered file serves, e.g. `.../app/local.html` → `/local`. */
export function routeOf(relativeHtmlPath: string): string {
  const path = relativeHtmlPath.split(sep).join("/");
  const withoutPrefix = path.replace(/^\.next\/server\/app\//, "");
  const withoutExt = withoutPrefix.replace(/\.html$/, "");
  return withoutExt === "index" ? "/" : `/${withoutExt}`;
}

/** Prices are allowed on `/local` and nowhere else. */
export function isLocalRoute(route: string): boolean {
  return route === "/local" || route.startsWith("/local/");
}

/**
 * The text a visitor would actually read.
 *
 * Script and style blocks are removed first. Next inlines its RSC payload and
 * its chunks into the page, and minified JavaScript is full of things like
 * `$1` and `$10` from regex replacements, which otherwise read as prices on
 * every single page.
 */
export function visibleText(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<template\b[^>]*>[\s\S]*?<\/template>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}

export function scanRenderedPage(
  relativeHtmlPath: string,
  html: string,
): Violation[] {
  const route = routeOf(relativeHtmlPath);
  const text = visibleText(html);
  const violations: Violation[] = [];

  if (text.includes("[FILL IN")) {
    violations.push({
      rule: "no-fill-in-rendered",
      file: route,
      message:
        "This page renders an unfilled placeholder. Every visible word comes " +
        "from docs/COPY.md (CLAUDE.md rule 1).",
    });
  }

  if (!isLocalRoute(route)) {
    const prices = [...text.matchAll(PRICE)].map((match) => match[0].trim());
    if (prices.length > 0) {
      violations.push({
        rule: "no-prices-rendered",
        file: route,
        message: `Renders ${prices.length} price(s) outside /local: ${[...new Set(prices)].slice(0, 5).join(", ")}.`,
      });
    }
  }

  return violations;
}

export function runRenderedGuard(root: string): GuardResult {
  const pages = listRenderedPages(root);
  const violations = pages.flatMap((full) =>
    scanRenderedPage(relative(root, full), readFileSync(full, "utf8")),
  );

  return { violations, filteredMetrics: [], filesChecked: pages.length };
}
