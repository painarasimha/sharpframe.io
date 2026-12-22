import { track as vercelTrack } from "@vercel/analytics";

/**
 * Analytics shim.
 *
 * Vercel Web Analytics is the provider mounted in the layout, so its own
 * `track` is used rather than a hand-rolled `window.va` call. That matters for
 * two reasons:
 *
 *   - Vercel expects `{ name, data: props }`. An earlier version of this file
 *     spread the properties at the top level, where the client drops them, so
 *     every custom property on every event was silently lost.
 *   - `track` pushes into the `window.vaq` queue the `<Analytics />` component
 *     installs synchronously, so an event fired before the script loads is
 *     still delivered. Calling `window.va` directly races the script.
 *
 * `window.gtag` is still called when present, for a site that uses Google
 * Analytics instead.
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Props) => void;
  }
}

export function track(name: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  try {
    vercelTrack(name, props);
    window.gtag?.("event", name, props);
  } catch {
    // Analytics must never break the page.
  }
}
