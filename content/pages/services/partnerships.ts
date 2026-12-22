import type { ServicePage } from "../../types";

/** `/services/partnerships` — docs/COPY.md § Growth & Systems Partnership. */
export const partnerships: ServicePage = {
  slug: "partnerships",
  name: "Growth & Systems Partnership",
  meta: {
    title: "Growth & Systems Partnership | Sharpframe",
    description:
      "Monitoring, fixes and monthly improvements after launch, with a written report, a review call and a quarterly architecture review.",
  },
  label: "PARTNERSHIP",
  h1: "Launch is where the work starts",
  plainAnswer:
    "A Growth & Systems Partnership is the monthly arrangement that keeps a system running and keeps improving it. It covers monitoring, backups, security updates, bug fixes and an agreed number of improvements each month. It is for every client whose system has gone live, and it is how a system keeps fitting a business that is still changing.",

  problem: {
    heading: "Why not just leave it running?",
    body: "Because a business that is growing is a business that is changing. New staff, new branches, new volume. A system nobody tends slowly stops matching the work, and people quietly go back to WhatsApp. The partnership exists so the system changes at the same speed as the business.",
  },

  included: {
    heading: "What's included",
    items: [
      "Monitoring, backups and security updates",
      "Bug fixes",
      "Two improvement initiatives a month",
      "A written monthly report, by the third working day",
      "A monthly review call",
      "A quarterly architecture review",
    ],
  },

  howItWorks: {
    heading: "What does a month look like?",
    steps: [
      {
        title: "The monthly report,",
        body: "by the third working day: what we did, how the system was used, what we fixed, which numbers changed, the hours used and next month's plan.",
      },
      {
        title: "The review call,",
        body: "about 30 minutes: what's working, what's annoying, what's next for the business.",
      },
      {
        title: "Improvements",
        body: "get built during the month. Small things come out of partnership hours; anything bigger is quoted first.",
      },
      {
        title: "Every quarter,",
        body: "an architecture review: does the shape of the system still fit where the business is going?",
      },
    ],
  },

  timeline: {
    heading: "How long does a partnership run?",
    answer:
      "Monthly, with a three-month minimum. Most clients start at handover or 30 days after launch and stay for as long as the system is doing work for them.",
  },

  extras: [
    {
      heading: "What can I expect when something breaks?",
      items: [
        "A support request is acknowledged the same working day",
        "A bug is fixed within two working days",
        "A system that is down is dealt with the same day",
        "If we are going to miss a deadline, we tell you before it passes: what's late, why, and the new date",
      ],
    },
  ],

  walkAway: {
    heading: "What you get out of it",
    items: [
      {
        text: "A system that keeps working, with backups that have actually been restored in a test",
      },
      {
        text: "A written record each month of what changed and what it did",
      },
      {
        text: "Someone who knows your business, and a support request acknowledged the same working day",
      },
    ],
  },

  faqs: {
    heading: "Questions clients ask",
    items: [
      {
        question: "Is there a minimum?",
        answer: "Three months, billed monthly in advance.",
        requiresCommercialTerms: true,
      },
      {
        question: "Is development unlimited?",
        answer:
          "No, and we'd distrust anyone who said it was. Every partnership states the monthly hours, the deliverables, the response times, the support hours, what's excluded and the rate for extra work.",
      },
      {
        question: "What if we want to leave?",
        answer: "The system and the data are yours. We hand over everything.",
      },
      {
        question: "Do we need this if our system is simple?",
        answer:
          "Not always. If the honest answer is that monitoring and backups are enough, we'll say so.",
      },
    ],
  },

  related: [
    { label: "Operations System", href: "/services/operations-systems" },
    { label: "Automation & AI Agents", href: "/services/automation-ai" },
    {
      label: "Fractional Systems & AI Leadership",
      href: "/services/fractional",
    },
  ],

  cta: {
    heading: "Already have a system that's drifting?",
    body: "A free 20-minute call. Tell us what it does and where it's stopped fitting.",
    button: "Book a discovery call",
  },
};
