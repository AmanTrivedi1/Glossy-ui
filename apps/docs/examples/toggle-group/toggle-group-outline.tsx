import { ToggleGroup, ToggleGroupItem } from "@glossy-ui/react";

export function ToggleGroupOutline() {
  return (
    <ToggleGroup
      aria-label="Text alignment"
      defaultValue="left"
      type="single"
      variant="outline"
    >
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  );
}
