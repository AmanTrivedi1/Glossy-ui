"use client";

import { useState } from "react";
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

export function TooltipControlled() {
  const [open, setOpen] = useState(false);

  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-glossy-3">
        <Tooltip onOpenChange={setOpen} open={open}>
          <TooltipTrigger asChild>
            <Button type="button" variant="glass">
              Focus or hover
            </Button>
          </TooltipTrigger>
          <TooltipContent>Controlled tooltip state.</TooltipContent>
        </Tooltip>
        <Button
          onClick={() => setOpen((current) => !current)}
          type="button"
          variant="default"
        >
          {open ? "Close" : "Open"} externally
        </Button>
      </div>
    </TooltipProvider>
  );
}
