import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function InputAccessibility() {
  return (
    <Field className="max-w-sm" data-invalid>
      <FieldLabel htmlFor="accessible-username">Username</FieldLabel>
      <Input
        aria-describedby="username-description username-error"
        aria-invalid="true"
        id="accessible-username"
        name="username"
      />
      <FieldDescription id="username-description">
        Use at least 4 characters.
      </FieldDescription>
      <FieldError id="username-error">
        This username is already taken.
      </FieldError>
    </Field>
  );
}
