"use client";

import { Button, ButtonGroup } from "@glossy-ui/react";

export function ButtonGroupVertical() {
  return (
    <ButtonGroup aria-label="Zoom controls" orientation="vertical">
      <Button type="button" variant="glass">
        +
      </Button>
      <Button type="button" variant="glass">
        ?
      </Button>
      <Button type="button" variant="glass">
        -
      </Button>
    </ButtonGroup>
  );
}
