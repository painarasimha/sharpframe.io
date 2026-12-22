/**
 * Book a call (`/book`), from docs/COPY.md → "Book a call (`/book`)".
 *
 * The Cal.com embed and the enquiry form are separate tasks (PLAN.md T1.3 and
 * T1.4) and are not built here. Their copy is kept in this file anyway, so
 * that when they are built no new words have to be invented; until then the
 * page shows the approved placeholder for the embed.
 */
export const book = {
  meta: {
    title: "Book a discovery call | Sharpframe",
    description:
      "A free 20-minute call to understand how your business runs and where it's losing time or money.",
  },

  label: "BOOK A CALL",
  h1: "Book a discovery call",
  intro:
    "Twenty minutes, free. We'll understand how your business runs today, find where it's losing time or money, and tell you honestly whether we can help.",

  what: {
    heading: "What happens on the call",
    steps: [
      {
        title: "You tell us how things work today:",
        body: "your customers, your team, your tools.",
      },
      {
        title: "We ask where it hurts:",
        body: "what goes wrong, how often, and what it costs you.",
      },
      {
        title: "We agree the next step,",
        body: "if there is one. No pressure, no hard sell.",
      },
    ],
    after: "After the call: you get a short written summary within 24 hours.",
  },

  /** T1.3 builds the embed; until then the page says so in an amber box. */
  embed: { label: "Cal.com booking embed (T1.3)" },

  /** T1.4 builds the form. Its approved words are kept here for that task. */
  form: {
    h2: "Prefer to write?",
    intro:
      "Tell us a little about your business and we'll reply the same working day.",
    labels: [
      "Your name",
      "Business name",
      "City",
      "WhatsApp number",
      "Email (optional)",
      "Team size",
      "Industry",
      "What's slowing your business down?",
      "How did you hear about us?",
    ],
    placeholder:
      'For example: "Bookings come in on WhatsApp and we lose track of who\'s paid."',
    consent: "You can contact me on WhatsApp or email about my enquiry.",
    consentLink: { label: "Privacy", href: "/privacy" },
    button: "Send",
    success:
      "Thank you, [name]. We've got your message and will reply the same working day, usually on WhatsApp.",
    error:
      "Something went wrong sending your message. Please message us on WhatsApp instead, and we'll pick it up from there.",
    placeholderLabel: "enquiry form (T1.4)",
  },

  whatsapp: {
    line: "Or message us on WhatsApp:",
    button: "Message us on WhatsApp",
  },
} as const;
