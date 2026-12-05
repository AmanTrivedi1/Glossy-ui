import { BoldIcon } from "lucide-react";
import { Toggle } from "@glossy-ui/react";

export function ToggleDisabled() {
  return (
    <div className="flex items-center gap-glossy-3">
      <Toggle aria-label="Bold formatting" defaultPressed disabled>
        <BoldIcon aria-hidden="true" className="size-4" />
      </Toggle>
      <Toggle aria-label="Italic formatting" disabled variant="outline">
        Italic
      </Toggle>
    </div>
  );
}
