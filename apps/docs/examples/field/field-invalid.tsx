import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldInvalid() {
  return (
    <Field className="max-w-sm" data-invalid>
      <FieldLabel htmlFor="field-invalid-email">Email address</FieldLabel>
      <Input
        aria-describedby="field-invalid-email-description field-invalid-email-error"
        aria-invalid="true"
        defaultValue="not-an-email"
        id="field-invalid-email"
        name="email"
        type="email"
      />
      <FieldDescription id="field-invalid-email-description">
        Use the address associated with your account.
      </FieldDescription>
      <FieldError id="field-invalid-email-error">
        Enter a valid email address.
      </FieldError>
    </Field>
  );
}
