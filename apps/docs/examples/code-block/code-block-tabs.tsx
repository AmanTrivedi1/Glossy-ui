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

const fileNames = ["route.ts", "schema.ts"] as const;
const files: Record<(typeof fileNames)[number], string> = {
  "route.ts": `export async function GET() {
  return Response.json({ ok: true });
}`,
  "schema.ts": `export type Health = {
  ok: boolean;
  checkedAt: string;
};`,
};

export function CodeBlockTabs() {
  const [file, setFile] = useState<(typeof fileNames)[number]>("route.ts");
  return (
    <div className="grid w-full gap-glossy-2">
      <div aria-label="Project files" className="flex gap-glossy-2" role="group">
        {fileNames.map((name) => (
          <Button
            aria-pressed={file === name}
            key={name}
            onClick={() => setFile(name)}
            size="sm"
            type="button"
            variant={file === name ? "default" : "glass"}
          >
            {name}
          </Button>
        ))}
      </div>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>src/health/{file}</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={files[file]} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>{files[file]}</CodeBlockContent>
      </CodeBlock>
    </div>
  );
}
