import { Field, FieldError, FieldLabel, Input } from "@glossy-ui/react";

export function InputInvalid() {
  return (
    <Field className="max-w-sm" data-invalid>
      <FieldLabel htmlFor="invalid-email">Email address</FieldLabel>
      <Input
        aria-describedby="invalid-email-error"
        aria-invalid="true"
        id="invalid-email"
        name="email"
        type="email"
        value="not-an-email"
        readOnly
      />
      <FieldError id="invalid-email-error">
        Enter an email address in the expected format.
      </FieldError>
    </Field>
  );
}
