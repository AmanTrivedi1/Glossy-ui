"use client";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@glossy-ui/react";

export function AccordionBorders() {
  return (
    <Accordion
      aria-label="Plan details"
      className="max-w-xl rounded-glossy-lg border border-glossy-border px-glossy-4"
      type="single"
      collapsible
    >
      <AccordionItem value="starter">
        <AccordionHeader>
          <AccordionTrigger>Starter — $9 per month</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          A calm starting point with 20 GB of storage and essential support.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="studio">
        <AccordionHeader>
          <AccordionTrigger>Studio — $24 per month</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          More room for shared projects, with 200 GB of storage and priority
          support.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
