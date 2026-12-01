"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@glossy-ui/react";
import { ThemeToggle } from "../marketing/theme-toggle";

const navigationItems = [
  { title: "Home", href: "/" },
  { title: "Docs", href: "/docs/introduction" },
  { title: "Components", href: "/components/button" },
] as const;

const repositoryUrl = process.env.NEXT_PUBLIC_GITHUB_URL;

const navigationLinkClassName =
  "rounded-glossy-md px-glossy-3 py-glossy-2 text-glossy-sm text-glossy-foreground/75 hover:bg-glossy-surface-raised hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus";

function NavigationLink({
  closeOnNavigate = false,
  external = false,
  href,
  title,
}: {
  closeOnNavigate?: boolean;
  external?: boolean;
  href: string;
  title: string;
}) {
  const link = external ? (
    <a
      className={navigationLinkClassName}
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {title}
    </a>
  ) : (
    <Link className={navigationLinkClassName} href={href}>
      {title}
    </Link>
  );

  return closeOnNavigate ? <SheetClose asChild>{link}</SheetClose> : link;
}

function NavigationLinks({
  className,
  closeOnNavigate = false,
}: {
  className: string;
  closeOnNavigate?: boolean;
}) {
  return (
    <nav aria-label="Main navigation" className={className}>
      {navigationItems.map((item) => (
        <NavigationLink
          closeOnNavigate={closeOnNavigate}
          href={item.href}
          key={item.href}
          title={item.title}
        />
      ))}
      {repositoryUrl ? (
        <NavigationLink
          closeOnNavigate={closeOnNavigate}
          external
          href={repositoryUrl}
          key="github"
          title="GitHub"
        />
      ) : null}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-glossy-background">
      <Sheet>
        <div className="mx-auto flex min-h-16 w-full max-w-[92rem] items-center justify-between gap-glossy-4 px-glossy-4 sm:px-glossy-6">
          <div className="flex min-w-0 items-center gap-glossy-6">
            <NavigationLinks className="hidden items-center gap-glossy-2 md:flex" />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-glossy-2 md:ml-0">
            <ThemeToggle />
            <SheetTrigger asChild>
              <Button
                aria-label="Toggle navigation menu"
                className="size-10 min-h-10 border-glossy-border bg-glossy-surface shadow-none hover:bg-glossy-surface-raised hover:brightness-100 active:brightness-100 md:hidden"
                size="md"
                style={{ color: "var(--glossy-foreground)", padding: 0 }}
                type="button"
                variant="default"
              >
                <Menu aria-hidden="true" className="size-5" />
              </Button>
            </SheetTrigger>
          </div>
        </div>

        <SheetContent
          aria-describedby={undefined}
          className="max-w-[calc(100vw-1rem)]"
          side="right"
          size="sm"
          style={{ "--glossy-sheet-size": "20rem" }}
        >
          <SheetTitle className="sr-only">Main navigation</SheetTitle>
          <NavigationLinks
            className="flex flex-col gap-glossy-1"
            closeOnNavigate
          />
        </SheetContent>
      </Sheet>
    </header>
  );
}
