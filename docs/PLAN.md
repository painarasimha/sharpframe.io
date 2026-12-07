# Sharpframe website: Phase 1 dev plan (December 2026 to March 2027)

The website is built in four stages, matching the Master Strategy and SOP 8.7 of the Operating Manual. Each stage goes live only when its offers and proof are real.

| Milestone | Pages and work | Live by |
|---|---|---|
| **M0 Foundation** | Repo, design system, layout, content model, truth guard, deploys | 5 Dec 2026 |
| **M1 Stage 1** | Home, Book a call, Privacy, 404; enquiry form; booking; analytics; SEO basics | 15 Dec 2026 |
| **M2 Stage 2** | Consulting, Case studies (index and detail), About | 20 Jan 2027 |
| **M3 Stage 3** | Engineering, Partnerships, For local businesses (Launch) | 20 Feb 2027 |
| **M4 Stage 4** | Industries (only verticals with published case studies), FAQ | 20 Mar 2027 |

Stage 1 is the priority. M2 to M4 are planned here so the foundation is built right, but **do not start them until the founder says so.**

---

## Before M0: inputs the founder must provide

| # | Input | Needed for | Status |
|---|---|---|---|
| 1 | Domain name and access to its DNS | Deploy (M0) | [FILL IN] |
| 2 | Is there an existing site/repo to replace? Where is it hosted? | Redirects (M1) | [FILL IN] |
| 3 | Wordmark/logo files (SVG preferred) | Header, OG image (M0) | [FILL IN]; if none, use the text wordmark in DESIGN.md |
| 4 | Accent colour confirmed (default: deep teal #2E6B66) | Design tokens (M0) | [FILL IN] |
| 5 | Cal.com account and the 20-minute "Discovery call" event link | Book page (M1) | [FILL IN] |
| 6 | Business email that receives enquiries | Form (M1) | [FILL IN] |
| 7 | WhatsApp Business number | Book page, footer (M1) | [FILL IN] |
| 8 | LinkedIn and Instagram URLs | Footer (M1) | [FILL IN] |
| 9 | Founder photo (natural, not stock; on site or at a desk) | Home founder note (M1) | [FILL IN] |
| 10 | 2–3 blurred screenshots of the rental platform | Home proof section (M1) | [FILL IN] |
| 11 | Legal business name and address for the footer and privacy notice | Footer, Privacy (M1) | [FILL IN] |
| 12 | Approval of `docs/COPY.md` Stage 1 copy | M1 | [FILL IN] |

---

## M0 Foundation (by 5 Dec)

**T0.1 Project setup.** Next.js (App Router) + TypeScript strict + Tailwind + ESLint/Prettier + Playwright. Scripts: `dev`, `build`, `lint`, `typecheck`, `test:e2e`. `.env.example` with every variable below.
*Accept:* clean `npm run build`; CI (GitHub Actions) runs lint, typecheck, build and e2e on every PR.

**T0.2 Design system.** Tokens, fonts and base components exactly as in `docs/DESIGN.md`: Section, Container, MonoLabel, Button (primary, secondary, text), Card, Rule, Grid background, Header, Footer, MobileNav, Placeholder (amber box).
*Accept:* a hidden `/styleguide` route (dev only, excluded from production and sitemap) shows every component in light layout at 375 and 1280 px.

**T0.3 Content model.** `content/site.ts` (nav, contacts, flags), one TS file per page exporting typed copy objects, MDX loader for case studies with a Zod-validated frontmatter schema:

```ts
// content/case-studies/<slug>.mdx frontmatter
title: string                 // "Moving a 200-vehicle rental business off WhatsApp"
sector: 'rental-fleet' | 'healthcare' | 'trading-distribution' | 'retail' | 'other'
location: string              // "Coastal Karnataka"
clientLabel: string           // "A rental business in coastal Karnataka"
permissionToName: boolean     // false by default
clientName?: string           // used only if permissionToName is true
status: 'draft' | 'published'
summary: string
services: ('advisory' | 'engineering' | 'partnership' | 'launch')[]
metrics: { label: string; before?: string; after?: string; verified: boolean }[]
screenshots: { src: string; alt: string; blurred: boolean }[]
publishedAt?: string          // ISO date
```
Body sections, in order: Context, Problem, Impact, Solution, Implementation, Results.
*Accept:* invalid frontmatter fails the build with a clear message.

**T0.4 Truth guard.** A build-time check (`lib/truth-guard.ts`, run in `prebuild`):
- fails the production build if any rendered copy contains `[FILL IN`
- fails if a published case study has `permissionToName: false` and a `clientName`
- fails if any screenshot has `blurred: false`
- metrics with `verified: false` are filtered out before rendering (never displayed)
- fails if a price string (₹ or $ followed by a digit) appears outside `/local`
*Accept:* unit tests cover each rule.

**T0.5 Deploy.** Vercel project; preview deploy per PR; production on the domain with HTTPS; `www` redirects to the apex domain (or the reverse, as the founder prefers).
*Accept:* the preview URL is posted on each PR.

---

## M1 Stage 1: Home and Book a call (by 15 Dec)

**T1.1 Header and footer.** Header: wordmark, nav (Stage 1: "Our approach" → `/#approach`; "Book a call" button → `/book`). Sticky, compact on scroll; mobile menu. Footer: tagline, contacts (email, WhatsApp, LinkedIn, Instagram), "Based in Udupi, Karnataka", legal name, Privacy link, © year.
*Accept:* keyboard navigable; the mobile menu traps focus and closes on Escape.

**T1.2 Home page.** Sections in this order, copy from `docs/COPY.md` → Home:
1. Hero (mono label, h1, subhead, primary and secondary CTA, promise strip)
2. Problems: "Where growing businesses leak time and money" (5 cards)
3. Philosophy band (dark): "Fit the system to the people. Then add AI."
4. SCALE (`id="approach"`): 5 steps as a horizontal line diagram on desktop, a vertical timeline on mobile; each step has its name, one line and its deliverable
5. Divisions: Advisory, Engineering, Partnerships (3 cards with what's included; no prices)
6. Proof: the rental case study card (sector, location, before/after lists, blurred screenshots), plus "Other work" list
7. Why we start with consulting (the founder's lesson, short)
8. How we work: the four promises
9. Founder note (photo, name, two lines)
10. Final CTA band (dark)
*Accept:* matches DESIGN.md; primary CTA above the fold at 375 px; Lighthouse mobile ≥ 90.

**T1.3 Book a call page (`/book`).** H1, intro, "What happens on the call" (3 steps), Cal.com inline embed (lazy-loaded on scroll into view or on click, so it doesn't slow the page), then "Prefer to write?" enquiry form, then WhatsApp button.
*Accept:* the embed loads on mobile; a fallback link opens Cal.com in a new tab if the embed fails.

**T1.4 Enquiry form.** Fields (labels from COPY.md):
- Name* · Business name* · City* · WhatsApp number* · Email · Team size* (select: 1–4, 5–30, 31–100, 100+) · Industry (select: Rental, fleet or transport / Healthcare / Trading or distribution / Retail / Other) · "What's slowing your business down?"* (textarea, 20–1000 chars) · How did you hear about us? (select) · Consent checkbox* ("You can contact me on WhatsApp or email about my enquiry.")
- Hidden: honeypot, Turnstile token, page URL, UTM params (source, medium, campaign) from the landing URL, kept in sessionStorage
- Server action: validate with Zod → verify Turnstile → send email via Resend to `ENQUIRY_TO_EMAIL` → POST JSON to `ENQUIRY_WEBHOOK_URL` (n8n creates the CRM record at pipeline stage "1. New prospect" with source "Website", and posts in Slack #sales) → show the success state
- Success message from COPY.md. On any failure: show the WhatsApp fallback and log the error (no data lost: if the webhook fails but the email succeeds, still succeed)
*Accept:* e2e test submits the form against a mocked webhook; rate limit of 5 submissions per IP per hour.

**T1.5 WhatsApp.** "Message us on WhatsApp" button: `https://wa.me/<number>?text=<prefilled text from COPY.md>`. No floating chat widget.

**T1.6 Privacy notice (`/privacy`).** Plain-language notice from COPY.md (what we collect through the form, why, where it's stored, how to ask for deletion, contact). The founder should have it checked against India's Digital Personal Data Protection Act requirements before launch.

**T1.7 SEO basics.** Per-page title and description from COPY.md; canonical URLs; `sitemap.ts` and `robots.ts`; generated Open Graph image (wordmark + page title on off-white, 1200×630); JSON-LD `Organization` (name, url, logo, sameAs socials) and `ProfessionalService` (address, areaServed). Google Search Console verification via env.

**T1.8 Analytics events.** Events: `cta_book_click` (with location: hero, nav, final, etc.), `secondary_cta_click`, `booking_embed_open`, `booking_completed` (Cal.com embed event), `enquiry_submit_success`, `enquiry_submit_error`, `whatsapp_click`, `outbound_social_click`. No cookies that need a banner (use a cookieless analytics tool).

**T1.9 404 page and redirects.** Friendly 404 with links to Home and Book a call. 301 redirects from any old URLs the founder lists (input #2).

**T1.10 Launch checklist (SOP 8.7).** Real test enquiry and test booking reach the email, CRM and Slack; PageSpeed Insights mobile has no red scores; all links work; OG preview checked on WhatsApp and LinkedIn; analytics recording; Search Console sitemap submitted; a change-log entry added to `CHANGELOG.md`.

---

## M2 Stage 2 (by 20 Jan): Consulting, Case studies, About

- **`/consulting`:** the Advisory division. Opportunity Assessment and Business Systems Audit & Blueprint: who it's for, what we do (SCALE: Study, Calculate, Architect), the 8-dimension scorecard (as a diagram), deliverables, timeline, "what you walk away with". No prices. CTA: Book a discovery call.
- **`/work`:** case-study grid with sector filter; only `status: published`. **`/work/[slug]`:** case-study template (Context, Problem, Impact, Solution, Implementation, Results; metrics only if verified).
- **`/about`:** the story (why Sharpframe starts with consulting), the philosophy list, SCALE summary, founder section, "What we are not".
- Nav gains: Consulting, Work, About.
- Optional, if the founder approves: Business Systems Scorecard lead magnet (an 8-question self-assessment that emails a summary and creates a CRM lead). Separate task; spec it first.

## M3 Stage 3 (by 20 Feb): Engineering, Partnerships, For local businesses

- **`/engineering`:** Pilot, workflow and automation systems, business intelligence, custom business applications; engineering standards (as a checklist); preferred stack.
- **`/partnerships`:** Foundation, Growth and Enterprise partner tiers: what's included, response times, the monthly review. No prices.
- **`/local`:** Sharpframe Launch for owner-run businesses in Udupi, Manipal and Mangalore: Get Online, Bookings & Orders, Run Your Business, Care plans. Prices only if `showPrices: true`. Not in the main nav; linked from the footer and from Home ("Running a local business?").

## M4 Stage 4 (by 20 Mar): Industries and FAQ

- **`/industries/[slug]`:** generated **only** for sectors with at least one published case study (the truth guard enforces this). Each: common leaks in that industry, what we build, the case studies.
- **`/faq`:** questions from real sales calls (the founder supplies them). Uses FAQ JSON-LD.
- International readiness check (for US/UK outreach from March): currency-neutral copy on main pages, a remote-audit line on `/consulting`, time-zone note on `/book`.

---

## Environment variables (`.env.example`)

```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_BOOKING_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
RESEND_API_KEY=
ENQUIRY_TO_EMAIL=
ENQUIRY_FROM_EMAIL=
ENQUIRY_WEBHOOK_URL=
ENQUIRY_WEBHOOK_SECRET=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible   # or vercel
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
GOOGLE_SITE_VERIFICATION=
```

## How to run Claude Code on this plan

Put `CLAUDE.md` in the repo root and the `docs/` folder beside it. Then give Claude Code one prompt per step and review each pull request before the next:

1. "Read CLAUDE.md and docs/PLAN.md, DESIGN.md and COPY.md. List anything unclear or missing before we start. Don't write code yet."
2. "Do M0, task T0.1 only. Open a PR and stop."
3. Then T0.2, T0.3, T0.4, T0.5, one at a time, the same way.
4. "Do M1, task T1.1 only…" and so on through T1.10.
5. After T1.10: run the launch checklist together; then point the domain to production.

Review each PR on the preview link, on your phone first. Approve, or reply with changes in plain words.

## Decisions for the founder

1. **Accent colour:** keep deep teal (#2E6B66, from the Sharpframe Book) or choose another one restrained colour?
2. **Booking tool:** Cal.com (recommended: free tier, clean embed) or Google Calendar appointment booking?
3. **Analytics:** Plausible (paid, simplest, no cookies) or Vercel Web Analytics?
4. **Launch prices on `/local` (Stage 3):** show "from" prices, or keep "Ask for a quote"?
5. **Domain and old site:** which domain, and are there old pages that need redirects?
