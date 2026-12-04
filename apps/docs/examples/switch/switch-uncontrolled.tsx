import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchUncontrolled() {
  return (
    <Field className="max-w-sm" orientation="horizontal">
      <FieldLabel htmlFor="switch-uncontrolled">Save my preference</FieldLabel>
      <Switch defaultChecked id="switch-uncontrolled" name="savePreference" />
    </Field>
  );
}
