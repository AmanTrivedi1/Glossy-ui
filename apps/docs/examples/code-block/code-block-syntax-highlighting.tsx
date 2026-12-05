"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@glossy-ui/react";

const plainSource = `const theme = "glass";
const enabled = true;`;

export function CodeBlockSyntaxHighlighting() {
  return (
    <div className="grid w-full gap-glossy-3">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>Plain text</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{plainSource}</CodeBlockContent>
      </CodeBlock>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>Caller-provided token colors</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>
          <CodeBlockLine>
            <span className="text-glossy-primary">const</span> theme ={" "}
            <span className="text-glossy-danger">{'"glass"'}</span>;
          </CodeBlockLine>
          <CodeBlockLine>
            <span className="text-glossy-primary">const</span> enabled ={" "}
            <span className="text-glossy-primary">true</span>;
          </CodeBlockLine>
        </CodeBlockContent>
      </CodeBlock>
    </div>
  );
}
