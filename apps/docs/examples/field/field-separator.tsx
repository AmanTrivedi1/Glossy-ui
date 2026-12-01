import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  Input,
} from "@glossy-ui/react";

export function FieldSeparatorExample() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="field-separator-email">Email</FieldLabel>
        <Input id="field-separator-email" type="email" />
        <FieldDescription>
          Sign in with your email address.
        </FieldDescription>
      </Field>
      <FieldSeparator>or</FieldSeparator>
      <Field>
        <FieldLabel htmlFor="field-separator-code">Access code</FieldLabel>
        <Input id="field-separator-code" name="accessCode" />
      </Field>
    </FieldGroup>
  );
}
