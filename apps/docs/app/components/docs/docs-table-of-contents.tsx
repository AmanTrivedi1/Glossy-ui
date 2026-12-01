"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type HeadingItem = {
  id: string;
  title: string;
};

export function DocsTableOfContents({
  items,
}: {
  items: HeadingItem[];
}) {
  const pathname = usePathname();
  const [observedHeading, setObservedHeading] = useState<{
    id: string;
    pathname: string;
  } | null>(null);
  const activeId =
    observedHeading?.pathname === pathname
      ? observedHeading.id
      : (items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const headingElements = items
      .map((heading) => document.getElementById(heading.id))
      .filter((heading): heading is HTMLElement => heading !== null);

    if (headingElements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeading = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          )[0];

        if (visibleHeading) {
          setObservedHeading({
            id: visibleHeading.target.id,
            pathname,
          });
        }
      },
      {
        rootMargin: "-18% 0px -70% 0px",
        threshold: 0,
      },
    );

    headingElements.forEach((heading) => observer.observe(heading));

    return () => observer.disconnect();
  }, [items, pathname]);

  if (items.length === 0) {
    return null;
  }

  return (
    <aside className="hidden min-w-0 xl:block">
      <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain">
        <h2 className="mb-glossy-3 px-glossy-3 text-glossy-xs font-semibold uppercase tracking-[0.12em] text-glossy-foreground/55">
          On this page
        </h2>
        <nav aria-label="On this page">
          <ul className="grid gap-glossy-1 border-l border-glossy-border">
            {items.map((heading) => (
              <li key={heading.id}>
                <Link
                  aria-current={
                    activeId === heading.id ? "location" : undefined
                  }
                  className="ml-[-1px] block border-l border-transparent px-glossy-3 py-glossy-1 text-glossy-xs text-glossy-foreground/65 hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus aria-[current=location]:border-glossy-primary aria-[current=location]:font-medium aria-[current=location]:text-glossy-foreground"
                  href={`#${heading.id}`}
                >
                  {heading.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
