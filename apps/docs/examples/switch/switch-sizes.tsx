import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchSizes() {
  return (
    <div className="grid gap-glossy-3">
      <Field className="max-w-sm" orientation="horizontal">
        <FieldLabel htmlFor="switch-small">Small</FieldLabel>
        <Switch id="switch-small" size="sm" />
      </Field>
      <Field className="max-w-sm" orientation="horizontal">
        <FieldLabel htmlFor="switch-default">Default</FieldLabel>
        <Switch defaultChecked id="switch-default" />
      </Field>
    </div>
  );
}
