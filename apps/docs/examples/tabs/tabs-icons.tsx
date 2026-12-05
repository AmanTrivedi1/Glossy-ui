import { AppWindowIcon, CodeIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@glossy-ui/react";

export function TabsIcons() {
  return (
    <Tabs className="w-full max-w-md" defaultValue="preview">
      <TabsList aria-label="Project view">
        <TabsTrigger value="preview">
          <AppWindowIcon aria-hidden="true" className="size-4" />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          <CodeIcon aria-hidden="true" className="size-4" />
          Code
        </TabsTrigger>
      </TabsList>
      <TabsContent
        className="rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="preview"
      >
        Preview the latest version of your project.
      </TabsContent>
      <TabsContent
        className="rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4 font-mono text-glossy-xs"
        value="code"
      >
        {"<ProjectPreview />"}
      </TabsContent>
    </Tabs>
  );
}
