"use client";

import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@glossy-ui/react";

export function CollapsibleKeyboard() {
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger asChild>
        <Button type="button" variant="glass">
          Keyboard-accessible disclosure
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="max-w-md pt-glossy-3 text-glossy-sm text-glossy-foreground/75">
        Focus the trigger, then use Enter or Space to open and close this
        section. The trigger is a native button and keeps normal tab behavior.
      </CollapsibleContent>
    </Collapsible>
  );
}
