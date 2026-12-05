import { AlignRightIcon } from "lucide-react";
import { Toggle } from "@glossy-ui/react";

export function ToggleRtl() {
  return (
    <div dir="rtl">
      <Toggle aria-label="محاذاة لليمين" defaultPressed variant="outline">
        <AlignRightIcon aria-hidden="true" className="size-4" />
      </Toggle>
    </div>
  );
}
