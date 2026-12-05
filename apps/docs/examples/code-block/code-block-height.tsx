"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const buildLog = Array.from(
  { length: 14 },
  (_, index) =>
    `[${String(index + 1).padStart(2, "0")}] Compiled workspace package ${index + 1}`,
).join("\n");

export function CodeBlockHeight() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>Workspace build log</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent className="max-h-40">{buildLog}</CodeBlockContent>
    </CodeBlock>
  );
}
