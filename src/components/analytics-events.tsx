"use client";

import { useEffect } from "react";

import { track } from "@/lib/analytics";

/**
 * Reports the clicks docs/PLAN.md T1.8 asks for.
 *
 * One delegated listener rather than a client component per button. The
 * design-system `Button` is a server component, and wrapping every call site
 * in a client boundary to attach an onClick would ship JavaScript for each
 * one. Instead a link declares what it is with `data-event`, and this
 * listener — mounted once — reports it:
 *
 *     <Button href="/book" data-event="cta_book_click" data-event-location="hero">
 *
 * A link with no `data-event` is not reported, so nothing is tracked by
 * accident.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-event]",
      );
      if (!target) return;

      const name = target.dataset.event;
      if (!name) return;

      const location = target.dataset.eventLocation;
      track(name, location ? { location } : {});
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
