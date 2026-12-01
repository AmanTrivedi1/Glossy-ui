"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "../marketing/theme-toggle";

const navigationItems = [
  { title: "Home", href: "/" },
  { title: "Docs", href: "/docs/introduction" },
  { title: "Components", href: "/components/button" },
] as const;

const repositoryUrl = process.env.NEXT_PUBLIC_GITHUB_URL;

function NavigationLinks({
  className,
  onNavigate,
}: {
  className: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Main navigation" className={className}>
      {navigationItems.map((item) => (
        <Link
          className="rounded-glossy-md px-glossy-3 py-glossy-2 text-glossy-sm text-glossy-foreground/75 hover:bg-glossy-surface-raised hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
          href={item.href}
          key={item.href}
          onClick={onNavigate}
        >
          {item.title}
        </Link>
      ))}
      {repositoryUrl ? (
        <a
          className="rounded-glossy-md px-glossy-3 py-glossy-2 text-glossy-sm text-glossy-foreground/75 hover:bg-glossy-surface-raised hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
          href={repositoryUrl}
          onClick={onNavigate}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
      ) : null}
    </nav>
  );
}

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuPanelRef = useRef<HTMLDivElement>(null);
  const closeMobileMenu = (restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) {
      mobileMenuButtonRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusableElements = mobileMenuPanelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusableElements?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu(true);
        return;
      }

      if (event.key !== "Tab" || !focusableElements?.length) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const desktopMediaQuery = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktopMediaQuery.matches) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopMediaQuery.addEventListener("change", closeOnDesktop);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopMediaQuery.removeEventListener("change", closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-glossy-background">
      <div className="mx-auto flex min-h-16 w-full max-w-[92rem] items-center justify-between gap-glossy-4 px-glossy-4 sm:px-glossy-6">
        <NavigationLinks className="hidden items-center gap-glossy-2 md:flex" />

        <div className="ml-auto flex shrink-0 items-center gap-glossy-2 md:ml-0">
          <ThemeToggle />
          <button
            aria-controls="mobile-navigation-drawer"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="grid size-10 cursor-pointer place-items-center rounded-glossy-full border border-glossy-border bg-glossy-surface text-glossy-foreground hover:bg-glossy-surface-raised focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            ref={mobileMenuButtonRef}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.7"
              />
            </svg>
          </button>
        </div>
      </div>
      {mobileMenuOpen ? (
        <div className="fixed inset-x-0 bottom-0 top-16 z-[60] md:hidden">
          <button
            aria-label="Close navigation menu"
            className="absolute inset-0 cursor-default bg-black/40"
            onClick={() => closeMobileMenu(true)}
            tabIndex={-1}
            type="button"
          />
          <div
            aria-label="Mobile navigation"
            aria-modal="true"
            className="absolute inset-y-0 right-0 w-80 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain border-l border-glossy-border bg-glossy-background p-glossy-3 text-glossy-foreground shadow-glossy-raised"
            id="mobile-navigation-drawer"
            ref={mobileMenuPanelRef}
            role="dialog"
          >
            <NavigationLinks
              className="flex flex-col gap-glossy-1"
              onNavigate={closeMobileMenu}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
