import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  Children,
  isValidElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";
import type { MDXComponents } from "mdx/types";
import { Separator } from "@glossy-ui/react";
import {
  exampleRegistry,
  type ExampleId,
} from "./.source/example-registry";
import { ComponentApiReference } from "./app/components/docs/component-api-reference";
import { CodeBlock } from "./app/components/docs/code-block";
import { ComponentPreview } from "./app/components/docs/component-preview";
import { DocsSection } from "./app/components/docs/docs-section";

async function MdxComponentPreview({ name }: { name: string }) {
  if (!Object.prototype.hasOwnProperty.call(exampleRegistry, name)) {
    throw new Error(`Unknown ComponentPreview example "${name}".`);
  }

  const exampleId = name as ExampleId;
  const example = exampleRegistry[exampleId];
  const Example = example.component;
  const source = await readFile(
    resolve(
      process.cwd(),
      "examples",
      example.sourceFile.slice("examples/".length),
    ),
    "utf8",
  );

  return (
    <ComponentPreview
      codePanel={
        <CodeBlock
          code={source}
          filename={example.fileName}
          language={example.language ?? "tsx"}
        />
      }
      title={example.title ?? example.id}
    >
      <Example />
    </ComponentPreview>
  );
}

type HtmlElementProps = {
  children?: ReactNode;
  className?: string;
  ["__raw__"]?: string;
  ["data-language"]?: string;
  [key: string]: unknown;
};

function isHtmlElement(
  node: ReactNode,
  tagName: string,
): node is ReactElement<HtmlElementProps> {
  return isValidElement<HtmlElementProps>(node) && node.type === tagName;
}

function isMdxCodeElement(
  node: ReactNode,
): node is ReactElement<HtmlElementProps> {
  return (
    isHtmlElement(node, "code") ||
    (isValidElement<HtmlElementProps>(node) && node.type === MdxInlineCode)
  );
}

function getTextContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getTextContent(node.props.children);
  }

  return "";
}

function MdxCodeFigure({
  children,
  ...props
}: ComponentProps<"figure">) {
  const figureChildren = Children.toArray(children);
  const pre = figureChildren.find((child) => isHtmlElement(child, "pre"));
  const isPrettyCodeFigure =
    "data-rehype-pretty-code-figure" in props || pre !== undefined;

  if (!isPrettyCodeFigure || !pre) {
    return <figure {...props}>{children}</figure>;
  }

  const codeElement = Children.toArray(pre.props.children).find(
    isMdxCodeElement,
  );
  const titleElement = figureChildren.find((child) =>
    isHtmlElement(child, "figcaption"),
  );
  const rawCode = codeElement?.props.__raw__;
  const code =
    typeof rawCode === "string" && rawCode.length > 0
      ? rawCode
      : getTextContent(codeElement?.props.children);
  const language =
    pre.props["data-language"] ??
    codeElement?.props.className?.match(/language-([\w-]+)/)?.[1] ??
    "text";
  const filename =
    titleElement === undefined
      ? "example"
      : getTextContent(titleElement.props.children).trim() || "example";

  return (
    <CodeBlock
      code={code}
      filename={filename}
      highlightedCode={pre}
      language={language}
    />
  );
}

function MdxHeading1({
  className,
  ...props
}: ComponentProps<"h1">) {
  return (
    <h1
      className={`mb-glossy-3 text-glossy-3xl font-semibold tracking-tight ${className ?? ""}`}
      {...props}
    />
  );
}

function MdxHeading2({
  className,
  ...props
}: ComponentProps<"h2">) {
  return (
    <>
      <Separator className="mt-glossy-8" />
      <h2
        className={`mb-glossy-5 scroll-mt-24 pt-glossy-8 text-glossy-xl font-semibold tracking-tight ${className ?? ""}`}
        {...props}
      />
    </>
  );
}

function MdxHeading3({
  className,
  ...props
}: ComponentProps<"h3">) {
  return (
    <h3
      className={`mb-glossy-3 mt-glossy-6 text-glossy-base font-semibold ${className ?? ""}`}
      {...props}
    />
  );
}

function MdxParagraph({
  className,
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      className={`text-glossy-sm leading-relaxed text-glossy-foreground/75 ${className ?? ""}`}
      {...props}
    />
  );
}

function MdxAnchor({
  className,
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      className={`font-medium text-glossy-primary underline-offset-4 hover:underline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus ${className ?? ""}`}
      {...props}
    />
  );
}

function MdxInlineCode({
  className,
  ...props
}: ComponentProps<"code">) {
  return (
    <code className={`font-mono text-glossy-xs ${className ?? ""}`} {...props} />
  );
}

export function getMDXComponents(): MDXComponents {
  return {
    a: MdxAnchor,
    code: MdxInlineCode,
    figure: MdxCodeFigure,
    h1: MdxHeading1,
    h2: MdxHeading2,
    h3: MdxHeading3,
    p: MdxParagraph,
    ComponentApiReference,
    ComponentPreview: MdxComponentPreview,
    DocsSection,
  };
}
