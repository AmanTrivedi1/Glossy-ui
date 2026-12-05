import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@glossy-ui/react";

const config = `export const metadata = {
  title: "Workspace",
  description: "Project overview",
};`;

export function CodeBlockServerRendering() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>app/layout.tsx</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>{config}</CodeBlockContent>
    </CodeBlock>
  );
}
