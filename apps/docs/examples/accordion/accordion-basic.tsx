"use client";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@glossy-ui/react";

export function AccordionBasic() {
  return (
    <Accordion
      className="max-w-xl"
      collapsible
      defaultValue="delivery"
      type="single"
    >
      <AccordionItem value="delivery">
        <AccordionHeader>
          <AccordionTrigger>When will my order arrive?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Orders are packed within one business day and typically arrive in
          three to five business days. Tracking details are emailed as soon as
          the parcel leaves our studio.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader>
          <AccordionTrigger>What is your return window?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Unused items can be returned within 30 days of delivery. Start a
          return from your order page to receive a prepaid shipping label.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="materials">
        <AccordionHeader>
          <AccordionTrigger>How should I care for the materials?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Wipe the surface with a soft, slightly damp cloth and avoid abrasive
          cleaners to preserve its finish.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
