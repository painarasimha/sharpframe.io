import { Footer, Header } from "@/components/ds";
import {
  footerColumns,
  footerCopy,
  isBuilt,
  mainNav,
  menuLabels,
  primaryCta,
} from "@content/site";
import type { FooterColumn, NavItem } from "@content/types";

/**
 * The site chrome: the design-system Header and Footer, fed from `content/`.
 *
 * These components hold no copy of their own. Every label, link and line comes
 * from docs/COPY.md → Global by way of content/site.ts (CLAUDE.md rule 1), so
 * the nav and footer change in one place.
 *
 * Links are filtered to routes that exist. The site is being built group by
 * group, so an unbuilt destination would be a 404 in the nav of every page;
 * each group's pull request adds its routes to `builtRoutes` and they appear.
 * A destination that is not a site route (mailto:, a social profile, an
 * unfilled placeholder) is left alone.
 */

function isRoute(href: string) {
  return href.startsWith("/");
}

function linkable(item: NavItem) {
  return !isRoute(item.href) || isBuilt(item.href);
}

function builtColumns(): FooterColumn[] {
  return footerColumns()
    .map((column) => ({
      ...column,
      items: column.items.filter(linkable),
    }))
    .filter((column) => column.items.length > 0);
}

export function SiteHeader() {
  return (
    <Header
      wordmark="Sharpframe"
      homeLabel="Sharpframe"
      navItems={mainNav.filter(linkable)}
      cta={primaryCta}
      menuLabels={menuLabels}
    />
  );
}

export function SiteFooter() {
  return (
    <Footer
      tagline={footerCopy.tagline}
      locationLine={footerCopy.location}
      columns={builtColumns()}
      legalLine={footerCopy.legal}
      privacy={footerCopy.privacy}
    />
  );
}
