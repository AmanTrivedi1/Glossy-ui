"use client";

import { useState } from "react";
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glossy-ui/react";

export function CollapsibleControlled() {
  const [open, setOpen] = useState(false);
  const [showAdditionalDetails, setShowAdditionalDetails] = useState(false);

  return (
    <div className="flex flex-col items-start gap-glossy-3">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger asChild>
          <Button type="button" variant="glass">
            {open ? "Hide details" : "Show details"}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="grid max-w-md gap-glossy-3 pt-glossy-3 text-glossy-sm text-glossy-foreground/75">
          <p>The parent component owns the open state.</p>
          <Button
            onClick={() =>
              setShowAdditionalDetails((showDetails) => !showDetails)
            }
            size="sm"
            type="button"
            variant="glass"
          >
            {showAdditionalDetails ? "Hide extra detail" : "Show extra detail"}
          </Button>
          {showAdditionalDetails ? (
            <p>
              This content is added while the panel is open. Closing uses the
              The panel grows naturally to fit the added content.
            </p>
          ) : null}
        </CollapsibleContent>
      </Collapsible>
      <p className="text-glossy-xs text-glossy-foreground/65">
        Current state: {open ? "open" : "closed"}
      </p>
    </div>
  );
}
