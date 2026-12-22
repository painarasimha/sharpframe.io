import { expect, test } from "@playwright/test";

import { parseCaseStudy } from "../../src/lib/case-studies";

/**
 * docs/PLAN.md T0.3 acceptance: invalid frontmatter fails the build with a
 * clear message.
 */

function doc(frontmatter: string, body = "## Context\n\nSomething.") {
  return `---\n${frontmatter}\n---\n\n${body}\n`;
}

const valid = `title: A title
sector: rental-fleet
location: Coastal Karnataka
clientLabel: A rental business in coastal Karnataka
permissionToName: false
status: published
publishedAt: 2026-11-30
summary: A short summary.
services:
  - engineering`;

test.describe("a valid case study", () => {
  test("parses, and the slug comes from the file name", () => {
    const study = parseCaseStudy("rental-operations-platform.mdx", doc(valid));
    expect(study.slug).toBe("rental-operations-platform");
    expect(study.frontmatter.sector).toBe("rental-fleet");
    expect(study.frontmatter.author).toBe("Narasimha Pai");
    expect(study.body).toContain("## Context");
    expect(study.body).not.toContain("title:");
  });

  test("drops unverified metrics before anything can render them", () => {
    const study = parseCaseStudy(
      "x.mdx",
      doc(
        valid +
          `\nmetrics:\n  - label: Time to find a record\n    verified: true\n  - label: Bookings a day\n    verified: false`,
      ),
    );
    expect(study.frontmatter.metrics.map((m) => m.label)).toEqual([
      "Time to find a record",
    ]);
  });
});

test.describe("invalid frontmatter", () => {
  test("names the file and the field", () => {
    let message = "";
    try {
      parseCaseStudy(
        "broken.mdx",
        doc(valid.replace("sector: rental-fleet", "sector: spaceships")),
      );
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toContain("content/case-studies/broken.mdx");
    expect(message).toContain("sector");
    expect(message).toContain("schema.ts");
  });

  test("refuses a named client without written permission", () => {
    let message = "";
    try {
      parseCaseStudy("x.mdx", doc(valid + "\nclientName: Acme Rentals"));
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toContain("permissionToName");
    expect(message).toContain("CLAUDE.md rule 2");
  });

  test("refuses permission with no name behind it", () => {
    expect(() =>
      parseCaseStudy(
        "x.mdx",
        doc(valid.replace("permissionToName: false", "permissionToName: true")),
      ),
    ).toThrow(/no clientName/);
  });

  test("requires a date on a published study", () => {
    expect(() =>
      parseCaseStudy(
        "x.mdx",
        doc(valid.replace("publishedAt: 2026-11-30\n", "")),
      ),
    ).toThrow(/needs publishedAt/);
  });

  test("refuses a date that is not an ISO date", () => {
    expect(() =>
      parseCaseStudy(
        "x.mdx",
        doc(valid.replace("2026-11-30", "30 November 2026")),
      ),
    ).toThrow(/ISO date/);
  });

  test("requires at least one service", () => {
    expect(() =>
      parseCaseStudy(
        "x.mdx",
        doc(valid.replace("services:\n  - engineering", "services: []")),
      ),
    ).toThrow(/services/);
  });
});

test.describe("the real case study on disk", () => {
  test("is valid", async () => {
    const { readFileSync } = await import("node:fs");
    const name = "rental-operations-platform.mdx";
    const raw = readFileSync(`content/case-studies/${name}`, "utf8");
    const study = parseCaseStudy(name, raw);
    // It stays a draft until the founder supplies the impact paragraph and a
    // publish date; a draft is never rendered.
    expect(study.frontmatter.status).toBe("draft");
    expect(study.frontmatter.permissionToName).toBe(false);
    expect(study.frontmatter.clientLabel).toBe(
      "A rental business in coastal Karnataka",
    );
  });
});
