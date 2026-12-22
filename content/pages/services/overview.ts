import type { ServiceListItem } from "../../types";

/**
 * `/services` — docs/COPY.md § Services overview.
 *
 * Copied word for word (CLAUDE.md rule 1). Note the deliberate absence of
 * prices: the "A note on price" section is the site's answer to that question
 * (CLAUDE.md rule 4).
 */

export const services = {
  meta: {
    title: "Services: from a free call to a running system | Sharpframe",
    description:
      "Seven services, one journey: a free ops call, a Pilot, a Systems Audit & Blueprint, operations systems, automation and AI, then an ongoing partnership.",
  },

  label: "WHAT WE DO",
  h1: "Seven services, one journey",
  plainAnswer:
    "Each of our services is one step of the SCALE method. Most clients start small, with a free call and then a Pilot or an audit, and the best ones stay with us for years through a monthly partnership. You never have to buy the whole journey at once.",

  journey: {
    heading: "Where most clients start",
    columns: ["Step", "Service", "What it is for"],
    rows: [
      {
        step: "Free",
        services: ["Free ops call", "Free Systems Review"],
        purpose:
          "An honest view of whether we can help, and the right next step",
      },
      {
        step: "Prove",
        services: ["Pilot"],
        purpose:
          "One painful workflow fixed on real data, measured before and after",
      },
      {
        step: "Diagnose",
        services: ["Systems Audit & Blueprint"],
        purpose:
          "The whole business scored, every leak valued, a costed roadmap",
      },
      {
        step: "Build",
        services: ["Operations System", "Automation & AI Agents"],
        purpose:
          "The system that runs daily operations, and the automation around it",
      },
      {
        step: "Evolve",
        services: [
          "Growth & Systems Partnership",
          "Fractional Systems & AI Leadership",
        ],
        purpose:
          "Keeping it running, improving it monthly, and senior oversight",
      },
    ],
  },

  list: {
    heading: "Every service, in one line",
    items: [
      {
        name: "Pilot.",
        body: "One painful workflow fixed in 2 to 6 weeks, on your real data, measured before and after. Our main entry offer.",
        href: "/services/pilot",
      },
      {
        name: "Systems Audit & Blueprint.",
        body: "The 8-dimension scorecard, a leakage report in your own numbers, a future-state design and a roadmap.",
        href: "/services/audit",
      },
      {
        name: "Operations System.",
        body: "A custom platform that runs your daily operations.",
        href: "/services/operations-systems",
      },
      {
        name: "Automation & AI Agents.",
        body: "Connected tools, WhatsApp and email automation, and AI assistants that ask before they act.",
        href: "/services/automation-ai",
      },
      {
        name: "Growth & Systems Partnership.",
        body: "Monitoring, fixes, monthly improvements, reports and quarterly reviews.",
        href: "/services/partnerships",
      },
      {
        name: "Fractional Systems & AI Leadership.",
        body: "A part-time head of systems for your company.",
        href: "/services/fractional",
        /** Hidden while `flags.showFractional` is false (the Book's rule). */
        requiresFractional: true,
      },
      {
        name: "Sharpframe Launch.",
        body: "Fixed packages for owner-run businesses in Udupi, Manipal and Mangalore.",
        href: "/local",
      },
    ] satisfies ServiceListItem[] as ServiceListItem[],
  },

  free: {
    heading: "What can I get without paying?",
    items: [
      {
        name: "Free ops call (20 minutes):",
        body: "An honest view of whether we can help, and the right next step.",
      },
      {
        name: "Free Systems Review (one page):",
        body: "A written snapshot of how your work flows, three leaks with a rough cost, and one next step. We do a small number of these each week.",
      },
    ],
  },

  promises: {
    heading: "The same four promises, whichever service you choose",
    items: [
      {
        title: "Same-day replies.",
        body: "We answer new enquiries the same working day.",
      },
      {
        title: "Proposal in 48 hours.",
        body: "A clear written plan and fixed scope within two days of our call.",
      },
      {
        title: "Start within a week.",
        body: "Work begins within a week of your advance payment.",
      },
      {
        title: "You own it.",
        body: "Once paid for, your code and your data are yours. No lock-in.",
      },
    ],
  },

  price: {
    heading: "What does it cost?",
    body: "We don't publish prices, because we don't price before we've seen how your business works. After the call we send a written proposal with three options, so you can choose the scope that fits. Third-party costs such as hosting, AI usage and licences are always shown separately and billed separately.",
  },

  cta: {
    heading: "Not sure which one you need?",
    body: "That's what the call is for. Twenty minutes, free, and we'll tell you honestly if we're not the right fit.",
    button: "Book a discovery call",
  },
} as const;
