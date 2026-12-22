import type { ServicePage } from "../../types";

/** `/services/operations-systems` — docs/COPY.md § Operations System. */
export const operationsSystems: ServicePage = {
  slug: "operations-systems",
  name: "Operations System",
  meta: {
    title: "Operations systems built for how you work | Sharpframe",
    description:
      "A custom platform that runs your daily operations: bookings, orders, records, billing and reporting in one place, on web and mobile.",
  },
  label: "OPERATIONS SYSTEMS",
  h1: "One system that runs the daily work",
  plainAnswer:
    "An Operations System is a custom platform that runs your daily operations: the bookings or orders, the records, the handovers, the billing and the reporting, in one place instead of across WhatsApp, spreadsheets and memory. It is for businesses that have outgrown their tools, and it usually follows a Pilot or an audit.",

  problem: {
    heading: "When does a business need its own system?",
    body: "When the work runs on memory. When orders, bookings and job details live in chats, registers and one person's head, and things stop when that person is away. When the same details get typed into three places and nobody trusts the numbers. Off-the-shelf software can fix part of that; it rarely fits how your business actually works.",
  },

  included: {
    heading: "What's included",
    items: [
      "A full operations platform, on web and mobile",
      "Roles and permissions, so each person sees their own work",
      "Integrations with what you already use: payments, WhatsApp, accounting",
      "Dashboards for the owner, and automation for the repetitive steps",
      "Real-user testing before launch, with every user group",
      "Training for each group of staff on their own tasks, not a single demo for the owner",
      "A handover guide with logins, how-to steps and screenshots",
      "60 days of aftercare, and the first month of partnership included",
    ],
  },

  howItWorks: {
    heading: "How does a build run?",
    steps: [
      {
        title: "Scope.",
        body: "Users and roles, features by phase, what's out of scope, data migration, timeline, and the acceptance criteria. We walk through it on a call and you sign it off in writing.",
      },
      {
        title: "Architecture approval",
        body: "before any development starts.",
      },
      {
        title: "Build,",
        body: "with a written update every Thursday and a working demo every two weeks. Any new request becomes a written change request, priced and approved before work starts.",
      },
      {
        title: "User testing.",
        body: "Every type of user does real tasks for two or three days. We sit and watch rather than explain. Whatever blocks the work gets fixed.",
      },
      {
        title: "Launch and handover,",
        body: "on a quiet day, with training for each group and every account transferred to you.",
      },
    ],
  },

  timeline: {
    heading: "How long does a build take?",
    answer:
      "Six to eight weeks for one department's system. Ten to fourteen weeks for a full operations platform across the business, which is what most clients choose. Four to six months for a multi-department or multi-location build with legacy integration.",
  },

  walkAway: {
    heading: "What you walk away with",
    items: [
      {
        text: "A system your staff use every day, tested by them before launch",
      },
      {
        text: "Your code and your data, owned by you once paid for. No lock-in",
      },
      { text: "A handover guide and trained staff" },
      {
        text: "A date, 30 days after launch, when we re-measure the numbers we started with",
      },
    ],
  },

  extras: [
    {
      heading: "How is it built?",
      body: "Every production system gets separate development, staging and production environments; code review in a repository we hand over to you; a secrets manager, so no password lives in a chat; error monitoring; daily backups with a restore we have actually tested; written deployment and rollback steps; and a security check before launch.",
      footnote: {
        label: "Preferred stack (defaults, not rules):",
        value:
          "Next.js and Tailwind · NestJS or FastAPI · PostgreSQL or Supabase · Anthropic, OpenAI or Gemini APIs · n8n and the WhatsApp Business API · AWS, Google Cloud or Azure · Sentry.",
      },
    },
  ],

  faqs: {
    heading: "Questions owners ask",
    items: [
      {
        question: "Will my staff actually use it?",
        answer:
          "That is what the user testing is for. If people aren't using it daily after launch, we find out why and fix the reason.",
      },
      {
        question: "What about the data we already have?",
        answer:
          "Data migration is part of the scope, agreed in writing before we start.",
      },
      {
        question: "Who owns the code?",
        answer:
          "You do, once the project is paid for in full. We transfer the repository, the domain, the hosting and the data accounts.",
      },
      {
        question: "What happens when we need a change later?",
        answer:
          "Small changes are covered by a partnership. Anything larger is quoted first, in writing.",
      },
    ],
  },

  related: [
    { label: "Pilot", href: "/services/pilot", note: "the usual first step" },
    { label: "Systems Audit & Blueprint", href: "/services/audit" },
    { label: "Automation & AI Agents", href: "/services/automation-ai" },
    { label: "Growth & Systems Partnership", href: "/services/partnerships" },
  ],

  cta: {
    heading: "Tell us how the work runs today.",
    body: "A free 20-minute call. We'll tell you whether you need a system of your own, or whether something smaller would do.",
    button: "Book a discovery call",
  },
};
