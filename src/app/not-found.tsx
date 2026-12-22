import type { Metadata } from "next";

import { Button, Section } from "@/components/ds";
import { notFound } from "@content/pages/not-found";

/**
 * 404, rebuilt from docs/COPY.md.
 *
 * No canonical and no share card: this page has no URL of its own, and
 * pointing a canonical at it would invite a crawler to index it.
 */
export const metadata: Metadata = {
  title: { absolute: notFound.meta.title },
  description: notFound.meta.description,
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <Section grid>
      <h1 className="text-display max-w-[16ch] text-balance">{notFound.h1}</h1>
      <p className="mt-6 max-w-[56ch] text-body-lg text-muted">
        {notFound.body}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        {notFound.buttons.map((button, index) => (
          <Button
            key={button.href}
            href={button.href}
            variant={index === 0 ? "primary" : "secondary"}
          >
            {button.label}
          </Button>
        ))}
      </div>
    </Section>
  );
}
