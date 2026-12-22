import { absoluteUrl } from "@/lib/seo";
import { keyFacts } from "@content/key-facts";
import { approach } from "@content/pages/approach";
import { faq } from "@content/pages/faq";
import { local } from "@content/pages/local";
import { publishedServicePages } from "@content/pages/services";
import { services } from "@content/pages/services/overview";
import { about } from "@content/pages/about";
import { contacts, flags, seo } from "@content/site";

/**
 * `/llms.txt` and `/llms-full.txt` (the SEO brief, section 4).
 *
 * Both are generated from `content/`, so they cannot drift from the site. A
 * page that is not built does not appear, and a value the founder has not
 * supplied is left out rather than published as a placeholder — the same rule
 * the structured data follows.
 *
 * These files are visible text served to readers and crawlers, so CLAUDE.md
 * rule 1 applies to them in full: every descriptive line below is a page's own
 * approved copy, read from `content/`. The only hand-written strings are
 * structural — headings, "URL:", "Q:"/"A:" — which carry no claim about the
 * business. A note *about* Sharpframe that is not on any page belongs in
 * `docs/COPY-SEO-DRAFT.md` for approval, not here.
 */

function filled(value: string): string | null {
  return value.includes("[FILL IN") ? null : value;
}

function lines(...parts: (string | null | undefined)[]): string {
  return parts.filter((part) => part !== null && part !== undefined).join("\n");
}

/** The short index: what Sharpframe is, and the pages worth reading. */
export function llmsTxt(): string {
  const servicePages = publishedServicePages();
  const email = filled(contacts.email);

  return (
    lines(
      "# Sharpframe",
      "",
      `> ${keyFacts.whatWeAre} ${keyFacts.whatWeDo} Based in ${keyFacts.whereWeAre}`,
      "",
      "## Key facts",
      "",
      `- What we are: ${keyFacts.whatWeAre}`,
      `- What we do: ${keyFacts.whatWeDo}`,
      `- Where we are: ${keyFacts.whereWeAre}`,
      `- Who runs it: ${keyFacts.whoRunsIt}`,
      `- How we work: ${keyFacts.howWeWork}`,
      `- Who we work with: ${keyFacts.whoWeWorkWith}`,
      "",
      "## Main pages",
      "",
      `- [Approach](${absoluteUrl("/approach")}): ${approach.meta.description}`,
      `- [Services](${absoluteUrl("/services")}): ${services.meta.description}`,
      `- [About](${absoluteUrl("/about")}): ${about.meta.description}`,
      `- [FAQ](${absoluteUrl("/faq")}): ${faq.meta.description}`,
      `- [Sharpframe Launch](${absoluteUrl("/local")}): ${local.meta.description}`,
      `- [Book a discovery call](${absoluteUrl("/book")}): ${seo.book.description}`,
      "",
      "## Services",
      "",
      ...servicePages.map(
        (page) =>
          `- [${page.name}](${absoluteUrl(`/services/${page.slug}`)}): ${page.meta.description}`,
      ),
      "",
      "## Contact",
      "",
      email ? `- ${email}` : null,
      `- [Book a discovery call](${absoluteUrl("/book")})`,
    ) + "\n"
  );
}

/**
 * The long version: the answers themselves, so a model can quote the page
 * rather than paraphrase a summary of it.
 */
export function llmsFullTxt(): string {
  const parts: string[] = [
    "# Sharpframe — full reference",
    "",
    `> ${keyFacts.whatWeAre} ${keyFacts.whatWeDo}`,
    "",
    "---",
    "",
    "## Approach",
    "",
    `URL: ${absoluteUrl("/approach")}`,
    "",
    approach.plainAnswer,
    "",
    `### ${approach.beliefs.heading}`,
    "",
    ...approach.beliefs.items.map(
      (item, index) => `${index + 1}. ${item.title} ${item.body}`,
    ),
    "",
    `### ${approach.scale.heading}`,
    "",
    approach.scale.intro,
    "",
    ...approach.scale.rows.map(
      (row) => `- ${row.stage}: ${row.happens}. You get: ${row.get}.`,
    ),
    "",
    `### ${approach.scorecard.heading}`,
    "",
    approach.scorecard.answer,
    "",
    ...approach.scorecard.rows.map(
      (row, index) => `${index + 1}. ${row.dimension}: ${row.looksAt}`,
    ),
    "",
    `### ${approach.priorities.heading}`,
    "",
    approach.priorities.answer,
    "",
    ...approach.priorities.items.map((item) => `- ${item.code}: ${item.body}`),
    "",
    `### ${approach.whatWeAreNot.heading}`,
    "",
    ...approach.whatWeAreNot.items.map((item) => `- ${item}`),
    "",
    "---",
    "",
    "## Services",
    "",
    `URL: ${absoluteUrl("/services")}`,
    "",
    services.plainAnswer,
    "",
    services.price.body,
    "",
  ];

  for (const page of publishedServicePages()) {
    parts.push(
      `---`,
      "",
      `## ${page.name}`,
      "",
      `URL: ${absoluteUrl(`/services/${page.slug}`)}`,
      "",
      page.plainAnswer,
      "",
      `### ${page.problem.heading}`,
      "",
      page.problem.body,
      "",
      `### ${page.included.heading}`,
      "",
      ...page.included.items.map((item) => `- ${item}`),
      "",
      `### ${page.timeline.heading}`,
      "",
      page.timeline.answer,
      "",
      `### ${page.faqs.heading}`,
      "",
    );

    for (const item of page.faqs.items) {
      if (item.requiresCommercialTerms && !flags.showCommercialTerms) continue;
      parts.push(`Q: ${item.question}`, `A: ${item.answer}`, "");
    }
  }

  parts.push(
    "---",
    "",
    "## Frequently asked questions",
    "",
    `URL: ${absoluteUrl("/faq")}`,
    "",
  );

  for (const item of faq.items) {
    parts.push(`Q: ${item.question}`, `A: ${item.answer}`, "");
  }

  parts.push(
    "---",
    "",
    "## Sharpframe Launch (local businesses)",
    "",
    `URL: ${absoluteUrl("/local")}`,
    "",
    local.plainAnswer,
    "",
    local.who.body,
    "",
  );

  // Prices are gated here exactly as on the page. The rendered truth guard
  // only scans `.html`, so a price leaking into this file would not be caught.
  for (const pkg of local.packages.items) {
    parts.push(
      `- ${pkg.name}: ${pkg.features.join("; ")}. ${pkg.timeline}. ${
        flags.showPrices ? pkg.price : local.packages.priceFallback
      }.`,
    );
  }

  parts.push("");

  return parts.join("\n") + "\n";
}
