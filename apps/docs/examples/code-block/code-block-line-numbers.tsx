"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const settings = `{
  "theme": "system",
  "reduceMotion": false,
  "codeWrap": true
}`;

export function CodeBlockLineNumbers() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>preferences.json</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>{settings}</CodeBlockContent>
    </CodeBlock>
  );
}
