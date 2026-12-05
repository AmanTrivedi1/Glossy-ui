import { ToggleGroup, ToggleGroupItem } from "@glossy-ui/react";

export function ToggleGroupSpacing() {
  return (
    <div className="grid gap-glossy-4">
      <ToggleGroup
        aria-label="Connected text styles"
        defaultValue={["bold"]}
        spacing={0}
        type="multiple"
        variant="outline"
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Separated text styles"
        defaultValue={["bold"]}
        spacing={3}
        type="multiple"
        variant="outline"
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
