import { z } from "zod";

/**
 * Frontmatter schema for a case study (docs/PLAN.md T0.3).
 *
 * Invalid frontmatter fails the build with a message that names the file, the
 * field and what was wrong, rather than a stack trace.
 */

export const sectorSchema = z.enum([
  "rental-fleet",
  "healthcare",
  "trading-distribution",
  "retail",
  "other",
]);

export const metricSchema = z.object({
  label: z.string().min(1),
  before: z.string().optional(),
  after: z.string().optional(),
  /**
   * CLAUDE.md rule 3: a metric is rendered only when this is true. The loader
   * filters the rest out, so an unverified number cannot reach a component
   * even by mistake.
   */
  verified: z.boolean(),
});

export const screenshotSchema = z.object({
  src: z.string().min(1),
  /** Alt text comes from docs/COPY.md, never from the file name. */
  alt: z.string().min(1),
  blurred: z.boolean(),
});

export const caseStudyFrontmatterSchema = z
  .object({
    title: z.string().min(1),
    sector: sectorSchema,
    location: z.string().min(1),
    /** How the client is described in public: sector and location, never a name. */
    clientLabel: z.string().min(1),
    /** CLAUDE.md rule 2: clients are anonymous unless they have agreed in writing. */
    permissionToName: z.boolean().default(false),
    clientName: z.string().min(1).optional(),
    status: z.enum(["draft", "published"]),
    summary: z.string().min(1),
    services: z
      .array(z.enum(["advisory", "engineering", "partnership", "launch"]))
      .min(1),
    metrics: z.array(metricSchema).default([]),
    screenshots: z.array(screenshotSchema).default([]),
    author: z.string().min(1).default("Narasimha Pai"),
    /**
     * YAML turns an unquoted `2026-11-30` into a Date, so it is normalised
     * back to an ISO date string before validation. Writing the date quoted
     * in the file works too.
     */
    publishedAt: z.preprocess(
      (value) =>
        value instanceof Date ? value.toISOString().slice(0, 10) : value,
      z.string().optional(),
    ),
  })
  .superRefine((value, ctx) => {
    // Naming a client who has not agreed is the one mistake that cannot be
    // undone once published, so it is caught here as well as in the truth guard.
    if (value.clientName && !value.permissionToName) {
      ctx.addIssue({
        code: "custom",
        path: ["clientName"],
        message:
          "clientName is set but permissionToName is false. A client is named " +
          "only with written permission (CLAUDE.md rule 2). Remove clientName, " +
          "or set permissionToName: true once you have it in writing.",
      });
    }

    if (value.permissionToName && !value.clientName) {
      ctx.addIssue({
        code: "custom",
        path: ["clientName"],
        message:
          "permissionToName is true but no clientName is given. Add the name, " +
          "or set permissionToName: false.",
      });
    }

    // A published case study is dated: Article structured data needs it, and a
    // reader deserves to know how old the work is.
    if (value.status === "published" && !value.publishedAt) {
      ctx.addIssue({
        code: "custom",
        path: ["publishedAt"],
        message:
          "A published case study needs publishedAt (an ISO date, e.g. 2026-11-30).",
      });
    }

    if (value.publishedAt && !/^\d{4}-\d{2}-\d{2}$/.test(value.publishedAt)) {
      ctx.addIssue({
        code: "custom",
        path: ["publishedAt"],
        message: `publishedAt must be an ISO date like 2026-11-30, got "${value.publishedAt}".`,
      });
    }
  });

export type CaseStudyFrontmatter = z.infer<typeof caseStudyFrontmatterSchema>;
