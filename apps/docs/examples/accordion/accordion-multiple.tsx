"use client";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@glossy-ui/react";

export function AccordionMultiple() {
  return (
    <Accordion className="max-w-xl" type="multiple" defaultValue={["email"]}>
      <AccordionItem value="email">
        <AccordionHeader>
          <AccordionTrigger>Email updates</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Receive a concise weekly digest of product updates and account news.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="mobile">
        <AccordionHeader>
          <AccordionTrigger>Mobile notifications</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Choose which important events can send a notification to your phone.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="privacy">
        <AccordionHeader>
          <AccordionTrigger>Privacy preferences</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Update how optional analytics and personalization are used.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
