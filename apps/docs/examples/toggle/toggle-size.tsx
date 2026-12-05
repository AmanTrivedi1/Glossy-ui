import { BoldIcon } from "lucide-react";
import { Toggle } from "@glossy-ui/react";

export function ToggleSizeExample() {
  return (
    <div className="flex items-center gap-glossy-3">
      <Toggle aria-label="Small bold formatting" size="sm" variant="outline">
        <BoldIcon aria-hidden="true" className="size-3.5" />
      </Toggle>
      <Toggle aria-label="Medium bold formatting" size="md" variant="outline">
        <BoldIcon aria-hidden="true" className="size-4" />
      </Toggle>
      <Toggle aria-label="Large bold formatting" size="lg" variant="outline">
        <BoldIcon aria-hidden="true" className="size-5" />
      </Toggle>
    </div>
  );
}
