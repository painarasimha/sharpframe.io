import type { Metadata } from "next";
import Link from "next/link";

import {
  Button,
  Card,
  MonoLabel,
  Placeholder,
  Rule,
  Section,
} from "@/components/ds";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import { keyFactRows } from "@content/key-facts";
import { home } from "@content/pages/home";
import { flags, isBuilt } from "@content/site";

/**
 * Home (`/`), rebuilt from docs/COPY.md.
 *
 * This replaces the pre-redesign page, whose words were never in COPY.md and
 * which the truth guard could not catch, because old copy contains no
 * `[FILL IN]` marker.
 *
 * Links to pages that are not built yet are dropped rather than rendered: the
 * case study and `/work` belong to group (c). Each is filtered through
 * `isBuilt`, so they appear by themselves when that group lands.
 */

export const metadata: Metadata = {
  title: { absolute: home.meta.title },
  description: home.meta.description,
  ...pageMetadata({
    title: home.meta.title,
    description: home.meta.description,
    path: "/",
  }),
};

export default function HomePage() {
  const whatsapp = whatsappHref();
  const caseStudyLinked = isBuilt(home.proof.caseStudy.href);
  const workLinked = isBuilt(home.proof.alsoBuilt.link.href);

  return (
    <>
      <Section grid className="pb-14 lg:pb-20">
        <MonoLabel>{home.hero.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[20ch] text-balance">
          {home.hero.h1}
        </h1>
        <p className="mt-6 max-w-[62ch] text-body-lg text-muted">
          {home.hero.subhead}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            href={home.hero.primary.href}
            data-event="cta_book_click"
            data-event-location="hero"
          >
            {home.hero.primary.label}
          </Button>
          <Button
            href={home.hero.secondary.href}
            variant="secondary"
            data-event="secondary_cta_click"
            data-event-location="hero"
          >
            {home.hero.secondary.label}
          </Button>
        </div>
        <p className="mt-4 text-small text-muted">{home.hero.note}</p>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <MonoLabel>{home.problems.label}</MonoLabel>
        <h2 className="text-h2 mt-5 max-w-[22ch]">{home.problems.h2}</h2>
        <p className="mt-4 max-w-[62ch] text-body-lg text-muted">
          {home.problems.intro}
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {home.problems.items.map((item) => (
            <Card as="li" key={item.title}>
              <p className="text-mono-label text-accent">{item.area}</p>
              <h3 className="text-h3 mt-3">{item.title}</h3>
              <p className="mt-3 text-body text-muted">{item.body}</p>
            </Card>
          ))}
        </ul>
      </Section>

      <Section tone="dark">
        <p className="text-h2 max-w-[20ch] text-balance">
          {home.philosophy.line}
        </p>
        <p className="mt-5 max-w-[56ch] text-body-lg text-on-dark-soft">
          {home.philosophy.sub}
        </p>
      </Section>

      <Section id="approach">
        <MonoLabel>{home.scale.label}</MonoLabel>
        <h2 className="text-h2 mt-5 max-w-[22ch]">{home.scale.h2}</h2>
        <p className="mt-4 max-w-[62ch] text-body-lg text-muted">
          {home.scale.intro}
        </p>

        {/* A list on a phone, a table from 768px: the same five rows. */}
        <dl className="mt-10 divide-y divide-line border-y border-line md:hidden">
          {home.scale.rows.map((row) => (
            <div key={row.step} className="py-6">
              <dt className="flex items-baseline gap-3">
                <span className="text-mono-label text-accent">{row.step}</span>
                <span className="text-h3">{row.name}</span>
              </dt>
              <dd className="mt-3 text-body text-muted">{row.line}</dd>
              <dd className="mt-2 text-small text-ink">You get: {row.get}</dd>
            </div>
          ))}
        </dl>

        <table className="mt-10 hidden w-full border-collapse text-left md:table">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="text-mono-label py-3 pr-6">
                Step
              </th>
              <th scope="col" className="text-mono-label py-3 pr-6">
                What happens
              </th>
              <th scope="col" className="text-mono-label py-3">
                You get
              </th>
            </tr>
          </thead>
          <tbody>
            {home.scale.rows.map((row) => (
              <tr key={row.step} className="border-b border-line align-top">
                <th scope="row" className="py-6 pr-6 font-medium">
                  <span className="text-mono-label mr-2 text-accent">
                    {row.step}
                  </span>
                  {row.name}
                </th>
                <td className="py-6 pr-6 text-body text-muted">{row.line}</td>
                <td className="py-6 text-body text-muted">{row.get}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <Link
          href={home.scale.link.href}
          className="mt-8 inline-block text-body text-accent underline underline-offset-4"
        >
          {home.scale.link.label} →
        </Link>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <MonoLabel>{home.services.label}</MonoLabel>
        <h2 className="text-h2 mt-5 max-w-[22ch]">{home.services.h2}</h2>
        <p className="mt-4 max-w-[62ch] text-body-lg text-muted">
          {home.services.intro}
        </p>
        <ol className="mt-10 divide-y divide-line border-y border-line">
          {home.services.items.map((item) => (
            <li key={item.name} className="py-6 lg:flex lg:gap-10">
              <h3 className="text-h3 lg:w-[20rem] lg:shrink-0">
                {isBuilt(item.href) ? (
                  <Link
                    href={item.href}
                    className="underline decoration-line underline-offset-4 hover:decoration-accent"
                  >
                    {item.name}
                  </Link>
                ) : (
                  item.name
                )}
              </h3>
              <p className="mt-2 max-w-[60ch] text-body text-muted lg:mt-0">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
        <Link
          href={home.services.link.href}
          className="mt-8 inline-block text-body text-accent underline underline-offset-4"
        >
          {home.services.link.label} →
        </Link>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <MonoLabel>{home.proof.label}</MonoLabel>
        <h2 className="text-h2 mt-5 max-w-[22ch]">{home.proof.h2}</h2>

        <Card className="mt-10">
          <p className="text-mono-label text-accent">
            {home.proof.caseStudy.tag}
          </p>
          <h3 className="text-h3 mt-3 max-w-[40ch]">
            {caseStudyLinked ? (
              <Link
                href={home.proof.caseStudy.href}
                className="underline decoration-line underline-offset-4 hover:decoration-accent"
              >
                {home.proof.caseStudy.title}
              </Link>
            ) : (
              home.proof.caseStudy.title
            )}
          </h3>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {(
              [
                [
                  home.proof.caseStudy.beforeHeading,
                  home.proof.caseStudy.before,
                ],
                [home.proof.caseStudy.afterHeading, home.proof.caseStudy.after],
              ] as const
            ).map(([heading, items]) => (
              <div key={heading}>
                <h4 className="text-mono-label">{heading}</h4>
                <ul className="mt-4 space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-body text-muted">
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Placeholder label={home.proof.caseStudy.screenshots.label} />
          </div>
        </Card>

        <div className="mt-10">
          <MonoLabel>{home.proof.alsoBuilt.label}</MonoLabel>
          <ul className="mt-4 space-y-2">
            {home.proof.alsoBuilt.items.map((item) => (
              <li key={item} className="flex gap-3 text-body text-muted">
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                {item}
              </li>
            ))}
          </ul>
          {workLinked ? (
            <Link
              href={home.proof.alsoBuilt.link.href}
              className="mt-6 inline-block text-body text-accent underline underline-offset-4"
            >
              {home.proof.alsoBuilt.link.label} →
            </Link>
          ) : null}
        </div>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <MonoLabel>{home.lesson.label}</MonoLabel>
        <h2 className="text-h2 mt-5 max-w-[22ch]">{home.lesson.h2}</h2>
        <p className="mt-4 max-w-[64ch] text-body-lg text-muted">
          {home.lesson.body}
        </p>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{home.promise.h2}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {home.promise.items.map((item, index) => (
            <Card as="li" key={item.title}>
              <p className="text-mono-label text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="text-h3 mt-3">{item.title}</h3>
              <p className="mt-3 text-body text-muted">{item.body}</p>
            </Card>
          ))}
        </ol>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
          <div>
            <Placeholder label={home.founder.photo.label} />
          </div>
          <div>
            <p className="text-h3">{home.founder.nameLine}</p>
            <p className="mt-4 max-w-[62ch] text-body-lg text-muted">
              {home.founder.body}
            </p>
            <p className="text-mono-label mt-5">{home.founder.credential}</p>
          </div>
        </div>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{home.keyFacts.heading}</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {keyFactRows(flags.showFractional).map((row) => (
            <div key={row.label} className="py-5 lg:flex lg:gap-10">
              <dt className="text-mono-label lg:w-[12rem] lg:shrink-0 lg:pt-1">
                {row.label}
              </dt>
              <dd className="mt-2 max-w-[62ch] text-body text-ink lg:mt-0">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {isBuilt(home.local.link.href) ? (
        <Section className="pt-0 lg:pt-0">
          <Card>
            <p className="max-w-[64ch] text-body-lg">
              {home.local.line}{" "}
              <Link
                href={home.local.link.href}
                className="text-accent underline underline-offset-4"
              >
                {home.local.link.label} →
              </Link>
            </p>
          </Card>
        </Section>
      ) : null}

      <Section tone="dark">
        <h2 className="text-h2 max-w-[20ch] text-balance">{home.cta.h2}</h2>
        <p className="mt-5 max-w-[56ch] text-body-lg text-on-dark-soft">
          {home.cta.body}
        </p>
        <Rule className="my-10 border-line" />
        <div className="flex flex-wrap items-center gap-4">
          <Button
            href="/book"
            data-event="cta_book_click"
            data-event-location="final"
          >
            {home.cta.button}
          </Button>
          {whatsapp ? (
            <a
              href={whatsapp}
              data-event="whatsapp_click"
              data-event-location="final"
              className="text-body text-on-dark underline underline-offset-4"
            >
              {home.cta.secondary}
            </a>
          ) : (
            <span className="text-body text-on-dark-soft">
              {home.cta.secondary}: <Placeholder label="WhatsApp number" />
            </span>
          )}
        </div>
      </Section>
    </>
  );
}
