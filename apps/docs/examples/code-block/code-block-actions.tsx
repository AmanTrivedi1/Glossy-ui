"use client";

import { useState } from "react";
import {
  Button,
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const query = `SELECT project_name, updated_at
FROM projects
WHERE archived_at IS NULL
ORDER BY updated_at DESC;`;

export function CodeBlockActionsExample() {
  const [wrap, setWrap] = useState(false);
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>Recent projects query</CodeBlockTitle>
        <CodeBlockActions>
          <Button
            aria-pressed={wrap}
            onClick={() => setWrap((value) => !value)}
            size="sm"
            type="button"
            variant="glass"
          >
            {wrap ? "Unwrap" : "Wrap"}
          </Button>
          <CodeBlockCopyButton value={query} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap={wrap}>{query}</CodeBlockContent>
    </CodeBlock>
  );
}
