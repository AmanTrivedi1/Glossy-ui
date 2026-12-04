"use client";

import { Button, ButtonGroup, Input } from "@glossy-ui/react";

export function ButtonGroupInput() {
  return (
    <ButtonGroup aria-label="Search">
      <Input
        aria-label="Search query"
        className="w-56"
        placeholder="Search projects"
        type="search"
      />
      <Button variant="glass" type="submit">Search</Button>
    </ButtonGroup>
  );
}
