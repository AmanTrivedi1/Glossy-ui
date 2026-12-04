import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchDisabled() {
  return (
    <div className="grid gap-glossy-3">
      <Field className="max-w-sm" orientation="horizontal">
        <FieldLabel htmlFor="switch-disabled-off">Unavailable</FieldLabel>
        <Switch disabled id="switch-disabled-off" />
      </Field>
      <Field className="max-w-sm" orientation="horizontal">
        <FieldLabel htmlFor="switch-disabled-on">Locked on</FieldLabel>
        <Switch defaultChecked disabled id="switch-disabled-on" />
      </Field>
    </div>
  );
}
