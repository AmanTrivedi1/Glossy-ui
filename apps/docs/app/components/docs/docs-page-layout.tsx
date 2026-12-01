import {
  isValidElement,
  type ReactNode,
} from "react";
import type { TOCItemType } from "fumadocs-core/toc";
import { source } from "../../../lib/source";
import { getDocsNavigationGroups } from "./navigation";
import { DocsSidebar } from "./docs-sidebar";
import { DocsTableOfContents } from "./docs-table-of-contents";
import { SiteHeader } from "../shared/site-header";

function getTextContent(value: ReactNode): string {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(getTextContent).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(value)) {
    return getTextContent(value.props.children);
  }

  return "";
}

function getHeadings(toc: TOCItemType[] = []) {
  return toc.flatMap((item) => {
    if (item.depth !== 2) {
      return [];
    }

    const hashIndex = item.url.lastIndexOf("#");
    const id = hashIndex < 0 ? "" : item.url.slice(hashIndex + 1);

    if (!id) {
      return [];
    }

    const title = getTextContent(item.title);

    if (!title) {
      return [];
    }

    return [
      {
        id,
        title,
      },
    ];
  });
}

export function DocsPageLayout({
  children,
  toc,
}: {
  children: ReactNode;
  toc: TOCItemType[];
}) {
  const navigationGroups = getDocsNavigationGroups(source.getPageTree());
  const headings = getHeadings(toc);

  return (
    <div className="min-h-screen bg-glossy-background font-glossy-sans text-glossy-foreground">
      <SiteHeader />
      <div className="mx-auto grid w-full max-w-[92rem] grid-cols-1 gap-x-glossy-8 gap-y-glossy-6 px-glossy-4 py-glossy-6 sm:px-glossy-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-glossy-8 lg:py-glossy-8 xl:grid-cols-[13rem_minmax(0,1fr)_12rem] xl:gap-x-glossy-10">
        <DocsSidebar groups={navigationGroups} />
        <main
          className="min-w-0 max-w-4xl"
          data-docs-content
          id="docs-main-content"
        >
          {children}
        </main>
        <DocsTableOfContents items={headings} />
      </div>
    </div>
  );
}
