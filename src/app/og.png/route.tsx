import { ImageResponse } from "next/og";

/**
 * The site-wide share card, generated at build time (docs/PLAN.md T1.7:
 * "wordmark + page title on off-white, 1200×630").
 *
 * Every word on it is from docs/COPY.md → Global: the site name, the footer
 * tagline and the location line. Nothing here is written for the image.
 *
 * Colours are the docs/DESIGN.md tokens, repeated as literals because
 * ImageResponse renders outside the page and so sees no CSS variables.
 */
/** Rendered once at build time; the card has no per-request content. */
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

const paper = "#f7f4ee";
const ink = "#1f2124";
const soft = "#5b5f66";
const accent = "#2e6b66";

export function GET() {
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
      {/* Wordmark: 8×8 accent square, then the name (DESIGN.md line 48). */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 20, height: 20, background: accent }} />
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: ink,
          }}
        >
          Sharpframe
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: ink,
            maxWidth: 900,
          }}
        >
          Find the bottlenecks. Engineer the solution. Build for what&apos;s
          next.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 2, background: accent }} />
          <div style={{ fontSize: 28, color: soft }}>
            Based in Udupi, Karnataka.
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
