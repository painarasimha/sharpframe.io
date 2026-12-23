/**
 * Privacy notice (`/privacy`), from docs/COPY.md → "Privacy (`/privacy`)".
 *
 * The copy marks this page "founder to have it checked before launch".
 *
 * The contact email and the legal name and address are read from `contacts`,
 * not repeated here. They were repeated at first, which meant filling in the
 * footer left this page still broken — a trap found by filling the values in
 * and rebuilding, not by reading the code.
 *
 * Two values are genuinely this page's own: how long enquiries are kept, and
 * the date it was last updated. Each renders as a visible amber box and the
 * production build fails while either remains, which is the correct outcome
 * for a privacy notice that is not finished.
 */
import { contacts } from "../site";

export const privacy = {
  meta: {
    title: "Privacy notice | Sharpframe",
    description:
      "What Sharpframe collects through this website, why we collect it, where it is kept and how to have it removed.",
  },

  label: "PRIVACY",
  h1: "Privacy notice",

  items: [
    {
      term: "What we collect:",
      body: "the details you enter in our enquiry form or booking (name, business, city, phone, email and your message), and anonymous visit statistics that don't identify you.",
    },
    {
      term: "Why:",
      body: "only to reply to your enquiry and to talk with you about working together.",
    },
    {
      term: "Where it's kept:",
      body: "in our email and customer records system. We never sell it or share it for marketing.",
    },
    {
      term: "How long:",
      body: "for as long as we're in touch, and up to",
      fillIn: "period",
      after: "after.",
    },
    {
      term: "Your choices:",
      body: `ask us to see, correct or delete your details at any time: ${contacts.email}`,
    },
    {
      term: "Contact:",
      body: [contacts.legalName, contacts.address, contacts.email].join(", "),
    },
    {
      term: "Last updated:",
      body: "",
      fillIn: "date",
    },
  ],
} as const;
