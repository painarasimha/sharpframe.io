"use client";

import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Button } from "./button";
import { Container } from "./container";
import { MobileNav } from "./mobile-nav";
import { Wordmark } from "./wordmark";
import type { CtaLink, MenuLabels, NavItem } from "./nav-types";

/**
 * docs/DESIGN.md § Components: wordmark left, nav right, "Book a call"
 * primary button. Height 64px; on scroll the background becomes --paper with
 * a 1px bottom rule.
 */
export function Header({
  wordmark,
  homeHref = "/",
  homeLabel,
  navItems,
  cta,
  menuLabels,
}: {
  wordmark: string;
  homeHref?: string;
  homeLabel: string;
  navItems: NavItem[];
  cta: CtaLink;
  menuLabels: MenuLabels;
}) {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = React.useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 h-16 transition-colors",
          scrolled || menuOpen
            ? "border-b border-line bg-paper"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between">
          <Link href={homeHref} aria-label={homeLabel} className="text-ink">
            <Wordmark>{wordmark}</Wordmark>
          </Link>

          <nav aria-label={homeLabel} className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body text-ink hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Button href={cta.href}>{cta.label}</Button>
              </li>
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="-mr-2 flex size-11 items-center justify-center text-ink md:hidden"
          >
            <span className="sr-only">
              {menuOpen ? menuLabels.close : menuLabels.open}
            </span>
            <MenuIcon open={menuOpen} />
          </button>
        </Container>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={closeMenu}
        navItems={navItems}
        cta={cta}
        labels={menuLabels}
        returnFocusTo={toggleRef}
      />
    </>
  );
}

/** Two 1px rules, drawn as line work rather than an icon font. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      {open ? (
        <>
          <path d="M5 5l14 14" />
          <path d="M19 5L5 19" />
        </>
      ) : (
        <>
          <path d="M3 9h18" />
          <path d="M3 15h18" />
        </>
      )}
    </svg>
  );
}
