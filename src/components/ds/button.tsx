import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * docs/DESIGN.md § Components:
 *  - primary   = --accent background, white text
 *  - secondary = transparent with a 1px --ink border
 *  - text      = underlined link with an arrow →
 *
 * Height 48px (also the 44px minimum tap target); corners 999px. The focus
 * ring (2px --accent, offset 2px) comes from the global focus-visible rule in
 * globals.css, so every interactive element gets the same one.
 */
export type ButtonVariant = "primary" | "secondary" | "text";

const base =
  "inline-flex items-center justify-center gap-2 text-body font-medium transition-colors";

const variants: Record<ButtonVariant, string> = {
  primary:
    "h-12 rounded-full bg-accent px-6 text-white hover:bg-[color-mix(in_srgb,var(--accent)_88%,black)]",
  secondary:
    "h-12 rounded-full border border-ink bg-transparent px-6 text-ink hover:bg-accent-soft",
  text: "text-accent underline underline-offset-4 hover:no-underline",
};

type CommonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

export function Button(
  props: CommonProps &
    (
      | ({ href: string } & Omit<
          React.ComponentPropsWithoutRef<typeof Link>,
          "href" | "className" | "children"
        >)
      | ({ href?: undefined } & Omit<
          React.ComponentPropsWithoutRef<"button">,
          "className" | "children"
        >)
    ),
) {
  const { variant = "primary", className, children, ...rest } = props;
  const classes = cn(base, variants[variant], className);

  if (rest.href !== undefined) {
    const { href, ...linkRest } = rest as { href: string } & Record<
      string,
      unknown
    >;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
        {variant === "text" ? <Arrow /> : null}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as React.ComponentPropsWithoutRef<"button">)}
    >
      {children}
      {variant === "text" ? <Arrow /> : null}
    </button>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="no-underline">
      →
    </span>
  );
}
