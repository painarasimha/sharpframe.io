import { cn } from "@/lib/utils";

/**
 * docs/DESIGN.md § Components: "Sharpframe" in Inter 600, -0.02em, with a
 * small 8×8px --accent square before it. Used until a logo SVG arrives
 * (PLAN.md input #3).
 */
export function Wordmark({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden="true" className="block size-2 shrink-0 bg-accent" />
      <span className="text-[18px] font-semibold tracking-[-0.02em]">
        {children}
      </span>
    </span>
  );
}
