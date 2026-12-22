"use client";

import { useEffect } from "react";

import { track } from "@/lib/analytics";

/**
 * Reports visits that arrive from an answer engine (the SEO brief, section 5).
 *
 * Ordinary analytics lumps these in with "direct" or with a referrer nobody
 * reads, so there is no way to tell whether the GEO work in this PR is doing
 * anything. This names them.
 *
 * It fires once per tab, not once per page view: the question is how many
 * people arrived from an AI answer, not how many pages they then read.
 */

/** Hosts whose referral means an answer engine sent the visitor. */
const ANSWER_ENGINES: Record<string, string> = {
  "chatgpt.com": "chatgpt",
  "chat.openai.com": "chatgpt",
  "perplexity.ai": "perplexity",
  "gemini.google.com": "gemini",
  "copilot.microsoft.com": "copilot",
  "claude.ai": "claude",
};

const ONCE_PER_TAB = "sf:ai-referral";

/** Matches the host itself and its subdomains, never a lookalike domain. */
function engineFor(hostname: string): string | null {
  const host = hostname.toLowerCase().replace(/^www\./, "");

  for (const [domain, name] of Object.entries(ANSWER_ENGINES)) {
    if (host === domain || host.endsWith(`.${domain}`)) return name;
  }

  return null;
}

export function AiReferral() {
  useEffect(() => {
    let referrer: URL;

    try {
      if (!document.referrer) return;
      referrer = new URL(document.referrer);
    } catch {
      return;
    }

    const engine = engineFor(referrer.hostname);
    if (!engine) return;

    try {
      if (sessionStorage.getItem(ONCE_PER_TAB)) return;
    } catch {
      // Private mode can refuse sessionStorage. Reporting a visit twice is
      // better than not reporting it, so carry on.
    }

    track("ai_referral", {
      engine,
      // The path they landed on, so it is clear which page is being cited.
      landing_page: window.location.pathname,
    });

    // Marked only after the event has gone to the provider, so a failed send
    // is retried on the next page rather than suppressed for the whole tab.
    try {
      sessionStorage.setItem(ONCE_PER_TAB, "1");
    } catch {
      // As above.
    }
  }, []);

  return null;
}
