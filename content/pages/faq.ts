import type { QuestionAnswer } from "../types";

/**
 * `/faq` — docs/COPY.md § FAQ.
 *
 * Each question is an h2 in the copy. They are kept in order, because the
 * order answers a visitor's questions in the sequence they occur to them.
 * This list also feeds the FAQPage structured data (Step 4).
 */

export const faq = {
  meta: {
    title: "Frequently asked questions | Sharpframe",
    description:
      "What Sharpframe does, how a Pilot works, how long projects take, who owns the code, how we handle data, and where we work.",
  },

  label: "FAQ",
  h1: "Questions owners and companies ask",
  plainAnswer:
    "These are the questions that come up most often on our calls. If yours isn't here, ask it on a call: it's free and it's twenty minutes.",

  items: [
    {
      question: "What does Sharpframe actually do?",
      answer:
        "We find where a business loses time and money, redesign how the work flows, and build the systems that fix it: operations platforms, automation, and AI where it genuinely helps. We are a business systems and AI engineering firm, not an AI agency.",
    },
    {
      question: "How is this different from hiring a software company?",
      answer:
        "A software company builds what you ask for. We find out what the problem is first. We never quote or write code before seeing how the work really happens, and we often recommend something smaller than what you came in asking for.",
    },
    {
      question: "How does a Pilot work?",
      answer:
        "We pick one workflow that is costing you, write down what it costs today, build the smallest system that fixes it, run it with your staff on your real data, then compare the numbers. It takes two to six weeks.",
    },
    {
      question: "How long does a project take?",
      answer:
        "A Pilot is two to six weeks. An audit is one to six weeks depending on how much of the business it covers. A full operations build is six weeks to six months. We give you dates and milestones in the proposal.",
    },
    {
      question: "How much does it cost?",
      answer:
        "We don't publish prices, because we don't price before we've seen how your business works. After the call you get a written proposal with three options, so you can choose the scope that fits. The exception is Sharpframe Launch for local businesses, which has fixed packages.",
    },
    {
      question: "Who owns the code and the data?",
      answer:
        "You do, once the project is paid for in full. We transfer the repository, the domain, the hosting and the data accounts. No lock-in.",
    },
    {
      question: "How do you handle our data?",
      answer:
        "Every production system gets separate development, staging and production environments, a secrets manager rather than passwords in chats, daily backups with a restore we have actually tested, error monitoring and a security check before launch. Client data never goes on a freelancer's personal device, and access is removed when a project ends. We'll sign a mutual NDA before any conversation where you share data or finances.",
    },
    {
      question: "Do you only build with AI?",
      answer:
        "No. We recommend AI only where it beats simpler technology, and plenty of what looks like an AI problem turns out to be a process problem with a much cheaper fix. Business first, AI second.",
    },
    {
      question: "Will this replace my staff?",
      answer:
        "No, and we don't make that claim. We remove the repeated typing and the searching so your people can do the work only they can do.",
    },
    {
      question: "Which industries do you work with?",
      answer:
        "Any industry where a growing business is running on WhatsApp, calls, spreadsheets and tools that don't connect. We have published work in rental and fleet, and we have built for retail, healthcare and trading businesses.",
    },
    {
      question: "Do you work outside India?",
      answer:
        "Yes. As well as across India, we take on work in the UAE, and remotely in the United States and the United Kingdom. Audits and builds can both be run remotely.",
    },
    {
      question: "What happens after launch?",
      answer:
        "Thirty days of aftercare are included, with check-ins on day 2, day 7 and day 14. Thirty days after launch we re-measure the numbers we recorded at the start. Then you can take a partnership for monitoring, fixes and monthly improvements, or not.",
    },
    {
      question: "Can you work with the tools we already have?",
      answer:
        "Usually, yes. Choosing the right fix for each problem — a better process, a tool you already have, automation, custom software or AI — is a stage of our method.",
    },
    {
      question: "What if you can't help us?",
      answer:
        "We tell you on the call, and point you somewhere more useful. That is the main reason the call is free.",
    },
    {
      question: "How do we start?",
      answer:
        "Book a free 20-minute call. We'll understand how your business runs today, find where it's losing time or money, and agree the next step if there is one.",
    },
  ] satisfies QuestionAnswer[],

  cta: {
    heading: "Still have a question?",
    body: "Ask it on the call. Twenty minutes, free, and if we can't help we'll tell you.",
    button: "Book a discovery call",
  },
} as const;
