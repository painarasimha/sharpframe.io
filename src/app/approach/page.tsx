import type { Metadata } from "next";

import { Button, Card, MonoLabel, Rule, Section } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { approach } from "@content/pages/approach";

export const metadata: Metadata = {
  // COPY.md titles already end in "| Sharpframe", so the layout template is
  // bypassed with `absolute` rather than appending it twice.
  title: { absolute: approach.meta.title },
  description: approach.meta.description,
  ...pageMetadata({
    title: approach.meta.title,
    description: approach.meta.description,
    path: "/approach",
    card: "approach",
  }),
};

export default function ApproachPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Approach", path: "/approach" },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{approach.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[18ch] text-balance">
          {approach.h1}
        </h1>
        <p className="mt-6 max-w-[60ch] text-body-lg text-muted">
          {approach.plainAnswer}
        </p>
        <Button href="/book" className="mt-8">
          {approach.cta.button}
        </Button>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{approach.beliefs.heading}</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {approach.beliefs.items.map((item, index) => (
            <li key={item.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="text-mono-label shrink-0 pt-1 text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-body">
                <strong className="font-medium text-ink">{item.title}</strong>{" "}
                <span className="text-muted">{item.body}</span>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[20ch]">{approach.leaks.heading}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {approach.leaks.items.map((leak) => (
            <Card as="li" key={leak.area}>
              <h3 className="text-mono-label text-accent">{leak.area}</h3>
              <p className="mt-2 text-body text-muted">{leak.body}</p>
            </Card>
          ))}
        </ul>
      </Section>

      <Section grid className="pt-0 lg:pt-0">
        <h2 className="text-h2">{approach.scale.heading}</h2>
        <p className="mt-4 max-w-[60ch] text-body text-muted">
          {approach.scale.intro}
        </p>
        <ol className="mt-8 space-y-4">
          {approach.scale.rows.map((row) => (
            <Card as="li" key={row.stage} className="sm:flex sm:gap-8">
              <h3 className="text-h3 shrink-0 sm:w-[16rem]">{row.stage}</h3>
              <div className="mt-3 sm:mt-0">
                <p className="text-body text-muted">{row.happens}</p>
                <p className="mt-3 text-small">
                  <span className="text-mono-label text-muted">
                    {approach.scale.columns[2]}
                  </span>{" "}
                  <span className="text-ink">{row.get}</span>
                </p>
              </div>
            </Card>
          ))}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{approach.scorecard.heading}</h2>
        <p className="mt-4 max-w-[60ch] text-body text-muted">
          {approach.scorecard.answer}
        </p>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {approach.scorecard.rows.map((row, index) => (
            <li key={row.dimension} className="py-5 sm:flex sm:gap-6">
              <span
                aria-hidden="true"
                className="text-mono-label shrink-0 text-muted sm:w-8"
              >
                {index + 1}
              </span>
              <h3 className="text-body font-medium sm:w-[18rem] sm:shrink-0">
                {row.dimension}
              </h3>
              <p className="mt-1 text-body text-muted sm:mt-0">{row.looksAt}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{approach.priorities.heading}</h2>
        <p className="mt-4 max-w-[60ch] text-body text-muted">
          {approach.priorities.answer}
        </p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approach.priorities.items.map((item) => (
            <div key={item.code} className="border-t border-line pt-4">
              <dt className="text-mono-label text-accent">{item.code}</dt>
              <dd className="mt-2 text-body text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{approach.rightSizing.heading}</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {approach.rightSizing.items.map((item) => (
            <Card key={item.tier}>
              <dt className="text-h3">{item.tier}</dt>
              <dd className="mt-3 text-body text-muted">{item.body}</dd>
            </Card>
          ))}
        </dl>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{approach.whatWeAreNot.heading}</h2>
        <ul className="mt-8 max-w-[52ch] space-y-3">
          {approach.whatWeAreNot.items.map((item) => (
            <li key={item} className="flex gap-3 text-body text-muted">
              <span aria-hidden="true" className="text-muted">
                —
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark">
        <h2 className="text-h2 max-w-[20ch]">{approach.cta.heading}</h2>
        <p className="mt-4 max-w-[56ch] text-body-lg text-on-dark-soft">
          {approach.cta.body}
        </p>
        <Rule className="my-10 border-line" />
        <Button href="/book">{approach.cta.button}</Button>
      </Section>
    </>
  );
}
