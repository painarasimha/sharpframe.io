import { cn } from "@/lib/utils";

/**
 * docs/DESIGN.md § Components: white card, 1px --line border, 12px corners.
 * Shadows never go heavier than 0 1px 2px rgba(0,0,0,.04).
 */
export function Card({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "li" | "article";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "rounded-[12px] border border-line bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,.04)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
