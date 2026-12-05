import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@glossy-ui/react";

export function ToggleGroupCustom() {
  return (
    <ToggleGroup
      aria-label="Text formatting"
      defaultValue={["bold"]}
      spacing={1}
      type="multiple"
    >
      <ToggleGroupItem aria-label="Bold" value="bold">
        <BoldIcon aria-hidden="true" className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Italic" value="italic">
        <ItalicIcon aria-hidden="true" className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem
        aria-label="Underline"
        className="rounded-glossy-full"
        value="underline"
      >
        <UnderlineIcon aria-hidden="true" className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
