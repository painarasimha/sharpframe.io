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

/** A numbered step in "how it works". */
export interface Step {
  title: string;
  body: string;
}

/** A row-and-column block, such as the Blueprint's day-by-day table. */
export interface CopyTable {
  columns: string[];
  rows: string[][];
}

/** A list item that only appears when a flag allows it. */
export interface GatedItem {
  text: string;
  /**
   * A commercial term from the Book's internal pricing chapter. Not a price,
   * but a term, so it is behind `flags.showCommercialTerms`.
   */
  requiresCommercialTerms?: boolean;
}

/**
 * A section that only some services have: engineering standards, responsible
 * AI, service levels. Rendered only when present, so no page carries an empty
 * heading.
 */
export interface ExtraSection {
  heading: string;
  body?: string;
  items?: string[];
  /** A labelled line under the list, such as the preferred stack. */
  footnote?: { label: string; value: string };
}

export interface ServiceRelated {
  label: string;
  href: string;
  /** Why you would read that one instead, as written in docs/COPY.md. */
  note?: string;
}

/** One `/services/*` page, from docs/COPY.md. */
export interface ServicePage {
  slug: string;
  /**
   * The service's name, as docs/COPY.md's services list writes it. `label` is
   * the display eyebrow and is capitalised for the design, so it is never
   * used as a name in a breadcrumb, in structured data or in llms.txt.
   */
  name: string;
  meta: { title: string; description: string };
  label: string;
  h1: string;
  plainAnswer: string;
  problem: { heading: string; body: string };
  included: { heading: string; items: string[] };
  howItWorks?: {
    heading: string;
    intro?: string;
    steps?: Step[];
    table?: CopyTable;
    body?: string;
  };
  timeline: { heading: string; answer: string };
  walkAway: { heading: string; items: GatedItem[] };
  extras?: ExtraSection[];
  faqs: {
    heading: string;
    items: (QuestionAnswer & { requiresCommercialTerms?: boolean })[];
  };
  related: ServiceRelated[];
  cta: { heading: string; body: string; button: string };
  /** True for Fractional, which the Book holds back until 3+ delivered projects. */
  gatedByFractionalFlag?: boolean;
}
