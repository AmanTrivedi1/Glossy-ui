import assert from "node:assert/strict";
import { test } from "node:test";
import { rewriteConsumerImports } from "./consumer-imports.mjs";

test("consumer imports use the installed paths for each exported component", () => {
  const source = `import { Button, ButtonProps, Card as ContentCard } from "@glossy-ui/react";

export function Example() {
  return <Button />;
}`;
  const importMap = new Map([
    ["Button", "@/components/ui/button"],
    ["ButtonProps", "@/components/ui/button"],
    ["Card", "@/components/ui/card"],
  ]);

  assert.equal(
    rewriteConsumerImports(source, importMap),
    `// Install these Glossy UI components: npx @glossy-ui/cli add button card
import {
  Button,
  ButtonProps,
} from "@/components/ui/button";
import { Card as ContentCard } from "@/components/ui/card";

export function Example() {
  return <Button />;
}`,
  );
});

test("consumer examples identify example-only npm dependencies", () => {
  const source = `import { Button } from "@glossy-ui/react";
import { ArrowRight } from "lucide-react";

export function Example() {
  return <Button><ArrowRight /></Button>;
}`;

  assert.match(
    rewriteConsumerImports(
      source,
      new Map([["Button", "@/components/ui/button"]]),
    ),
    /^\/\/ Example-only package dependency: npm install lucide-react\n/,
  );
});

test("consumer examples identify Next.js-specific imports", () => {
  const source = `import { Button } from "@glossy-ui/react";
import Image from "next/image";

export function Example() {
  return <Button><Image alt="" src="/image.png" /></Button>;
}`;

  assert.match(
    rewriteConsumerImports(
      source,
      new Map([["Button", "@/components/ui/button"]]),
    ),
    /^\/\/ Next\.js-specific example imports: next\/image\n/,
  );
});

test("consumer import generation fails when an exported path is unknown", () => {
  assert.throws(
    () =>
      rewriteConsumerImports(
        'import { Unknown } from "@glossy-ui/react";',
        new Map(),
        "unknown.tsx",
      ),
    /imports "Unknown".*no consumer path is registered/,
  );
});
