import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { publishedServicePages } from "@content/pages/services";
import { builtRoutes } from "@content/site";

/**
 * One entry per indexable route.
 *
 * The list is derived from `builtRoutes`, the same set the nav and footer use
 * to decide what to link, so the sitemap cannot drift from what the site
 * actually serves. A page that is not built is not advertised.
 *
 * `lastModified` is the date that route's copy last changed, written down
 * rather than computed. `new Date()` at build time would stamp every page with
 * the deploy date, which tells a crawler nothing and trains it to ignore the
 * field; reading it from `git log` is no better, because Vercel builds from a
 * shallow clone where every file shares one commit date. So each page task
 * updates its own date here when it changes that page's words.
 *
 * `/thank-you` and `/styleguide` are left out on purpose — both are
 * `Disallow`ed in robots.ts.
 */

interface RouteMeta {
  lastModified: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}

const meta: Record<string, RouteMeta> = {
  "/": {
    lastModified: "2026-12-07",
    priority: 1.0,
    changeFrequency: "monthly",
  },
  "/approach": {
    lastModified: "2026-12-22",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  "/services": {
    lastModified: "2026-12-22",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  "/about": {
    lastModified: "2026-12-22",
    priority: 0.7,
    changeFrequency: "yearly",
  },
  "/faq": {
    lastModified: "2026-12-22",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  "/local": {
    lastModified: "2026-12-22",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/book": {
    lastModified: "2026-12-07",
    priority: 0.9,
    changeFrequency: "yearly",
  },
  "/privacy": {
    lastModified: "2026-12-07",
    priority: 0.3,
    changeFrequency: "yearly",
  },
};

/** Every service detail page shares one entry shape. */
const SERVICE_META: RouteMeta = {
  lastModified: "2026-12-22",
  priority: 0.8,
  changeFrequency: "monthly",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = new Set(
    publishedServicePages().map((page) => `/services/${page.slug}`),
  );

  return [...builtRoutes]
    .map((path) => {
      const entry =
        meta[path] ?? (servicePaths.has(path) ? SERVICE_META : null);

      /**
       * A built route with no entry here is a mistake. Dropping it silently
       * would hide a page from every crawler and nobody would notice, so the
       * build fails instead: adding the route and forgetting its date is a
       * one-line fix, an unlisted page is invisible for months.
       */
      if (!entry) {
        throw new Error(
          `${path} is in builtRoutes but has no sitemap entry. Add it to ` +
            `"meta" in src/app/sitemap.ts with the date its copy last changed.`,
        );
      }

      return {
        url: absoluteUrl(path),
        lastModified: entry.lastModified,
        changeFrequency: entry.changeFrequency,
        priority: entry.priority,
      };
    })
    .sort((a, b) => b.priority! - a.priority! || a.url.localeCompare(b.url));
}
