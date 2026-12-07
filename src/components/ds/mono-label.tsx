import { cn } from "@/lib/utils";

/**
 * docs/DESIGN.md § Components: small uppercase label in JetBrains Mono,
 * 12px/500, letter-spacing 0.08em. e.g. `01 · STUDY`,
 * `RENTAL & FLEET · COASTAL KARNATAKA`.
 */
export function MonoLabel({
  as: Tag = "p",
  className,
  children,
}: {
  as?: "p" | "span" | "div" | "dt";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn("font-mono text-mono-label uppercase text-soft", className)}
    >
      {children}
    </Tag>
  );
}
