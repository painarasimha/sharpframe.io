import { ImageResponse } from "next/og";

import { approach } from "@content/pages/approach";
import { faq } from "@content/pages/faq";
import { local } from "@content/pages/local";
import { publishedServicePages } from "@content/pages/services";
import { services } from "@content/pages/services/overview";
import { about } from "@content/pages/about";

/**
 * One share card per page (the SEO brief, section 1: "OG per page").
 *
 * The route segment carries the `.png` itself, so the path has a file
 * extension and `trailingSlash: true` does not 308 it — the same reason
 * `/og.png` is a route rather than a file-convention image.
 *
 * Every card shows the page's own h1, from docs/COPY.md. Nothing is written
 * for the image.
 */

export const dynamic = "force-static";
export const dynamicParams = false;

const size = { width: 1200, height: 630 };

const paper = "#f7f4ee";
const ink = "#1f2124";
const soft = "#5b5f66";
const accent = "#2e6b66";

/** Each card's eyebrow and heading, taken from the page it belongs to. */
function cards(): Record<string, { label: string; heading: string }> {
  const entries: Record<string, { label: string; heading: string }> = {
    "approach.png": { label: approach.label, heading: approach.h1 },
    "services.png": { label: services.label, heading: services.h1 },
    "about.png": { label: about.label, heading: about.h1 },
    "faq.png": { label: faq.label, heading: faq.h1 },
    "local.png": { label: local.label, heading: local.h1 },
  };

  for (const page of publishedServicePages()) {
    entries[`services-${page.slug}.png`] = {
      label: page.label,
      heading: page.h1,
    };
  }

  return entries;
}

export function generateStaticParams() {
  return Object.keys(cards()).map((image) => ({ image }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ image: string }> },
) {
  const { image } = await params;
  const card = cards()[image];

  if (!card) return new Response("Not found", { status: 404 });

  // A long h1 needs smaller type to stay on the card without clipping.
  const fontSize = card.heading.length > 44 ? 56 : 68;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: paper,
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 20, height: 20, background: accent }} />
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: ink,
          }}
        >
          Sharpframe
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 24, letterSpacing: "0.08em", color: soft }}>
          {card.label}
        </div>
        <div
          style={{
            fontSize,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: ink,
            maxWidth: 980,
          }}
        >
          {card.heading}
        </div>
        <div style={{ width: 96, height: 3, background: accent }} />
      </div>
    </div>,
    size,
  );
}
