import { cn } from "@/lib/utils";

import { Container } from "./container";

/**
 * docs/DESIGN.md § Layout: section padding 72px (mobile) → 128px (desktop)
 * vertical.
 *
 * `tone="dark"` is the dark band (--ink background, --on-dark text), used for
 * the philosophy line and the final CTA only.
 * `grid` draws the architectural grid motif, which belongs behind the hero and
 * the SCALE diagram only.
 */
export function Section({
  id,
  tone = "paper",
  grid = false,
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: "paper" | "dark";
  grid?: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-[72px] lg:py-[128px]",
        tone === "dark" ? "section-dark" : "bg-paper text-ink",
        className,
      )}
    >
      {grid ? (
        <div
          aria-hidden="true"
          className="grid-paper pointer-events-none absolute inset-0"
        />
      ) : null}
      <Container className={cn("relative", innerClassName)}>
        {children}
      </Container>
    </section>
  );
}
