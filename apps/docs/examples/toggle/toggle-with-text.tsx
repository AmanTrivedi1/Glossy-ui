import { StarIcon } from "lucide-react";
import { Toggle } from "@glossy-ui/react";

export function ToggleWithText() {
  return (
    <Toggle aria-label="Save to favorites" className="gap-glossy-2 px-glossy-4">
      <StarIcon aria-hidden="true" className="size-4" />
      Favorite
    </Toggle>
  );
}
