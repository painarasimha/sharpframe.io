import type { ServicePage } from "../../types";

/**
 * `/services/fractional` — docs/COPY.md § Fractional Systems & AI Leadership.
 *
 * The Book: offer this only after three or more delivered audits or builds,
 * and only to Enterprise & Global clients. `gatedByFractionalFlag` keeps the
 * route unbuilt, unlinked and out of the sitemap until the founder flips
 * `flags.showFractional`. The copy is ready so that is a one-line change.
 */
export const fractional: ServicePage = {
  slug: "fractional",
  name: "Fractional Systems & AI Leadership",
  gatedByFractionalFlag: true,
  meta: {
    title: "Fractional Systems & AI Leadership | Sharpframe",
    description:
      "A part-time head of systems for companies that need senior technical judgement without a full-time hire. Roadmap, architecture, vendors, board updates.",
  },
  label: "FRACTIONAL LEADERSHIP",
  h1: "A head of systems, without the full-time hire",
  plainAnswer:
    "Fractional Systems & AI Leadership is a part-time senior role inside your company: someone who owns the systems roadmap, reviews the architecture, holds your vendors to account and explains the technology to your board in plain words. It is for mid-market and enterprise companies that need that judgement but don't yet need, or can't yet justify, a full-time hire.",

  problem: {
    heading: "Who is this for?",
    body: "Companies where technology decisions are being made by people whose job is something else. The operations director choosing a platform. The founder taking a vendor's word for it. The board approving a budget nobody can explain. The cost of a wrong architecture decision is paid for years; this is the role that prevents it.",
  },

  included: {
    heading: "What's included",
    items: [
      "Weekly sessions with your leadership",
      "Ownership of the systems and AI roadmap",
      "Architecture oversight on anything being built, by us or by anyone else",
      "Vendor review: what they promised, what they delivered, what it's costing",
      "A quarterly leadership report, written for the board",
    ],
  },

  howItWorks: {
    heading: "How does it work in practice?",
    body: "We agree what the role covers and who it reports to, then it runs like any other senior appointment: a standing weekly session, involvement in the decisions as they come up, and a written report each quarter. Billed monthly in advance, with a three-month minimum, because nothing useful happens in less.",
  },

  timeline: {
    heading: "How long does it run?",
    answer:
      "Monthly, with a three-month minimum, because nothing useful happens in less. The role continues for as long as it is useful, and we review it each quarter.",
  },

  walkAway: {
    heading: "What you walk away with",
    items: [
      {
        text: "Technology decisions made on evidence, with the reasoning written down",
      },
      { text: "A roadmap your board can read" },
      { text: "Vendors who know someone is checking the work" },
    ],
  },

  faqs: {
    heading: "Questions companies ask",
    items: [
      {
        question: "How much of your time do we get?",
        answer:
          "It depends on the level: a couple of strategy sessions a month, weekly sessions, or about two days a week as an acting head of systems.",
      },
      {
        question: "Do you also build?",
        answer:
          "We can, but we don't have to. Part of the value is oversight of other people's work.",
      },
      {
        question: "Is this available in India only?",
        answer:
          "No. This service is for enterprise and global clients, in the UAE and remotely in the United States and the United Kingdom.",
      },
    ],
  },

  related: [
    { label: "Systems Audit & Blueprint", href: "/services/audit" },
    { label: "Growth & Systems Partnership", href: "/services/partnerships" },
  ],

  cta: {
    heading: "Talk it through first.",
    body: "A free 20-minute call to work out whether the role is right for where your company is.",
    button: "Book a discovery call",
  },
};
