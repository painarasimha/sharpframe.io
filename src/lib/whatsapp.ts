import { contacts } from "@content/site";

/**
 * The WhatsApp link.
 *
 * `contacts.whatsapp` holds a phone number, because that is what the footer
 * shows. Using it directly as an `href` — which three pages did — produces a
 * dead relative link the moment the number is filled in: the browser resolves
 * "+91 98765 43210" against the current path. Nothing would have caught that
 * while the field still held a placeholder.
 *
 * wa.me wants digits only, no plus and no spaces, and the greeting from
 * docs/COPY.md is sent as the prefilled message.
 */
export function whatsappReady(): boolean {
  return !contacts.whatsapp.includes("[FILL IN");
}

/**
 * Takes the number and greeting as arguments so the rule can be tested while
 * `contacts.whatsapp` is still a placeholder.
 */
export function buildWhatsappHref(
  number: string,
  prefill: string,
): string | null {
  if (number.includes("[FILL IN")) return null;

  const digits = number.replace(/\D/g, "");
  // Shorter than this is not a dialable international number; a half-filled
  // value should produce no link rather than a broken one.
  if (digits.length < 8) return null;

  return `https://wa.me/${digits}?text=${encodeURIComponent(prefill)}`;
}

export function whatsappHref(): string | null {
  return buildWhatsappHref(contacts.whatsapp, contacts.whatsappPrefill);
}
