import Link from "next/link";

import { Container } from "./container";
import { Placeholder } from "./placeholder";
import { Rule } from "./rule";
import type { FooterColumn, NavItem } from "@content/types";

/**
 * docs/DESIGN.md § Components: dark band (--ink-deep) with --on-dark text and
 * 1px rules.
 *
 * Four columns, from docs/COPY.md → Global → Footer. T1.1 originally specified
 * two; the approved copy has four, so the structure follows the copy while the
 * visual treatment stays exactly as DESIGN.md sets it out.
 *
 * Every string is passed in, so the copy stays in content/ (CLAUDE.md rule 1).
 */
export function Footer({
  tagline,
  locationLine,
  columns,
  legalLine,
  privacy,
}: {
  tagline: string;
  locationLine: string;
  columns: FooterColumn[];
  legalLine: React.ReactNode;
  privacy: NavItem;
}) {
  return (
    <footer className="section-dark bg-ink-deep py-[72px] text-on-dark lg:py-[96px]">
      <Container as="div">
        <p className="text-h3 max-w-[22ch]">{tagline}</p>
        <p className="mt-3 max-w-[60ch] text-body text-on-dark-soft">
          {locationLine}
        </p>

        <Rule className="my-10 border-line" />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.heading} aria-labelledby={headingId(column)}>
              <h2
                id={headingId(column)}
                className="text-mono-label text-on-dark-soft"
              >
                {column.heading}
              </h2>
              <ul className="mt-4 space-y-3">
                {column.items.map((item) => (
                  <li key={`${item.label}-${item.href}`} className="text-body">
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <Rule className="my-10 border-line" />

        <div className="flex flex-col gap-3 text-small text-on-dark-soft sm:flex-row sm:items-center sm:justify-between">
          <p>{legalLine}</p>
          <Link href={privacy.href} className="text-on-dark-soft">
            {privacy.label}
          </Link>
        </div>
      </Container>
    </footer>
  );
}

function headingId(column: FooterColumn) {
  return `footer-${column.heading.toLowerCase().replace(/[^a-z]+/g, "-")}`;
}

/**
 * An unfilled contact or profile is never a link: `href="[FILL IN: email]"`
 * would be a broken link on every page. It renders as the amber placeholder
 * box instead (docs/DESIGN.md § Components), so the gap is obvious in
 * development rather than reading as finished grey text. The truth guard
 * stops the build before it could reach production either way.
 */
function FooterLink({ item }: { item: NavItem }) {
  const unfilled = item.href.match(/\[FILL IN: ([^\]]+)\]/);

  if (unfilled) {
    // The label may carry a prefix ("WhatsApp [FILL IN: number]"); keep it.
    const prefix = item.label.split("[FILL IN:")[0].trim();
    return (
      <>
        {prefix ? <span className="text-on-dark-soft">{prefix} </span> : null}
        <Placeholder label={unfilled[1]} />
      </>
    );
  }

  if (item.href.startsWith("/")) {
    return (
      <Link href={item.href} className="text-on-dark">
        {item.label}
      </Link>
    );
  }

  return (
    <a
      href={item.href}
      rel="noreferrer noopener"
      className="text-on-dark"
      {...(item.href.startsWith("http") ? { target: "_blank" } : {})}
    >
      {item.label}
    </a>
  );
}
