import { BoldIcon } from "lucide-react";
import { Toggle } from "@glossy-ui/react";

export function ToggleBasic() {
  return (
    <Toggle aria-label="Toggle bold formatting" defaultPressed>
      <BoldIcon aria-hidden="true" className="size-4" />
    </Toggle>
  );
}
