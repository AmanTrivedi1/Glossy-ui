"use client";

import { useState } from "react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@glossy-ui/react";

export function DropdownControlledPositioning() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-start gap-glossy-3">
      <DropdownMenu onOpenChange={setOpen} open={open}>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="glass">
            {open ? "Menu open" : "Open from the right"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" side="right" sideOffset={8}>
          <DropdownMenuItem onSelect={() => setOpen(false)}>
            Close from an item
          </DropdownMenuItem>
          <DropdownMenuItem>Another action</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-glossy-xs text-glossy-foreground/65">
        Controlled state · right side · 8px offset
      </p>
    </div>
  );
}
