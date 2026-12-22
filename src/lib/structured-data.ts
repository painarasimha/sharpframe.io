import { absoluteUrl } from "@/lib/seo";
import { areaServed, keyFacts } from "@content/key-facts";
import { contacts, socials } from "@content/site";
import type { QuestionAnswer } from "@content/types";

/**
 * JSON-LD for the site (the SEO brief, section 2).
 *
 * Two rules hold everywhere here.
 *
 * 1. Never Review or AggregateRating. There are no reviews, and inventing a
 *    rating is both a lie and a manual action waiting to happen.
 * 2. A field whose value is still `[FILL IN: …]` is left out entirely.
 *    Structured data is a machine-readable claim about the business; a
 *    placeholder in it is worse than silence, because a crawler will believe
 *    it. `prune` below enforces that for every object we emit.
 */

/**
 * Stable node ids, so Service, Article and Person all point at one business
 * rather than describing it again.
 *
 * Built from the home URL plus a fragment rather than through `absoluteUrl`:
 * that applies the site's trailing-slash rule, which would turn
 * `/#organization` into `/#organization/` — a different, malformed id.
 */
const ORGANIZATION_ID = `${absoluteUrl("/")}#organization`;
const FOUNDER_ID = `${absoluteUrl("/")}#founder`;

type Json = Record<string, unknown>;

/** True for a value the founder has not supplied yet. */
function unfilled(value: unknown): boolean {
  return typeof value === "string" && value.includes("[FILL IN");
}

/**
 * Drops undefined, null, empty arrays and unfilled placeholders, recursively.
 * Everything that reaches a page's `<script>` is therefore a real claim.
 */
export function prune<T extends Json>(input: T): Json {
  const output: Json = {};

  for (const [key, value] of Object.entries(input)) {
    if (value === undefined || value === null || unfilled(value)) continue;

    if (Array.isArray(value)) {
      const items = value
        .filter(
          (item) => item !== undefined && item !== null && !unfilled(item),
        )
        .map((item) => (typeof item === "object" ? prune(item as Json) : item))
        .filter(
          (item) => typeof item !== "object" || Object.keys(item).length > 0,
        );
      if (items.length > 0) output[key] = items;
      continue;
    }

    if (typeof value === "object") {
      const nested = prune(value as Json);
      if (Object.keys(nested).length > 0) output[key] = nested;
      continue;
    }

    output[key] = value;
  }

  return output;
}

/** Profiles that exist today. An unfilled one is not a `sameAs`. */
function sameAs(): string[] {
  return Object.values(socials).filter((url) => !unfilled(url));
}

/**
 * The organisation, as both an Organization and a ProfessionalService.
 *
 * One node with two types rather than two nodes, so a consumer does not have
 * to work out that they are the same business.
 */
export function organizationSchema(): Json {
  return prune({
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORGANIZATION_ID,
    name: "Sharpframe",
    legalName: contacts.legalName,
    url: absoluteUrl("/"),
    description: `${keyFacts.whatWeAre} ${keyFacts.whatWeDo}`,
    slogan:
      "Find the bottlenecks. Engineer the solution. Build for what's next.",
    email: unfilled(contacts.email) ? undefined : contacts.email,
    founder: { "@id": FOUNDER_ID },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Udupi",
      addressRegion: "Karnataka",
      addressCountry: "IN",
      streetAddress: contacts.address,
    },
    areaServed: areaServed.map((name) => ({ "@type": "Country", name })),
    knowsAbout: [
      "Business systems engineering",
      "Operations systems",
      "Business process automation",
      "AI engineering",
      "Systems audit",
    ],
    sameAs: sameAs(),
  });
}

/** The founder, referenced by the organisation rather than repeated. */
export function founderSchema(): Json {
  return prune({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Narasimha Pai",
    jobTitle: "Founder",
    worksFor: { "@id": ORGANIZATION_ID },
    url: absoluteUrl("/about"),
    knowsAbout: [
      "Business systems engineering",
      "AI and Data Science",
      "Operations systems",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Udupi",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    /**
     * No `sameAs`. `socials.linkedin` is the company page, and claiming it
     * for the Person would tell a consumer the founder and the firm are one
     * entity. This takes a separate founder profile URL, which we do not have
     * yet; until then, saying nothing is correct.
     */
  });
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
}): Json {
  return prune({
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: areaServed.map((name) => ({ "@type": "Country", name })),
    serviceType: "Business Systems & AI Engineering",
  });
}

export function faqSchema(items: QuestionAnswer[]): Json {
  return prune({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  });
}

/** Breadcrumbs for any page below the first level. */
export function breadcrumbSchema(
  trail: { name: string; path: string }[],
): Json {
  return prune({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  });
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
}): Json {
  return prune({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    datePublished: input.datePublished,
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORGANIZATION_ID },
  });
}
