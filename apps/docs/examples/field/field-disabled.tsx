import {
  Field,
  FieldDescription,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldDisabled() {
  return (
    <Field className="max-w-sm" data-disabled>
      <FieldLabel htmlFor="field-disabled-email">Email address</FieldLabel>
      <Input
        defaultValue="user@example.com"
        disabled
        id="field-disabled-email"
        name="email"
        type="email"
      />
      <FieldDescription>
        This field is currently unavailable.
      </FieldDescription>
    </Field>
  );
}
