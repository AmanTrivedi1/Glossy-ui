"use client";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@glossy-ui/react";

export function AccordionDisabled() {
  return (
    <Accordion className="max-w-xl" type="single" collapsible>
      <AccordionItem value="available">
        <AccordionHeader>
          <AccordionTrigger>Available section</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          This section is ready to expand with current information.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem disabled value="coming-soon">
        <AccordionHeader>
          <AccordionTrigger>Advanced reporting (coming soon)</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          This content is not currently available.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
