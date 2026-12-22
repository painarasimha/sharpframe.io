import { expect, test } from "@playwright/test";

import { buildWhatsappHref } from "../../src/lib/whatsapp";

/**
 * Three pages used `contacts.whatsapp` directly as an `href`. That field
 * holds a phone number, so the moment it was filled in the browser would
 * resolve "+91 98765 43210" against the current path: a dead link on every
 * WhatsApp call to action. Nothing caught it while the field held a
 * placeholder, so these tests stand in for the filled-in state.
 */

const prefill = "Hi Sharpframe, I'd like to talk about my business.";

test("builds a wa.me link from a number with spaces and a plus", () => {
  const href = buildWhatsappHref("+91 98765 43210", prefill);
  expect(href).toContain("https://wa.me/919876543210?text=");
  expect(href).not.toContain("+");
  expect(href).not.toContain(" ");
});

test("sends the greeting from docs/COPY.md, encoded", () => {
  const href = buildWhatsappHref("+91 98765 43210", prefill);
  expect(decodeURIComponent(new URL(href!).searchParams.get("text")!)).toBe(
    prefill,
  );
});

test("gives no link while the number is a placeholder", () => {
  expect(buildWhatsappHref("[FILL IN: number]", prefill)).toBeNull();
});

test("gives no link for a number too short to dial", () => {
  expect(buildWhatsappHref("12345", prefill)).toBeNull();
});
