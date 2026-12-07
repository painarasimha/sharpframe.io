import { cn } from "@/lib/utils";

/**
 * docs/DESIGN.md § Layout: max-width 1200px; side padding 20px (mobile) →
 * 32px (desktop).
 */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "header" | "footer" | "nav";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-8", className)}
    >
      {children}
    </Tag>
  );
}
