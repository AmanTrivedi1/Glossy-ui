"use client";

import { useState } from "react";
import {
  Button,
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const chunks = [
  "$ pnpm build",
  "✓ Compiled packages/react",
  "✓ Generated declaration files",
  "Build finished in 2.4s",
];

export function CodeBlockStreaming() {
  const [visibleLines, setVisibleLines] = useState(1);
  return (
    <div className="grid w-full gap-glossy-2">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>Incremental build output</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent aria-live="polite" className="max-h-32">
          {chunks.slice(0, visibleLines).join("\n")}
        </CodeBlockContent>
      </CodeBlock>
      <Button
        disabled={visibleLines >= chunks.length}
        onClick={() =>
          setVisibleLines((count) => Math.min(count + 1, chunks.length))
        }
        size="sm"
        type="button"
        variant="glass"
      >
        Add next output line
      </Button>
    </div>
  );
}
