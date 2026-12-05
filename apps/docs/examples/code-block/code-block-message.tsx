"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const example = `const response = await fetch("/api/projects");
const projects = await response.json();`;

export function CodeBlockMessage() {
  return (
    <article
      aria-label="Assistant answer"
      className="grid w-full max-w-xl gap-glossy-3 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-4"
    >
      <p className="text-glossy-sm leading-relaxed">
        Load the project list from your route, then parse the response body:
      </p>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>Fetch projects</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={example} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>{example}</CodeBlockContent>
      </CodeBlock>
    </article>
  );
}
