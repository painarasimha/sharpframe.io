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
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import { breadcrumbSchema } from "@/lib/structured-data";
import { book } from "@content/pages/book";

/**
 * Book a discovery call (`/book`), rebuilt from docs/COPY.md.
 *
 * The Cal.com embed (PLAN.md T1.3) and the enquiry form (T1.4) are their own
 * tasks and are not built here. Both show the amber placeholder rather than a
 * mock-up: a fake booking widget on the page that carries the site's one
 * conversion is worse than an honest gap, and the guard then fails the
 * production build while either is missing.
 */

export const metadata: Metadata = {
  title: { absolute: book.meta.title },
  description: book.meta.description,
  ...pageMetadata({
    title: book.meta.title,
    description: book.meta.description,
    path: "/book",
  }),
};

export default function BookPage() {
  const whatsapp = whatsappHref();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a discovery call", path: "/book" },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{book.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[18ch] text-balance">
          {book.h1}
        </h1>
        <p className="mt-6 max-w-[62ch] text-body-lg text-muted">
          {book.intro}
        </p>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <h2 className="text-h2">{book.what.heading}</h2>
        <ol className="mt-8 max-w-[62ch] space-y-5">
          {book.what.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="text-mono-label shrink-0 pt-1 text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-body text-muted">
                <span className="font-medium text-ink">{step.title}</span>{" "}
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-body text-ink">{book.what.after}</p>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <Placeholder label={book.embed.label} />
      </Section>

      <Section className="pt-0 lg:pt-0">
        <Card>
          <h2 className="text-h2">{book.form.h2}</h2>
          <p className="mt-4 max-w-[60ch] text-body text-muted">
            {book.form.intro}
          </p>
          <div className="mt-6">
            <Placeholder label={book.form.placeholderLabel} />
          </div>
          <p className="mt-6 text-small text-muted">
            {book.form.consent}{" "}
            <Link
              href={book.form.consentLink.href}
              className="text-accent underline underline-offset-4"
            >
              {book.form.consentLink.label}
            </Link>
          </p>
        </Card>
      </Section>

      <Section tone="dark">
        <p className="text-body-lg text-on-dark">{book.whatsapp.line}</p>
        <Rule className="my-8 border-line" />
        {whatsapp ? (
          <Button
            href={whatsapp}
            data-event="whatsapp_click"
            data-event-location="book"
          >
            {book.whatsapp.button}
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-body text-on-dark-soft">
              {book.whatsapp.button}:
            </span>
            <Placeholder label="WhatsApp number" />
          </div>
        )}
      </Section>
    </>
  );
}
