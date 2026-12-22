/**
 * Site URL and canonical helpers.
 *
 * Everything that emits an absolute URL — canonicals, the sitemap, robots.txt,
 * Open Graph tags and JSON-LD — reads the origin from here, so the site has
 * exactly one preferred domain (SEO brief, section 1).
 *
 * `content/site.ts` still carries a placeholder `url` from the pre-redesign
 * build (`https://sharpframe.com`, which belongs to another company). Nothing
 * in this file reads it.
 */

/**
 * The preferred origin, without a trailing slash.
 *
 * Production must set `NEXT_PUBLIC_SITE_URL`; a missing value fails the build
 * rather than shipping links to the wrong domain. Development falls back to the
 * dev server so `npm run dev` works with no `.env.local`.
 */
export const siteUrl: string = (() => {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (fromEnv) {
    return fromEnv.replace(/\/+$/, "");
  }

  /**
   * Vercel preview deploys have no domain of their own worth canonicalising
   * to, and Vercel marks every preview `noindex`, so pointing them at the
   * production host is both harmless and correct. Without this a preview
   * build would fail on the throw below and the PR would have no preview link.
   */
  if (process.env.VERCEL_ENV === "preview") {
    const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
    if (productionUrl) {
      return `https://${productionUrl}`;
    }
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is not set. Set it to the preferred origin " +
        "(for example https://www.sharpframe.io) before building for " +
        "production, or every canonical URL, sitemap entry and Open Graph " +
        "tag will point at the wrong domain.",
    );
  }

  return "http://localhost:3000";
})();

/**
 * `next.config.ts` sets `trailingSlash: true`, so `/book` is served as a 308 to
 * `/book/`. A canonical or sitemap entry without the slash therefore points at
 * a redirect instead of the page. This adds it.
 */
export function withTrailingSlash(path: string): string {
  if (!path.startsWith("/")) {
    throw new Error(`Expected a root-relative path, got "${path}".`);
  }

  // The root is already "/", and files such as /sitemap.xml take no slash.
  if (path === "/" || path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) {
    return path;
  }

  return `${path}/`;
}

/** The absolute, trailing-slash-correct URL for a root-relative path. */
export function absoluteUrl(path: string): string {
  return `${siteUrl}${withTrailingSlash(path)}`;
}

/**
 * The share card for a page, as Open Graph wants it.
 *
 * `/og/<name>.png` carries its own extension, so `withTrailingSlash` leaves it
 * alone and the URL is not a 308 — the thing a crawler would never follow for
 * an image.
 */
export function ogImage(name: string) {
  return {
    url: absoluteUrl(`/og/${name}.png`),
    width: 1200,
    height: 630,
    alt: "Sharpframe",
  };
}

/**
 * The canonical, Open Graph and Twitter block for one page.
 *
 * This exists because Next's metadata merge has two traps that are invisible
 * until you read the built HTML:
 *
 *   - A page's `openGraph` object **replaces** the layout's rather than
 *     merging into it, so a page that sets only `title` silently drops
 *     `og:site_name`, `og:locale` and `og:type`.
 *   - `twitter` is a separate block. Setting `openGraph.images` leaves
 *     `twitter:image` pointing at whatever the layout had — the generic card.
 *
 * Both were live here before this helper. Routing every page through it means
 * a new page cannot reintroduce either.
 */
export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  /** The `/og/<card>.png` for this page; omit to use the site-wide card. */
  card?: string;
}) {
  const url = absoluteUrl(input.path);
  const images = [
    input.card
      ? ogImage(input.card)
      : {
          url: absoluteUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: "Sharpframe",
        },
  ];

  return {
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      siteName: "Sharpframe",
      locale: "en_IN",
      title: input.title,
      description: input.description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: input.title,
      description: input.description,
      images,
    },
  };
}
