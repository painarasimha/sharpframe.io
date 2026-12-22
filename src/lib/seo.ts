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
