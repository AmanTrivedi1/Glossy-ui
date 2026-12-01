"use client";

import { ChevronDown, FileText, Folder } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@glossy-ui/react";

export function CollapsibleNested() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger className="group flex w-full items-center gap-glossy-2 p-glossy-2 text-start">
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-glossy-foreground/60 transition-transform group-data-[state=closed]:-rotate-90 motion-reduce:transition-none"
        />
        <Folder aria-hidden="true" className="size-4 text-glossy-primary" />
        <span>src</span>
      </CollapsibleTrigger>
      <CollapsibleContent className="ms-glossy-4 border-s border-glossy-border ps-glossy-3">
        <Collapsible>
          <CollapsibleTrigger className="group flex w-full items-center gap-glossy-2 p-glossy-2 text-start">
            <ChevronDown
              aria-hidden="true"
              className="size-4 text-glossy-foreground/60 transition-transform group-data-[state=closed]:-rotate-90 motion-reduce:transition-none"
            />
            <Folder aria-hidden="true" className="size-4 text-glossy-primary" />
            <span>components</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="ms-glossy-4 grid gap-glossy-1 border-s border-glossy-border py-glossy-1 ps-glossy-3">
            <div className="flex items-center gap-glossy-2 px-glossy-2 py-glossy-1 text-glossy-sm text-glossy-foreground/75">
              <FileText aria-hidden="true" className="size-4" />
              button.tsx
            </div>
            <div className="flex items-center gap-glossy-2 px-glossy-2 py-glossy-1 text-glossy-sm text-glossy-foreground/75">
              <FileText aria-hidden="true" className="size-4" />
              card.tsx
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CollapsibleContent>
    </Collapsible>
  );
}
