import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import matter from "gray-matter";

import {
  caseStudyFrontmatterSchema,
  type CaseStudyFrontmatter,
} from "@content/case-studies/schema";

/**
 * Loads the case studies in `content/case-studies` (docs/PLAN.md T0.3).
 *
 * Runs on the server at build time only. Invalid frontmatter throws with a
 * message naming the file and the field, so the build stops with something a
 * person can act on.
 */

export const CASE_STUDY_DIR = join(process.cwd(), "content", "case-studies");

export interface CaseStudy {
  slug: string;
  frontmatter: CaseStudyFrontmatter;
  /** The MDX body, without the frontmatter block. Rendered in T1/M2. */
  body: string;
}

/** Turns a Zod failure into a message that names the file, the field and the fix. */
export function formatFrontmatterError(
  fileName: string,
  issues: { path: PropertyKey[]; message: string }[],
): string {
  const lines = issues.map((issue) => {
    const field = issue.path.length ? issue.path.join(".") : "(root)";
    return `  ${field}: ${issue.message}`;
  });

  return [
    `Invalid frontmatter in content/case-studies/${fileName}:`,
    ...lines,
    "",
    "The schema is in content/case-studies/schema.ts.",
  ].join("\n");
}

/** Parses and validates one file's contents. Throws on invalid frontmatter. */
export function parseCaseStudy(fileName: string, raw: string): CaseStudy {
  const { data, content } = matter(raw);
  const result = caseStudyFrontmatterSchema.safeParse(data);

  if (!result.success) {
    throw new Error(formatFrontmatterError(fileName, result.error.issues));
  }

  return {
    slug: fileName.replace(/\.mdx$/, ""),
    // CLAUDE.md rule 3: an unverified metric is dropped here, before any
    // component can see it, rather than being hidden at render time.
    frontmatter: {
      ...result.data,
      metrics: result.data.metrics.filter((metric) => metric.verified),
    },
    body: content.trim(),
  };
}

/** Every case study on disk, draft ones included, newest published first. */
export function loadAllCaseStudies(dir: string = CASE_STUDY_DIR): CaseStudy[] {
  const files = readdirSync(dir).filter((name) => name.endsWith(".mdx"));

  return files
    .map((name) => parseCaseStudy(name, readFileSync(join(dir, name), "utf8")))
    .sort((a, b) =>
      (b.frontmatter.publishedAt ?? "").localeCompare(
        a.frontmatter.publishedAt ?? "",
      ),
    );
}

/** Only the case studies that may appear on the site. */
export function loadPublishedCaseStudies(dir?: string): CaseStudy[] {
  return loadAllCaseStudies(dir).filter(
    (study) => study.frontmatter.status === "published",
  );
}

/**
 * The sectors that have at least one published case study.
 *
 * An industry page is generated only for these (docs/PLAN.md M4), so the site
 * never claims experience in an industry it cannot show work in.
 */
export function publishedSectors(dir?: string): string[] {
  return [
    ...new Set(
      loadPublishedCaseStudies(dir).map((study) => study.frontmatter.sector),
    ),
  ].sort();
}
