import type { Metadata } from "next";

import {
  Button,
  Card,
  MonoLabel,
  Placeholder,
  Rule,
  Section,
} from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { local } from "@content/pages/local";
import { flags } from "@content/site";

/**
 * `/local` — Sharpframe Launch.
 *
 * The one page that may show a price (CLAUDE.md rule 4), and only while
 * `flags.showPrices` is true. Otherwise each package shows "Ask for a quote",
 * which is what docs/COPY.md specifies. It is linked from the footer and from
 * Home, never from the main nav.
 */

export const metadata: Metadata = {
  title: { absolute: local.meta.title },
  description: local.meta.description,
  ...pageMetadata({
    title: local.meta.title,
    description: local.meta.description,
    path: "/local",
    card: "local",
  }),
};

export default function LocalPage() {
  const steps = local.howItWorks.steps.filter(
    (step) => !step.requiresCommercialTerms || flags.showCommercialTerms,
  );

  const whatsapp = whatsappHref();

  return (
    <>
      <JsonLd data={faqSchema([...local.faqs.items])} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sharpframe Launch", path: "/local" },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{local.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[18ch] text-balance">
          {local.h1}
        </h1>
        <p className="mt-6 max-w-[62ch] text-body-lg text-muted">
          {local.plainAnswer}
        </p>
        <Button href="/book" className="mt-8">
          {local.cta.button}
        </Button>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{local.who.heading}</h2>
        <p className="mt-4 max-w-[64ch] text-body text-muted">
          {local.who.body}
        </p>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{local.packages.heading}</h2>
        <ol className="mt-8 grid gap-4 lg:grid-cols-3">
          {local.packages.items.map((pkg) => (
            <Card as="li" key={pkg.name} className="flex flex-col">
              <h3 className="text-h3">{pkg.name}</h3>
              {pkg.highlight ? (
                <p className="text-mono-label mt-2 text-accent">
                  {pkg.highlight}
                </p>
              ) : null}

              <ul className="mt-5 flex-1 space-y-2">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-body text-muted">
                    <span aria-hidden="true" className="text-accent">
                      —
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-small text-muted">{pkg.timeline}</p>
              <p className="mt-2 text-body font-medium text-ink">
                {flags.showPrices ? pkg.price : local.packages.priceFallback}
              </p>
            </Card>
          ))}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{local.care.heading}</h2>
        <p className="mt-4 max-w-[64ch] text-body text-muted">
          {local.care.body}
        </p>
      </Section>

      <Section grid className="pt-0 lg:pt-0">
        <h2 className="text-h2">{local.howItWorks.heading}</h2>
        <ol className="mt-8 max-w-[62ch] space-y-5">
          {steps.map((step, index) => (
            <li key={step.text} className="flex gap-4">
              <span
                aria-hidden="true"
                className="text-mono-label shrink-0 pt-1 text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-body text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{local.faqs.heading}</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {local.faqs.items.map((item) => (
            <div key={item.question} className="py-6 lg:flex lg:gap-10">
              <dt className="text-h3 lg:w-[22rem] lg:shrink-0">
                {item.question}
              </dt>
              <dd className="mt-3 max-w-[60ch] text-body text-muted lg:mt-0">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="dark">
        <h2 className="text-h2 max-w-[20ch]">{local.cta.heading}</h2>
        <p className="mt-4 max-w-[56ch] text-body-lg text-on-dark-soft">
          {local.cta.body}
        </p>
        <p className="mt-4 text-body text-on-dark-soft">
          <Placeholder label="which languages to list here, or delete this note" />
        </p>
        <Rule className="my-10 border-line" />
        <div className="flex flex-wrap items-center gap-4">
          <Button
            href="/book"
            data-event="cta_book_click"
            data-event-location="final"
          >
            {local.cta.button}
          </Button>
          {whatsapp ? (
            <a
              href={whatsapp}
              data-event="whatsapp_click"
              data-event-location="local"
              className="text-body text-on-dark underline underline-offset-4"
            >
              {local.cta.secondary}
            </a>
          ) : (
            <span className="text-body text-on-dark-soft">
              {local.cta.secondary}: <Placeholder label="WhatsApp number" />
            </span>
          )}
        </div>
      </Section>
    </>
  );
}
