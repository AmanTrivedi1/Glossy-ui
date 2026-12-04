"use client";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@glossy-ui/react";

export function AccordionDemo() {
  return (
    <section
      aria-labelledby="accordion-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="accordion-demo-heading">
          Accordion
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A composable disclosure imported from the public package entry point.
        </p>
      </div>
      <Card className="p-glossy-4" variant="glass">
        <CardHeader>
          <CardTitle>Workspace help</CardTitle>
          <CardDescription>
            Quick answers for managing a shared workspace.
          </CardDescription>
        </CardHeader>
        <Accordion
          aria-label="Workspace help topics"
          className="mt-glossy-3"
          type="single"
          collapsible
        >
          <AccordionItem value="members">
            <AccordionHeader>
              <AccordionTrigger>How do I invite a teammate?</AccordionTrigger>
            </AccordionHeader>
            <AccordionContent>
              Open workspace settings, choose Members, and send an invitation
              to their work email.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="projects">
            <AccordionHeader>
              <AccordionTrigger>Can I organize work into projects?</AccordionTrigger>
            </AccordionHeader>
            <AccordionContent>
              Yes. Create projects from the workspace sidebar and choose which
              members can access each one.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>
    </section>
  );
}
