/**
 * The Key facts block (docs/COPY.md → Global → Key facts).
 *
 * One source for three places: the block on Home, the same block on `/about`,
 * and the `Organization` / `ProfessionalService` structured data. The SEO
 * brief requires the wording to be identical in all of them, so no component
 * may restate any of it.
 */

export const keyFacts = {
  whatWeAre: "A business systems and AI engineering firm.",
  whatWeDo:
    "We find where a business loses time and money, redesign how the work flows, and build the systems that remove the limits.",
  whereWeAre: "Udupi, Karnataka, India.",
  whoRunsIt: "Narasimha Pai, founder.",
  howWeWork: "The SCALE method — Study, Calculate, Architect, Launch, Evolve.",
  whatWeOffer:
    "Pilots, Systems Audit & Blueprint, Operations Systems, Automation & AI, Growth & Systems Partnership, Fractional Systems & AI Leadership, and Sharpframe Launch for local businesses.",
  whoWeWorkWith:
    "Growing businesses. We take on work across India and the UAE, and remotely in the United States and the United Kingdom.",
} as const;

/**
 * The same facts as labelled rows, for rendering.
 *
 * `whatWeOffer` names Fractional Systems & AI Leadership. If `flags.showFractional`
 * is false that service has no page, so the sentence is swapped for one that
 * leaves it out — the wording still matches the structured data, because both
 * read this function.
 */
export function keyFactRows(showFractional: boolean) {
  return [
    { label: "What we are", value: keyFacts.whatWeAre },
    { label: "What we do", value: keyFacts.whatWeDo },
    { label: "Where we are", value: keyFacts.whereWeAre },
    { label: "Who runs it", value: keyFacts.whoRunsIt },
    { label: "How we work", value: keyFacts.howWeWork },
    {
      label: "What we offer",
      value: showFractional
        ? keyFacts.whatWeOffer
        : keyFacts.whatWeOffer.replace(
            ", Fractional Systems & AI Leadership,",
            ",",
          ),
    },
    { label: "Who we work with", value: keyFacts.whoWeWorkWith },
  ];
}

/** Areas the services are offered in, for `ProfessionalService.areaServed`. */
export const areaServed = [
  "India",
  "United Arab Emirates",
  "United States",
  "United Kingdom",
] as const;
