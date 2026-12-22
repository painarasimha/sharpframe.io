import { cn } from "@/lib/utils";

/** docs/DESIGN.md § Layout: thin 1px rules between sections or within cards. */
export function Rule({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-line", className)} />;
}
