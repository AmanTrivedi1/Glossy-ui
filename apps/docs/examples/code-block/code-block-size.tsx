"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const releaseNotes = `Glossy UI 0.4.0
Added CodeBlock composition parts
Improved keyboard focus visibility
Updated theme token documentation`;

export function CodeBlockSize() {
  return (
    <div className="grid w-full gap-glossy-3">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>Release notes · default</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{releaseNotes}</CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>Release notes · compact</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{releaseNotes}</CodeBlockContent>
      </CodeBlock>
    </div>
  );
}
