"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@glossy-ui/react";

export function CodeBlockHighlightedLines() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>src/config/cache.ts</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers startLine={12}>
        <CodeBlockLine>export const cache = {"{"}</CodeBlockLine>
        <CodeBlockLine>
          {'  strategy: "stale-while-revalidate",'}
        </CodeBlockLine>
        <CodeBlockLine variant="highlighted">
          {"  maxAgeSeconds: 300,"}
        </CodeBlockLine>
        <CodeBlockLine>{"};"}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  );
}
