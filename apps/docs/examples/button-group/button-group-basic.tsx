"use client";

import { Button, ButtonGroup } from "@glossy-ui/react";

export function ButtonGroupBasic() {
  return (
    <ButtonGroup aria-label="Text formatting">
      <Button type="button" variant="glass">
        Bold
      </Button>
      <Button type="button" variant="glass">
        Italic
      </Button>
      <Button type="button" variant="glass">
        Underline
      </Button>
    </ButtonGroup>
  );
}
