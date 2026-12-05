import { Button, Kbd, KbdGroup } from "@glossy-ui/react";

export function KbdButton() {
  return (
    <Button className="gap-glossy-4" type="button" variant="glass">
      <span>Search</span>
      <KbdGroup aria-hidden="true">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </Button>
  );
}
