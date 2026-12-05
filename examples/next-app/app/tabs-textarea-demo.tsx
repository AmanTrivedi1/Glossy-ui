import {
  Field,
  FieldLabel,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "@glossy-ui/react";

export function TabsTextareaDemo() {
  return (
    <section className="grid gap-glossy-5 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-5">
      <div>
        <h2 className="text-glossy-lg font-semibold">Tabs and Textarea</h2>
        <p className="mt-glossy-1 text-glossy-sm text-glossy-foreground/70">
          Both controls are imported from the public package entry point.
        </p>
      </div>
      <Tabs defaultValue="details">
        <TabsList aria-label="Project details">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <TabsContent className="py-glossy-2" value="details">
          Set up and review your project information.
        </TabsContent>
        <TabsContent className="py-glossy-2" value="notes">
          Add notes for your team.
        </TabsContent>
      </Tabs>
      <Field>
        <FieldLabel htmlFor="consumer-project-notes">Project notes</FieldLabel>
        <Textarea
          id="consumer-project-notes"
          name="notes"
          placeholder="Write a note..."
          rows={3}
        />
      </Field>
    </section>
  );
}
