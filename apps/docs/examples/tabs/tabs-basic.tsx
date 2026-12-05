import { Tabs, TabsContent, TabsList, TabsTrigger } from "@glossy-ui/react";

export function TabsBasic() {
  return (
    <Tabs className="w-full max-w-xl" defaultValue="overview">
      <TabsList aria-label="Project dashboard">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="projects">Projects</TabsTrigger>
      </TabsList>
      <TabsContent
        className="rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="overview"
      >
        <h3 className="font-semibold">Overview</h3>
        <p className="mt-glossy-2 text-glossy-foreground/70">
          Review your key metrics and recent project activity.
        </p>
      </TabsContent>
      <TabsContent
        className="rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="activity"
      >
        Your latest team updates appear here.
      </TabsContent>
      <TabsContent
        className="rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="projects"
      >
        Browse the projects you are currently working on.
      </TabsContent>
    </Tabs>
  );
}
