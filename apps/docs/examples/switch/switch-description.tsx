import {
  Field,
  FieldDescription,
  FieldLabel,
  Switch,
} from "@glossy-ui/react";

export function SwitchDescription() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="switch-description">Weekly summary</FieldLabel>
      <Switch
        aria-describedby="switch-description-help"
        id="switch-description"
      />
      <FieldDescription id="switch-description-help">
        Receive a short account summary every Monday.
      </FieldDescription>
    </Field>
  );
}
