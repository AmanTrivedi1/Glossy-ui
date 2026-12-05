"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const trace = `$ node --version
v24.18.0
$ pnpm dev
Ready on http://localhost:3000`;

export function CodeBlockTrace() {
  return (
    <Card className="w-full max-w-xl" variant="glass">
      <CardHeader>
        <CardTitle className="text-glossy-base">Local development trace</CardTitle>
        <CardDescription>Commands and output from the latest run.</CardDescription>
      </CardHeader>
      <CardContent>
        <CodeBlock size="sm">
          <CodeBlockHeader>
            <CodeBlockTitle>terminal</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent wrap>{trace}</CodeBlockContent>
        </CodeBlock>
      </CardContent>
    </Card>
  );
}
