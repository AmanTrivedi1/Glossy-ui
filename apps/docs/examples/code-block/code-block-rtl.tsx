"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const command = "pnpm --filter @glossy-ui/react build";

export function CodeBlockRtl() {
  return (
    <section
      aria-label="Code example within a right-to-left layout"
      className="grid w-full gap-glossy-3"
      dir="rtl"
    >
      <p className="text-glossy-sm">أمر بناء الحزمة</p>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>أمر البناء</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{command}</CodeBlockContent>
      </CodeBlock>
    </section>
  );
}
