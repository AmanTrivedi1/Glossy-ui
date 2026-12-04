import { FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchLabel() {
  return (
    <div className="flex items-center gap-glossy-2">
      <Switch id="switch-label" />
      <FieldLabel htmlFor="switch-label">Enable notifications</FieldLabel>
    </div>
  );
}
