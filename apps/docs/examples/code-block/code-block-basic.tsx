"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const source = `export function Greeting({ name }: { name: string }) {
  return <p>Hello, {name}!</p>;
}`;

export function CodeBlockBasic() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>src/components/greeting.tsx</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={source} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>{source}</CodeBlockContent>
    </CodeBlock>
  );
}
