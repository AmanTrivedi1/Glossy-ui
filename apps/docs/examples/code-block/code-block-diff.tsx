"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockTitle,
} from "@glossy-ui/react";

export function CodeBlockDiff() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockTitle className="px-glossy-4 pt-glossy-3">
        Review changes
      </CodeBlockTitle>
      <CodeBlockContent aria-label="Code changes" lineNumbers startLine={24}>
        <CodeBlockLine>function getDisplayName(user: User) {"{"}</CodeBlockLine>
        <CodeBlockLine variant="removed">
          return user.handle;
        </CodeBlockLine>
        <CodeBlockLine variant="added">
          return user.displayName || user.handle;
        </CodeBlockLine>
        <CodeBlockLine variant="highlighted">{"}"}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  );
}
