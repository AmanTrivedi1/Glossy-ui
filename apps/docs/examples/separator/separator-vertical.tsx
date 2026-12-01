import { Separator } from "@glossy-ui/react";

export function SeparatorVertical() {
  return (
    <div className="flex h-12 items-center gap-glossy-4">
      <span className="text-glossy-sm">Overview</span>
      <Separator orientation="vertical" />
      <span className="text-glossy-sm">Activity</span>
      <Separator orientation="vertical" />
      <span className="text-glossy-sm">Settings</span>
    </div>
  );
}
