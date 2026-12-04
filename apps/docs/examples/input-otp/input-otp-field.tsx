import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  InputOTP,
} from "@glossy-ui/react";

export function InputOTPField() {
  return (
    <Field data-invalid>
      <FieldLabel htmlFor="email-code">Email verification code</FieldLabel>
      <div className="grid gap-glossy-2">
        <InputOTP
          aria-describedby="email-code-help email-code-error"
          aria-invalid="true"
          id="email-code"
          length={6}
          name="emailCode"
        />
        <FieldDescription id="email-code-help">
          Check your inbox for the six-digit code.
        </FieldDescription>
        <FieldError id="email-code-error">
          The code could not be verified.
        </FieldError>
      </div>
    </Field>
  );
}
