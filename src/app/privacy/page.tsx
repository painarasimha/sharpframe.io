import type { Metadata } from "next";

import { MonoLabel, Placeholder, Section } from "@/components/ds";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { privacy } from "@content/pages/privacy";

/**
 * Privacy notice (`/privacy`), rebuilt from docs/COPY.md.
 *
 * Four values are still missing: the retention period, the contact email, the
 * legal name and address, and the date this was last updated. Each shows as an
 * amber placeholder and the production build fails while any remains, which
 * is the right outcome: a privacy notice that cannot say who holds the data or
 * how long they keep it should not be published.
 */

export const metadata: Metadata = {
  title: { absolute: privacy.meta.title },
  description: privacy.meta.description,
  ...pageMetadata({
    title: privacy.meta.title,
    description: privacy.meta.description,
    path: "/privacy",
  }),
};

/** Renders text, turning any `[FILL IN: …]` inside it into the amber box. */
function splitOnPlaceholders(text: string) {
  if (!text) return null;

  return text.split(/(\[FILL IN: [^\]]*\])/g).map((part, index) => {
    const match = /^\[FILL IN: ([^\]]*)\]$/.exec(part);
    return match ? (
      <Placeholder key={index} label={match[1]} />
    ) : (
      <span key={index}>{part}</span>
    );
  });
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy notice", path: "/privacy" },
        ])}
      />

      <Section grid className="pb-12 lg:pb-16">
        <MonoLabel>{privacy.label}</MonoLabel>
        <h1 className="text-display mt-5 max-w-[16ch] text-balance">
          {privacy.h1}
        </h1>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <dl className="max-w-[70ch] divide-y divide-line border-y border-line">
          {privacy.items.map((item) => (
            <div key={item.term} className="py-6">
              <dt className="text-h3">{item.term}</dt>
              <dd className="mt-3 flex flex-wrap items-center gap-2 text-body text-muted">
                {/*
                  Some values come from `contacts` and may still be unfilled,
                  so the body is split on the marker: an unfilled value shows
                  as the amber box, never as grey text a reader would take
                  for real.
                */}
                {splitOnPlaceholders(item.body)}
                {"fillIn" in item && item.fillIn ? (
                  <Placeholder label={item.fillIn} />
                ) : null}
                {"after" in item && item.after ? (
                  <span>{item.after}</span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
