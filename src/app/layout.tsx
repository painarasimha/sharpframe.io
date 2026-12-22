import type { Metadata } from "next";

import { AiReferral } from "@/components/ai-referral";
import { AnalyticsEvents } from "@/components/analytics-events";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { founderSchema, organizationSchema } from "@/lib/structured-data";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { absoluteUrl, siteUrl } from "@/lib/seo";
import { seo, site } from "@content/site";
import "./globals.css";

/**
 * docs/DESIGN.md: Inter for everything; JetBrains Mono only for small
 * uppercase labels, stage numbers and sector tags. Both are variable fonts,
 * so no weight list — the whole range ships in one file.
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

/**
 * The generated share card. It lives at a path with a file extension
 * (src/app/og.png/route.tsx) on purpose: `trailingSlash: true` would send a
 * crawler fetching an extensionless /opengraph-image through a 308 first.
 */
const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Sharpframe — Find the bottlenecks. Engineer the solution. Build for what's next.",
};

export const metadata: Metadata = {
  /**
   * The one preferred origin, from NEXT_PUBLIC_SITE_URL. Every relative
   * `alternates.canonical` and Open Graph URL below is resolved against it.
   */
  metadataBase: new URL(siteUrl),
  /**
   * `template` appends the brand to a page title. Pages whose title already
   * ends in "| Sharpframe" — which is how docs/COPY.md writes them — must use
   * `title: { absolute: "…" }`, or the brand is added twice.
   */
  title: { default: seo.home.title, template: "%s | Sharpframe" },
  description: seo.home.description,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: absoluteUrl("/"),
    locale: "en_IN",
    title: seo.home.title,
    description: seo.home.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.home.title,
    description: seo.home.description,
    images: [shareImage],
  },
  /**
   * Search Console and Bing Webmaster Tools verification. Both are optional:
   * with the variable unset, no tag is emitted.
   */
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={founderSchema()} />
        <AiReferral />
        <AnalyticsEvents />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
