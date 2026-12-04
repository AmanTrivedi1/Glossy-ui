"use client";

import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
} from "@glossy-ui/react";

export function ButtonGroupDemo() {
  return (
    <section
      aria-labelledby="button-group-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2
          className="text-glossy-xl font-semibold"
          id="button-group-demo-heading"
        >
          Button Group
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Connected controls imported from the public package entry point.
        </p>
      </div>
      <ButtonGroup aria-label="Document actions">
        <Button type="button" variant="glass">
          Save
        </Button>
        <ButtonGroupSeparator />
        <Button type="button">Publish</Button>
      </ButtonGroup>
    </section>
  );
}
