import { approach } from "./approach";

/**
 * `/about` — docs/COPY.md § About.
 *
 * Two blocks are deliberately not re-typed here: the Key facts come from
 * content/key-facts.ts and the eight beliefs and "what we are not" from
 * `/approach`. The copy says they must read identically wherever they appear,
 * and the only way to guarantee that is to have one source.
 */

export const about = {
  meta: {
    title: "About Sharpframe",
    description:
      "A business systems and AI engineering firm in Udupi, Karnataka, founded by Narasimha Pai. Why we start with the business, not the technology.",
  },

  label: "ABOUT",
  h1: "A business systems and AI engineering firm, built from India",
  plainAnswer:
    "Sharpframe helps growing businesses find what is stopping them from scaling, redesign how the work flows, and build the systems that remove those limits. We are based in Udupi, Karnataka. We take on work across India and the UAE, and remotely in the United States and the United Kingdom.",

  keyFacts: { heading: "The short version" },

  mission: {
    heading: "What we're building",
    items: [
      {
        label: "Vision",
        body: "To become a globally recognised business systems and AI engineering firm built from India: the strategic technology partner businesses depend on as they grow, not a software vendor.",
      },
      {
        label: "Category",
        body: "Business Systems & AI Engineering. We understand the business, decide what must change, design it, build it and keep improving it.",
      },
      {
        label: "Promise",
        body: "Find the bottlenecks. Engineer the solution. Build for what's next.",
      },
      {
        label: "Philosophy",
        body: "Fit the system to the people. Then add AI.",
      },
    ],
  },

  story: {
    heading: "Why we start with the business, not the technology",
    paragraphs: [
      "As a partner in a web agency, our founder kept seeing the same gap: what clients asked for, and what actually got built. Sharpframe exists to close that gap.",
      "The lesson arrived properly on our rental project. The owner described one way of working; his staff worked differently; the handover ran late until we sat with every user and reshaped the app around each of them. That is why every engagement now starts by watching the real work, and why we sell a Pilot or an audit before we sell a build.",
    ],
  },

  founder: {
    heading: "Who runs Sharpframe",
    photo: {
      label: "founder photo",
      alt: "Narasimha Pai, founder of Sharpframe",
    },
    nameLine: "Narasimha Pai, Founder",
    body: "Born and raised in Udupi, with a B.Tech in AI and Data Science. Previously a partner in a web agency. He leads every engagement personally.",
    credentialLine: "B.Tech in AI and Data Science · Udupi, Karnataka",
  },

  howWeWork: {
    heading: "What you can hold us to",
    promises: [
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
    also: "A written update every Thursday on every active project. A working demo every two weeks during a build. A bug fixed within two working days. If we are going to miss a date, you hear it from us before the date, not after.",
  },

  /** The same eight beliefs as `/approach`, read from one source. */
  beliefs: { heading: "What we believe", items: approach.beliefs.items },

  /** The same list as `/approach`, rendered as one line here. */
  whatWeAreNot: {
    heading: "What we are not",
    items: approach.whatWeAreNot.items,
  },

  cta: {
    heading: "Start with a conversation.",
    body: "A free 20-minute call. If we can't help, we'll tell you.",
    button: "Book a discovery call",
  },
} as const;
