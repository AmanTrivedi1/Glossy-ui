"use client";

import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@glossy-ui/react";

export function PopoverDemo() {
  return (
    <section className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6">
      <div>
        <h2 className="text-glossy-xl font-semibold">Popover</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Contextual content with viewport-aware placement.
        </p>
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <Button type="button" variant="glass">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Consumer popover">
          Imported from the public package entry point.
        </PopoverContent>
      </Popover>
    </section>
  );
}
