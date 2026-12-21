# Sharpframe website: SEO, AEO and GEO checklist

What has been done, how to re-check it each month, and the validation results.

This file is updated by each SEO pull request. Sections for work that has not
started say so, rather than being left out.

---

## Status

| Brief section | State | PR |
|---|---|---|
| 1. Technical SEO | Foundations done; per-page metadata lands with each page | SEO 1 |
| 2. Structured data (JSON-LD) | Not started — blocked on facts (see below) | — |
| 3. AEO: pages AI can quote | Not started — blocked on pages and copy | — |
| 4. GEO | Crawler access done; `/llms.txt` blocked on the content model (T0.3) | SEO 1 |
| 5. Measurement | Not started — needs production and the founder's accounts | — |

---

## 1. Technical SEO

### Done

- **One preferred origin.** Every absolute URL — canonicals, sitemap, robots,
  Open Graph — comes from `NEXT_PUBLIC_SITE_URL` through `src/lib/seo.ts`. A
  production build with the variable unset fails with a named error, so the
  site cannot ship pointing at the wrong domain. This removes the pre-redesign
  bug where all of them pointed at `sharpframe.com`, a different company.
- **Trailing slashes.** `next.config.ts` sets `trailingSlash: true`, so
  `/book` is a 308 to `/book/`. `absoluteUrl()` adds the slash, and every
  canonical and `<loc>` now resolves in one hop. The share image is served from
  `/og.png` — a path with a file extension, which the redirect skips — for the
  same reason.
- **`lang="en-IN"`** on `<html>`.
- **Server-rendered HTML.** Verified with `curl`, not a browser: the home
  page's `h1` and body copy are in the HTML with JavaScript off. An e2e test
  (`e2e/seo.spec.ts`) loads the site with `javaScriptEnabled: false` and fails
  if the `h1` disappears.
- **`sitemap.xml`** with a written-down `lastModified` per route. Not
  `new Date()`, which stamps every page with the deploy date, and not `git log`,
  which gives one date for everything in Vercel's shallow clone. Each page task
  updates its own date when it changes that page's words.
- **`robots.txt`** with an explicit answer-engine allow list (see section 4).
- **Open Graph and Twitter card** tags on every route, with a generated
  1200×630 card.
- **Verification tags** for Google Search Console (`GOOGLE_SITE_VERIFICATION`)
  and Bing Webmaster Tools (`BING_SITE_VERIFICATION`), both optional.

### Not done yet, and why

- **Unique title and description per page.** `docs/COPY.md` carries them only
  for Home and Book a call; Privacy and 404 have none, and drafts are waiting
  for approval in `docs/COPY-SEO-DRAFT.md`. The strings land with each page's
  own task (T1.2, T1.3, T1.6, T1.9) rather than being written onto the
  pre-redesign pages, which T1.9 replaces with 301s.
- **Per-page share images.** The card is currently site-wide. A per-page
  variant needs the page titles, so it rides with T1.7.
- **301 redirects from the old URLs.** T1.9. Blocked on the old URL list
  (PLAN.md input #2).
- **Heading order and alt text on every page.** The pages that will carry them
  are not built. Alt text for the two images COPY.md names is already written
  there.

### Lighthouse, run locally against `npm run build && npm run start`

Measured on 21 December 2026 on the **pre-redesign** home page, so these are a
baseline to beat, not the redesign's scores. Lab numbers on a developer
machine; the brief's ≥ 95 target is judged on the real site after launch.

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Desktop | 99 | 96 | 96 | 100 |
| Mobile | *not obtained* | 96 | 96 | 100 |

Mobile Performance did not compute: Lighthouse 12's trace engine failed to
derive LCP and Total Blocking Time against the bundled Chrome for Testing
build, and reported 0 with no metric behind it. It is reported here as unknown
rather than as a score. First Contentful Paint 0.9 s, Speed Index 0.9 s and
Cumulative Layout Shift 0 did compute on mobile.

Two audits fail on both, and both are pre-redesign problems that T1.2 clears:

- `color-contrast` — old components against the new DESIGN.md tokens.
- `errors-in-console` — a browser error on the legacy home page.

---

## 4. GEO: crawler access

`robots.txt` names these agents explicitly. The `User-agent: *` rule already
allows everything not listed, so nothing here unblocks anything — the list is a
record of a decision, and the place to change it.

| Agent | Who | What it does |
|---|---|---|
| `Googlebot` | Google | Search and AI Overviews |
| `Bingbot` | Microsoft | Bing and Copilot |
| `OAI-SearchBot` | OpenAI | Indexes for ChatGPT search |
| `ChatGPT-User` | OpenAI | Fetches a page a user asks ChatGPT to open |
| `ClaudeBot` | Anthropic | Claude web features |
| `Claude-SearchBot` | Anthropic | Claude search |
| `PerplexityBot` | Perplexity | Perplexity answers |
| `Applebot` | Apple | Siri and Spotlight |
| `Google-Extended` | Google | **Not a crawler.** Permits Gemini training and grounding |
| `Applebot-Extended` | Apple | **Not a crawler.** Permits Apple model training |

The last two are opt-out tokens. Allowing them permits training use of pages
Googlebot and Applebot have already fetched; disallowing them does not remove
the site from AI Overviews or Siri.

`GPTBot` is deliberately absent from the list. It is OpenAI's training crawler
and is allowed only by the `*` rule; add or block it explicitly if that should
be a decision rather than a default.

### Not done yet

- **`/llms.txt` and `/llms-full.txt`.** The brief requires both to be generated
  from `/content` so they never go stale. The typed content model is T0.3 and
  does not exist yet, so generating them now would mean hand-writing files that
  immediately drift. They land once T0.3 and the Stage 1 pages do.

---

## Monthly re-check

Run from the repo root, against a production build:

```bash
NEXT_PUBLIC_SITE_URL=https://www.sharpframe.io npm run build && npm run start
```

1. `npm run test:e2e` — covers robots.txt, the sitemap's absolute
   trailing-slash URLs, the single canonical, the single share image,
   `lang="en-IN"`, and that the `h1` survives with JavaScript off.
2. `curl -s https://<site>/robots.txt` and `curl -s https://<site>/sitemap.xml`
   against the live site: both 200, no redirect, and the agent list unchanged.
3. Search Console → Pages: compare indexed pages against the sitemap; check
   Core Web Vitals field data, which is the number that counts, not the lab
   score above.
4. Bing Webmaster Tools → Site Explorer: same check.
5. Re-run Lighthouse mobile on Home and Book a call.
6. Check that no `lastModified` in `src/app/sitemap.ts` is older than the last
   copy change to that page.
7. Validate the JSON-LD again at `validator.schema.org` once section 2 lands.

---

## Waiting on the founder

These block the sections that have not started.

1. **Preferred host:** `www.sharpframe.io` or the apex. The live site sends the
   apex to www with a 308 and a two-year HSTS header; PLAN.md T0.5 assumes the
   reverse. CI currently builds with `https://www.sharpframe.io` as a stand-in.
2. **`sameAs` URLs** for LinkedIn, Instagram, YouTube and Substack — needed for
   `Organization` schema (section 2).
3. **Logo file** (PLAN.md input #3) — `Organization.logo` is a required
   property for a rich result.
4. **Legal business name, address, enquiry email, WhatsApp number** — needed
   for `ProfessionalService` and the footer. None may be a `[FILL IN]` string
   inside JSON-LD, where a crawler would read it.
5. **The founder's real background** — needed for `Person` schema and the About
   page. `docs/COPY.md` has none and it must not be drafted.
6. **The rental case study's real publish date** — needed for `Article` schema.
7. **Old URL list** from Search Console — needed for the 301 map (T1.9).
8. **Analytics provider** (PLAN.md decision #3) — needed before AI-referral
   tracking can be built.
9. **Whether sections 2–4 may touch Stage 2–4 pages.** Service pages, About,
   case studies and the FAQ are M2–M4. CLAUDE.md rule 9 says pages from later
   stages stay unbuilt until their milestone, so most of sections 2 and 3
   cannot be done inside M0/M1 without overriding that rule.
