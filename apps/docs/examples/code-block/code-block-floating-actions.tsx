"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
} from "@glossy-ui/react";

const config = `{
  "name": "@glossy-ui/react",
  "private": true,
  "type": "module"
}`;

export function CodeBlockFloatingActions() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockActions className="absolute end-3 top-3 z-10">
        <CodeBlockCopyButton value={config} />
      </CodeBlockActions>
      <CodeBlockContent className="pt-glossy-12" lineNumbers>
        {config}
      </CodeBlockContent>
    </CodeBlock>
  );
}
