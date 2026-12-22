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
import { breadcrumbSchema } from "@/lib/structured-data";
import { keyFactRows } from "@content/key-facts";
import { about } from "@content/pages/about";
import { flags } from "@content/site";

export const metadata: Metadata = {
  title: { absolute: about.meta.title },
  description: about.meta.description,
  ...pageMetadata({
    title: about.meta.title,
    description: about.meta.description,
    path: "/about",
    card: "about",
  }),
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{about.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[20ch] text-balance">
          {about.h1}
        </h1>
        <p className="mt-6 max-w-[62ch] text-body-lg text-muted">
          {about.plainAnswer}
        </p>
        <Button href="/book" className="mt-8">
          {about.cta.button}
        </Button>
      </Section>

      {/* The same wording as Home and as the structured data: one source. */}
      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{about.keyFacts.heading}</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {keyFactRows(flags.showFractional).map((fact) => (
            <div key={fact.label} className="py-5 lg:flex lg:gap-10">
              <dt className="text-mono-label text-muted lg:w-[14rem] lg:shrink-0 lg:pt-1">
                {fact.label}
              </dt>
              <dd className="mt-2 max-w-[60ch] text-body text-ink lg:mt-0">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{about.mission.heading}</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {about.mission.items.map((item) => (
            <Card key={item.label}>
              <dt className="text-mono-label text-accent">{item.label}</dt>
              <dd className="mt-3 text-body text-muted">{item.body}</dd>
            </Card>
          ))}
        </dl>
      </Section>

      <Section grid className="pt-0 lg:pt-0">
        <h2 className="text-h2 max-w-[24ch]">{about.story.heading}</h2>
        <div className="mt-6 max-w-[64ch] space-y-5">
          {about.story.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{about.founder.heading}</h2>
        <div className="mt-8 gap-10 sm:flex">
          <div className="sm:w-[14rem] sm:shrink-0">
            {/* No photo yet, so the gap is shown rather than filled with stock
                imagery (CLAUDE.md rules 1 and 5). */}
            <Placeholder label={about.founder.photo.label} />
          </div>
          <div className="mt-6 max-w-[56ch] sm:mt-0">
            <p className="text-h3">{about.founder.nameLine}</p>
            <p className="mt-3 text-body text-muted">{about.founder.body}</p>
            <p className="text-mono-label mt-4 text-muted">
              {about.founder.credentialLine}
            </p>
          </div>
        </div>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{about.howWeWork.heading}</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {about.howWeWork.promises.map((promise, index) => (
            <li key={promise.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="text-mono-label shrink-0 pt-1 text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-body">
                <strong className="font-medium text-ink">
                  {promise.title}
                </strong>{" "}
                <span className="text-muted">{promise.body}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[64ch] text-body text-muted">
          {about.howWeWork.also}
        </p>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{about.beliefs.heading}</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {about.beliefs.items.map((item, index) => (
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
        <h2 className="text-h2">{about.whatWeAreNot.heading}</h2>
        <ul className="mt-8 max-w-[52ch] space-y-3">
          {about.whatWeAreNot.items.map((item) => (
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
        <h2 className="text-h2 max-w-[20ch]">{about.cta.heading}</h2>
        <p className="mt-4 max-w-[56ch] text-body-lg text-on-dark-soft">
          {about.cta.body}
        </p>
        <Rule className="my-10 border-line" />
        <Button href="/book">{about.cta.button}</Button>
      </Section>
    </>
  );
}
