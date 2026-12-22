import type { GatedItem } from "../types";

/**
 * `/local` — Sharpframe Launch, docs/COPY.md § Sharpframe Launch.
 *
 * The one page in the site that may carry a price (CLAUDE.md rule 4), and the
 * only content file the truth guard exempts from the price rule. Each price
 * is rendered only when `flags.showPrices` is true; otherwise the package
 * shows "Ask for a quote", which is what the copy specifies.
 */

export const local = {
  meta: {
    title: "Sharpframe Launch: for local businesses | Sharpframe",
    description:
      "Fixed packages for owner-run businesses in Udupi, Manipal and Mangalore: get online, take bookings and orders, or run the whole business in one place.",
  },

  label: "SHARPFRAME LAUNCH",
  h1: "For owner-run businesses in Udupi, Manipal and Mangalore",
  plainAnswer:
    "Sharpframe Launch is a set of fixed packages for small local businesses. You pick the package, you know what you get, and you know what it costs before we start. It is the same engineering we do for larger companies, sized for a business that is run by its owner.",

  who: {
    heading: "Who it's for",
    body: "A business the owner runs themselves, in Udupi, Manipal or Mangalore. A shop, a clinic, a workshop, a studio, a service business. Somewhere between a handful of staff and a hundred. If enquiries arrive on WhatsApp and get written in a book, this is for you.",
  },

  packages: {
    heading: "The three packages",
    /** Shown in place of a price while `flags.showPrices` is false. */
    priceFallback: "Ask for a quote",
    items: [
      {
        name: "Get Online",
        highlight: null,
        features: [
          "A website that captures enquiries",
          "A Google profile",
          "WhatsApp auto-replies",
        ],
        timeline: "Takes 2 to 3 weeks",
        price: "₹40,000",
      },
      {
        name: "Bookings & Orders",
        highlight: "most businesses choose this",
        features: [
          "Everything in Get Online",
          "Online bookings or orders, with payments",
          "A dashboard for you, and training for your staff",
        ],
        timeline: "Takes 4 to 5 weeks",
        price: "₹90,000",
      },
      {
        name: "Run Your Business",
        highlight: null,
        features: [
          "A simple custom operations system",
          "Bookings, records and billing in one place",
        ],
        timeline: "Takes 6 to 8 weeks",
        price: "from ₹1.75 lakh",
      },
    ],
  },

  care: {
    heading: "After it's live",
    body: "Every Launch client is offered a Care plan: we keep the system running, take the backups, apply the security updates and fix what breaks. You are not left with something you have to maintain yourself.",
  },

  howItWorks: {
    heading: "How it works",
    steps: [
      { text: "A free 20-minute call, or a visit if you're nearby." },
      { text: "We tell you which package fits, or that none of them does." },
      {
        text: "Half to start, half at launch.",
        requiresCommercialTerms: true,
      },
      {
        text: "We train you and your staff, and hand over every account.",
      },
    ] satisfies GatedItem[] as GatedItem[],
  },

  faqs: {
    heading: "Questions local owners ask",
    items: [
      {
        question: "Do I need a website first?",
        answer:
          "Not necessarily. We never sell a website on its own; it is always part of a system. If a website is genuinely all you need, we'll tell you.",
      },
      {
        question: "What if my business doesn't fit a package?",
        answer:
          "Then we'll say so on the call and tell you what would fit instead.",
      },
      {
        question: "Is this the same quality as your bigger projects?",
        answer:
          "Yes. The scope is smaller; the engineering standards are the same.",
      },
      {
        question: "Will you keep charging me every month?",
        answer:
          "Only if you take a Care plan, and only for what it says it covers.",
      },
    ],
  },

  cta: {
    heading: "Come and talk to us.",
    body: "A free 20-minute call, or a visit if you're nearby.",
    button: "Book a discovery call",
    secondary: "Or message us on WhatsApp",
    /** The copy leaves the language list for the founder to decide. */
    languages: "[FILL IN: which languages to list here, or delete this note]",
  },
} as const;
