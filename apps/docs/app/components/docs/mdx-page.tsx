import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMDXComponents } from "../../../mdx-components";
import { source } from "../../../lib/source";
import { DocsPageLayout } from "./docs-page-layout";

export function getDocsPage(slugs: string[]) {
  const page = source.getPage(slugs);

  if (!page) {
    notFound();
  }

  return page;
}

export function generateDocsStaticParams(prefix?: string) {
  return source.generateParams().flatMap(({ slug }) => {
    if (prefix && slug[0] !== prefix) {
      return [];
    }

    return [{ slug: prefix ? slug.slice(1) : slug }];
  });
}

export function getDocsMetadata(slugs: string[]): Metadata {
  const page = getDocsPage(slugs);

  return {
    title: `${page.data.title} | Glossy UI`,
    description: page.data.description,
  };
}

export function renderDocsPage(slugs: string[]) {
  const page = getDocsPage(slugs);
  const MDXContent = page.data.body;

  return (
    <DocsPageLayout toc={page.data.toc}>
      <article className="docs-prose">
        <MDXContent components={getMDXComponents()} />
      </article>
    </DocsPageLayout>
  );
}
