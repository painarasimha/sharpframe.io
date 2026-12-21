# Sharpframe website: SEO copy drafts

**Status: DRAFT. Nothing in this file is on the site.**

`docs/COPY.md` is the source of truth for every visible word (CLAUDE.md rule 1).
Where the SEO work needs text that COPY.md does not contain, the draft is
written here and waits for the founder's approval. Approved text is moved into
`docs/COPY.md` and only then copied into `/content`.

Every draft below is assembled from facts already in `docs/COPY.md` or
`CLAUDE.md`. No new claim, number, client or result is introduced.

---

## 1. Page titles and meta descriptions

`docs/COPY.md` gives a meta title and description for Home and for Book a call.
Privacy and the 404 page have none, so Next.js would fall back to the Home
title on both — two pages sharing one title, which the brief rules out.

### Privacy (`/privacy`)

| Field | Draft | Length |
|---|---|---|
| Meta title | `Privacy notice \| Sharpframe` | 27 |
| Meta description | `What Sharpframe collects through this website, why we collect it, where it is kept and how to have it removed.` | 109 |

*Source: the section headings of the Privacy notice in COPY.md ("What we
collect", "Why", "Where it's kept", "Your choices").*

### 404

| Field | Draft | Length |
|---|---|---|
| Meta title | `Page not found \| Sharpframe` | 27 |
| Meta description | `This page doesn't exist. It may have moved. Try the home page, or book a call and tell us what you were looking for.` | 115 |

*Source: the 404 H1 and body in COPY.md, verbatim.*

### For reference: the two titles COPY.md already approves

| Page | Title | Length | Description length |
|---|---|---|---|
| Home | `Sharpframe \| Business Systems & AI Engineering` | 46 | 142 |
| Book a call | `Book a discovery call \| Sharpframe` | 33 | 101 |

Both are inside the brief's limits (title < 60, description < 155). Both already
end in "| Sharpframe", so the pages must set them with `title: { absolute: … }`
rather than letting the root layout's `%s | Sharpframe` template append the
brand a second time.

---

## 2. Open Graph share image

The generated card at `src/app/opengraph-image.tsx` shows only:

- the wordmark **Sharpframe** (COPY.md → Global, *Site name*)
- **Find the bottlenecks. Engineer the solution. Build for what's next.**
  (COPY.md → Global, *Tagline*)
- **Based in Udupi, Karnataka.** (COPY.md → Global, *Location line*)

Nothing drafted; listed here so the wording is reviewed with the rest.

---

## 3. Key facts block — *not yet drafted*

Section 3 of the brief asks for a short "Key facts" block on Home and About,
worded identically in both places and in the structured data.

It is not drafted yet, because the About page is Stage 2 (M2) and its copy is
not written. Drafting it now would mean inventing the founder's background,
which rule 1 forbids. This section is filled in when the founder supplies
input #9 and the M2 copy.

---

## 4. FAQ questions — *not yet drafted*

Section 3 of the brief asks for 8–12 drafted FAQ questions, using only facts
from `docs/COPY.md`.

`docs/PLAN.md` M4 says the FAQ page uses "questions from real sales calls (the
founder supplies them)". Writing plausible-sounding questions and answers from
the marketing copy would produce exactly the invented content rule 1 forbids —
an answer to "How long does an audit take?" needs a real number that COPY.md
does not contain.

So this section stays empty until the founder either supplies the questions, or
confirms that the answers may be built only from the facts COPY.md already
states (in which case the honest set is small — roughly: what Sharpframe does,
where it is based, what SCALE is, what happens on a discovery call, what it
costs to talk, what the three divisions cover).
