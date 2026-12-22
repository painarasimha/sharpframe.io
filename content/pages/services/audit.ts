import type { ServicePage } from "../../types";

/** `/services/audit` — docs/COPY.md § Systems Audit & Blueprint. */
export const audit: ServicePage = {
  slug: "audit",
  name: "Systems Audit & Blueprint",
  meta: {
    title: "Systems Audit & Blueprint | Sharpframe",
    description:
      "We score your business on eight dimensions, put a value on every leak using your own numbers, and hand you a costed roadmap of what to fix and when.",
  },
  label: "AUDIT & BLUEPRINT",
  h1: "Find every leak, and what each one costs you",
  plainAnswer:
    "A Systems Audit & Blueprint is a full diagnosis of how your business runs. We interview your leadership and your staff, score eight dimensions of the business, put a value on each problem using your own numbers, and design what should replace it. It is for companies with several problems, or with one problem whose cause nobody can name.",

  problem: {
    heading: "Why not just start building?",
    body: "Because the thing that hurts most is often not the thing that costs most. An audit separates the two. You end up knowing what each problem costs you every month, what fixing it would cost, and how long each fix takes to pay for itself, before you commit to building anything.",
  },

  included: {
    heading: "What's included",
    items: [
      "Interviews with leadership and with the staff in every main workflow",
      "Shadowing real transactions, not just hearing about them",
      "The 8-dimension Business Systems Scorecard, with written evidence behind every score",
      "A Leakage & Opportunity Report that values each problem in your own numbers",
      "A future-state architecture and a P1 to P4 roadmap",
      "Investment options, so you can choose the scope",
      "An executive presentation",
      "30 days of follow-up",
    ],
  },

  howItWorks: {
    heading: "What happens, day by day?",
    intro: "The Blueprint runs over 15 working days.",
    table: {
      columns: ["Days", "What happens", "What comes out of it"],
      rows: [
        [
          "Before",
          "NDA signed, contact person named, interviews booked",
          "Interview calendar",
        ],
        [
          "1",
          "Kickoff with leadership: goals, numbers, the top problems",
          "Kickoff notes",
        ],
        [
          "2–5",
          "Staff interviews across every role; we shadow real transactions and list every tool",
          "Interview notes, tool inventory",
        ],
        [
          "5",
          "A 15-minute check-in: here's what we've heard so far",
          "No surprises later",
        ],
        [
          "6–8",
          "We map each main workflow: trigger, steps, people, tools, records, and where it gets stuck",
          "Current-State Assessment",
        ],
        [
          "9–10",
          "We score the eight dimensions and value each leak with your numbers",
          "Leakage & Opportunity Report",
        ],
        [
          "11–12",
          "Future-state design, the P1 to P4 roadmap, and investment options",
          "Business Systems Blueprint",
        ],
        [
          "13–14",
          "We write the report and put a second pair of eyes on every number",
          "Report draft",
        ],
        ["15", "We present to your leadership", "A decision you can act on"],
      ],
    },
  },

  timeline: {
    heading: "How long does an audit take?",
    answer:
      "One week for a single department or process area. Two to three weeks for the whole business, which is what most companies need. Four to six weeks for a multi-department or multi-location company.",
  },

  walkAway: {
    heading: "What you walk away with",
    items: [
      {
        text: "A score for each of the eight dimensions, with the evidence behind it",
      },
      {
        text: "What each problem costs you, in your own numbers, with the working shown",
      },
      { text: "A future-state design and a roadmap in priority order" },
      { text: "Costed options, so the next decision is yours" },
      {
        text: "If you go ahead with the build, the audit fee comes off it",
        requiresCommercialTerms: true,
      },
    ],
  },

  faqs: {
    heading: "Questions companies ask",
    items: [
      {
        question: "Who do you need to talk to?",
        answer:
          "Leadership once, at the start, and then the people who actually do the work. Every role in the main workflows.",
      },
      {
        question: "Will this disrupt the business?",
        answer:
          "Interviews are short and we come to you. We shadow real work rather than pulling people out of it.",
      },
      {
        question: "Do we have to build what you recommend?",
        answer:
          "No, and not all of it has to be built by us. The Blueprint is yours.",
      },
      {
        question: "Can you do it remotely?",
        answer:
          "Yes. Audits and builds for companies outside Udupi are run remotely.",
      },
      {
        question: "What if the report finds less than we hoped?",
        answer:
          "We tell you. An honest small number is more useful than an impressive invented one.",
      },
    ],
  },

  related: [
    {
      label: "Pilot",
      href: "/services/pilot",
      note: "if you already know which workflow is worst",
    },
    { label: "Operations System", href: "/services/operations-systems" },
    { label: "Automation & AI Agents", href: "/services/automation-ai" },
  ],

  cta: {
    heading: "Start with a conversation, not a questionnaire.",
    body: "A free 20-minute call. We'll tell you whether a full audit is worth it for a business your size.",
    button: "Book a discovery call",
  },
};
