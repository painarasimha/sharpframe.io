import type { Metadata } from "next";

import { Button, MonoLabel, Rule, Section } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";
import { faq } from "@content/pages/faq";

export const metadata: Metadata = {
  title: { absolute: faq.meta.title },
  description: faq.meta.description,
  ...pageMetadata({
    title: faq.meta.title,
    description: faq.meta.description,
    path: "/faq",
    card: "faq",
  }),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema([...faq.items])} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{faq.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[18ch] text-balance">
          {faq.h1}
        </h1>
        <p className="mt-6 max-w-[60ch] text-body-lg text-muted">
          {faq.plainAnswer}
        </p>
      </Section>

      {/*
        Each question is an h2 in docs/COPY.md, and it stays one here: a
        reader scanning by heading, and a search engine reading the page
        without JavaScript, both get the questions. No accordion, so nothing
        is hidden behind a click.
      */}
      <Section className="pt-0 lg:pt-0">
        <div className="divide-y divide-line border-y border-line">
          {faq.items.map((item) => (
            <article key={item.question} className="py-7 lg:flex lg:gap-10">
              <h2 className="text-h3 lg:w-[24rem] lg:shrink-0">
                {item.question}
              </h2>
              <p className="mt-3 max-w-[62ch] text-body text-muted lg:mt-0">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <h2 className="text-h2 max-w-[20ch]">{faq.cta.heading}</h2>
        <p className="mt-4 max-w-[56ch] text-body-lg text-on-dark-soft">
          {faq.cta.body}
        </p>
        <Rule className="my-10 border-line" />
        <Button href="/book">{faq.cta.button}</Button>
      </Section>
    </>
  );
}
