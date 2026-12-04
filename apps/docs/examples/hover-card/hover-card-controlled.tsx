"use client";

import { useState } from "react";
import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@glossy-ui/react";

export function HoverCardControlled() {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid justify-items-start gap-glossy-3">
      <HoverCard
        closeDelay={250}
        open={open}
        openDelay={200}
        onOpenChange={setOpen}
      >
        <HoverCardTrigger asChild>
          <Button type="button" variant="glass">Controlled preview</Button>
        </HoverCardTrigger>
        <HoverCardContent aria-label="Controlled profile preview">
          The parent owns this preview&apos;s open state.
        </HoverCardContent>
      </HoverCard>
      <p aria-live="polite" className="text-glossy-xs text-glossy-foreground/65">
        State: {open ? "open" : "closed"}
      </p>
    </div>
  );
}
