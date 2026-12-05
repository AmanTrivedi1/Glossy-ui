"use client";

import {
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@glossy-ui/react";

export function ToggleDemo() {
  return (
    <section
      aria-labelledby="toggle-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2
          className="text-glossy-xl font-semibold"
          id="toggle-demo-heading"
        >
          Toggle controls
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Stateful controls imported from the public package entry point.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-glossy-4">
        <Toggle aria-label="Bold" variant="outline">
          Bold
        </Toggle>
        <ToggleGroup
          aria-label="Text alignment"
          defaultValue="left"
          type="single"
        >
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
      </div>
    </section>
  );
}
