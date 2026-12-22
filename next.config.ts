import type { NextConfig } from "next";

/**
 * 301s from the pre-redesign URLs (the SEO brief, section 1).
 *
 * `statusCode: 301` rather than `permanent: true`: Next's `permanent` emits a
 * 308, which preserves the request method. Search engines treat the two alike,
 * but the brief asks for 301s and that is what older tools and logs expect.
 *
 * Only unambiguous mappings are listed. A redirect to a page that does not
 * exist is worse than no redirect: it turns a ranking page into a 404.
 *
 * Still to decide, because their new homes are not built yet:
 *   /case-studies, /case-studies/rental-operations → /work (group c)
 *   /industries                                    → /industries (group c)
 *   /terms                                         → no new equivalent
 * Those four still serve pre-redesign copy. They must be redirected, rebuilt
 * from docs/COPY.md, or removed before the domain is switched.
 */
const legacyRedirects = [
  // The Blueprint is now the Systems Audit & Blueprint service page.
  // The destination carries its trailing slash: without it the redirect
  // lands on another 308 and the hop count doubles.
  { source: "/blueprint", destination: "/services/audit/", statusCode: 301 },
];

const nextConfig: NextConfig = {
  // Served by Next.js on Vercel (not a static export): the enquiry form in
  // T1.4 needs a server action, and the 301s above need `redirects`.
  // Both are unsupported with `output: "export"`.
  // Trailing slashes are kept so the URLs already indexed for
  // www.sharpframe.io do not change shape.
  trailingSlash: true,
  turbopack: { root: __dirname },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;
