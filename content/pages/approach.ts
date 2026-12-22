import type { QuestionAnswer } from "../types";

/**
 * `/approach` — docs/COPY.md § Approach.
 *
 * Copied word for word. Nothing here is written in a component (CLAUDE.md
 * rule 1).
 */

export const approach = {
  meta: {
    title: "Our approach: the SCALE method | Sharpframe",
    description:
      "How we work: study the business, calculate the leaks, architect the systems, launch them, then keep improving. One method for every engagement.",
  },

  label: "OUR APPROACH",
  h1: "One method, from diagnosis to growth",
  plainAnswer:
    "Every Sharpframe engagement follows the same method, called SCALE. In plain words: audit, then build, then evolve. First we find where you lose time and money. Then we build what fixes it. Then we keep improving it as you grow.",

  beliefs: {
    heading: "What we believe",
    items: [
      {
        title: "Understand the business before recommending technology.",
        body: "We never quote or write code before seeing how the work really happens.",
      },
      {
        title: "The owner isn't the user.",
        body: "We always talk to the people who do the work every day.",
      },
      {
        title: "Business impact over technical novelty.",
        body: "We never recommend AI where simpler technology does the job.",
      },
      {
        title: "Start small, prove, then expand.",
        body: "A Pilot before a big build.",
      },
      {
        title: "Measure outcomes, not features.",
        body: "A baseline before, numbers after.",
      },
      {
        title: "Only claim what's true.",
        body: "No invented results, logos, numbers or testimonials, anywhere.",
      },
      {
        title: "You own your data and your code",
        body: "once paid for. No lock-in.",
      },
      {
        title: "Keep improving after launch.",
        body: "Systems have to grow with the business.",
      },
    ],
  },

  leaks: {
    heading: "Where growing businesses leak time and money",
    items: [
      { area: "Revenue", body: "slow follow-ups and lost enquiries." },
      {
        area: "Operations",
        body: "manual work, delays, and too much depending on one person.",
      },
      {
        area: "Customers",
        body: "slow replies and service that changes from one customer to the next.",
      },
      {
        area: "Technology",
        body: "tools that don't talk to each other, and the same details typed twice.",
      },
      {
        area: "Management",
        body: "no live view of the business, and reports built by hand.",
      },
    ],
  },

  scale: {
    heading: "The five stages",
    intro: "Each stage has one job and one thing you receive at the end of it.",
    columns: ["Stage", "What happens", "What you get"],
    rows: [
      {
        stage: "S · Study the business",
        happens:
          "Leadership and staff interviews, watching the real work, every tool and spreadsheet listed",
        get: "Current-State Assessment",
      },
      {
        stage: "C · Calculate the leaks",
        happens:
          "We put a value on each problem using your own numbers, then rank the opportunities P1 to P4",
        get: "Leakage & Opportunity Report",
      },
      {
        stage: "A · Architect the systems",
        happens:
          "The right fix for each problem: process, an existing tool, automation, custom software or AI",
        get: "Business Systems Blueprint",
      },
      {
        stage: "L · Launch",
        happens:
          "Build, connect, test with real users, train everyone, hand over",
        get: "Systems in daily use",
      },
      {
        stage: "E · Evolve and scale",
        happens:
          "Monitor, measure and improve monthly, with a quarterly architecture review",
        get: "Continuous improvement",
      },
    ],
  },

  scorecard: {
    heading: "What does a Systems Audit actually score?",
    answer:
      "Eight dimensions, each scored 1 to 5, with written evidence behind every score: an interview, an observation or a number. 1 means highly inefficient or undocumented. 5 means optimised and measured.",
    columns: ["#", "Dimension", "What we look at"],
    rows: [
      {
        dimension: "Revenue systems",
        looksAt: "Lead capture, response speed, follow-ups, quotes, conversion",
      },
      {
        dimension: "Customer experience",
        looksAt: "Booking or ordering, updates, onboarding, complaints",
      },
      {
        dimension: "Operations",
        looksAt:
          "How work flows, handoffs, delays, rework, dependence on key people",
      },
      {
        dimension: "People and productivity",
        looksAt: "Time on manual tasks, training, roles, written procedures",
      },
      {
        dimension: "Data and intelligence",
        looksAt: "Where data lives, its quality, reporting, decisions",
      },
      {
        dimension: "Technology infrastructure",
        looksAt: "Tools, integrations, security, backups",
      },
      {
        dimension: "Finance and administration",
        looksAt: "Billing, dues, payments, reconciliation",
      },
      {
        dimension: "Scalability and governance",
        looksAt:
          "Can it double without breaking? Controls, access, audit trail",
      },
    ],
  },

  priorities: {
    heading: "How do you decide what to fix first?",
    answer:
      "Every opportunity gets a priority, and every one shows what the problem costs you today, what the fix costs to build, what it costs to run, and how long it takes to pay for itself. Benefits we have verified are kept separate from the ones we have assumed.",
    items: [
      { code: "P1", body: "High impact, within 30 days" },
      { code: "P2", body: "Important, within 90 days" },
      { code: "P3", body: "Medium term" },
      { code: "P4", body: "A later stage of the business" },
    ],
  },

  rightSizing: {
    heading: "We never over-engineer a small business",
    items: [
      {
        tier: "Foundation",
        body: "One source of truth, bookings or orders, basic automation, and a clear view of the money. Most local businesses.",
      },
      {
        tier: "Operational scale",
        body: "Connected departments, reporting, AI-assisted work. Mid-market companies.",
      },
      {
        tier: "Enterprise",
        body: "Multi-department systems, data architecture, governance, advanced AI.",
      },
    ],
  },

  whatWeAreNot: {
    heading: "What we are not",
    items: [
      'A chatbot or "AI tools" agency',
      "A cheap freelancer",
      "A website-only company",
      "A consultancy that writes recommendations and disappears",
      "A vendor that builds software without seeing the whole business",
    ],
  },

  cta: {
    heading: "Start with the first stage.",
    body: "A free 20-minute call is the smallest version of Study. We'll understand how your business runs today and tell you honestly whether we can help.",
    button: "Book a discovery call",
  },
} as const;

/** Nothing on this page is an FAQ block yet; kept for the type's sake. */
export const approachFaqs: QuestionAnswer[] = [];
