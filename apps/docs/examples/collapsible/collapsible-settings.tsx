"use client";

import { ChevronDown, Settings2 } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@glossy-ui/react";

export function CollapsibleSettings() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger className="group flex w-full justify-between p-glossy-2 text-start">
        <span className="inline-flex items-center gap-glossy-2">
          <Settings2
            aria-hidden="true"
            className="size-4 text-glossy-foreground/65"
          />
          Notification preferences
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-glossy-foreground/65 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="grid gap-glossy-3 pt-glossy-3">
        <label className="flex items-center gap-glossy-2 text-glossy-sm">
          <input
            className="accent-glossy-primary"
            defaultChecked
            type="checkbox"
          />
          Product updates
        </label>
        <label className="flex items-center gap-glossy-2 text-glossy-sm">
          <input className="accent-glossy-primary" type="checkbox" />
          Occasional announcements
        </label>
      </CollapsibleContent>
    </Collapsible>
  );
}
