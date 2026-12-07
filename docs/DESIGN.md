# Sharpframe website: design system

Direction: premium, minimal, engineering-led. The look of a serious consultancy with an architect's precision. Calm, warm and exact. Reference: the Sharpframe Book (Master Strategy PDF).

## Colour tokens

Define as CSS variables and map into Tailwind's theme. Use only these.

| Token | Value | Use |
|---|---|---|
| `--ink` | #1F2124 | Main text; dark sections' background |
| `--ink-deep` | #1C1E21 | Footer, final CTA band |
| `--paper` | #F7F4EE | Page background (warm off-white) |
| `--card` | #FFFFFF | Cards on paper |
| `--soft` | #5B5F66 | Secondary text |
| `--line` | #DDD7CC | Rules, card borders, grid lines |
| `--accent` | #2E6B66 | Links, focus rings, primary button, ONE highlight per section (confirm colour with founder) |
| `--accent-soft` | #E3EEEC | Accent tint backgrounds (sparingly) |
| `--on-dark` | #F7F4EE | Text on dark sections |
| `--on-dark-soft` | #A9ACB1 | Secondary text on dark sections |

Rules: no gradients; no shadows heavier than `0 1px 2px rgba(0,0,0,.04)`; text contrast must pass WCAG AA (check `--soft` on `--paper` at body size).

## Typography

- **Inter** for everything; **JetBrains Mono** only for small uppercase labels (letter-spacing 0.08em), stage numbers and sector tags.
- Scale (mobile → desktop):
  - Display (hero h1): 40 → 64px, weight 600, line-height 1.05, letter-spacing -0.02em
  - H2: 28 → 40px, 600, 1.15, -0.015em
  - H3: 20 → 22px, 600, 1.3
  - Body large: 18 → 20px, 400, 1.55
  - Body: 16 → 17px, 400, 1.6
  - Small: 14px, 1.5
  - Mono label: 12px, 500, uppercase
- Max line length: 65 characters for body text.

## Layout

- 8px spacing scale. Section padding: 72px (mobile) → 128px (desktop) vertical.
- Container: max-width 1200px; side padding 20px (mobile) → 32px (desktop).
- 12-column grid on desktop, 4 on mobile; gutters 24px.
- Signature motif: a faint architectural grid (1px `--line` at 30% opacity, 48px cells) behind the hero and the SCALE diagram only. It should feel like drafting paper, not decoration.
- Thin 1px rules between sections or within cards; corners 12px on cards, 999px on buttons.

## Components

- **Header:** wordmark left; nav right; "Book a call" primary button. Height 64px; on scroll, background becomes `--paper` with a 1px bottom rule.
- **Wordmark (if no logo file):** "Sharpframe" in Inter 600, -0.02em; a small square accent mark (8×8px, `--accent`) before it.
- **Buttons:** primary = `--accent` bg, white text; secondary = transparent with 1px `--ink` border; text = underlined link with an arrow →. Height 48px; visible focus ring 2px `--accent` offset 2px.
- **MonoLabel:** e.g. `01 · STUDY`, `RENTAL & FLEET · COASTAL KARNATAKA`.
- **Problem card:** white card, 1px `--line` border, mono label (e.g. `REVENUE`), h3, two-line body. 1 column mobile, 2 tablet, 3+2 desktop.
- **SCALE diagram:** five nodes on one horizontal line (desktop), connected by a 1px `--ink` line; each node = a small circle, letter in mono (S, C, A, L, E), name, one line, and the deliverable in `--soft`. Mobile: vertical line on the left with the same nodes. Pure SVG/CSS, no images.
- **Division card:** three columns; mono label (`ADVISORY`), h3 (the promise line), a list of offers, text link "How it works →" (Stage 1: links to `/book`; from Stage 2/3: links to the division page).
- **Case-study card:** split layout: left = sector label, title, Before list and After list; right = blurred screenshot(s) in a device frame drawn with 1px lines (no glossy mockups).
- **Promise strip:** four short items with mono numbers, separated by 1px rules.
- **Dark band:** `--ink` background, `--on-dark` text; used for the philosophy line and the final CTA only.
- **Placeholder:** amber dashed box with the `[FILL IN: …]` text (development only; the truth guard blocks production).

## Imagery

- Real screenshots of our work, client data blurred.
- Founder photo: natural light, on site at a client business or at a desk, not a studio headshot with a fake background. Displayed in black and white or slightly desaturated to sit inside the palette.
- Diagrams drawn as SVG line work (1–1.25px strokes, `--ink` and `--accent`).
- **Never:** robots, neon, glowing brains, circuit boards, abstract 3D blobs, gradient meshes, stock photos of people at screens, emoji.

## Motion

- Minimal: fade-and-rise 8px on section entry (200ms, ease-out), once per element. The SCALE line draws left to right once when it scrolls into view (600ms).
- Respect `prefers-reduced-motion` (no motion at all).
- No parallax, no auto-playing carousels, no scroll-jacking.

## Responsiveness checklist

Check every page at 375, 414, 768, 1024 and 1280 px. On mobile: the h1 must not exceed 4 lines; the primary CTA must sit above the fold; tap targets ≥ 44px; no horizontal scroll.
