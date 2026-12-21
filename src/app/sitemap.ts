import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";

/**
 * One entry per indexable route.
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
 *
 * These are still the pre-redesign routes. T1.9 replaces this list with the
 * Stage 1 routes and adds the 301s from the old URLs.
 */
const routes = [
  {
    path: "/",
    lastModified: "2026-12-07",
    priority: 1.0,
    changeFrequency: "monthly",
  },
  {
    path: "/services",
    lastModified: "2026-12-07",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/blueprint",
    lastModified: "2026-12-07",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/book",
    lastModified: "2026-12-07",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/industries",
    lastModified: "2026-10-27",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/case-studies",
    lastModified: "2026-10-27",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/case-studies/rental-operations",
    lastModified: "2026-10-27",
    priority: 0.8,
    changeFrequency: "yearly",
  },
  {
    path: "/about",
    lastModified: "2026-12-07",
    priority: 0.7,
    changeFrequency: "yearly",
  },
  {
    path: "/privacy",
    lastModified: "2026-10-27",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  {
    path: "/terms",
    lastModified: "2026-10-27",
    priority: 0.2,
    changeFrequency: "yearly",
  },
] as const satisfies readonly {
  path: string;
  lastModified: string;
  priority: number;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
}[];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    // absoluteUrl adds the trailing slash that `trailingSlash: true` requires,
    // so no <loc> points at a 308.
    url: absoluteUrl(route.path),
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
