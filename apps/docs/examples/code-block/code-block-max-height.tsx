"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const accessLog = Array.from(
  { length: 22 },
  (_, index) =>
    `GET /api/projects/${100 + index} 200 ${18 + (index % 7) * 3}ms`,
).join("\n");

export function CodeBlockMaxHeight() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>Recent API requests</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent className="max-h-32 overflow-y-auto">
        {accessLog}
      </CodeBlockContent>
    </CodeBlock>
  );
}
