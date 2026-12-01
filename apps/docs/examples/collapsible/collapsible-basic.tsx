"use client";

import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@glossy-ui/react";

export function CollapsibleBasic() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger className="group flex w-full justify-between p-glossy-2 text-start">
        <span>Shipping and returns</span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-glossy-foreground/65 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-glossy-2 text-glossy-sm leading-relaxed text-glossy-foreground/75">
        Orders ship within two business days. Unused items can be returned
        within 30 days of delivery.
      </CollapsibleContent>
    </Collapsible>
  );
}
