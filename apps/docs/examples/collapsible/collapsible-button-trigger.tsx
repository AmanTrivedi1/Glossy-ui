"use client";

import { ChevronDown } from "lucide-react";
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@glossy-ui/react";

export function CollapsibleButtonTrigger() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger asChild>
        <Button
          className="group w-full justify-between"
          type="button"
          variant="glass"
        >
          <span>Using a Button as the trigger</span>
          <ChevronDown
            aria-hidden="true"
            className="size-4 text-glossy-foreground/65 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-glossy-3 text-glossy-sm text-glossy-foreground/75">
        The trigger composes with Button through Radix&apos;s asChild support.
      </CollapsibleContent>
    </Collapsible>
  );
}
