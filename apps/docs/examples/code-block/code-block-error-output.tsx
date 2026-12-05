"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const errorOutput = `TypeError: Cannot read properties of undefined
    at loadWorkspace (src/workspace.ts:42:11)
    at async startDevServer (src/dev-server.ts:18:3)
Hint: verify the workspace package is installed.`;

export function CodeBlockErrorOutput() {
  return (
    <CodeBlock className="w-full" size="sm" variant="destructive">
      <CodeBlockHeader>
        <CodeBlockTitle>Development server error</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={errorOutput} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers wrap>{errorOutput}</CodeBlockContent>
    </CodeBlock>
  );
}
