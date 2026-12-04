import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchField() {
  return (
    <Field className="max-w-sm" orientation="horizontal">
      <FieldLabel htmlFor="switch-field">Enable automatic updates</FieldLabel>
      <Switch id="switch-field" name="automaticUpdates" />
    </Field>
  );
}
