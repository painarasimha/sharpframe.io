import type { ServicePage } from "../../types";

/** `/services/automation-ai` — docs/COPY.md § Automation & AI Agents. */
export const automationAi: ServicePage = {
  slug: "automation-ai",
  name: "Automation & AI Agents",
  meta: {
    title: "Automation and AI agents for real work | Sharpframe",
    description:
      "Connected tools, WhatsApp and email automation, and AI assistants that ask a person before they act. Business first, AI second.",
  },
  label: "AUTOMATION & AI",
  h1: "Automation that removes the typing, and AI that asks first",
  plainAnswer:
    "This is the work of connecting the tools you already use and taking the repeated typing out of your week, plus AI assistants on the processes where they genuinely help. It is for businesses whose data is already in reasonable shape, and it often comes after a build. We never recommend AI where simpler technology does the job.",

  problem: {
    heading: "What does this actually remove?",
    body: "The same details typed into WhatsApp, then a spreadsheet, then billing. Follow-ups that depend on someone remembering. Updates a customer should have had an hour ago. Reports built by hand at month end. These are not big problems individually, which is why they survive for years.",
  },

  included: {
    heading: "What's included",
    items: [
      "An AI assistant or agent on one process",
      "Four to six connected automations across your tools",
      "Evaluation on real cases before it goes anywhere near a customer",
      "Human approval on anything that matters",
      "Monitoring of usage and running cost, so you know what it costs each month",
    ],
  },

  extras: [
    {
      heading: "How do you stop AI getting it wrong?",
      body: "Every AI feature is evaluated on your real cases before launch, not on examples. Prompts are versioned, so we can see what changed and when. A person approves anything important before it happens. Cost is tracked. And if a simpler piece of technology does the job, we use that instead and tell you why.",
    },
  ],

  timeline: {
    heading: "How long does it take?",
    answer:
      "Two to three weeks for two or three automations on repeated tasks. Four to six weeks for an AI assistant on one process with the automations around it. Eight to twelve weeks for agents across several departments with governance and an audit trail.",
  },

  walkAway: {
    heading: "What you walk away with",
    items: [
      { text: "Work that used to be typed, now done automatically" },
      {
        text: "Alerts when something fails, so a silent failure doesn't cost you a customer",
      },
      { text: "A clear monthly running cost" },
      { text: "A record of what the AI did and who approved it" },
    ],
  },

  faqs: {
    heading: "Questions owners ask",
    items: [
      {
        question: "Will this replace my staff?",
        answer:
          "No. We don't build systems to replace people, and we don't claim that AI does. It removes the typing so your people can do the work only they can do.",
      },
      {
        question: "Our data is a mess. Can we still do this?",
        answer:
          "Usually that comes first. A Pilot or an audit sorts out where the data lives before automation is worth building.",
      },
      {
        question: "Do we need AI at all?",
        answer:
          "Often not. Plenty of what looks like an AI problem is a process problem with a much cheaper fix.",
      },
      {
        question: "What does it cost to run?",
        answer:
          "Third-party costs such as AI usage and the WhatsApp Business API are billed separately and shown to you upfront.",
      },
    ],
  },

  related: [
    { label: "Operations System", href: "/services/operations-systems" },
    { label: "Pilot", href: "/services/pilot" },
    { label: "Growth & Systems Partnership", href: "/services/partnerships" },
  ],

  cta: {
    heading: "Tell us what gets typed twice.",
    body: "A free 20-minute call. We'll tell you what's worth automating and what isn't.",
    button: "Book a discovery call",
  },
};
