import type { Metadata } from "next";
import {
  generateDocsStaticParams,
  getDocsMetadata,
  renderDocsPage,
} from "../../../components/docs/mdx-page";

type GuidePageProps = {
  params: Promise<{ slug: string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return generateDocsStaticParams("docs");
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  return getDocsMetadata(["docs", ...slug]);
}

export default async function GuideDocumentationPage({
  params,
}: GuidePageProps) {
  const { slug } = await params;
  return renderDocsPage(["docs", ...slug]);
}
