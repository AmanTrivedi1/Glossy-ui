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

export function AccordionCard() {
  return (
    <Card className="max-w-xl p-glossy-5" variant="glass">
      <CardHeader>
        <CardTitle>Subscription &amp; billing</CardTitle>
        <CardDescription>
          A few helpful details about managing your workspace plan.
        </CardDescription>
      </CardHeader>
      <Accordion
        aria-label="Subscription and billing questions"
        className="mt-glossy-3"
        type="single"
        collapsible
      >
        <AccordionItem value="renewal">
          <AccordionHeader>
            <AccordionTrigger>When does my plan renew?</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            Your plan renews on the same calendar day each month. You can see
            the next charge date in billing settings.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="change">
          <AccordionHeader>
            <AccordionTrigger>Can I change plans later?</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            Yes. You can switch plans at any time, and changes are reflected in
            your next billing cycle.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}
