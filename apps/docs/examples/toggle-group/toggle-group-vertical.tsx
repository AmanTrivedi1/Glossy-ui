import { ToggleGroup, ToggleGroupItem } from "@glossy-ui/react";

export function ToggleGroupVertical() {
  return (
    <ToggleGroup
      aria-label="Text alignment"
      defaultValue="left"
      orientation="vertical"
      type="single"
      variant="outline"
    >
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  );
}
