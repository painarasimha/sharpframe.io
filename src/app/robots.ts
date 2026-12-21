import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo";

/**
 * Crawlers that answer questions rather than return a list of links. They are
 * named explicitly so the allow list is reviewable in one place; the `*` rule
 * below already permits anything not listed, so nothing here is being
 * *unblocked* — the entries are a record of an intent.
 *
 * Two of these are not crawlers at all:
 *   - `Google-Extended` controls whether content already crawled by Googlebot
 *     may train Gemini and ground its answers.
 *   - `Applebot-Extended` does the same for Apple's models.
 * Allowing them permits training use, not extra crawling. Disallowing them does
 * not remove the site from AI Overviews or Siri results.
 */
const answerEngines = [
  // Search
  "Googlebot",
  "Bingbot",
  // OpenAI
  "OAI-SearchBot", // indexes for ChatGPT search
  "ChatGPT-User", // fetches a page when a user asks ChatGPT to open it
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  // Perplexity
  "PerplexityBot",
  // Apple
  "Applebot",
  // Training / grounding opt-in tokens, not crawlers
  "Google-Extended",
  "Applebot-Extended",
];

/**
 * `/thank-you` is a Cal.com redirect target and `/styleguide` is development
 * only; neither should appear in a search result or an AI answer.
 */
const disallow = ["/thank-you/", "/styleguide/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: answerEngines, allow: "/", disallow },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
