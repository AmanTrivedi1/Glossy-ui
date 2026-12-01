import {
  Field,
  FieldError,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldErrors() {
  return (
    <Field className="max-w-sm" data-invalid>
      <FieldLabel htmlFor="field-errors-username">Username</FieldLabel>
      <Input
        aria-describedby="field-errors-username-error"
        aria-invalid="true"
        id="field-errors-username"
        name="username"
      />
      <FieldError
        errors={[
          { message: "This username is already taken." },
          { message: "Use at least four characters." },
        ]}
        id="field-errors-username-error"
      />
    </Field>
  );
}
