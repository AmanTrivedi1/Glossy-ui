"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const excerpt = `export async function GET() {
  const projects = await getProjects();
  return Response.json({ projects });
}`;

export function CodeBlockExcerpt() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>app/api/projects/route.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={excerpt} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers startLine={36}>
        {excerpt}
      </CodeBlockContent>
      <CodeBlockFooter className="justify-end font-sans text-glossy-xs text-glossy-foreground/60">
        Showing lines 36–39
      </CodeBlockFooter>
    </CodeBlock>
  );
}
