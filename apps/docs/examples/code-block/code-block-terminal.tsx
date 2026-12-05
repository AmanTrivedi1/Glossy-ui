"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const output = `$ pnpm test
✓ 128 tests passed
✓ TypeScript checks passed
Build completed in 2.4s`;

export function CodeBlockTerminal() {
  return (
    <CodeBlock className="w-full" size="sm">
      <CodeBlockHeader>
        <CodeBlockTitle>Build output</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={output} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap>{output}</CodeBlockContent>
    </CodeBlock>
  );
}
