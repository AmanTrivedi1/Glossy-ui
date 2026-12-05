"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const sample = `:root {
  color-scheme: light dark;
  --surface: oklch(0.98 0.01 250);
}`;

export function CodeBlockTypeset() {
  return (
    <article className="grid w-full max-w-2xl gap-glossy-3 text-glossy-sm leading-relaxed">
      <h3 className="text-glossy-lg font-semibold">Theme tokens in context</h3>
      <p className="text-glossy-foreground/75">
        A code surface can sit between explanatory paragraphs without inheriting
        their typography or spacing.
      </p>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>styles/theme.css</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>{sample}</CodeBlockContent>
      </CodeBlock>
      <p className="text-glossy-foreground/75">
        Keep the token values close to the guidance that explains them.
      </p>
    </article>
  );
}
