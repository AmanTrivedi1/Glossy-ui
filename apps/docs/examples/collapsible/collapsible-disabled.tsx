"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@glossy-ui/react";

export function CollapsibleDisabled() {
  return (
    <div className="grid gap-glossy-3">
      <Collapsible disabled>
        <CollapsibleTrigger className="p-glossy-2">
          Advanced options
        </CollapsibleTrigger>
        <CollapsibleContent>
          These options are currently unavailable.
        </CollapsibleContent>
      </Collapsible>
      <p className="text-glossy-xs text-glossy-foreground/65">
        Disabled triggers cannot be focused or opened.
      </p>
    </div>
  );
}
