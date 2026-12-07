"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "./button";
import type { CtaLink, MenuLabels, NavItem } from "./nav-types";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Mobile menu panel. Traps focus and closes on Escape (T1.1 acceptance),
 * returning focus to the control that opened it.
 */
export function MobileNav({
  open,
  onClose,
  navItems,
  cta,
  labels,
  returnFocusTo,
}: {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
  cta: CtaLink;
  labels: MenuLabels;
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
}) {
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        returnFocusTo.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose, returnFocusTo]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels.open}
      className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-line bg-paper px-5 py-8 md:hidden"
    >
      <nav>
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="flex min-h-11 items-center text-body-lg text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Button href={cta.href} onClick={onClose} className="mt-6 w-full">
        {cta.label}
      </Button>
      <button
        type="button"
        onClick={() => {
          onClose();
          returnFocusTo.current?.focus();
        }}
        className="mt-4 min-h-11 w-full text-body text-soft"
      >
        {labels.close}
      </button>
    </div>
  );
}
