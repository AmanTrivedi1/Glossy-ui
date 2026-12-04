"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@glossy-ui/react";

export function AccordionControlled() {
  const [value, setValue] = useState("workspace");

  return (
    <div className="grid max-w-xl gap-glossy-3">
      <Accordion
        type="single"
        value={value}
        collapsible
        onValueChange={setValue}
      >
        <AccordionItem value="workspace">
          <AccordionHeader>
            <AccordionTrigger>Workspace settings</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            Manage the workspace name, members, and default project settings.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionHeader>
            <AccordionTrigger>Security settings</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            Review sign-in options and configure account recovery details.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <p aria-live="polite" className="text-glossy-xs text-glossy-foreground/65">
        Expanded section: {value || "none"}
      </p>
    </div>
  );
}
