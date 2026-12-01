import type { Metadata } from "next";
import {
  generateDocsStaticParams,
  getDocsMetadata,
  renderDocsPage,
} from "../../../components/docs/mdx-page";

type ComponentPageProps = {
  params: Promise<{ slug: string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return generateDocsStaticParams("components");
}

export async function generateMetadata({
  params,
}: ComponentPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getDocsMetadata(["components", ...slug]);
}

export default async function ComponentDocumentationPage({
  params,
}: ComponentPageProps) {
  const { slug } = await params;
  return renderDocsPage(["components", ...slug]);
}
