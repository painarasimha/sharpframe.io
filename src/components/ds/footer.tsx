import Link from "next/link";

import { Container } from "./container";
import { Rule } from "./rule";
import type { NavItem } from "./nav-types";

/**
 * docs/DESIGN.md § Components: dark band (--ink-deep), --on-dark text.
 * Content order from docs/PLAN.md T1.1: tagline, contacts, location line,
 * legal name, Privacy link, © year.
 *
 * Every string is passed in, so the copy stays in content/ (CLAUDE.md rule 1).
 * `React.ReactNode` is accepted wherever a value may still be a Placeholder.
 */
export function Footer({
  tagline,
  locationLine,
  contacts,
  socialLinks,
  legalLine,
  links,
}: {
  tagline: string;
  locationLine: string;
  contacts: { label: string; value: React.ReactNode; href?: string }[];
  socialLinks: NavItem[];
  legalLine: React.ReactNode;
  links: NavItem[];
}) {
  return (
    <footer className="section-dark bg-ink-deep py-[72px] text-on-dark lg:py-[96px]">
      <Container as="div">
        <p className="text-h3 max-w-[22ch]">{tagline}</p>
        <p className="mt-3 text-body text-on-dark-soft">{locationLine}</p>

        <Rule className="my-10 border-line" />

        <div className="grid gap-10 sm:grid-cols-2">
          <dl className="space-y-3">
            {contacts.map((contact) => (
              <div key={contact.label} className="text-body">
                <dt className="sr-only">{contact.label}</dt>
                <dd>
                  {contact.href ? (
                    <a href={contact.href} className="text-on-dark">
                      {contact.value}
                    </a>
                  ) : (
                    <span className="text-on-dark">{contact.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="space-y-3">
            {socialLinks.map((link) => (
              <li key={link.href} className="text-body">
                <a
                  href={link.href}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="text-on-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Rule className="my-10 border-line" />

        <div className="flex flex-col gap-3 text-small text-on-dark-soft sm:flex-row sm:items-center sm:justify-between">
          <p>{legalLine}</p>
          <ul className="flex gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-on-dark-soft">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
