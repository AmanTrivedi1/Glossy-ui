import { ItalicIcon } from "lucide-react";
import { Toggle } from "@glossy-ui/react";

export function ToggleOutline() {
  return (
    <Toggle aria-label="Toggle italic formatting" variant="outline">
      <ItalicIcon aria-hidden="true" className="size-4" />
    </Toggle>
  );
}
