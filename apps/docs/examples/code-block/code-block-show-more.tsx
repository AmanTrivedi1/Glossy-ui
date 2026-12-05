"use client";

import { useState } from "react";
import {
  Button,
  CodeBlock,
  CodeBlockContent,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const migrations = `2026-03-01 09:14:22  Applied migration 041_add_projects
2026-03-01 09:14:23  Applied migration 042_add_project_members
2026-03-01 09:14:24  Applied migration 043_add_activity_index
2026-03-01 09:14:25  Verified schema integrity
2026-03-01 09:14:25  Database is ready`;

export function CodeBlockShowMore() {
  const [expanded, setExpanded] = useState(false);
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>Database migration</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent
        aria-label="Database migration output"
        id="migration-output"
        style={{
          maxHeight: expanded ? 256 : 80,
          overflowY: expanded ? "auto" : "hidden",
        }}
      >
        {migrations}
      </CodeBlockContent>
      <CodeBlockFooter className="justify-center">
        <Button
          aria-controls="migration-output"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          size="sm"
          type="button"
          variant="glass"
        >
          {expanded ? "Show less" : "Show more"}
        </Button>
      </CodeBlockFooter>
    </CodeBlock>
  );
}
