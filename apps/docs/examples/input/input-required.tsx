import { Field, FieldLabel, Input } from "@glossy-ui/react";

export function InputRequired() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="required-display-name">
        Display name (required)
      </FieldLabel>
      <Input
        autoComplete="name"
        id="required-display-name"
        name="displayName"
        required
      />
    </Field>
  );
}
