import type { Metadata } from "next";
import Link from "next/link";

import { Button, Card, MonoLabel, Rule, Section } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { services } from "@content/pages/services/overview";
import { flags, isBuilt } from "@content/site";

export const metadata: Metadata = {
  title: { absolute: services.meta.title },
  description: services.meta.description,
  ...pageMetadata({
    title: services.meta.title,
    description: services.meta.description,
    path: "/services",
    card: "services",
  }),
};

export default function ServicesPage() {
  // Every service stays listed: the approved H1 says "Seven services", so
  // dropping one would make the page contradict itself. `flags.showFractional`
  // governs whether /services/fractional is built and linked, not whether the
  // service is named here.
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{services.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[16ch] text-balance">
          {services.h1}
        </h1>
        <p className="mt-6 max-w-[60ch] text-body-lg text-muted">
          {services.plainAnswer}
        </p>
        <Button href="/book" className="mt-8">
          {services.cta.button}
        </Button>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{services.journey.heading}</h2>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {services.journey.rows.map((row) => (
            <li key={row.step} className="py-6 sm:flex sm:gap-8">
              <h3 className="text-mono-label shrink-0 text-accent sm:w-24 sm:pt-1">
                {row.step}
              </h3>
              <div className="mt-2 sm:mt-0">
                <p className="text-h3">{row.services.join(" · ")}</p>
                <p className="mt-2 text-body text-muted">{row.purpose}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{services.list.heading}</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.list.items.map((item) => {
            const linked = isBuilt(item.href) && !hiddenByFlag(item);
            return (
              <Card as="li" key={item.href} className="flex flex-col">
                <h3 className="text-h3">
                  {linked ? (
                    <Link
                      href={item.href}
                      className="text-ink hover:text-accent"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    item.name
                  )}
                </h3>
                <p className="mt-3 flex-1 text-body text-muted">{item.body}</p>
                {linked ? (
                  <p className="mt-5">
                    <Button href={item.href} variant="text">
                      Read more <span aria-hidden="true">&rarr;</span>
                    </Button>
                  </p>
                ) : null}
              </Card>
            );
          })}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{services.free.heading}</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.free.items.map((item) => (
            <Card key={item.name}>
              <dt className="text-h3">{item.name}</dt>
              <dd className="mt-3 text-body text-muted">{item.body}</dd>
            </Card>
          ))}
        </dl>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{services.promises.heading}</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {services.promises.items.map((item, index) => (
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
        <h2 className="text-h2">{services.price.heading}</h2>
        <p className="mt-4 max-w-[64ch] text-body text-muted">
          {services.price.body}
        </p>
      </Section>

      <Section tone="dark">
        <h2 className="text-h2 max-w-[20ch]">{services.cta.heading}</h2>
        <p className="mt-4 max-w-[56ch] text-body-lg text-on-dark-soft">
          {services.cta.body}
        </p>
        <Rule className="my-10 border-line" />
        <Button href="/book">{services.cta.button}</Button>
      </Section>
    </>
  );
}

/** The Book: hold Fractional until three or more audits or builds are delivered. */
function hiddenByFlag(item: { requiresFractional?: boolean }) {
  return item.requiresFractional === true && !flags.showFractional;
}
