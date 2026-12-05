"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const output =
  "Request failed: the configured endpoint did not respond before the 8 second timeout. Check the service status and retry the request.";

export function CodeBlockWrap() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>Long diagnostic message</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent wrap>{output}</CodeBlockContent>
    </CodeBlock>
  );
}
