"use client";

import { useState } from "react";
import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverControlled() {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid justify-items-start gap-glossy-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild><Button type="button" variant="glass">Controlled popover</Button></PopoverTrigger>
        <PopoverContent aria-label="Controlled content">The parent controls this state.</PopoverContent>
      </Popover>
      <Button onClick={() => setOpen((value) => !value)} type="button" size="sm">
        Open state: {open ? "on" : "off"}
      </Button>
    </div>
  );
}
