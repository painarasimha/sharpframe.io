import Link from "next/link";

import { Button, Card, MonoLabel, Rule, Section } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from "@/lib/structured-data";
import { flags, isBuilt } from "@content/site";
import type { ServicePage } from "@content/types";

/**
 * The shared layout for every `/services/*` page (docs/COPY.md gives them all
 * the same shape: plain answer, the problem, what's included, how it works,
 * timeline, what you walk away with, FAQ, related, CTA).
 *
 * Sections that only some services have — engineering standards, responsible
 * AI, service levels — come through `extras` and render only when present, so
 * no page carries an empty heading.
 */
export function ServicePageBody({ page }: { page: ServicePage }) {
  const walkAway = page.walkAway.items.filter(
    (item) => !item.requiresCommercialTerms || flags.showCommercialTerms,
  );
  const faqs = page.faqs.items.filter(
    (item) => !item.requiresCommercialTerms || flags.showCommercialTerms,
  );
  const related = page.related.filter((item) => isBuilt(item.href));

  return (
    <>
      <JsonLd
        data={serviceSchema({
          // The h1 names the outcome; the schema wants the service.
          name: page.name,
          description: page.plainAnswer,
          path: `/services/${page.slug}`,
        })}
      />
      {/* The FAQ answers are already on the page; this marks them up. */}
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.name, path: `/services/${page.slug}` },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{page.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[20ch] text-balance">
          {page.h1}
        </h1>
        <p className="mt-6 max-w-[62ch] text-body-lg text-muted">
          {page.plainAnswer}
        </p>
        <Button href="/book" className="mt-8">
          {page.cta.button}
        </Button>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{page.problem.heading}</h2>
        <p className="mt-4 max-w-[64ch] text-body text-muted">
          {page.problem.body}
        </p>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{page.included.heading}</h2>
        <ul className="mt-8 grid max-w-[72ch] gap-3 sm:grid-cols-2">
          {page.included.items.map((item) => (
            <li key={item} className="flex gap-3 text-body text-muted">
              <span aria-hidden="true" className="text-accent">
                —
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {page.howItWorks ? (
        <Section grid className="pt-0 lg:pt-0">
          <h2 className="text-h2 max-w-[24ch]">{page.howItWorks.heading}</h2>
          {page.howItWorks.intro ? (
            <p className="mt-4 max-w-[60ch] text-body text-muted">
              {page.howItWorks.intro}
            </p>
          ) : null}

          {page.howItWorks.body ? (
            <p className="mt-4 max-w-[64ch] text-body text-muted">
              {page.howItWorks.body}
            </p>
          ) : null}

          {page.howItWorks.steps ? (
            <ol className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {page.howItWorks.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="text-mono-label shrink-0 pt-1 text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-body">
                    <strong className="font-medium text-ink">
                      {step.title}
                    </strong>{" "}
                    <span className="text-muted">{step.body}</span>
                  </p>
                </li>
              ))}
            </ol>
          ) : null}

          {page.howItWorks.table ? (
            <CopyTableBlock table={page.howItWorks.table} />
          ) : null}
        </Section>
      ) : null}

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{page.timeline.heading}</h2>
        <p className="mt-4 max-w-[64ch] text-body text-muted">
          {page.timeline.answer}
        </p>
      </Section>

      {page.extras?.map((extra) => (
        <Section key={extra.heading} className="pt-0 lg:pt-0">
          <h2 className="text-h2 max-w-[26ch]">{extra.heading}</h2>
          {extra.body ? (
            <p className="mt-4 max-w-[64ch] text-body text-muted">
              {extra.body}
            </p>
          ) : null}
          {extra.items ? (
            <ul className="mt-8 max-w-[62ch] space-y-3">
              {extra.items.map((item) => (
                <li key={item} className="flex gap-3 text-body text-muted">
                  <span aria-hidden="true" className="text-accent">
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {extra.footnote ? (
            <p className="mt-6 max-w-[64ch] text-small text-muted">
              <span className="text-ink">{extra.footnote.label}</span>{" "}
              {extra.footnote.value}
            </p>
          ) : null}
        </Section>
      ))}

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{page.walkAway.heading}</h2>
        <ul className="mt-8 max-w-[62ch] space-y-3">
          {walkAway.map((item) => (
            <li key={item.text} className="flex gap-3 text-body text-muted">
              <span aria-hidden="true" className="text-accent">
                —
              </span>
              {item.text}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{page.faqs.heading}</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-6 lg:flex lg:gap-10">
              <dt className="text-h3 lg:w-[22rem] lg:shrink-0">
                {faq.question}
              </dt>
              <dd className="mt-3 max-w-[60ch] text-body text-muted lg:mt-0">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {related.length > 0 ? (
        <Section className="pt-0 lg:pt-0">
          <h2 className="text-h2">Related services</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Card as="li" key={item.href}>
                <h3 className="text-h3">
                  <Link href={item.href} className="text-ink hover:text-accent">
                    {item.label}
                  </Link>
                </h3>
                {item.note ? (
                  <p className="mt-2 text-body text-muted">{item.note}</p>
                ) : null}
              </Card>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section tone="dark">
        <h2 className="text-h2 max-w-[22ch]">{page.cta.heading}</h2>
        <p className="mt-4 max-w-[56ch] text-body-lg text-on-dark-soft">
          {page.cta.body}
        </p>
        <Rule className="my-10 border-line" />
        <Button href="/book">{page.cta.button}</Button>
      </Section>
    </>
  );
}

/**
 * A table on a phone is a scroll trap, so the same rows render as a definition
 * list below 768px and as a table above it. The copy is written once.
 */
function CopyTableBlock({
  table,
}: {
  table: { columns: string[]; rows: string[][] };
}) {
  return (
    <>
      <dl className="mt-8 divide-y divide-line border-y border-line md:hidden">
        {table.rows.map((row) => (
          <div key={row[0]} className="py-5">
            <dt className="text-mono-label text-accent">
              {/* "Days" / "Stage" reads oddly glued to its value ("Days
                  Before"), but a screen reader needs the column name. */}
              <span className="sr-only">{table.columns[0]}: </span>
              {row[0]}
            </dt>
            <dd className="mt-2 text-body text-ink">{row[1]}</dd>
            <dd className="mt-2 text-small text-muted">
              {table.columns[2]}: {row[2]}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              {table.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="text-mono-label pb-3 pr-6 text-muted"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-line align-top">
                <th
                  scope="row"
                  className="w-24 py-4 pr-6 text-body font-medium text-ink"
                >
                  {row[0]}
                </th>
                <td className="py-4 pr-6 text-body text-muted">{row[1]}</td>
                <td className="py-4 text-body text-ink">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
