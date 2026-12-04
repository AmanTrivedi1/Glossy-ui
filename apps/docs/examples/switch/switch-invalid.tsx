import {
  Field,
  FieldError,
  FieldLabel,
  Switch,
} from "@glossy-ui/react";

export function SwitchInvalid() {
  return (
    <Field className="max-w-sm" data-invalid="true">
      <FieldLabel htmlFor="switch-invalid">Accept the policy</FieldLabel>
      <Switch
        aria-describedby="switch-invalid-error"
        aria-invalid="true"
        id="switch-invalid"
        required
      />
      <FieldError id="switch-invalid-error">
        You must accept the policy to continue.
      </FieldError>
    </Field>
  );
}
