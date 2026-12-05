"use client";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const markdown = `## Invite a teammate

Send them an invite from Workspace settings.

\`\`\`bash
pnpm glossy invite teammate@example.com
\`\`\``;
const command = "pnpm glossy invite teammate@example.com";

export function CodeBlockMarkdown() {
  return (
    <article className="grid w-full max-w-xl gap-glossy-3 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-4">
      <h3 className="text-glossy-lg font-semibold">Workspace invitations</h3>
      <p className="text-glossy-sm text-glossy-foreground/75">
        Paste this command into your terminal to invite a teammate.
      </p>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>bash</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={command} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>{command}</CodeBlockContent>
      </CodeBlock>
      <details>
        <summary className="cursor-pointer text-glossy-xs text-glossy-foreground/65">
          View the source Markdown
        </summary>
        <pre className="mt-glossy-2 whitespace-pre-wrap text-glossy-xs">
          {markdown}
        </pre>
      </details>
    </article>
  );
}
