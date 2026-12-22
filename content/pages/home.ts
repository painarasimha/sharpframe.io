import { keyFacts } from "../key-facts";

/**
 * Home (`/`), from docs/COPY.md → "Home (`/`)".
 *
 * The copy carries both a Stage 1 version and a full-site replacement for
 * several sections. The full site is live, so the replacements are used:
 *
 *   - section 5 → 5b, the seven services, in place of the three divisions
 *   - link targets → 5c: SCALE links to /approach, the secondary CTA points
 *     at /approach rather than the old /#approach anchor
 *   - 9b (Key facts) and 9c (the line for local businesses) are included
 *
 * The services list names all seven even while Fractional is held back. The
 * copy's own note says to drop that item, but the heading reads "Seven
 * services" and /services already names all seven for exactly that reason;
 * dropping it here would leave the two pages disagreeing. The item is named
 * and simply not linked. Flagged for the founder.
 */
export const home = {
  meta: {
    title: "Sharpframe | Business Systems & AI Engineering",
    description:
      "We find where your business loses time and money, then design and build the systems, automation and AI that fix it. Based in Udupi, Karnataka.",
  },

  hero: {
    label: "BUSINESS SYSTEMS & AI ENGINEERING",
    h1: "Your next stage of growth needs better systems.",
    subhead:
      "We find where your business loses time and money. Then we design and build the systems, automation and AI that fix it, and keep improving them as you grow.",
    primary: { label: "Book a discovery call", href: "/book" },
    secondary: { label: "Explore our approach", href: "/approach" },
    note: "A free 20-minute call. If we can't help, we'll tell you.",
  },

  problems: {
    label: "THE LEAKS",
    h2: "Where growing businesses leak time and money",
    intro:
      "Most businesses don't need more software. They need the work they already do to flow properly.",
    items: [
      {
        area: "REVENUE",
        title: "Enquiries slip away.",
        body: "Leads arrive on WhatsApp, calls and Instagram. Follow-ups depend on someone remembering, and some never happen.",
      },
      {
        area: "OPERATIONS",
        title: "The work runs on memory.",
        body: "Orders, bookings and job details live in chats, registers and one person's head. When that person is away, things stop.",
      },
      {
        area: "CUSTOMERS",
        title: "People wait.",
        body: "Slow replies, missed updates, and every customer handled a little differently.",
      },
      {
        area: "TECHNOLOGY",
        title: "Your tools don't talk.",
        body: "The same details are typed into WhatsApp, Excel and billing. Mistakes creep in and nobody trusts the numbers.",
      },
      {
        area: "MANAGEMENT",
        title: "You can't see what's happening.",
        body: "No live view of the business, so reports are built by hand at month end, if at all.",
      },
    ],
  },

  philosophy: {
    line: "Fit the system to the people. Then add AI.",
    sub: "We start with how your team actually works, not with a tool to sell you.",
  },

  scale: {
    label: "OUR APPROACH",
    h2: "One method, from diagnosis to growth",
    intro:
      "Every engagement follows SCALE, so you always know what happens next and why.",
    rows: [
      {
        step: "S",
        name: "Study the business",
        line: "We talk to owners and staff, watch the real work, and list every tool and spreadsheet.",
        get: "A clear picture of how work flows today",
      },
      {
        step: "C",
        name: "Calculate the leaks",
        line: "We put a value on each problem, using your own numbers.",
        get: "A ranked list of what's costing you most",
      },
      {
        step: "A",
        name: "Architect the systems",
        line: "We choose the right fix for each problem: a better process, a tool you already have, automation, custom software or AI.",
        get: "A blueprint and a roadmap",
      },
      {
        step: "L",
        name: "Launch the infrastructure",
        line: "We build, connect, test with your real users, train your team and hand over.",
        get: "Systems your team uses every day",
      },
      {
        step: "E",
        name: "Evolve and scale",
        line: "We measure, improve every month and plan the next stage.",
        get: "Systems that keep up as you grow",
      },
    ],
    link: { label: "Read how we work", href: "/approach" },
  },

  services: {
    label: "WHAT WE DO",
    h2: "Seven services, one journey",
    intro:
      "Each service is one step of our method. Most clients start with a free call and then a Pilot or an audit. You never have to buy the whole journey at once.",
    items: [
      {
        name: "Pilot.",
        body: "One painful workflow fixed in 2 to 6 weeks, on your real data, measured before and after.",
        href: "/services/pilot",
      },
      {
        name: "Systems Audit & Blueprint.",
        body: "Your business scored on eight dimensions, every leak valued in your own numbers, and a costed roadmap.",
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
        body: "Monitoring, fixes, monthly improvements and reviews.",
        href: "/services/partnerships",
      },
      {
        name: "Fractional Systems & AI Leadership.",
        body: "A part-time head of systems.",
        href: "/services/fractional",
      },
    ],
    link: { label: "See all services", href: "/services" },
  },

  proof: {
    label: "OUR WORK",
    h2: "From WhatsApp groups to one system",
    caseStudy: {
      tag: "RENTAL & FLEET · COASTAL KARNATAKA",
      title:
        "A rental business with 200–250 cars and bikes, run from WhatsApp and Excel",
      beforeHeading: "Before",
      before: [
        "Every rental posted in WhatsApp groups with photos of the odometer, fuel meter and damage",
        "Staff searched chats by vehicle number to find anything",
        "Availability, maintenance and advance bookings kept in Excel",
        "Wrong registration numbers and readings; photos lost when phones ran out of storage",
      ],
      afterHeading: "After",
      after: [
        "One web and mobile platform for all daily operations",
        "Fewer data-entry mistakes and no lost photos",
        "Structured records the owner can actually use",
        "Almost every feature used daily",
      ],
      screenshots: {
        label: "2–3 blurred screenshots",
        alt: "Rental operations platform built by Sharpframe (client data blurred)",
      },
      href: "/work/rental-operations-platform",
    },
    alsoBuilt: {
      label: "ALSO BUILT",
      items: [
        "Billing software for a kids' store in Udupi",
        "An online store for a boutique in Manipal",
        "A website for a private hospital",
        "A website for a general trading company",
      ],
      link: { label: "See all our work", href: "/work" },
    },
  },

  lesson: {
    label: "WHAT WE LEARNED",
    h2: "The owner isn't always the user",
    body: "On our rental project, the owner described one way of working. His staff worked differently. The handover ran late until we sat with every user and reshaped the app around each of them. Since then, every Sharpframe project starts by watching the real work, not just hearing about it.",
  },

  promise: {
    h2: "How we work",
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

  founder: {
    photo: {
      label: "founder photo",
      alt: "Narasimha Pai, founder of Sharpframe",
    },
    nameLine: "Narasimha Pai, Founder",
    body: "As a partner in a web agency, I kept seeing the gap between what clients asked for and what actually got built. Sharpframe exists to close that gap: understand the business first, then build. I lead every engagement personally.",
    credential: "B.Tech in AI and Data Science · Udupi, Karnataka",
  },

  /** Section 9b: the same words as /about, read from one source. */
  keyFacts: { heading: "Key facts", ...keyFacts },

  local: {
    line: "Running a shop, clinic or workshop in Udupi, Manipal or Mangalore? Sharpframe Launch is sized for you.",
    link: { label: "Sharpframe Launch", href: "/local" },
  },

  cta: {
    h2: "Find out where your business is leaking.",
    body: "Book a free 20-minute call. We'll understand how you work today and tell you honestly whether we can help.",
    button: "Book a discovery call",
    secondary: "Or message us on WhatsApp",
  },
} as const;
