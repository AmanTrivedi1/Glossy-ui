"use client";

import { Button, ButtonGroup, ButtonGroupSeparator } from "@glossy-ui/react";

export function ButtonGroupNested() {
  return (
    <ButtonGroup aria-label="Document actions">
      <ButtonGroup aria-label="History">
        <Button type="button" variant="glass">
          Undo
        </Button>
        <Button type="button" variant="glass">
          Redo
        </Button>
      </ButtonGroup>
      <ButtonGroupSeparator />
      <ButtonGroup aria-label="View options">
        <Button type="button" variant="glass">
          Preview
        </Button>
        <Button type="button" variant="glass">
          Share
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}
