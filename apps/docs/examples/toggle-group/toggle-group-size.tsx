import { ToggleGroup, ToggleGroupItem } from "@glossy-ui/react";

export function ToggleGroupSize() {
  return (
    <div className="grid gap-glossy-3">
      <ToggleGroup aria-label="Small text styles" size="sm" type="multiple">
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Large text styles" size="lg" type="multiple">
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
        <ToggleGroupItem value="strike">Strike</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
