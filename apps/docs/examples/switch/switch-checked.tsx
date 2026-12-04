import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchChecked() {
  return (
    <Field className="max-w-sm" orientation="horizontal">
      <FieldLabel htmlFor="switch-checked">Airplane mode</FieldLabel>
      <Switch defaultChecked id="switch-checked" />
    </Field>
  );
}
