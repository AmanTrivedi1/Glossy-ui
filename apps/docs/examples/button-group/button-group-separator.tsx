"use client";

import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@glossy-ui/react";

export function ButtonGroupSeparatorExample() {
  return (
    <ButtonGroup aria-label="Zoom level">
      <ButtonGroupText>100%</ButtonGroupText>
      <ButtonGroupSeparator />
      <Button type="button" variant="glass">
        −
      </Button>
      <Button type="button" variant="glass">
        +
      </Button>
    </ButtonGroup>
  );
}
