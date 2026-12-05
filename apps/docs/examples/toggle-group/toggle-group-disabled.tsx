import { ToggleGroup, ToggleGroupItem } from "@glossy-ui/react";

export function ToggleGroupDisabled() {
  return (
    <div className="grid gap-glossy-4">
      <ToggleGroup
        aria-label="Unavailable text styles"
        disabled
        defaultValue={["bold"]}
        type="multiple"
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Text styles" type="multiple">
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
        <ToggleGroupItem disabled value="strike">
          Strike
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
