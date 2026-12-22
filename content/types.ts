/**
 * Shared content types (docs/PLAN.md T0.3).
 *
 * Every visible string on the site comes from a file in `content/`, copied
 * from `docs/COPY.md` (CLAUDE.md rule 1). Nothing here is written by hand in a
 * component.
 */

/** Sectors a case study can belong to. An industry page exists only where a published case study does. */
export type Sector =
  "rental-fleet" | "healthcare" | "trading-distribution" | "retail" | "other";

/** The SCALE stages a service belongs to. */
export type ScaleStage = "S" | "C" | "A" | "L" | "E";

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  items: NavItem[];
}

/** One question and its answer, as written in docs/COPY.md. */
export interface QuestionAnswer {
  question: string;
  answer: string;
}

/** A measurement taken before and after a piece of work. */
export interface Metric {
  label: string;
  before?: string;
  after?: string;
  /**
   * Only verified metrics are ever rendered (CLAUDE.md rule 3). An unverified
   * one is filtered out before it reaches a component.
   */
  verified: boolean;
}

export interface Screenshot {
  src: string;
  alt: string;
  /** Client and customer data must be blurred in every screenshot. */
  blurred: boolean;
}

/** One service in the `/services` list. */
export interface ServiceListItem {
  name: string;
  body: string;
  href: string;
  /** Rendered only while `flags.showFractional` is true. */
  requiresFractional?: boolean;
}
