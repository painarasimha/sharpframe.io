# Sharpframe website: rules for Claude Code

Read this file first in every session. Then read `docs/PLAN.md` (what to build, in order), `docs/DESIGN.md` (how it looks) and `docs/COPY.md` (every word on the site).

## What this site is

Sharpframe is a business systems and AI engineering consultancy based in Udupi, Karnataka. Founder: Narasimha Pai.
The website has one job: make a busy business owner think "they understand my business" and **book a discovery call**.

- Category: Business Systems & AI Engineering
- Tagline: Find the bottlenecks. Engineer the solution. Build for what's next.
- Philosophy line: Fit the system to the people. Then add AI.
- Method: SCALE (Study, Calculate, Architect, Launch, Evolve)
- Divisions: Advisory, Engineering, Partnerships (+ "Sharpframe Launch" for local small businesses, on its own page only)

We should look like a **serious technology consultancy, not an AI agency.**

## Hard rules (never break these)

1. **Never write or invent copy.** Every visible word comes from `docs/COPY.md`. If copy is missing, render the placeholder `[FILL IN: …]` in a visible amber box in development and **fail the production build** (see "Truth guard" in PLAN.md). Never invent client names, numbers, testimonials, logos, team size, awards or results.
2. **Clients are anonymous** unless a case study file has `permissionToName: true`. Show sector and location only ("A rental business in coastal Karnataka").
3. **Metrics appear only if `verified: true`** in the case-study file. Unverified metrics are never rendered.
4. **No prices** on any page except `/local` (Sharpframe Launch), and only if `showPrices: true` in `content/site.ts`.
5. **Visual "never":** no robots, neon, glowing AI brains, heavy gradients, glassmorphism, stock photos of people at screens, emoji in headings, or claims that AI replaces workforces.
6. **One accent colour**, used sparingly (links, focus, one highlight per section). Everything else is charcoal, off-white and grey.
7. **Mobile first.** Most visitors come from WhatsApp and Instagram on phones.
8. **No secrets in the repo.** Use environment variables (`.env.local`, listed in `.env.example`).
9. **Build only the current milestone** in PLAN.md. Pages from later stages stay unbuilt and unlinked until their milestone.

## Stack

- Next.js (latest stable, App Router), TypeScript (strict), Tailwind CSS
- Content: TypeScript content files in `/content` for pages; MDX in `/content/case-studies` for case studies
- Fonts: Inter (all text) and JetBrains Mono (small labels only), loaded with `next/font`
- Booking: Cal.com embed (URL from env `NEXT_PUBLIC_BOOKING_URL`)
- Enquiry form: Next.js server action → email (Resend) + webhook to n8n (`ENQUIRY_WEBHOOK_URL`) → CRM and Slack
- Spam protection: honeypot field + Cloudflare Turnstile
- Analytics: privacy-friendly (Plausible or Vercel Web Analytics; set by env)
- Hosting: Vercel (preview deploy for every pull request)
- Lint/format: ESLint + Prettier. Tests: Playwright for the critical paths (booking link, form submit, nav, 404)

## Project structure

```
app/
  (site)/page.tsx               Home (Stage 1)
  (site)/book/page.tsx          Book a call (Stage 1)
  (site)/privacy/page.tsx       Privacy notice (Stage 1)
  (site)/consulting/…           Stage 2
  (site)/work/…                 Case studies, Stage 2
  (site)/about/…                Stage 2
  (site)/engineering/…          Stage 3
  (site)/partnerships/…         Stage 3
  (site)/local/…                Sharpframe Launch, Stage 3
  (site)/industries/[slug]/…    Stage 4 (only verticals with published case studies)
  (site)/faq/…                  Stage 4
  actions/enquiry.ts            Form server action
  sitemap.ts, robots.ts, opengraph-image.tsx, not-found.tsx
components/                     Section and UI components (see DESIGN.md)
content/
  site.ts                       Nav, contacts, flags (showPrices, stage)
  home.ts, book.ts, …           Page copy, copied verbatim from docs/COPY.md
  case-studies/*.mdx            One file per case study (schema in PLAN.md)
lib/                            Analytics events, content loaders, truth guard
docs/                           PLAN.md, DESIGN.md, COPY.md (source of truth)
```

## How to work

- Work milestone by milestone, task by task, as listed in PLAN.md. One branch and one pull request per task.
- Before you say a task is done: run `npm run lint`, `npm run typecheck`, `npm run build` and `npm run test:e2e`; check the page at 375px, 768px and 1280px widths; and tick the task's acceptance criteria in the PR description.
- When something in PLAN.md, DESIGN.md or COPY.md is unclear or missing, **stop and ask**. Don't guess.
- Keep components small and reusable; all copy lives in `/content`, never hard-coded in components.
- Accessibility: WCAG 2.1 AA contrast, visible focus states, keyboard navigable, alt text from COPY.md, one `h1` per page.
- Performance: Lighthouse (mobile) ≥ 90 for Performance, Accessibility, Best Practices and SEO on every page.

## Definition of done (every page)

- [ ] Copy matches `docs/COPY.md` word for word; no `[FILL IN]` left in production
- [ ] Looks right at 375 / 768 / 1280 px; no horizontal scroll
- [ ] Lighthouse mobile ≥ 90 on all four scores
- [ ] Title, meta description and Open Graph image set
- [ ] Primary CTA "Book a discovery call" visible without scrolling on mobile
- [ ] Analytics events fire (see PLAN.md)
- [ ] Playwright tests pass; preview deploy link in the PR
