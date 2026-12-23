# Launch checklist

Written 22 December 2026, at the end of Step 5.

**Nothing in DNS or production has been touched.** This file says what is
done, what is not, and exactly what to do when you decide to go live.

---

## The short version

The live site at `www.sharpframe.io` still serves the **pre-redesign** pages.
Nothing done on the `redesign-2026` branch has reached it, and nothing will
until that branch is merged into `main`.

**No DNS change is needed.** The domain already points at the right Vercel
project. Going live is a merge, not a DNS edit. Details in "How to switch"
below.

Two things block a production build today, and both are deliberate.

---

## What is done

Thirteen pages, every word from `docs/COPY.md`:

`/` · `/approach` · `/services` · `/services/pilot` · `/services/audit` ·
`/services/operations-systems` · `/services/automation-ai` ·
`/services/partnerships` · `/about` · `/faq` · `/local` · `/book` ·
`/privacy`, plus the 404.

| Check | Result |
|---|---|
| Lighthouse mobile, all 13 pages | **100 / 100 / 96 / 100** |
| Longest title | 59 chars (`/services`), limit 60 |
| Longest description | 151 chars (`/services`), limit 155 |
| One `h1` per page | yes, all 13 |
| Canonical, self-referencing, not a redirect | yes, all 13 |
| Readable with JavaScript off | yes, all 13 |
| `lang="en-IN"` | yes |
| Structured data | Organization, ProfessionalService, Person, Service, FAQPage, BreadcrumbList |
| Review / AggregateRating | **none**, asserted per page |
| Prices outside `/local` | **none**, asserted per page |
| `/llms.txt`, `/llms-full.txt` | generated from `content/` |
| `robots.txt`, `sitemap.xml` | 13 routes, answer engines allowed |
| Tests | 34 unit, 354 end-to-end |

The Best Practices 96 is a 404 on `/_vercel/insights/script.js`, which Vercel
serves only when deployed. It should be 100 in production; confirm after the
first deploy.

---

## What blocks a production build

### 1. The truth guard stops the release

Verified, not assumed: with `TRUTH_GUARD_ENFORCE=1` the build **exits 1**.

```
truth guard (rendered): 21 page(s), 19 violation(s)
Release stopped. Nothing unfinished ships (CLAUDE.md rules 1 to 4).
```

This is the guard working. It will keep stopping the release until the
placeholders below are filled.

**Four values clear most of them,** because they sit in the footer of every
page:

- [ ] Contact email
- [ ] WhatsApp number (with country code)
- [ ] Legal business name
- [ ] LinkedIn and Instagram URLs (YouTube and Substack if they exist, or say
      to remove them)

- [ ] Legal address (also used by `/privacy` and the Organization schema)

I filled those values in temporarily and rebuilt, to see what would still be
blocking afterwards rather than guess. Exactly this:

| Page | Still missing |
|---|---|
| `/` | founder photo, 2–3 blurred rental screenshots |
| `/about` | founder photo |
| `/book` | **the Cal.com embed and the enquiry form** |
| `/local` | which languages to list, or say to drop the line |
| `/privacy` | how long enquiries are kept, the last-updated date |

**The two on `/book` are unbuilt work, not missing values.** They are PLAN.md
T1.3 and T1.4, and they block the build exactly as a placeholder does. Until
they exist, `/book` cannot take a booking — which matters, because it is the
page the whole site points at.

So the four footer values are the largest single step, but they are not on
their own enough to deploy.

Also open:

- [ ] `/privacy`: the copy says the founder is to have it checked before
      launch
- [ ] Mobile menu labels: "Menu" and "Close" are my stand-ins, not approved copy

### 2. `NEXT_PUBLIC_SITE_URL` is not set in Vercel

Without it a production build throws, by design: every canonical, sitemap
entry and share-card URL would otherwise point at the wrong domain.

Set it in **Vercel → Settings → Environment Variables**, Production scope:

```
NEXT_PUBLIC_SITE_URL = https://www.sharpframe.io
```

Use `www`, not the apex: the apex 308s to `www`, so `www` is the real home.

---

## Not blocking, but decide before you switch

- [ ] **`/case-studies`, `/industries`, `/terms`** still serve pre-redesign
      copy. You chose to leave them for now. They will be live after the
      merge. `/case-studies` and `/industries` get real targets when group (c)
      lands; `/terms` has no equivalent anywhere in `docs/COPY.md` and needs
      either new copy or a decision to retire it. `/thank-you` is also still
      a pre-redesign page; it is the Cal.com redirect target and is
      `Disallow`ed in robots.txt, so it is not indexed, but it will be live.
- [ ] **Group (c)** — `/work`, the case study, `/industries` — is unbuilt. It
      needs the case study's publish date and the impact paragraph in the
      owner's words. Until then the home page shows the case study without
      linking it.
- [ ] **`/services/fractional`** is written and held back by
      `flags.showFractional`. One line publishes it when you decide the time
      is right.
- [ ] **Fractional reads inconsistently on the home page**: it is named in
      the services list but left out of the Key facts block on the same page.
      `docs/COPY.md` says to drop it from both, but the heading says "Seven
      services" and `/services` names all seven. Your call which way to make
      it agree.
- [ ] **`showPrices`** is false, so `/local` shows "Ask for a quote". Tested
      both ways: flipped on, the three prices appear on `/local` and nowhere
      else.
- [ ] **`docs/COPY-SEO-DRAFT.md`** holds three lines I drafted for
      `/llms.txt` and never published. Approve or delete.
- [ ] **Cal.com booking link** (`NEXT_PUBLIC_BOOKING_URL`) — `/book` shows a
      placeholder where the embed goes (PLAN.md T1.3).
- [ ] **Enquiry form** — Resend key and from-address, the n8n webhook URL and
      secret, Turnstile keys (T1.4).
- [ ] **Search Console / Bing verification** tokens. Both render correctly
      when `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` are set;
      confirmed.
- [ ] **Vercel Web Analytics must be switched on** in the project, or no
      event arrives and `/_vercel/insights/script.js` keeps 404ing. Check
      whether the plan covers custom events — `cta_book_click`,
      `whatsapp_click` and `ai_referral` are custom events, not page views.
- [ ] **Old URL list from Search Console**, so the 301s cover what people
      actually land on. Only `/blueprint` → `/services/audit/` exists today.

---

## How to switch, when you are ready

The domain needs **no change**. Confirmed today:

| | |
|---|---|
| `sharpframe.io` (apex) | `216.198.79.1` → 308 to `https://www.sharpframe.io` |
| `www.sharpframe.io` | Vercel, HTTP 200, `server: Vercel` |
| HSTS | `max-age=63072000` (2 years) |
| Vercel production branch | `main` — checked against the deployments API: the current production deployment is `f4a105fa`, which is `origin/main`, deployed 27 Oct 2026 |

So the site goes live when `redesign-2026` is merged into `main`. In order:

1. **Set `NEXT_PUBLIC_SITE_URL`** in Vercel (above). Do this first — without
   it the build fails and nothing deploys.
2. **Fill the placeholders.** While any remain, the production build stops
   itself. That is the intended behaviour, not a fault to work around.
3. **Prove the production build passes, locally.** A Vercel *preview* is not
   a production build: previews run with `VERCEL_ENV=preview`, where the
   truth guard only reports. A preview can go green and the production build
   still fail after the merge. Run this and require exit 0:

   ```bash
   TRUTH_GUARD_ENFORCE=1 NEXT_PUBLIC_SITE_URL=https://www.sharpframe.io npm run build
   ```

4. **Open a pull request from `redesign-2026` into `main`** and read its
   preview. Do not push to `main` directly. Check the footer contacts,
   `/privacy` and the booking page in particular.
5. **Merge.** Vercel deploys `main` to `www.sharpframe.io` within a few
   minutes.
6. **Straight after:**
   - Load `https://www.sharpframe.io/` and confirm the new home page.
   - Check `https://www.sharpframe.io/sitemap.xml` lists 13 URLs.
   - Check `https://www.sharpframe.io/llms.txt` loads.
   - Confirm `https://sharpframe.io/` still 308s to `www`.
   - Submit the sitemap in Search Console.
   - Re-run Lighthouse against the live site; Best Practices should be 100.

**The two-year HSTS matters.** Browsers that have visited before will refuse
plain HTTP for `sharpframe.io` for two years. That is fine while the site
stays on HTTPS at the same host, and it is a reason not to move the domain
anywhere that cannot serve HTTPS.

### If something is wrong after the merge

Vercel keeps every previous deployment. In the Vercel dashboard, open
**Deployments**, find the last good one and choose **Promote to Production**.
That is faster and safer than reverting the merge, and it needs no DNS change.

---

## T1.10, item by item

The checklist PLAN.md asks for, reported honestly.

| T1.10 item | State |
|---|---|
| Real test enquiry reaches email, CRM and Slack | **Open.** The form is not built (T1.4) and none of Resend, the n8n webhook or Slack is configured. |
| Real test booking | **Open.** The Cal.com embed is not built (T1.3). |
| PageSpeed Insights mobile, no red scores | **Pass locally**, 13/13 pages at 100 / 100 / 96 / 100. Re-run against the live site after deploy; the 96 should become 100. |
| All links work | **Pass.** Every internal link on every page returns 200, asserted in the test suite. Links to unbuilt pages are dropped rather than rendered. |
| OG preview checked on WhatsApp and LinkedIn | **Open.** Needs the live URL; cannot be checked before the domain serves the new site. Each page has its own card and they render correctly locally. |
| Analytics recording | **Partly.** The events fire and are asserted in tests, but nothing can be confirmed as *recorded* until Web Analytics is switched on in Vercel and the site is live. |
| Search Console sitemap submitted | **Open.** Step 6 of "How to switch". |
| `CHANGELOG.md` entry | **Open.** No `CHANGELOG.md` exists in the repository yet. |

## Analytics events (T1.8)

| Event | State |
|---|---|
| `cta_book_click` (with location) | fires, hero and final |
| `secondary_cta_click` | fires, hero |
| `whatsapp_click` | wired on `/`, `/book`, `/local`; fires once the number is filled |
| `booking_completed` | wired to the Cal.com embed, which is not built |
| `booking_embed_open` | **not wired** — needs T1.3 |
| `enquiry_submit_success` / `enquiry_submit_error` | **not wired** — needs T1.4 |
| `outbound_social_click` | **not wired** — the footer social links are placeholders |
| `ai_referral` (added in Step 4) | fires for ChatGPT, Perplexity, Gemini, Copilot and Claude |
