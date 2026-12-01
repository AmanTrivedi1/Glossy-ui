import type { Root } from "fumadocs-core/page-tree";

export type DocsNavigationGroup = {
  title: string;
  items: {
    title: string;
    href: string;
  }[];
};

function getLabel(value: unknown): string {
  if (typeof value !== "string") {
    throw new Error("Documentation navigation labels must be strings.");
  }

  return value;
}

export function getDocsNavigationGroups(tree: Root): DocsNavigationGroup[] {
  return tree.children.flatMap((node) => {
    if (node.type !== "folder") {
      return [];
    }

    return [
      {
        title: getLabel(node.name),
        items: node.children.flatMap((child) =>
          child.type === "page"
            ? [{ title: getLabel(child.name), href: child.url }]
            : [],
        ),
      },
    ];
  });
}
