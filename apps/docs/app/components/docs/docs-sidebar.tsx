"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Separator } from "@glossy-ui/react";
import type { DocsNavigationGroup } from "./navigation";

function NavigationGroups({
  className,
  groups,
  mobile = false,
}: {
  className?: string;
  groups: DocsNavigationGroup[];
  mobile?: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Component documentation" className={className}>
      {groups.map((group) => (
        <section className="mb-glossy-6 last:mb-0" key={group.title}>
          <h2 className="mb-glossy-2 px-glossy-3 text-glossy-xs font-semibold uppercase tracking-[0.12em] text-glossy-foreground/55">
            {group.title}
          </h2>
          <ul className="grid gap-glossy-1">
            {group.items.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className="block rounded-glossy-md px-glossy-3 py-glossy-2 text-glossy-sm text-glossy-foreground/75 transition-colors hover:bg-glossy-surface-raised hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus aria-[current=page]:bg-glossy-surface-raised aria-[current=page]:font-medium aria-[current=page]:text-glossy-foreground"
                    href={item.href}
                    onClick={
                      mobile
                        ? (event) => {
                            event.currentTarget
                              .closest("details")
                              ?.removeAttribute("open");
                          }
                        : undefined
                    }
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}

export function DocsSidebar({
  groups,
}: {
  groups: DocsNavigationGroup[];
}) {
  return (
    <>
      <div className="lg:hidden">
        <details className="rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-3">
          <summary className="cursor-pointer rounded-glossy-md px-glossy-3 py-glossy-2 text-glossy-sm font-medium focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus">
            Browse documentation
          </summary>
          <div className="mt-glossy-3 max-h-[60dvh] overflow-y-auto">
            <Separator className="mb-glossy-3" />
            <NavigationGroups groups={groups} mobile />
          </div>
        </details>
      </div>

      <aside className="hidden min-w-0 lg:block">
        <NavigationGroups
          className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain pb-glossy-6"
          groups={groups}
        />
      </aside>
    </>
  );
}
