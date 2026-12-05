"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const source = `export const runtime = "edge";

export async function GET() {
  return Response.json({ status: "ready" });
}`;

export function CodeBlockHeaderExample() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <a
          className="min-w-0 flex-1 rounded-glossy-sm focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-glossy-focus"
          href="#api-route"
        >
          <CodeBlockTitle>app/api/status/route.ts</CodeBlockTitle>
        </a>
        <CodeBlockActions>
          <CodeBlockCopyButton value={source} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>{source}</CodeBlockContent>
    </CodeBlock>
  );
}
