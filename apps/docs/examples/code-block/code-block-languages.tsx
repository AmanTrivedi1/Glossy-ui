"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

export function CodeBlockLanguages() {
  return (
    <div className="grid w-full gap-glossy-3 md:grid-cols-3">
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>Python · greet.py</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{`def greet(name):
    return f"Hello, {name}!"`}</CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>JSON · settings.json</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{`{
  "motion": "reduced",
  "theme": "system"
}`}</CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>SQL · active-users.sql</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{`SELECT name
FROM users
WHERE active = true;`}</CodeBlockContent>
      </CodeBlock>
    </div>
  );
}
