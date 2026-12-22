import type { ServicePage } from "../../types";

/** `/services/pilot` — docs/COPY.md § Pilot. Copied word for word. */
export const pilot: ServicePage = {
  slug: "pilot",
  name: "Pilot",
  meta: {
    title: "Pilot: fix one workflow and measure it | Sharpframe",
    description:
      "We fix one painful workflow in 2 to 6 weeks, on your real data and with your staff, and measure it before and after. Our usual first project.",
  },
  label: "PILOT",
  h1: "Fix one painful workflow, and prove it worked",
  plainAnswer:
    "A Pilot is a short, real project that fixes one workflow that is costing you time or money, using your own data and your own staff. It is for owners and directors who would rather see a system work than read a proposal about one. It is our usual first project, and it becomes the foundation of the full system if you go ahead.",

  problem: {
    heading: "Why start this small?",
    body: "Most businesses have been sold software before, and it sits unused. A Pilot removes that risk. We pick the single workflow that hurts most, write down what it costs you today, build the smallest thing that fixes it, and run it for real. At the end you have numbers, not promises, and a system your staff are already using.",
  },

  included: {
    heading: "What's included",
    items: [
      "One workflow, done properly, not a demo",
      "One or two integrations, such as WhatsApp, payments or your spreadsheets",
      "A dashboard for the owner",
      "Staff training",
      "30 days of support after it goes live",
      "A written baseline before, and the same measurements after",
    ],
  },

  howItWorks: {
    heading: "How does a Pilot run?",
    steps: [
      {
        title: "Study (days 1 to 3).",
        body: "We sit with the people who do the work and record how it runs today.",
      },
      {
        title: "Measure.",
        body: "We write today's numbers down together. This is the baseline.",
      },
      {
        title: "Design and build.",
        body: "The smallest system that fixes the problem, built so it can grow into the full system later.",
      },
      {
        title: "Run it for real.",
        body: "Your staff, your data, your working week.",
      },
      {
        title: "Review.",
        body: "Today's numbers against the baseline, what the users said, and what the full system would add.",
      },
    ],
  },

  timeline: {
    heading: "How long does a Pilot take?",
    answer:
      "Between two and six weeks, depending on scope. A single clear problem takes about two weeks. One workflow done properly, with integrations and a dashboard, takes three to four weeks. Two workflows, or one with an AI agent, takes five to six.",
  },

  walkAway: {
    heading: "What you walk away with",
    items: [
      { text: "A working system your staff use every day" },
      {
        text: "A written before-and-after on the numbers you agreed at the start",
      },
      {
        text: "A clear view of what the full system would add, and what it would take",
      },
      {
        text: "If you go ahead with the build, the Pilot fee comes off it",
        requiresCommercialTerms: true,
      },
    ],
  },

  faqs: {
    heading: "Questions owners ask",
    items: [
      {
        question: "What if it doesn't work?",
        answer:
          "You still have the measurements, and you'll know exactly why. We'd rather tell you that early than sell you a bigger project.",
      },
      {
        question: "How much of my team's time does it take?",
        answer:
          "A named contact, plus time with the staff who do the work: we sit with them and watch rather than asking you to write a brief.",
      },
      {
        question: "Do we have to commit to the full system afterwards?",
        answer:
          "No. The Pilot is complete in itself, and what we build is yours.",
      },
      {
        question: "Can you use our existing tools?",
        answer:
          "Usually, yes. Choosing the right fix for each problem — a better process, a tool you already have, automation, custom software or AI — is a stage of our method.",
      },
    ],
  },

  related: [
    {
      label: "Systems Audit & Blueprint",
      href: "/services/audit",
      note: "if you have several problems and aren't sure which to fix first",
    },
    {
      label: "Operations System",
      href: "/services/operations-systems",
      note: "the full build a Pilot usually leads to",
    },
  ],

  cta: {
    heading: "Tell us which workflow hurts most.",
    body: "A free 20-minute call. We'll work out whether a Pilot is the right first step, or whether something else is.",
    button: "Book a discovery call",
  },
};
